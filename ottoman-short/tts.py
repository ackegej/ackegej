"""Generate narration WAV + timeline JSON for one Piper voice.
usage: python3 tts.py <model.onnx> <name> [length_scale] [speaker]"""
import json, subprocess, sys, wave, os, re
model, name = sys.argv[1], sys.argv[2]
ls = sys.argv[3] if len(sys.argv) > 3 else "1.0"
spk = sys.argv[4] if len(sys.argv) > 4 else None
here = os.path.dirname(os.path.abspath(__file__))
S = json.load(open(os.path.join(here, "script.json")))
bd = os.path.join(here, "build", name); os.makedirs(bd, exist_ok=True)
RATE = None; pcm = bytearray(); t = 0.6  # lead-in silence
def silence(sec): return b"\x00\x00" * int(RATE * sec)
timeline = {"scenes": []}
first = True
for si, sc in enumerate(S["scenes"]):
    scene = {"id": sc["id"], "start": t, "phrases": []}
    for pi, ph in enumerate(sc["phrases"]):
        f = os.path.join(bd, f"{si}_{pi}.wav")
        cmd = [sys.executable, "-m", "piper", "-m", model, "-f", f, "--length-scale", ls, "--sentence-silence", "0.25"]
        if spk: cmd += ["-s", spk]
        subprocess.run(cmd, input=ph["say"].encode(), check=True, capture_output=True)
        w = wave.open(f); RATE = RATE or w.getframerate(); data = w.readframes(w.getnframes()); w.close()
        if first: pcm += silence(0.6); first = False
        dur = len(data) / 2 / RATE
        words = ph["show"].split()
        # weight words by length (+ extra after punctuation) to estimate timing
        wts = [len(re.sub(r"\W", "", x)) + 2 + (3 if re.search(r"[,.:?!]$", x) else 0) for x in words]
        tot = sum(wts); acc = 0; ws = []
        for x, wt in zip(words, wts):
            ws.append({"w": x, "s": round(t + dur * acc / tot, 3)}); acc += wt
        scene["phrases"].append({"start": t, "end": t + dur, "words": ws})
        pcm += data; t += dur
        gap = 0.75 if pi == len(sc["phrases"]) - 1 else 0.35
        pcm += silence(gap); t += gap
    scene["end"] = t
    timeline["scenes"].append(scene)
pcm += silence(1.0); t += 1.0
timeline["duration"] = t
out = wave.open(os.path.join(bd, "voice.wav"), "wb"); out.setnchannels(1); out.setsampwidth(2); out.setframerate(RATE); out.writeframes(bytes(pcm)); out.close()
json.dump(timeline, open(os.path.join(bd, "timeline.json"), "w"), indent=1)
print(name, "duration", round(t, 2))
