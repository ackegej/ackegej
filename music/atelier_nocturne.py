"""Atelier Nocturne - an original minimal cinematic jazz instrumental, synthesized from scratch.

62 BPM, felt piano, slow string swells, soft pulsing low synth, wide reverb.
Run: python3 atelier_nocturne.py  -> atelier_nocturne.wav
"""
import wave
import numpy as np

SR = 44100
BPM = 62
BEAT = 60.0 / BPM
BAR = 4 * BEAT
rng = np.random.default_rng(7)


def mf(m):
    return 440.0 * 2 ** ((m - 69) / 12.0)


# Chords: (bass midi, voicing midis). Each lasts 2 bars. F minor, jazz colours.
CHORDS = [
    (41, [56, 60, 63, 67]),  # Fm9
    (37, [53, 56, 60, 63]),  # Dbmaj9
    (34, [56, 61, 63, 65]),  # Bbm11
    (36, [52, 56, 58, 61]),  # C7(b9,b13)
]
CYCLES = 4
END_BARS = 3
TOTAL_BARS = CYCLES * 8 + END_BARS
LENGTH = TOTAL_BARS * BAR + 6.0
N = int(LENGTH * SR)
L = np.zeros(N)
R = np.zeros(N)


def add(sig, start, pan, gain):
    i = int(start * SR)
    j = min(N, i + len(sig))
    sig = sig[: j - i] * gain
    L[i:j] += sig * np.cos((pan + 1) * np.pi / 4)
    R[i:j] += sig * np.sin((pan + 1) * np.pi / 4)


def felt_piano(m, vel=0.7, dur=6.0):
    f = mf(m)
    t = np.arange(int(dur * SR)) / SR
    out = np.zeros_like(t)
    B = 0.00035
    t60 = 7.0 * (220.0 / f) ** 0.45
    for n in range(1, 11):
        fn = f * n * np.sqrt(1 + B * n * n)
        if fn > 9000:
            break
        amp = (1.0 / n ** 1.3) * np.exp(-n * f / (1800 + 2200 * vel))
        dec = t60 / (1 + 0.35 * (n - 1))
        out += amp * np.sin(2 * np.pi * fn * t + rng.uniform(0, 6.28)) * np.exp(-6.9 * t / dec)
    # soft felt hammer thump
    thump = rng.standard_normal(len(t)) * np.exp(-t / 0.012)
    thump = np.convolve(thump, np.ones(40) / 40, mode="same") * 0.15
    out += thump
    att = np.minimum(1, t / 0.006)
    rel = np.ones_like(t)
    rel[-int(0.3 * SR):] = np.linspace(1, 0, int(0.3 * SR))
    return out * att * rel * vel


def string_pad(m, dur, peak_at=0.6):
    f = mf(m)
    t = np.arange(int(dur * SR)) / SR
    out = np.zeros_like(t)
    for d in (-0.07, 0.0, 0.065):  # detuned ensemble
        fv = f * 2 ** (d / 12)
        vib = 0.003 * np.sin(2 * np.pi * (4.8 + d * 5) * t + rng.uniform(0, 6.28))
        phase = 2 * np.pi * np.cumsum(fv * (1 + vib)) / SR
        for n in range(1, 13):
            if fv * n > 7000:
                break
            out += (1.0 / n) * np.exp(-n * f / 1400) * np.sin(n * phase + rng.uniform(0, 6.28))
    x = t / dur
    env = np.where(x < peak_at, np.sin(0.5 * np.pi * x / peak_at) ** 2,
                   np.clip(np.cos(0.5 * np.pi * (x - peak_at) / (1 - peak_at)), 0, 1) ** 1.5)
    return out * env / 3


def low_pulse(m, dur):
    f = mf(m)
    t = np.arange(int(dur * SR)) / SR
    tone = np.sin(2 * np.pi * f * t) + 0.25 * np.sin(4 * np.pi * f * t) + 0.5 * np.sin(np.pi * f * t)
    step = BEAT / 2
    ph = (t % step) / step
    env = np.minimum(1, ph / 0.08) * np.exp(-ph * 3.5)
    fade = np.minimum(1, np.minimum(t / 0.5, (dur - t) / 0.5))
    return tone * env * fade


# Melody fragments (midi, beat offset within 2-bar chord, velocity) - original, sparse
MELODIES = [
    [(72, 0.5, .55), (75, 2.0, .5), (79, 5.0, .45)],
    [(77, 1.0, .5), (75, 3.5, .45), (72, 6.0, .4)],
    [(80, 0.5, .5), (77, 2.5, .45), (75, 4.0, .45), (73, 6.5, .4)],
    [(71, 1.0, .5), (73, 3.0, .45), (68, 5.5, .4)],
]

for c in range(CYCLES):
    for k, (bass, voicing) in enumerate(CHORDS):
        start = (c * 8 + k * 2) * BAR
        # rolled chord, felt piano
        dyn = [0.45, 0.55, 0.65, 0.5][c]
        for i, m in enumerate([bass + 12] + voicing):
            add(felt_piano(m, dyn * 0.9), start + i * 0.035, (m - 60) / 40, 0.22)
        add(felt_piano(bass, dyn * 0.8, 7.0), start, -0.1, 0.25)
        for m in voicing[1:3]:
            add(felt_piano(m, dyn * 0.6), start + BAR + 2 * BEAT, (m - 60) / 40, 0.15)
        # melody from cycle 2
        if c >= 1:
            for m, off, v in MELODIES[k]:
                mm = m + (12 if c == 2 and off > 3 else 0)
                add(felt_piano(mm, v), start + off * BEAT, 0.15, 0.3)
        # strings from cycle 2, full in cycle 3
        if c >= 1:
            sg = [0, 0.05, 0.09, 0.06][c]
            for i, m in enumerate(voicing + [voicing[-1] + 12] + ([bass + 12] if c >= 2 else [])):
                add(string_pad(m, 2 * BAR + 1.5), start - 0.5, (-0.7, 0.7)[i % 2], sg)
        # low pulse from cycle 2 (bar 12 onward)
        if c >= 1 and not (c == 1 and k < 2):
            add(low_pulse(bass, 2 * BAR), start, 0.0, [0, .1, .14, .09][c])

# Ending: Fm(maj9) held
end = CYCLES * 8 * BAR
for i, m in enumerate([29, 41, 56, 60, 64, 67, 72]):
    add(felt_piano(m, 0.45, 9.0), end + i * 0.12, (m - 60) / 40, 0.22)
for i, m in enumerate([56, 60, 64, 67, 72]):
    add(string_pad(m, END_BARS * BAR + 2, 0.35), end - 0.3, (-0.7, 0.7)[i % 2], 0.06)

# Stereo hall reverb: FFT convolution with decaying, filtered noise
ir_len = int(4.5 * SR)
ti = np.arange(ir_len) / SR
def ir():
    n = rng.standard_normal(ir_len) * np.exp(-6.9 * ti / 4.2)
    n = np.convolve(n, np.ones(6) / 6, mode="same")
    n[: int(0.02 * SR)] = 0
    return n / np.sqrt(np.sum(n ** 2))
nfft = 1 << int(np.ceil(np.log2(N + ir_len)))
def conv(x, h):
    return np.fft.irfft(np.fft.rfft(x, nfft) * np.fft.rfft(h, nfft), nfft)[:N]
wetL, wetR = conv(L, ir()), conv(R, ir())
outL = L * 0.75 + wetL * 0.55
outR = R * 0.75 + wetR * 0.55

mix = np.stack([outL, outR], 1)
mix /= np.max(np.abs(mix))
mix = np.tanh(mix * 1.3) / np.tanh(1.3) * 0.89
fade = int(3 * SR)
mix[-fade:] *= np.linspace(1, 0, fade)[:, None]
pcm = (mix * 32767).astype(np.int16)
with wave.open("atelier_nocturne.wav", "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(pcm.tobytes())
print(f"Wrote atelier_nocturne.wav ({LENGTH:.0f}s)")
