# "How to Invent X" Series: Template + Prompts

Based on a frame-by-frame breakdown of "How to Invent a Dam".
**Step A** is a one-time setup that teaches your Ubuntu Claude Code the new style.
**Step B** is the prompt you fill in for every video.
**Step C** is an example script you can record right away.

---

## What the dam video does (the visual recipe)
| Element | In the dam video | Your version (small changes so it's yours) |
|---|---|---|
| **World** | A small tabletop diorama of terrain (grass, gravel, a stream) seen from a high 3/4 angle. Top and bottom of the frame are blurred like a miniature (tilt-shift) | Same diorama idea, but **slightly warmer late-afternoon light** and **your teal/blue sky** |
| **Building step by step** | Objects **drop in from above** with a soft bounce and shadow (rocks, wall, channel), one per spoken step | Same, plus a **thin white "ghost" outline** that appears 0.3 s before each new part lands |
| **Water** | Water rises behind the wall, leaks through gaps, overflows as a small waterfall, then flows into a side channel | Same behavior, faked with animated water planes and foam (no real fluid simulation needed) |
| **Cutaway / cross-section** | Camera moves to a side view: brown soil underground, a translucent teal water block, **pressure arrows** that get longer with depth | Same, plus a **faint blueprint grid** on the cut surface (your signature) |
| **Failure** | The wall turns **red**, red crack marks appear | Same red, with a **small camera shake** |
| **The fix** | A **translucent ghost shape** of the better design appears, then fills with solid material (concrete) | Ghost in **your cyan #3FF5E6**, filling with the real material |
| **Mechanism close-up** | Gate valve on the dam opens, water shoots out, water wheel spins | Same: macro of the working part, glossy metal |
| **Ending** | Camera pulls back to a village at dusk, windows light up | Same idea, ending on **your signature line: "You just invented ___."** |
| **Camera** | **No hard cuts.** One continuous camera glides between views | Same. This is the most important part of the look |
| **Captions** | **One word at a time**, bold rounded white, black outline, about 65% down the frame. Key words are colored: **red** = problem ("crack"), **gold** = solution ("concrete", "light"), **cyan** = science ("deeper") | Same rules, but **Poppins ExtraBold** from your kit and your own exact colors (below) |

---

## STEP A: one-time setup prompt (paste into Claude Code once)

```
Create a new reusable template/skill named "how-it-works" (same way as realistic-shorts), for a series of 9:16 shorts called "How to Invent X". Save all style rules below so I can start future prompts with /how-it-works.

LOOK
- A small tabletop diorama world seen from a high 3/4 angle (about 35-50° down), like a miniature model. Tilt-shift depth of field: top and bottom of the frame softly blurred, the action area sharp.
- Stylized semi-realistic materials (not glossy product renders): grass, gravel, soil, rock, wood, stone, concrete, water. Matte surfaces, soft ambient occlusion, gentle contact shadows. Metal parts (valves, gears, wheels) may be glossy with an environment map.
- Lighting: warm late-afternoon sun, soft long shadows, teal/blue sky gradient. Final grade: slightly lifted contrast, +10% saturation, warm highlights, cool shadows. ACES tone mapping.
- Water: translucent teal (#3FB8C8-ish) with animated ripples and white foam where it hits objects; water levels rise and fall smoothly; leaks through gaps, overflows as small waterfalls. Fake it with animated planes, scrolling normal maps and foam particles (no fluid simulation).

BUILDING STEPS
- Every new part appears on its spoken word: a thin white ghost outline appears 0.3 s before, then the part drops in from above with a soft ease-out bounce (0.4 s), a small dust puff and a soft thud.
- Parts can also grow, slide or rotate into place. Nothing pops in without motion.

CUTAWAY VIEW (for invisible forces)
- The camera glides to a side view; the world is cut like a cross-section: soil in warm brown layers below ground, objects cut cleanly, a faint blueprint grid (thin white lines, 10% opacity) on the cut surface.
- Force arrows: light cyan (#9FF3FF) arrows with soft glow; their length shows the strength (e.g., longer with depth for water pressure). Arrows grow in on the word that mentions the force.
- Flow arrows: dashed cyan lines moving along the flow direction.

FAILURE AND FIX
- Failure: the failing part flashes and turns red (#FF3B4A), red zig-zag crack marks appear, 0.3 s camera shake, short crack sound.
- Fix: a translucent cyan ghost (#3FF5E6, 35% opacity) of the better design appears, then fills from bottom to top with the real material.

CAMERA
- NO hard cuts. One continuous camera that glides (smooth ease-in-out, 0.8-1.5 s moves) between the diorama view, the cutaway view and the macro close-ups. Always slowly drifting or pushing in, tiny handheld micro-shake. Never static.
- Macro close-ups (50-85 mm feel, strong depth of field) for mechanisms: valves, gears, latches, wheels.
- Ending: slow pull-back to a wide shot at dusk, small house windows light up warmly.

CAPTIONS (different from realistic-shorts)
- ONE word at a time, appearing exactly on its start time and staying until the next word.
- Poppins ExtraBold (kit/fonts), white, 7% of frame height, thick black outline (8 px) + soft shadow, centered, baseline at 66% of frame height, sentence case as spoken.
- Keyword colors, max 1-2 colored words per sentence: problem words red #FF3B4A (crack, leaks, breaks, falls), solution words gold #FFC83D (concrete, steel, gate, invented), science words cyan #3FF5E6 (pressure, deeper, gravity, heat).
- Captions never cover the action area.

PEOPLE
- Usually none. If needed: tiny distant figures, from behind, no faces.

SOUND
- Real files only (Mixkit, as in my playbook). Soft thud per dropped part, water ambience under water scenes, crack sound on failures, soft whoosh on big camera moves only, a short "ta-da" chime on the final line. Calm curious music 16 dB under the voice, ducked 4 dB while speaking. Final loudnorm -14 LUFS / -1.5 dBTP.

EXPORT
- 1080x1920, 30 fps, copy to /mnt/d/Shorts/.

Build one 5-second test scene (stream + 3 rocks dropping in + one cutaway with pressure arrows + a red crack + a cyan ghost fix) with one-word captions, render it, show me 4 stills, and fix anything that looks flat or cartoonish before saving the template.
```

---

## STEP B: per-video prompt (fill in the blanks)

```
/how-it-works

Make a ~__ second 9:16 short: "How to Invent ___". Use the how-it-works template exactly.

FACT CHECK FIRST: verify every claim in the script with 2 sources. STOP and tell me if anything is wrong or unsupported. Do not start building until I confirm.

VOICE: Do NOT generate any voice. Use /mnt/d/Downloads/vo-___.wav as is (do not change speed or pitch), copy it to audio/vo.wav (mono 44.1 kHz), get word timings with kit/words.py, sync every caption, step and sound to it. Add 1.0 s of silence at the end.

SCRIPT (exact words of the voice):
<paste script, numbers as digits>

KEYWORD COLORS: red = <words>; gold = <words>; cyan = <words>

STEPS (each lands on its word):
1. "<words>": <what appears / happens in the diorama>
2. "<words>": ...
(cutaway at "<word>", failure at "<word>", fix at "<word>", ending at "You just invented")

WORKFLOW: fact-check → STOP for my OK → sounds → timings (tell me duration) → one still per step + 2 caption stills (max 2 fix rounds) → render 1080x1920 30 fps as ___-story.mp4 → copy to /mnt/d/Shorts/.
```

---

## STEP C: example script ready to record, "How to Invent the Water Tower" (~35 s)
It's mechanism-only, with no dates, names or numbers, so little can be wrong. Still do the 30-second YouTube check first.

**Voice (VoiceStudio, numbers as words):**
```
You want water in every house in your town.
So you put a big tank next to the houses.
But the water just sits there... it won't climb into the pipes.
So you lift the tank onto a tall tower.
Now gravity pushes the water down, and into every pipe.
The higher the tank... the harder it pushes.
But in the morning, everyone opens their taps at once.
So you pump water up at night, when nobody's using it...
and let gravity deliver it all day.
You just invented the water tower.
```

**Steps for the prompt:**
1. "You want water in every house": diorama of a small village of 6 houses on a hill, a river below.
2. "a big tank next to the houses": a wooden tank drops in next to the houses, filled with water.
3. "it won't climb into the pipes": cutaway: pipes under the ground, water stops at the bottom; the word "climb" in red.
4. "lift the tank onto a tall tower": a steel tower rises out of the ground lifting the tank (ghost outline first).
5. "gravity pushes the water down": cutaway: cyan arrows push down through the pipes; water reaches every house.
6. "The higher the tank, the harder it pushes": the tower grows taller, the arrows get longer.
7. "everyone opens their taps at once": morning light, all houses' taps open, the tank level drops fast (level turns red).
8. "pump water up at night": dusk to night transition, a small pump house with a glowing light; dashed cyan flow arrows up into the tank, which fills.
9. "let gravity deliver it all day": day returns, arrows flow down to the houses.
10. "You just invented the water tower": pull back to a wide shot at dusk, windows light up.

Keyword colors: red = climb, once · gold = tower, invented · cyan = gravity, harder
