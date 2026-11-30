"""Synthesize music bed + sound effects aligned to build/timeline.json -> build/fx.wav (48k stereo)"""
import json, math, os, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
H = os.path.dirname(os.path.abspath(__file__)); B = os.path.join(H, "build")
TL = json.load(open(os.path.join(B, "timeline.json")))
SR = 48000; D = TL["duration"]; N = int(D * SR) + SR
L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(7)
def rnd(i): x = math.sin(i * 127.1 + 311.7) * 43758.5453; return x - math.floor(x)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def bp(x, a, b, o=2): return sosfilt(butter(o, [a, b], 'band', fs=SR, output='sos'), x)
def env(n, a, r): e = np.ones(n); na = max(1, int(a * SR)); e[:na] = np.linspace(0, 1, na); e *= np.exp(-np.arange(n) / (r * SR)); return e
def add(sig, t, g=1.0, pan=0.0):
    i = int(t * SR)
    if i < 0: sig = sig[-i:]; i = 0
    n = min(len(sig), N - i)
    if n <= 0: return
    L[i:i + n] += sig[:n] * g * (1 - max(0, pan)); R[i:i + n] += sig[:n] * g * (1 + min(0, pan))
def tt(d): return np.arange(int(d * SR)) / SR
def noise(d): return rng.standard_normal(int(d * SR))
# ---- sound designs
def whoosh(d=.55, up=True):
    n = noise(d); x = tt(d); f = np.linspace(300, 4000, len(x)) if up else np.linspace(4000, 300, len(x))
    out = np.zeros_like(n); win = 2048
    for s in range(0, len(n), win):
        fc = f[min(s, len(f) - 1)]; out[s:s + win] = bp(n[s:s + win], fc * .6, min(fc * 1.6, 20000))
    return out * np.sin(np.pi * x / d) ** 2 * .5
def boom(d=2.2, f0=55):
    x = tt(d); s = np.sin(2 * np.pi * (f0 * x - 18 * x * x)) * env(len(x), .005, .55)
    s += lp(noise(d), 400) * env(len(x), .002, .18) * .8
    return s * .9
def riser(d=1.4):
    x = tt(d); n = noise(d); out = np.zeros_like(n); win = 2048
    for s in range(0, len(n), win): fc = 200 + 5000 * (s / len(n)) ** 2; out[s:s + win] = bp(n[s:s + win], fc * .7, fc * 1.3)
    tone = np.sin(2 * np.pi * (110 * x + 120 * x * x / d)) * .3
    return (out * .6 + tone) * (x / d) ** 2
def clang():
    d = 2.4; x = tt(d); s = np.zeros_like(x)
    for f, a, r in [(523, 1, .9), (1187, .7, .6), (1873, .5, .45), (2711, .35, .3), (3360, .25, .2), (241, .6, 1.1)]: s += a * np.sin(2 * np.pi * f * x) * np.exp(-x / r)
    return s * .35 + hp(noise(d), 2000) * env(len(x), .001, .03) * .5
def splash():
    d = 1.4; x = tt(d); return bp(noise(d), 300, 3500) * env(len(x), .02, .35) * .55
def slam():
    d = 1.2; x = tt(d); return (np.sin(2 * np.pi * 70 * x) * env(len(x), .002, .2) + lp(noise(d), 900) * env(len(x), .001, .08)) * .9
def tick(): d = .05; x = tt(d); return hp(noise(d), 3000) * env(len(x), .0005, .008) * .6
def chime(f=1760):
    d = 2.5; x = tt(d); return sum(np.sin(2 * np.pi * f * k * x) * np.exp(-x / (1.2 / k)) / k for k in (1, 2.01, 3.02)) * .18
def coin(i=0):
    d = .5; x = tt(d); f = 3200 + rnd(i) * 1500; return (np.sin(2 * np.pi * f * x) + .5 * np.sin(2 * np.pi * f * 1.48 * x)) * np.exp(-x / .09) * .22
def horn():
    d = 2.8; x = tt(d); f = 98 * (1 + .004 * np.sin(2 * np.pi * 5 * x)); ph = 2 * np.pi * np.cumsum(f) / SR
    s = sum(np.sin(k * ph) / k for k in range(1, 9)); e = np.clip(x / .15, 0, 1) * np.clip((d - x) / .5, 0, 1)
    return lp(s, 1400) * e * .35
def whistle():
    d = 1.3; x = tt(d); e = np.clip(x / .08, 0, 1) * np.clip((d - x) / .3, 0, 1)
    return (np.sin(2 * np.pi * 880 * x) + np.sin(2 * np.pi * 1108 * x) + .6 * np.sin(2 * np.pi * 1320 * x)) * e * .09 + bp(noise(d), 800, 2500) * e * .05
def chug(d):
    x = tt(d); rate = 3 + 4 * np.clip(x / d, 0, 1); ph = np.cumsum(rate) / SR
    puff = np.clip(np.sin(2 * np.pi * ph), 0, 1) ** 6
    return bp(noise(d), 150, 1600) * puff * .5
def pluck(f, d=1.6, bright=.5):
    n = int(SR / f); buf = rng.uniform(-1, 1, n); out = np.zeros(int(d * SR))
    for i in range(len(out)):
        out[i] = buf[i % n]; buf[i % n] = .996 * (bright * buf[i % n] + (1 - bright) * buf[(i + 1) % n])
    return out * .3
def clatter(d=1.9):
    out = np.zeros(int(d * SR)); t = 0; i = 0
    while t < d - .05:
        c = hp(noise(.03), 1500) * env(int(.03 * SR), .0005, .006) * (1 - t / d) * .9
        j = int(t * SR); out[j:j + len(c)] += c[:len(out) - j]; t += .04 + (t / d) ** 1.5 * .25 + rnd(i) * .03; i += 1
    return out
def pop(): d = .25; x = tt(d); return np.sin(2 * np.pi * (600 * x + 900 * x * x)) * env(len(x), .002, .05) * .4
# ---- ambiences
def amb(d, kind):
    if kind == 'wind': n = lp(noise(d), 500); m = .6 + .4 * np.sin(2 * np.pi * .15 * tt(d)); return n * m * .1
    if kind == 'crowd': n = bp(noise(d), 300, 1200); m = .5 + .5 * np.abs(np.sin(2 * np.pi * 1.7 * tt(d))); return n * m * .07
    if kind == 'room': return lp(noise(d), 250) * .03
    if kind == 'fire': return (bp(noise(d), 500, 4000) * (rng.random(int(d * SR)) > .9985).astype(float).cumsum() % 2 * .0 + lp(noise(d), 800) * .03)
    if kind == 'waves': x = tt(d); return lp(noise(d), 700) * (.5 + .5 * np.sin(2 * np.pi * .12 * x) ** 2) * .14
    if kind == 'war': return lp(noise(d), 200) * .12
    return np.zeros(int(d * SR))
# ---- music: D minor i-VI-III-V pads + Hijaz plucks + pulse
def note(n): return 440 * 2 ** ((n - 69) / 12)
chords = [[50, 53, 57, 62], [46, 50, 53, 58], [41, 45, 48, 53], [45, 49, 52, 57]]
bar = 4.0; mus = np.zeros(N)
nb = int(D / bar) + 1
for b in range(nb):
    ch = chords[b % 4]; x = tt(bar + 1.5); s = np.zeros_like(x)
    for m in ch:
        for det in (-.12, .0, .11): f = note(m + 12) * 2 ** (det / 12); s += 2 * ((x * f) % 1) - 1
    s = lp(s, 900, 2) / 12; e = np.clip(x / 1.2, 0, 1) * np.clip((bar + 1.5 - x) / 1.5, 0, 1); s *= e
    sub = np.sin(2 * np.pi * note(ch[0] - 12) * x) * e * .25
    i = int(b * bar * SR); n = min(len(s), N - i); mus[i:i + n] += (s + sub)[:n]
# pulse (low heartbeat) every beat 75bpm
for k in range(int(D / .8)):
    tb = k * .8; x = tt(.4); hit = np.sin(2 * np.pi * (60 * x - 30 * x * x)) * np.exp(-x / .09) * (.35 if k % 2 == 0 else .2)
    i = int(tb * SR); n = min(len(hit), N - i); mus[i:i + n] += hit[:n]
hijaz = [62, 63, 66, 67, 69, 70, 72, 74]
for k in range(int(D / 1.0)):
    if rnd(k * 3) < .45: continue
    f = note(hijaz[int(rnd(k * 5) * 8)]); p = pluck(f, 1.4, .5)
    i = int((k * 1.0 + (.5 if rnd(k) > .5 else 0)) * SR); n = min(len(p), N - i); mus[i:i + n] += p[:n] * .5
# scene-based music dynamics
sc = {s["id"]: s for s in TL["scenes"]}
starts = [0] + [s["end"] for s in TL["scenes"][:-1]]
gain = np.ones(N) * .5
lo = int(sc["end"]["cues"]["lightsout"] * SR); gain[lo:] = np.linspace(.5, .3, N - lo)
mus *= gain
# ducking under voice
v, vsr = sf.read(os.path.join(B, "voice.wav"))
vi = np.interp(np.arange(N) / SR, np.arange(len(v)) / vsr, np.abs(v))
ve = lp(vi, 6, 1); ve = np.clip(ve / (ve.max() * .25), 0, 1)
mus *= 1 - .45 * ve
L += mus * .5; R += mus * .5
# ---- place effects
for i, s in enumerate(TL["scenes"]):
    st = starts[i]; C = s["cues"]; P = [p["start"] for p in s["phrases"]]
    if i > 0: add(whoosh(.6), st - .35, .55)
    if s["id"] == "vienna":
        a = amb(s["end"] - st, 'wind'); add(a, st, 1); add(amb(C["gone"] - st, 'crowd'), st, 1)
        add(boom(), C["hit"] - .05, .7); add(riser(1.2), C["riser"], .5); add(whoosh(.9, False), C["gone"] - .35, .6); add(boom(2.5, 45), C["gone"], .5)
        add(boom(3, 40), P[3] + .3, .35)
    if s["id"] == "cage":
        add(amb(s["end"] - st, 'room'), st, 1); add(slam(), C["door"], .9)
        tl0, tl1 = C["decades"], C["crown"] - .2; t = tl0
        while t < tl1: add(tick(), t, .5); t += .09
        add(boom(2, 70), C["crown"] - .3, .4); add(chime(1760), C["crown"] + .2, .8); add(chime(2637), C["crown"] + .35, .5)
        add(pop(), C["crown"] + 3.2, .6)
    if s["id"] == "janissary":
        add(amb(C["flip"] - st, 'fire'), st, 1); add(amb(C["flip"] - st, 'crowd'), st, .6)
        for k in range(8): add(coin(k), s["phrases"][0]["start"] + 3.9 + k * .35, .5, .3)
        add(clang(), C["flip"] + .02, .9); add(splash(), C["flip"] + .15, .9); add(boom(1.4, 70), C["flip"], .4)
        for k in range(4): add(slam() * .5, C["selim"] + .4 + k * .5, .35)
        add(boom(), C["overthrow"] + .45, .7); add(boom(1.5, 80), C["overthrow"] + .6, .5)
    if s["id"] == "money":
        add(chug(5.5), C["train"] - 1.2, .8); add(whistle(), C["train"] - .3, .7)
        for k in range(6): add(coin(k + 20), C["borrow1"] + .15 + k * .09, .6)
        for k in range(9): add(coin(k + 40), C["borrow2"] + .15 + k * .07, .6)
        add(boom(), C["bankrupt"] + .3, .7); add(whoosh(.5), C["taxes"], .5)
    if s["id"] == "nations":
        for c in ("greeks", "serbs", "bulgarians", "arabs"): add(whoosh(.35), C[c] - .1, .4); add(pop(), C[c] + .2, .5)
        add(whoosh(.6), C["sick"] - .3, .45)
    if s["id"] == "war":
        add(clatter(), st + .25, .9)
        add(boom(3, 40), C["war"] - .05, .7); add(amb(s["end"] - C["war"], 'war'), C["war"], 1)
        for k in range(10):
            bt = C["war"] - .3 + k * .55 + rnd(k) * .3
            add(boom(1.8, 50 + rnd(k * 3) * 30), bt, .35 + .2 * rnd(k), (rnd(k * 3) - .5) * .8)
        add(boom(), C["lost"] + .5, .7)
    if s["id"] == "end":
        add(amb(TL["duration"] - st, 'waves'), st, 1); add(horn(), C["horn"], .8)
        add(boom(3, 40), C["outro"] - .2, .35)
out = np.stack([L, R], 1)[: int(D * SR)]
out = out / max(1e-6, np.abs(out).max()) * .7
sf.write(os.path.join(B, "fx.wav"), out.astype(np.float32), SR)
print("fx ok", out.shape)
