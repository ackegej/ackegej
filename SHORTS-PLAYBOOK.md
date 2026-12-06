# Shorts Playbook

## 1. Workflow checklist

1. **Pick a story.** Check the facts in 2 sources and search YouTube Shorts / TikTok to see whether it has already been done.
2. **Write the voice script.** 35–45 s, about 100–120 words, one sentence per line. Write numbers as words ("nineteen ninety-four").
3. **Make the voice in VoiceStudio:** Voice → Clone → your saved voice, Speed 0.9, Duration Auto, Voice refinement 16, For editing (24-bit).
   Paste this first line or put it in the Style field: `(speak slowly and calmly, like telling a story to a friend, with a clear pause after every sentence)`
   - If it times out: quit VoiceStudio from the tray, raise the CPU budget, or generate in parts.
4. **Send the WAV to Claude** to check the pace and get the word timings.
5. **Save the voice** as `D:\Downloads\vo-<name>.wav`.
6. **Start Claude Code.** In Ubuntu: `cd ~/videos` → `claude`. Inside Claude Code: `/clear` → `/model` (Opus) → `/ponytail off` → paste the prompt.
   - Paste the prompt into Claude Code (the `>` box), never into Ubuntu (`aca@niske:~$`).
7. **Approve permissions** with "Yes, and don't ask again". Check the caption test stills it shows you.
8. **Find the finished video** in `D:\Shorts\<name>.mp4`.

## 2. Prompt template (fill in the blanks)

```
/realistic-shorts

Make a ~__ second 9:16 short: "<TITLE>". Use the realistic-shorts template exactly (lighting, materials, grading, camera rules, export). Semi-realistic product-render look, strong depth of field, glossy reflections, rich natural colors, smooth eased camera moves, never a static camera.

RULES: no recognizable real faces (hands, silhouettes, from behind, blurred), no real logos or brands, no copyrighted characters.

FACT CHECK FIRST: verify <KEY FACTS> with sources. STOP and tell me if anything is wrong.

VOICE: Do NOT generate any voice. Use /mnt/d/Downloads/vo-<name>.wav as is, copy it to audio/vo.wav (mono 44.1 kHz), get word timings with kit/words.py, sync every caption, cut and sound to it. Add 1.0 s of silence at the end.

SCRIPT (exact words of the voice, for captions):
<PASTE SCRIPT, numbers as digits>

CAPTIONS: plain white Poppins SemiBold, sentence case, ONE line of 2-4 words, 5.5% of frame height (shrink long chunks to min 4.5%, never split into single words), baseline at 77% of frame height, thin 2px dark outline + soft drop shadow, no highlight or animation, appear on the first word's start time and stay until the next chunk. Render 3 caption test stills first.

LABELS: Poppins SemiBold, white with a soft glow, upper half of the frame, 0.15 s scale-in: <LABELS>.

SHOT PLAN (cut ~0.1 s before each word; use the timings Claude gives you):
1. <time> "<words>": <scene>
...

SOUND: real files only, never synthesize sounds. Download Mixkit SFX into audio/sfx/:
https://assets.mixkit.co/active_storage/sfx/ID/ID-preview.mp3 → IDs: <LIST + what each one is for>
Music: https://assets.mixkit.co/music/ID/ID.mp3 (<track>), 16 dB below the voice, ducked 4 dB while speaking.
One whoosh per cut (rotate between them). Every SFX lands on its word or action. SFX 8-12 dB below the voice, 10-30 ms fades, high-pass at 80 Hz, final loudnorm -14 LUFS / -1.5 dBTP.

WORKFLOW: fact-check → download sounds → timings → one still per shot + caption stills (max 2 fix rounds) → render 1080x1920 30 fps as <name>.mp4 → copy to /mnt/d/Shorts/.
```

## 3. SFX & music IDs (Mixkit, free for commercial use, no credit needed)

SFX URL: `https://assets.mixkit.co/active_storage/sfx/ID/ID-preview.mp3`
Music URL: `https://assets.mixkit.co/music/ID/ID.mp3`

| Category | IDs |
|---|---|
| Whoosh / transition | 166 fast small sweep · 175 short sweep · 1489 air woosh · 1490 fast whoosh · 1492 cinematic whoosh · 3115 fast swoosh |
| Space / sci-fi transitions | 169 futuristic pass-by · 167 long air swoosh · 2634 futuristic sweep · 2635 futuristic cinematic sweep |
| Impact | 772 quick zoom impact · 2299 short bass hit · 788 big cinematic impact · 2900 movie logo impact |
| Riser / suspense | 790 trailer riser · 786 suspense swell · 2669 short sci-fi swell · 577 tension drum roll · 494 slow heartbeat |
| Pop / UI | 2364 hard pop · 2356 dry pop · 2358 long pop · 3005 light pop · 2520 tech bleep · 913 sci-fi expand · 2519 notification bleep |
| Ding / positive | 951 positive notification · 2870 correct answer · 586 bell ding · 3108 crystal chime |
| Money | 2003 coins · 1993 clinking coins · 1939 coins handling · 1989 money bag drop · 2015 winning chimes |
| Paper / office | 1530 paper slide · 2380 paper movement · 1104 page turn · 2385 paper crinkle · 2370 pen signing · 2997 mouse click · 3122 computer calculations |
| Phone | 1350 office phone ring · 1357 old phone ring · 1352 dial tone |
| Scratch / stop | 2369 scribble scratch · 3194 pencil · 709 record scratch · 1088 tape rewind |
| Store / place | 113 shop door bell · 377 shopping ambience · 200 sliding metal door · 3117 machine movement |
| Crowd | 437 small ovation · 462 big cheer · 432 reporters and camera flashes |
| Magic / reveal | 2629 astral sweep · 2589 light energy · 2628 harp sweep · 1714 fast rocket whoosh |

**Music:** 480 Curiosity (playful) · 33 Motivating Mornings (upbeat) · 587 Discover (documentary) · 1167 Close Up · 184 Vastness (cinematic / space)
