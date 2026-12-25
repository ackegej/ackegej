# Make a YouTube Short story: "The Smell of Bread"

VOICE: /mnt/d/Downloads/smell-of-bread-FULL-TEXT.mp3 (57.2 s, already edited and mastered. Do NOT cut, stretch, speed up or re-normalize it.)
OUTPUT: /mnt/d/Shorts/smell-of-bread.mp4, 1080x1920, 30 fps, length = voice + 0.5 s (57.7 s, 1731 frames).

Keep the same characters, outlines, textures and captions as the seven-minutes and train-thief videos: CHARACTER-STYLE.md, kit/characters/CAST.md, QUALITY-LOOK.md (FAST RENDER + CAPTIONS = Poppins Bold style).
NEW FOR THIS VIDEO: the lighting, colors and final filter must match my reference sheet /mnt/d/Downloads/look-reference.jpg. OPEN IT AND LOOK AT IT before you build anything. Copy ONLY its light, color, shadows, blur and contrast. Never copy its characters, buildings, signs or story.

If anything below conflicts with the approved settings saved in the local .md files, the local files win, EXCEPT for lighting, color and the final filter: there this file wins, because it replaces the old GRADE.md filter. Tell me about any conflict in one line.

FIRST, CHECK: the voice file, look-reference.jpg, grade.py (/mnt/d/Downloads/grade.py, copy it to ~/videos/kit/grade.py) and the three .md files above exist, and list what kit/sets/ and kit/characters/ already hold. If any of them is missing, stop and tell me. Do not invent a replacement look.

## STORY IN ONE LINE
Light and sound cannot guide a lost boat home through the fog, but the smell of bread can. Gus knows, because Rosa's bread once saved him.

## VOICE TEXT
(Exact word timing with kit/words.py. The times in the shot list were measured from this file. If words.py differs by more than 0.1 s, trust words.py.)

Eleven fishermen were lost at sea… so the baker started baking bread. Everyone thought Gus had lost his mind. The fog was so thick, it swallowed the lighthouse. The church bell seemed to ring from everywhere. And one wrong turn… meant the rocks. The whole town stood at the harbor, helpless. But Gus lit every oven… and opened every window. "Who's going to eat all this?" asked Pip. Gus checked the wind. "It's not for eating." Out at sea, Bruno couldn't see his own hands. Then… he stopped the boat. He smelled something. Bread. He turned left. The smell faded. He turned right. It got stronger. So he stopped looking for the light… and followed the bread. Just before sunrise, a boat slid out of the fog. Eight. Nine. Ten… Eleven. Pip had only one question. "How did you know it would work?" Gus looked at the old photo of his wife, Rosa. "Because one night, long ago, the man lost in that fog… was me." "And the girl baking bread that night… was Rosa."

## CAST (reuse, do not redesign)
- GUS, old: the hero. Purple cardigan, white apron, grey flat cap.
- PIP: blue cap, yellow shirt with star.
- BRUNO: the boat's captain. Keep his orange hard hat and black mustache so viewers know him at once. Add an open yellow raincoat over his blue overalls.
- 10 FISHERMEN: new random people, NOT the usual crew. Built fast from the crew body: at least 6 different faces (beards, ages, eyebrows), raincoats in red, teal, mustard and navy, wool caps and rain hats. No character sheets needed. Bruno + 10 = exactly ELEVEN people in the boat, in every shot.
- TOWNSFOLK: 6-8 random villagers, different from each other, with shawls and lanterns.
- Nobody smokes: no pipes or cigarettes, and no prop that could look like one.
- YOUNG GUS: existing young version, dark hair, same grey flat cap, old navy fisherman jacket. The cap is how viewers recognize him.
- YOUNG ROSA: existing design (kit/characters/rosa.blend: dark brown bun, coral dress #F07C6C, small white collar, round earrings) plus a flour-dusted apron.

## SETS
REUSE: the bakery interior, village street, church tower, and the wedding photo prop of Gus and Rosa.
BUILD ONLY WHAT IS MISSING, save to kit/sets/:
1. harbor.blend: stone quay, wooden pier, mooring posts, rope, crates, street lamps, wet cobblestones. The bakery front faces the water, with 4 big windows that open.
2. fishing-boat.blend: one wooden boat for 11 people, painted green and cream, brass lantern on the bow, tiller, coiled rope, nets. No name on it.
3. sea-fog.blend: dark sea with slow swell, layered fog, jagged black rocks, a small striped lighthouse.
4. Bakery add-on: a wall of 4 brick ovens with glowing mouths, and cooling racks full of loaves.

## CONTINUITY (must be right in every shot)
- VILLAGE = screen LEFT, OPEN SEA = screen RIGHT, in all side and wide shots. The boat travels home right to left. The wind and the bread smell travel left to right. Behind-Bruno and front-facing shots are the exception.
- Turning LEFT makes the smell weaker, turning RIGHT makes it stronger. Never swap them.
- The wind is gentle and always from the village to the sea: steam, flags, Rosa's curtain and lantern flames all lean the same way.
- Night from shot 1 to 18. First light in 19 to 23. Shots 24 to 28 are a memory from long ago.
- No readable clock faces. No text on signs, boats or buildings.

## THE SMELL OF BREAD (the key visual)
A soft, thin ribbon of warm golden steam with a few tiny glowing flour specks. About 25-35% visible, slow and flowing, lit by the lanterns. It fades out naturally. Never a solid tube, never a cartoon hand, never neon. First seen leaving the bakery in shot 9.

## FAIR-PLAY CLUE (viewers will rewatch)
In the bakery, on the wall beside Rosa's photo, hangs an OLD NAVY FISHERMAN JACKET and a small brass boat lantern. Visible but slightly out of focus in shots 2, 10 and 11. Never commented on. In shots 25-26, young Gus wears that jacket and holds that lantern.

## LOOK: LIGHT, SHADOWS, REFLECTIONS, FILTERS
THE ONE RULE THAT MAKES THE REFERENCE LOOK GOOD: SHADOWS ARE COOL BLUE-PURPLE, LIGHTS ARE WARM.
I measured it. In the reference, shadows are blue and highlights are warm in the same picture. In our seven-minutes video both were yellow, so it looked like one flat tint. Never tint the whole picture with one color.

COLOR
- Night and sea: deep, rich royal blue to indigo, clearly colored, not grey. Fog is a lighter blue mist in front of it. Every shot still has one warm light: lantern, window or golden ribbon.
- Bakery: dark warm wood with purple-brown shadows and strong amber pools of light. Not everything orange: walls in deep teal-green or blue-grey, so the bread and fire stand out. Keep the reused bakery's layout and only recolor its walls.
- Sunrise: orange light low in the sky, purple-blue ground shadows, sky fading from orange to blue. No cream or white empty sky.
- Any daytime sky: saturated deep blue at the top, lighter blue at the horizon, a few clean white clouds.
- Characters are the most saturated things on screen, with clean, bright cream-white faces. Buildings and ground are calmer and DARKER than the faces.
- Only outlines are pure black. Whites never clip, except lamps, flames and the sun.

MEASURED TARGETS after the filter (red minus blue, 0-255 scale):
| look | shadows | mid tones | highlights | saturation | average brightness |
|---|---|---|---|---|---|
| day | -16 | -12 | +39 | 40% | 53% |
| golden | -9 | +24 | +91 | 45% | 45% |
| indoor | +10 | +20 | +52 | 54% | 30% |
| night | -64 | -72 | -43 | 70% | 20% |
These are directions, not exact goals: warm story lights may push night highlights above the table. Faces must stay easy to read.

LIGHT
- ONE clear key light per shot. Bakery: oven fire and lamps. Quay: window light. Sea: the lantern, plus soft moonlight through the fog. Morning: a low warm sun, 15-30 degrees, with long shadows.
- The fill light is BLUE (about #6F8CFF), so every shadow turns blue-purple in the render itself. The key light is warm (about #FFC98A). Do not use a warm fill.
- Heads have a soft shade toward a light lilac on the dark side, like a painted gradient. No hard 3D plastic shading.
- Light falls in POOLS: a bright area around the action, darker corners and foreground.
- A rim light behind every character, so heads separate from the fog and from dark walls. Faces are the brightest thing after the lamps.

SHADOWS
- One LARGE, clearly visible blue-purple shadow shape in every wide shot (a roof, boat, post or person across the ground). This is a key part of the reference.
- Soft edges, contact shadows and ambient occlusion ON. Feet, loaves, crates, ropes and the boat all touch the ground or water. Nothing floats.
- Oven fire makes the shadows on the walls move gently.

REFLECTIONS
- Screen Space Reflections ON for water, wet stone, window glass and brass. They only reflect what is inside the frame, so for lamps outside the frame add a soft painted light streak on the water or stone.
- Wet cobblestones: soft vertical streaks of window and lamp light. Sea: a broken warm streak under the lantern. Soft and painterly, never a mirror.
- Characters and clothes stay matte. No plastic shine.

TEXTURES (never flat, never plastic)
- NO Voronoi "cracked stone" pattern anywhere. Hand-painted look with soft color variation of about 8%.
- Painted rounded cobblestones with moss between them, plaster walls with soft stains, wood with visible grain and dark plank gaps, rope with twist detail, bread with a golden crust, flour marks and score lines.

SET DRESSING (no empty places)
- Quay: barrels, crates, nets, buoys, rope coils, flower boxes, a bench, a cat on a windowsill. Bakery: flour sacks, rolling pins, baskets, copper pans, jars. Boat: nets, buckets, folded sail.

OUTLINES
- Inverted-hull (Solidify) outlines on characters AND key props: boat, lantern, loaves, ovens, windows. Thin on buildings. Same thickness as before, also in fog and dark shots.
- NO Freestyle. It made earlier frames take minutes.

FOG AND DEPTH
- 3-4 fog layers at different depths, drifting at different speeds: the mist pass plus soft transparent cards. NO full-scene volumetrics. Every lamp gets a soft halo.
- Bakery air: floating flour dust in the light, soft steam.
- The background is always softer, darker and simpler than the character. Far objects shift toward blue.
- Close-ups: strongly blurred background, light foreground blur (rope, loaves, window frame). Wides: mild blur. Faces always sharp.

FILTERS
- Use kit/grade.py INSTEAD of the GRADE.md filter for this video. Never both, or the picture turns yellow again.
- It makes one fixed filter per shot (no flicker): cool shadows, warm highlights, protected character colors, soft glow, light vignette, very fine grain. Do not add another glow, vignette or grain in the Blender compositor.
- Run it on the raw, UNGRADED PNG frames: `python grade.py FRAMES shots.json OUT`. Use `--test` for only the middle frame of each shot. It needs numpy (use kit/.venv) and prints before → after → target for every shot.
- If a shot looks wrong, first fix the lights in Blender. Only then change that shot's "strength" (0 to 1) in shots.json.
- Memory look (24-28): on top of its look below: softer, slightly faded, warm, a little extra film grain, like the Rosa flashbacks in the seven-minutes video.

Save this as ~/videos/smell-of-bread/shots.json (frame numbers match the shot list; update them if a cut moves):
```json
[
{"start": 1, "end": 60, "look": "night"},
{"start": 61, "end": 116, "look": "indoor"},
{"start": 117, "end": 181, "look": "night", "strength": 0.5},
{"start": 182, "end": 266, "look": "night"},
{"start": 267, "end": 333, "look": "night"},
{"start": 334, "end": 403, "look": "night"},
{"start": 404, "end": 477, "look": "night"},
{"start": 478, "end": 528, "look": "indoor"},
{"start": 529, "end": 568, "look": "night", "strength": 0.5},
{"start": 569, "end": 633, "look": "indoor"},
{"start": 634, "end": 706, "look": "indoor"},
{"start": 707, "end": 791, "look": "night"},
{"start": 792, "end": 841, "look": "night"},
{"start": 842, "end": 879, "look": "night"},
{"start": 880, "end": 907, "look": "night"},
{"start": 908, "end": 968, "look": "night"},
{"start": 969, "end": 1025, "look": "night"},
{"start": 1026, "end": 1113, "look": "night", "strength": 0.6},
{"start": 1114, "end": 1204, "look": "golden"},
{"start": 1205, "end": 1269, "look": "golden"},
{"start": 1270, "end": 1302, "look": "golden"},
{"start": 1303, "end": 1400, "look": "day", "strength": 0.5},
{"start": 1401, "end": 1481, "look": "day", "strength": 0.5},
{"start": 1482, "end": 1539, "look": "night", "strength": 0.5},
{"start": 1540, "end": 1591, "look": "night", "strength": 0.5},
{"start": 1592, "end": 1618, "look": "night", "strength": 0.5},
{"start": 1619, "end": 1681, "look": "night", "strength": 0.5},
{"start": 1682, "end": 1731, "look": "memory"}
]
```

## SHOTS (28, start and end in seconds)

HOOK
1. 0.00-2.01 "Eleven fishermen were lost at sea…" START IN MOTION, no fade in. A tiny boat with one lantern, a giant wall of fog rolling over it, black rocks in the foreground. Fast push-in. All 11 silhouettes readable.
2. 2.01-3.86 "so the baker started baking bread." HARD CUT from cold blue to hot orange: Gus slams dough on the table, a burst of flour toward camera, ovens glowing behind him. The clue is on the wall.
3. 3.86-6.04 "Everyone thought Gus had lost his mind." From outside through the bakery window: villagers in shawls stare in, look at each other, one shrugs. Gus works fast inside. Slow slide sideways, reflections on the glass.

THE PROBLEM
4. 6.04-8.85 "The fog was so thick, it swallowed the lighthouse." The beam sweeps, gets shorter and shorter, and is gone on "swallowed". Slow crane up.
5. 8.85-11.10 "The church bell seemed to ring from everywhere." The bell swings close to camera, then the boat: the fishermen all point in DIFFERENT directions. Whip-pan between the two.
6. 11.10-13.44 "And one wrong turn… meant the rocks." A rock comes out of the fog beside the hull, very close. A fisherman pushes it away with an oar. On "rocks", a wave bursts on it. Small camera shake.
7. 13.44-15.90 "The whole town stood at the harbor, helpless." Wide from behind the townsfolk with lanterns, facing a blank wall of fog. Long soft reflections on the wet stone. Slow pull-back.

THE STRANGE PLAN
8. 15.90-17.60 "But Gus lit every oven…" Quick rhythm: four ovens light up one after another, his face lit warmer each time. Fast track along the ovens.
9. 17.60-18.92 "and opened every window." From outside: windows swing open one by one, warm light and golden steam pour onto the quay. The ribbon appears for the first time.
10. 18.92-21.09 "Who's going to eat all this?" asked Pip. Tiny Pip between mountains of loaves, looking up. Low angle, slow tilt up the pile.
11. 21.09-23.54 Gus checked the wind. "It's not for eating." Gus holds a pinch of flour out of the window and lets go: it drifts toward the sea. He watches it, calm and serious. On "not for eating", push in on his eyes.

AT SEA
12. 23.54-26.38 "Out at sea, Bruno couldn't see his own hands." Bruno lifts his hands in front of his face and the fog hides them. Dim lantern. Slow circle around him.
13. 26.38-28.04 "Then… he stopped the boat." On "Then", he freezes. The boat glides to a stop, the water goes flat. The crew looks at him.
14. 28.04-29.30 "He smelled something." Close-up: eyes narrow, nose lifts, a small sniff. One thin golden thread enters the frame.
15. 29.30-30.24 "Bread." Extreme close-up: his eyes open wide, golden light touches his face. HOLD, almost still.
16. 30.24-32.27 "He turned left. The smell faded." From behind Bruno: the bow swings left, the ribbon thins and dies, the picture turns colder.
17. 32.27-34.17 "He turned right. It got stronger." Same angle: the bow swings right, the ribbon returns thicker and warmer. Bruno smiles.
18. 34.17-37.10 "So he stopped looking for the light… and followed the bread." He closes his eyes and steers. On "and followed", cut to a high shot: the boat follows the golden ribbon through a narrow gap between black rocks. The most beautiful shot of the sea part.

HOME
19. 37.10-40.15 "Just before sunrise, a boat slid out of the fog." The quay, first pink-gold light. A faint lantern glow, then a dark shape, then the bow breaks through the fog. Slow push-in between the waiting townsfolk.
20. 40.15-42.30 "Eight. Nine. Ten…" Pip counts on the pier. Fishermen step off, one exactly on each number: 40.25, 40.80, 41.54. The first seven are already on the pier in the background. After "Ten", hold on the empty boat edge. Worried faces.
21. 42.30-43.40 "Eleven." At 42.57 Bruno steps out of the last fog, the captain, last to leave. Relief. Warm sun flare.

THE ANSWER
22. 43.40-46.66 Pip had only one question. "How did you know it would work?" Bakery, morning light. The fishermen eat bread in the soft background. Pip sits on the counter beside Gus. Gentle push-in on Pip.
23. 46.66-49.38 "Gus looked at the old photo of his wife, Rosa." Gus turns to the photo. His face reflects softly in the glass over Rosa's. Rack focus from Gus to Rosa.
24. 49.38-51.31 "Because one night, long ago," Push into the photo, fog fills the frame and becomes the sea, long ago. Seamless.
25. 51.31-53.02 "the man lost in that fog…" One man alone in a small rowing boat, seen from behind, navy jacket, brass lantern. We cannot see who it is.
26. 53.02-53.95 "was me." At 53.17 he turns and raises the lantern: young Gus. Then the golden ribbon touches his cheek.
27. 53.95-56.02 "And the girl baking bread that night…" Follow the ribbon backwards out of the fog to one single open window glowing in a dark village. A girl's silhouette is kneading dough.
28. 56.02-57.71 "was Rosa." At 56.38 she looks up into the light and smiles: Rosa. Small push-in, curtain moving in the wind. Hold to the end. Last 10 frames: fog drifts across the frame, so it loops smoothly into shot 1.

## CAMERA AND ANIMATION
- A different camera move per shot. Fast cuts in 1-9, slower at sea, very calm in 23-28.
- Everything alive: blinks, breathing, cloth, flames, fog, water. No looping animation, no frozen background people except when written.
- Lead into each action a few frames before its word, so the action lands ON the word.
- Mouths move only for quoted lines, if the kit supports it. If not, use gestures.

## CAPTIONS
The saved Poppins Bold default from QUALITY-LOOK.md: ONE word at a time (two only for very short words like "of a"), all lowercase, pure white, ~62 px, thin 2.5 px dark outline #1A1A1A, small soft shadow, centered at about 62% of the height, quick pop-in, no colored words, no boxes. If a face is there, move the camera framing, not the caption style.

## SOUND
The voice is always clearly on top and stays untouched. Music around -24 dB. Final mix peak at or below -1 dB.
- 0.00: deep fog horn + water. 2.01: hard cut to fire, flour slap and warm bakery air.
- 4-7: wind, distant bell coming from left, right and behind, a wave crash on "rocks", low tense music.
- 8-9: four soft oven "whoomph" sounds, then window creaks. Curious music starts.
- 12-14: music thins out, only water, wood creaks and breathing.
- 15 "Bread.": ALL music and sea sound drop to silence just before the word. One warm soft note after it.
- 16-17: the music follows the smell: dull and quiet on the left, warm and fuller on the right.
- 18: the main melody opens up, gentle strings and piano.
- 20: one footstep on wood per number. After "Ten", silence with one creak. 21 "Eleven.": music returns, soft relief from the crowd.
- 23-28: solo piano, very quiet. After "Rosa", one last note that rings out into the fog.
Use only sounds and music I already have rights to, or make them. No copyrighted music.

## RULES
Original characters only. No real brands, logos, flags or place names. No violence, nobody gets hurt, no smoking.

## RENDER SETTINGS (AMD RX 6600 8 GB, Windows Blender 4.1.1 called from WSL)
- EEVEE with the approved FAST RENDER settings from QUALITY-LOOK.md: 720x1280 upscaled to 1080x1920 with lanczos, 16 samples, motion blur steps 1, shadows 2048/1024, no high-bit shadows, no Freestyle.
- If fog, water or sky shows noise or banding at 16 samples, raise ONLY that shot to 32.
- Save PNG frames to /mnt/d/render-cache/smell-of-bread/. Only ONE render process at a time. resume.sh renders only the missing frames.
- If any frame takes more than 30 seconds, stop, tell me which shot, and make its fog, fishermen or water cheaper. Never lower the quality of faces, outlines or textures.
- Encode once from the PNG frames. Never re-encode a finished video.

## WORKFLOW (fast)
1. Build harbor, boat, sea-fog and the oven wall → show me ONE check image with 4 frames: shots 1, 2, 9 and 18, WITH grade.py applied, next to 4 matching frames cut from look-reference.jpg. Light, shadow color, contrast and background blur must match the reference. Characters, outlines and textures must match the seven-minutes video. Fix them if they do not, then continue.
2. Build all shots → ONE contact sheet with all 28 numbered stills, WITH grade.py --test applied → check it yourself first:
   - exactly 11 people in the boat, correct left/right, same wind direction
   - the clue is visible in 2, 10 and 11, and matches 25-26
   - faces readable in the fog, no pure black, no cracked-stone texture, no empty street, nothing floating or cutting through other objects
   - read the grade.py table: shadows must be cooler than highlights in EVERY shot, and no shot may be one flat tint
   - put the sheet next to look-reference.jpg and name the 3 weakest shots yourself, then improve their lights
   Fix what fails, then send it and WAIT for my OK.
3. Low-resolution preview of the whole video with the voice, to check timing. Fix any action that misses its word.
4. 10-frame speed test on the heaviest shots (7, 18, 19), target under 2 s per frame. Tell me the expected total render time before you start.
5. Full render with resume.sh → finish.sh (kit/grade.py on the raw frames, then upscale, then captions, then sound) → /mnt/d/Shorts/smell-of-bread.mp4.
6. Before saying it is done, check: 57.7 s, 1080x1920, 30 fps, no black or missing frames, voice in sync at the start, at "bread." (29.50) and at "rosa." (56.38).

After each step, update ~/videos/smell-of-bread/PROGRESS.md (what is done, what is left), so I can stop and continue later without rebuilding anything.
I will keep this window open. Tell me the time per frame and the full path when done.
