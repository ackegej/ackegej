#!/usr/bin/env python3
"""Check whether a video idea or caption is already on YouTube (videos + Shorts).

No login needed. Python 3 standard library only.

  python3 ytcheck.py "i cooked with only a candle"
  python3 ytcheck.py "main caption" --also "other wording" --also "third wording"
  python3 ytcheck.py --file ideas.txt          # one idea per line
  python3 ytcheck.py "idea" --json

--also gives other wordings of the SAME idea; results are merged into one verdict.
--api uses the official YouTube Data API. It needs a key: either YOUTUBE_API_KEY,
or one added to requests by the environment's network proxy.
"""
import argparse
import html
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor

UA = ("Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36")
# YouTube's own search-page "Type" filters.
FILTERS = {"all": "", "video": "EgIQAQ==", "short": "EgIQCQ=="}
STOP = set("a an the i im my me we you your he she it its they to of in on at for with and or "
           "is are was be been this that these those so do did does how what when why from by "
           "as but if just then than video shorts short".split())


class SearchError(Exception):
    """The search did not work, so nothing can be said about the idea."""


def fetch(url, headers=None):
    request = urllib.request.Request(url, headers={"User-Agent": UA, **(headers or {})})
    for attempt in range(3):
        try:
            with urllib.request.urlopen(request, timeout=30) as response:
                return response.read().decode("utf-8", "replace")
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503) and attempt < 2:
                time.sleep(3 * (attempt + 1))
                continue
            detail = e.read().decode("utf-8", "replace")[:300]
            raise SearchError(f"HTTP {e.code} from {urllib.parse.urlsplit(url).netloc}: {detail}")
        except OSError as e:
            if attempt < 2:
                time.sleep(2)
                continue
            raise SearchError(f"cannot reach {urllib.parse.urlsplit(url).netloc}: {e}")


def text(node):
    if not isinstance(node, dict):
        return ""
    if "runs" in node:
        return "".join(r.get("text", "") for r in node["runs"])
    return node.get("simpleText") or node.get("content") or ""


def find(node, key):
    """First value stored under `key`, at any depth."""
    if isinstance(node, dict):
        if key in node:
            return node[key]
        node = list(node.values())
    if isinstance(node, list):
        for child in node:
            hit = find(child, key)
            if hit is not None:
                return hit
    return None


def walk(node):
    """Yield every video or Short in a YouTube page's data."""
    if isinstance(node, list):
        for child in node:
            yield from walk(child)
        return
    if not isinstance(node, dict):
        return
    if "videoRenderer" in node:
        v = node["videoRenderer"]
        if v.get("videoId"):
            is_short = "/shorts/" in json.dumps(v.get("navigationEndpoint", {}))
            yield item(v["videoId"], text(v.get("title")), text(v.get("ownerText")),
                       text(v.get("shortViewCountText")) or text(v.get("viewCountText")),
                       text(v.get("publishedTimeText")), is_short)
    elif "shortsLockupViewModel" in node:
        v = node["shortsLockupViewModel"]
        meta = v.get("overlayMetadata", {})
        vid = (find(v, "reelWatchEndpoint") or {}).get("videoId")
        # YouTube serves two layouts: "24K views", or "1.3K views · 3mo ago" in a second row.
        row = text(meta.get("secondaryText")) or text(find(meta.get("secondRow"), "text"))
        views, _, published = row.partition(" · ")
        if vid:
            yield item(vid, text(meta.get("primaryText")), "", views, published, True)
    elif "reelItemRenderer" in node:
        v = node["reelItemRenderer"]
        if v.get("videoId"):
            yield item(v["videoId"], text(v.get("headline")), "",
                       text(v.get("viewCountText")), "", True)
    elif "lockupViewModel" in node:
        v = node["lockupViewModel"]
        if v.get("contentType") == "LOCKUP_CONTENT_TYPE_VIDEO" and v.get("contentId"):
            meta = find(v, "lockupMetadataViewModel") or {}
            yield item(v["contentId"], text(meta.get("title")), "", "", "", False)
    else:
        for child in node.values():
            yield from walk(child)


def item(vid, title, channel, views, published, is_short):
    path = f"shorts/{vid}" if is_short else f"watch?v={vid}"
    return {"id": vid, "title": title, "channel": channel, "views": views,
            "published": published, "type": "short" if is_short else "video",
            "url": f"https://www.youtube.com/{path}"}


def search_web(query, kind, lang):
    params = {"search_query": query, "hl": lang}
    if FILTERS[kind]:
        params["sp"] = FILTERS[kind]
    page = fetch("https://www.youtube.com/results?" + urllib.parse.urlencode(params),
                 {"Accept-Language": lang, "Cookie": "SOCS=CAI"})
    m = re.search(r"ytInitialData\s*=\s*", page)
    if not m:
        raise SearchError("YouTube sent a page with no results data (bot check or changed layout)")
    try:
        data, _ = json.JSONDecoder().raw_decode(page, m.end())
    except ValueError as e:
        raise SearchError(f"could not read YouTube's results data: {e}")
    if find(data, "twoColumnSearchResultsRenderer") is None:
        raise SearchError("YouTube's results page has an unknown layout")
    return list(walk(data))


def search_api(query, kind, lang):
    params = {"part": "snippet", "type": "video", "maxResults": 50, "q": query,
              "relevanceLanguage": lang}
    if kind == "short":
        params["videoDuration"] = "short"  # under 4 minutes; the API has no Shorts filter
    key = os.environ.get("YOUTUBE_API_KEY")
    data = json.loads(fetch("https://www.googleapis.com/youtube/v3/search?"
                            + urllib.parse.urlencode(params),
                            {"X-Goog-Api-Key": key} if key else {}))
    return [item(i["id"]["videoId"], html.unescape(i["snippet"]["title"]),
                 i["snippet"]["channelTitle"], "", i["snippet"]["publishedAt"][:10], False)
            for i in data.get("items", [])]


def words(s):
    found = re.findall(r"\w+", re.sub(r"['’]", "", s.lower()))
    kept = [w for w in found if w not in STOP] or found
    return {stem(w) for w in kept}


def stem(w):
    for end in ("ing", "ed", "es", "s"):
        if w.endswith(end) and len(w) - len(end) >= 3:
            w = w[:-len(end)]
            break
    if len(w) > 3 and w[-1] == w[-2]:
        w = w[:-1]
    return w[:-1] if len(w) > 3 and w.endswith("e") else w


def score(wording, title):
    """Share of the wording's key words that appear in the title, 0 to 100."""
    want = words(wording)
    return round(100 * len(want & words(title)) / len(want)) if want else 0


def view_count(views):
    """'1.3K views' -> 1300. Unknown counts as 0."""
    m = re.match(r"([\d.,]+)\s*([KMB]?)\b", views)
    if not m:
        return 0
    if m[2]:
        return float(m[1].replace(",", "")) * {"K": 1e3, "M": 1e6, "B": 1e9}[m[2]]
    return int(re.sub(r"\D", "", m[1]) or 0)


def check(idea, also, args):
    search = search_api if args.api else search_web
    kinds = ("all", "short") if args.api else ("all", "video", "short")
    wordings = [idea, *also]
    found = {}
    jobs = [(wording, kind) for wording in wordings for kind in kinds]
    with ThreadPoolExecutor(max_workers=3) as pool:
        pages = list(pool.map(lambda job: search(*job, args.lang), jobs))
    for r in (r for page in pages for r in page):
        old = found.get(r["id"])
        if old is None or (r["channel"] and not old["channel"]):
            if old and old["type"] == "short":
                r.update(type="short", url=old["url"])
            found[r["id"]] = r
    if not found:
        raise SearchError("YouTube returned zero results, which is unusual; not a proof of a new idea")
    for r in found.values():
        r["match"] = max(score(w, r["title"]) for w in wordings)
    ranked = sorted(found.values(), key=lambda r: (-r["match"], -view_count(r["views"])))
    best = ranked[0]["match"]
    verdict = "TAKEN" if best >= 80 else "SIMILAR" if best >= 50 else "NO CLOSE TITLE"
    return {"idea": idea, "wordings": wordings, "verdict": verdict, "best_match": best,
            "checked": len(ranked), "close": sum(r["match"] >= 50 for r in ranked),
            "results": ranked[:args.top]}


def show(r):
    if "error" in r:
        print(f"\n[SEARCH FAILED] {r['idea']}\n  {r['error']}")
        return
    print(f"\n[{r['verdict']}] {r['idea']}")
    print(f"  {r['checked']} results checked, {r['close']} with a close title")
    for v in r["results"]:
        info = " | ".join(x for x in (v["type"], v["views"], v["published"], v["channel"]) if x)
        print(f"  {v['match']:3d}%  {v['title']}\n        {info}\n        {v['url']}")


def main():
    p = argparse.ArgumentParser(description=__doc__,
                                formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("ideas", nargs="*")
    p.add_argument("--also", action="append", default=[], metavar="WORDING")
    p.add_argument("--file", help="text file, one idea per line")
    p.add_argument("--top", type=int, default=10, help="results to show per idea (default 10)")
    p.add_argument("--lang", default="en")
    p.add_argument("--delay", type=float, default=1.0, help="seconds between ideas")
    p.add_argument("--api", action="store_true", help="use the official YouTube Data API")
    p.add_argument("--json", action="store_true")
    args = p.parse_args()
    ideas = list(args.ideas)
    if args.file:
        with open(args.file, encoding="utf-8") as f:
            ideas += [line.strip() for line in f if line.strip()]
    if not ideas:
        p.error("give at least one idea")
    if args.also and len(ideas) > 1:
        p.error("--also works with one idea at a time")
    out = []
    for n, idea in enumerate(ideas):
        if n:
            time.sleep(args.delay)
        try:
            out.append(check(idea, args.also, args))
        except SearchError as e:
            out.append({"idea": idea, "error": str(e)})
    if args.json:
        print(json.dumps(out, ensure_ascii=False, indent=2))
    else:
        for r in out:
            show(r)
    return 1 if any("error" in r for r in out) else 0


if __name__ == "__main__":
    sys.exit(main())
