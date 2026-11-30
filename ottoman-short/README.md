# Why the Ottoman Empire Fell — YouTube Short

Vertical 1080×1920 cartoon history short, ~70 s, with word-by-word captions.

Finished videos are in `out/`:
- `ottoman-empire-american-narrator.mp4`: deep US narrator (Piper "ryan")
- `ottoman-empire-british-professor.mp4`: British lecturer (Piper "alan")
- `ottoman-empire-documentary-voice.mp4`: clear US documentary voice (Piper "lessac")

## How it's made
1. `script.json`: narration (`say` = spoken text, `show` = caption text), split into scenes.
2. `tts.py`: makes the narration with offline Piper TTS and writes `build/<voice>/voice.wav` plus `timeline.json` (scene, phrase and word timings).
3. `scenes.html`: all artwork and animation, drawn as SVG in code. `render(t)` draws the frame at time t.
4. `render.js`: captures every frame with Playwright/Chromium, encodes with ffmpeg and adds the voice and a soft music bed.

```
pip install piper-tts
python3 tts.py <voice.onnx> american-narrator 1.0
node render.js american-narrator
```
Piper voice models: https://github.com/rhasspy/piper/releases (voice-*.tar.gz)
