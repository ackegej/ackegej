---
name: youtube-check
description: Search YouTube videos and Shorts to see whether an idea, caption or title already exists. Use whenever the user sends a video idea or caption, asks if something is already on YouTube, or asks for YouTube/Shorts ideas. Always check ideas with it BEFORE suggesting them.
---

Run `python3 ytcheck.py` from the repository root (no login needed).

## The user sends an idea or caption
1. Write 2-4 other wordings a creator might use as a title for the same idea.
   Vary the key words, do not only reorder them.
2. Run `python3 ytcheck.py "<caption>" --also "<wording 2>" --also "<wording 3>" --top 20`
3. Read the titles yourself. The script's verdict only counts shared words: it misses
   the same idea in different words, and flags unrelated videos that share words.
4. Answer: TAKEN, SIMILAR EXISTS or NOT FOUND, with the closest links and view counts.
   If taken, offer 2-3 twists, and check those too before offering them.

## The user asks for ideas
1. Draft more ideas than asked for (about 3 times as many).
2. Check each one as above. Drop the taken ones.
3. Send only the survivors, each with its closest existing video as evidence.
   If too few survive, draft and check more, or say so. Never pad with unchecked ideas.

## Honesty
- `SEARCH FAILED` means unknown, never "available". Say the check did not run.
- YouTube search cannot prove that something does not exist. Say "not found in N
  results", not "nobody has done this". Tiny, new or untitled videos can be missed.
- Many small videos on an idea is different from one viral one. Report the views.
- If youtube.com is blocked, the environment must allow `www.youtube.com`. Or use
  `--api` with a YouTube Data API key.
