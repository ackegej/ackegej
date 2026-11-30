"""TTS (Kokoro) + forced alignment (PocketSphinx) -> build/voice.wav + build/timeline.json"""
import json, os, re, sys, numpy as np, soundfile as sf, scipy.signal as ss
from kokoro_onnx import Kokoro
from pocketsphinx import Decoder
H = os.path.dirname(os.path.abspath(__file__)); B = os.path.join(H, "build"); os.makedirs(B, exist_ok=True)
MD = sys.argv[1]  # dir with kokoro-v1.0.onnx + voices-v1.0.bin
S = json.load(open(os.path.join(H, "script.json")))
k = Kokoro(os.path.join(MD, "kokoro-v1.0.onnx"), os.path.join(MD, "voices-v1.0.bin"))
EXTRA = {"seleem": "S EH L IY M", "janissaries": "JH AE N IH S EH R IY Z"}
SR = 24000

def trim(a, thr=0.008):
    idx = np.where(np.abs(a) > thr)[0]
    return a[max(0, idx[0] - 240): idx[-1] + 480] if len(idx) else a

def tokens(phrase):
    """display tokens -> list of (display, [say words])"""
    out = []
    for tok in phrase.split():
        core = re.sub(r"^[\"(]+|[\"),.:;?!]+$", "", tok)
        say = S["say"].get(core, core)
        words = [w for w in re.split(r"[\s\-]+", re.sub(r"[^A-Za-z' \-]", " ", say).lower()) if w]
        out.append((tok, words))
    return out

def align(audio, words):
    d = Decoder(samprate=16000, bestpath=False, loglevel="FATAL")
    for w, ph in EXTRA.items():
        if d.lookup_word(w) is None: d.add_word(w, ph, True)
    for w in words:
        if d.lookup_word(w) is None: raise SystemExit(f"OOV word: {w}")
    d.set_align_text(" ".join(words))
    a16 = ss.resample_poly(audio, 2, 3)
    d.start_utt(); d.process_raw((np.clip(a16, -1, 1) * 32767).astype(np.int16).tobytes(), full_utt=True); d.end_utt()
    segs = [(re.sub(r"\(\d+\)$", "", s.word), s.start_frame / 100, s.end_frame / 100) for s in d.seg() if s.word not in ("<sil>", "<s>", "</s>", "[NOISE]")]
    assert [s[0] for s in segs] == words, (segs, words)
    return segs

pcm = [np.zeros(int(SR * 0.5))]; t = 0.5
TL = {"scenes": []}
for si, sc in enumerate(S["scenes"]):
    scene = {"id": sc["id"], "year": sc["year"], "start": t, "phrases": []}
    for pi, ph in enumerate(sc["phrases"]):
        toks = tokens(ph)
        say_text = " ".join(S["say"].get(re.sub(r"^[\"(]+|[\"),.:;?!]+$", "", tk), None) and tk.replace(re.sub(r"^[\"(]+|[\"),.:;?!]+$", "", tk), S["say"][re.sub(r"^[\"(]+|[\"),.:;?!]+$", "", tk)]) or tk for tk, _ in toks)
        a, sr = k.create(say_text, voice=S["voice"], speed=S["speed"], lang=S["lang"]); assert sr == SR
        a = trim(a)
        segs = align(a, [w for _, ws in toks for w in ws])
        words, i = [], 0
        for disp, ws in toks:
            s0, e0 = segs[i][1], segs[i + len(ws) - 1][2]; i += len(ws)
            words.append({"w": disp, "s": round(t + s0, 3), "e": round(t + e0, 3)})
        dur = len(a) / SR
        scene["phrases"].append({"start": round(t, 3), "end": round(t + dur, 3), "text": ph, "words": words})
        print(f"{t:6.2f} {ph}")
        pcm.append(a); t += dur
        gap = 0.28 if pi < len(sc["phrases"]) - 1 else 0.5
        if sc["id"] == "vienna" and pi == 3: gap = 0.8
        pcm.append(np.zeros(int(SR * gap))); t += gap
    scene["end"] = round(t, 3)
    cues = {}
    allw = [w for p in scene["phrases"] for w in p["words"]]
    for c in sc.get("cues", []):
        w = next(w for w in allw if re.sub(r"\W", "", w["w"]).lower() == c["word"].lower())
        cues[c["name"]] = round(w["s"] + c.get("offset", 0), 3)
    scene["cues"] = cues
    TL["scenes"].append(scene)
pcm.append(np.zeros(int(SR * 2.2))); t += 2.2
TL["duration"] = round(t, 3)
sf.write(os.path.join(B, "voice.wav"), np.concatenate(pcm).astype(np.float32), SR)
json.dump(TL, open(os.path.join(B, "timeline.json"), "w"), indent=1)
print("duration", round(t, 2))
