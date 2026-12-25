# Make a YouTube Short story: "Ten Steps"

VOICE: /mnt/d/Downloads/ten-steps-VOICE.mp3 (58.6 s, already edited and mastered. Do NOT cut, stretch, speed up or re-normalize it.)
OUTPUT: /mnt/d/Shorts/ten-steps.mp4, 1080x1920, 30 fps, 59.2 s, 1776 frames. It must stay under 60 seconds.

SAME QUALITY AS OUR FINISHED VIDEOS "smell-of-bread" and "six-tugs". They are approved and are the target: same drawing style, outlines, textures, light, captions, kit/grade.py filter and render settings. Reuse their scripts (render, resume.sh, finish.sh). The story, voice and ALL CHARACTERS are new.

FIRST, CHECK: the voice file, kit/grade.py, /mnt/d/Downloads/look-reference.jpg, CHARACTER-STYLE.md, QUALITY-LOOK.md and kit/characters/CAST.md exist. Read PROGRESS.md of the finished videos and list the settings that worked. If a file is missing, stop and tell me. If this file conflicts with settings that worked there, those settings win. Tell me in one line.

## STORY IN ONE LINE
A boy notices that the river is rising although it never rained. Nobody believes him, so he rings the church bell and saves the whole town.

THE VIEWER MUST UNDERSTAND, EVEN WITH THE SOUND OFF: (1) steps disappear one by one under the water, (2) the river flows the wrong way because rocks block it, (3) nobody listens until they stand in water, (4) everybody is saved, and the mayor who laughed is sorry. If a shot does not make its point clear, change the shot.

## VOICE TEXT
(Exact word timing with kit/words.py. The times below were measured from this file. If words.py differs by more than 0.1 s, trust words.py.)

This boy counted the same ten steps every day. This morning… four were missing. And by sunset, the whole town would be gone. The steps went down to the river. "Steps don't disappear," laughed the mayor. So the boy counted again. Now, only five were left. But it hadn't rained for weeks. So why was the river getting higher? He dropped a stick into the water, and watched. It floated… the wrong way. Then he understood. Far down the valley, half a mountain had fallen into the river. The water couldn't get out. So it was coming back… for the town. Four steps. Three. He shouted. Nobody listened. So he climbed the church tower, and rang the bell. And he didn't stop. Everyone ran outside, angry. Then they looked down. They were standing in water. "To the hill!" They carried the children. They carried the old. Behind them, the bridge disappeared. Then the houses. By sunset, only the church tower was above the water. On the hill, the mayor counted his people. Once. Twice. Nobody was missing. Then he took off his hat, and knelt down in front of the boy. "Teach me to count."

## CAST: ALL NEW
Do NOT use Gus, Rosa, Pip, Bruno, Otto, Benny or the Conductor, not even in the background. No photos of couples anywhere.
Same body style as always: round cream-white head, thin black arms and legs, thick outlines.
- THE BOY: about 10 years old, messy dark brown hair, big round glasses, green sweater, brown shorts, always a piece of white chalk in his hand. Clever and serious, never silly.
- THE MAYOR: big and round, grey mustache, tall black hat, dark red coat with gold buttons. Proud at the start, humble at the end.
- 9 TOWNSPEOPLE, always the same 9: baker woman with a white cap, old woman with a cane and a blue shawl, mother with a baby, farmer with a straw hat, boy and girl (twins, yellow clothes), blacksmith with a leather apron, thin man with a violin, young woman with red hair.
- One orange cat.
Build the boy and the mayor with care, because they carry the story, and save them to kit/characters/. The others are quick variations of the crew body.

## SETS
REUSE: village street and square, church tower, trees, market props, meadow or hill if the kit has one. Change house colors a little, so the town looks new.
BUILD ONLY WHAT IS MISSING, save to kit/sets/:
1. river-steps.blend: river along the town, stone bridge, and exactly TEN wide stone steps from the street down to the riverbed.
2. valley.blend: mountains, river valley, a mountain with a fresh scar, a wall of fallen rocks and trees across the river.
3. bell-tower room: big bronze bell, rope, wooden beams, open arches with a view.
4. flood: ONE flat water surface with animated waves whose height can be keyframed, used in all shots. NO fluid simulation, NO volumetrics. Add thin foam lines where water meets walls.

## CONTINUITY (must be right in every shot)
- STEPS ABOVE THE WATER: shot 1 = 10, shot 2 = 6, shot 5 = 6, shot 7 = 6 at the start and 5 at the end, shots 8-11 = 5, shot 14 = 4, then 3. Count them in every still.
- DIRECTION: downstream and the fallen mountain = RIGHT. The hill = LEFT. The river normally flows left to right. From shot 9 on it flows RIGHT TO LEFT.
- The water only rises, slowly and quietly. No giant wave. It is scary because it is calm.
- Shots 4 and 24 use exactly the same camera and water level.
- Weather: dry, sunny and blue all day. NO rain, no storm, no dark clouds. That is the mystery.
- After the bell the boy leaves the tower and runs with the others.
- On the hill: mayor + boy + the same 9 people + baby + cat. All of them are there. Nobody is ever in danger under water.

## LOOK: LIGHT, SHADOWS, REFLECTIONS, FILTERS
THE MAIN RULE STAYS: SHADOWS ARE COOL BLUE-PURPLE, LIGHTS ARE WARM. Never tint the whole picture with one color.

COLOR
- Day: rich deep blue sky, lighter at the horizon, a few clean white clouds. Warm stone walls, colorful doors and shutters, green trees. Never pale, grey or yellow.
- Water: clear blue-green in the morning, darker blue as the danger grows, gold and purple at sunset.
- The boy's green sweater and the mayor's red coat are the two strongest colors, so viewers always find them.
- Sunset (24-28): low orange sun, sky from orange to deep blue, long blue-purple shadows on the grass.

LIGHT AND SHADOWS
- One warm key light (about #FFC98A), BLUE fill (about #6F8CFF), a rim light behind every character. Faces are the brightest thing after the sun.
- One large, clear blue-purple shadow in every wide shot: a roof, the tower, the bridge or a tree.
- Contact shadows and ambient occlusion ON. Feet touch the ground. People in water have small rings around their legs.
- The bell room is darker, with strong sun beams through the arches.

REFLECTIONS (important in this video)
- Screen Space Reflections ON for water, wet stone, glasses and the bell. Water shows soft, broken reflections of houses, sky and people. In shot 19 the faces in the water must be readable.
- If something outside the frame should be reflected, add a soft painted streak. Never a perfect mirror. Characters and clothes stay matte.

TEXTURES
- Hand-painted look: worn stone steps with chalk marks (simple lines, no numbers), moss, wood with grain, plaster walls with soft stains, wool sweater, bronze bell with scratches. No Voronoi, nothing flat, nothing plastic.

OUTLINES
- Inverted-hull (Solidify) on characters, steps, bell, bridge and key props, thin on houses. NO Freestyle.

DEPTH
- Backgrounds softer, darker and bluer than the characters. Close-ups: strong background blur, light foreground blur. Faces always sharp.

FILTERS
- kit/grade.py on the raw, UNGRADED PNG frames, exactly like the finished videos. Nothing else on top: no second grade, glow, vignette or grain.
- If a shot looks wrong, first fix the lights in Blender, then change that shot's "strength".

Save this as ~/videos/ten-steps/shots.json (update it if a cut moves):
```json
[
{"start": 1, "end": 83, "look": "day", "strength": 0.7},
{"start": 84, "end": 140, "look": "day", "strength": 0.7},
{"start": 141, "end": 190, "look": "day", "strength": 0.6},
{"start": 191, "end": 220, "look": "golden", "strength": 0.7},
{"start": 221, "end": 266, "look": "day", "strength": 0.7},
{"start": 267, "end": 330, "look": "day", "strength": 0.7},
{"start": 331, "end": 429, "look": "day", "strength": 0.7},
{"start": 430, "end": 532, "look": "day", "strength": 0.7},
{"start": 533, "end": 596, "look": "day", "strength": 0.7},
{"start": 597, "end": 656, "look": "day", "strength": 0.7},
{"start": 657, "end": 694, "look": "day", "strength": 0.7},
{"start": 695, "end": 791, "look": "day", "strength": 0.7},
{"start": 792, "end": 896, "look": "day", "strength": 0.7},
{"start": 897, "end": 948, "look": "day", "strength": 0.7},
{"start": 949, "end": 994, "look": "day", "strength": 0.7},
{"start": 995, "end": 1098, "look": "day", "strength": 0.7},
{"start": 1099, "end": 1156, "look": "day", "strength": 0.7},
{"start": 1157, "end": 1194, "look": "day", "strength": 0.7},
{"start": 1195, "end": 1245, "look": "day", "strength": 0.7},
{"start": 1246, "end": 1268, "look": "day", "strength": 0.7},
{"start": 1269, "end": 1326, "look": "day", "strength": 0.7},
{"start": 1327, "end": 1381, "look": "day", "strength": 0.6},
{"start": 1382, "end": 1414, "look": "golden", "strength": 0.5},
{"start": 1415, "end": 1500, "look": "golden", "strength": 0.7},
{"start": 1501, "end": 1560, "look": "golden", "strength": 0.7},
{"start": 1561, "end": 1632, "look": "golden", "strength": 0.7},
{"start": 1633, "end": 1714, "look": "golden", "strength": 0.7},
{"start": 1715, "end": 1776, "look": "golden", "strength": 0.7}
]
```

## SHOTS (28, start and end in seconds)

HOOK
1. 0.00-2.77 | VOICE: This boy counted the same ten steps every day. | START IN MOTION, no fade in: the boy hops down ten wide stone steps to the river, one hop per step, and touches each with his chalk. Camera follows low and fast. All ten steps readable in one view.
2. 2.77-4.65 | VOICE: This morning… four were missing. | Same place, next day. He hops down and stops hard on step six: his shoe is at the edge of the water. On "missing" his eyes go wide. Dark water where four steps should be.
3. 4.65-6.35 | VOICE: And by sunset, the whole town | High wide view of the lively little town: people, smoke from chimneys, church tower, bridge, river. Sunny and peaceful. Slow push-in.
4. 6.35-7.35 | VOICE: would be gone. | MATCH CUT, exactly the same camera: only water in sunset light, and the top of the church tower. No people. A one-second look into the future.

NOBODY BELIEVES HIM
5. 7.35-8.85 | VOICE: The steps went down to the river. | Back to the morning. The boy pulls the mayor by the sleeve to the steps and points down.
6. 8.85-11.00 | VOICE: "Steps don't disappear," laughed the mayor. | Low angle: the big mayor laughs with his hand on his belly, two townspeople laugh behind him. The boy looks very small.
7. 11.00-14.30 | VOICE: So the boy counted again. Now, only five were left. | He points with the chalk at each step and moves his lips. While he counts, the water slides quietly over step six. On "five" (13.28) he holds up five fingers.

THE CLUE
8. 14.30-17.75 | VOICE: But it hadn't rained for weeks. So why was the river getting higher? | He looks up: blue sky, one small cloud. Then down: dry cracked earth and thirsty flowers beside the rising water. Close-up, he pushes up his glasses.
9. 17.75-19.87 | VOICE: He dropped a stick into the water, and watched. | Close-up of the stick falling, small rings on the water. The boy lies on his stomach and watches from very close.
10. 19.87-21.85 | VOICE: It floated… the wrong way. | The stick waits, then slowly floats from RIGHT to LEFT, past the boy's face. The shadow of the bridge moves over the water. His smile disappears.
11. 21.85-23.15 | VOICE: Then he understood. | Fast push-in on his face, the moving water reflected in his glasses.

THE TRUTH
12. 23.15-26.38 | VOICE: Far down the valley, half a mountain had fallen into the river. | Epic wide: a mountain with a huge fresh scar, rocks and broken trees block the whole valley like a wall, dust still in the air. No people there.
13. 26.38-29.85 | VOICE: The water couldn't get out. So it was coming back… for the town. | High view along the valley: water collects behind the rocks and creeps back up the river. On "for the town" (28.99) the camera flies over it and finds the tiny town at the end.

THE WARNING
14. 29.85-31.60 | VOICE: Four steps. Three. | Straight down on the steps. On "Four" (29.99) and on "Three" (30.88) the water swallows one more step.
15. 31.60-33.15 | VOICE: He shouted. Nobody listened. | Busy market: the boy waves his arms and shouts, the adults carry on, one waves him away. He stands alone in the middle, everyone else blurred.
16. 33.15-36.60 | VOICE: So he climbed the church tower, and rang the bell. And he didn't stop. | Quick: his feet on the tower stairs. Then the big bronze bell: he hangs on the rope with his whole weight and is lifted off the floor. The town and the shining water far below. On "didn't stop" he pulls again with all his strength.
17. 36.60-38.55 | VOICE: Everyone ran outside, angry. | Doors fly open, people run into the square, shake their fists and look UP at the tower. The mayor is in front. Frame them only from the knees up, so the water is not shown yet.
18. 38.55-39.80 | VOICE: Then they looked down. | Faces change one after another, all eyes go down. The bell stops.
19. 39.80-41.50 | VOICE: They were standing in water. | Down to ground level: ankle-deep water over the cobblestones, their shoes, a floating apple. Their worried faces are reflected in it. HOLD. The best shot of the video.

THE ESCAPE
20. 41.50-42.28 | VOICE: "To the hill!" | The mayor turns to the people and points LEFT to the hill, coat flying. Quick zoom.
21. 42.28-44.20 | VOICE: They carried the children. They carried the old. | Everyone runs uphill to the left through shallow water: mother with baby, farmer with two children, the mayor carries the old woman on his back. The boy shows the way in front, a cat under his arm.
22. 44.20-46.03 | VOICE: Behind them, the bridge disappeared. | Seen from the hill path: the water closes over the empty stone bridge. Nobody is on it.
23. 46.03-47.15 | VOICE: Then the houses. | Empty houses, the water climbs past doors and windows to the roofs. A flower box floats away.

THE HILL
24. 47.15-50.00 | VOICE: By sunset, only the church tower was above the water. | The same camera as shot 4: calm golden water, only the tower. Now slowly pull back over the shoulders of the people on the hill. They are alive.
25. 50.00-52.00 | VOICE: On the hill, the mayor counted his people. | Side view: the mayor walks along the people, wrapped in blankets, and points at each one.
26. 52.00-54.40 | VOICE: Once. Twice. Nobody was missing. | Close-up of the mayor: he counts on his shaking fingers, then again. On "Nobody was missing" he breathes out and closes his eyes. People hug behind him.
27. 54.40-57.15 | VOICE: Then he took off his hat, and knelt down in front of the boy. | The tall hat comes off. The big man kneels, now he is smaller than the boy. Long blue shadows on the grass.
28. 57.15-59.20 | VOICE: "Teach me to count." | Close two-shot. The boy smiles and puts his piece of chalk into the mayor's big hand. In the last 8 frames the chalk draws a white line on a stone, so it loops into the chalk of shot 1.

## CAMERA AND ANIMATION
- 1-4 fast and surprising, 5-13 curious, 14-23 faster and faster, 24-28 calm.
- Everyone alive: blinks, breathing, cloth, water, smoke, birds. In 8-14 the birds fly away from the river, all to the left.
- Start each action a few frames before its word, so it lands ON the word.
- Mouths move only for quoted lines, if the kit supports it.

## CAPTIONS
The saved Poppins Bold default from QUALITY-LOOK.md: ONE word at a time (two only for very short words like "of a"), all lowercase, pure white, ~62 px, thin 2.5 px dark outline #1A1A1A, small soft shadow, centered at about 62% of the height, quick pop-in, no colored words, no boxes. If a face is there, move the camera framing, not the caption style.

## SOUND
The voice is always clearly on top and stays untouched. Music around -24 dB. Final mix peak at or below -1 dB.
- 0.00: chalk taps and quick light footsteps on stone. 2: they stop, one water drop.
- 4: everything silent, only calm water and wind. 5-7: birds, market sounds, a light curious melody.
- 7 and 14: a soft deep water "glup" for every step that disappears.
- 10: the melody bends slightly and stops. 12: deep far rumble of falling rocks. 13: low tense music starts.
- 16: big church bell, full and strong. It keeps ringing under 17 and stops exactly on "looked down".
- 19: SILENCE except small water sounds around the feet.
- 20-23: fast drums, running in water, short wordless voices. No screaming.
- 24: music ends, evening wind. 26: soft step for "Once" and "Twice", then warm strings.
- 27-28: quiet piano. After "count", one chalk stroke that leads back to the start.
Use only sounds and music I already have rights to, or make them. No copyrighted music.

## RULES
Original characters only. No real brands, logos, flags, place names or readable text. Nobody is hurt, nobody drowns, no smoking.

## RENDER SETTINGS (AMD RX 6600 8 GB, Windows Blender 4.1.1 called from WSL)
- The same settings that worked for the finished videos: EEVEE, 720x1280 upscaled to 1080x1920 with lanczos, 16 samples, no Freestyle.
- If water or sky shows noise or color bands, raise ONLY that shot to 32 samples.
- PNG frames go to /mnt/d/render-cache/ten-steps/. Only ONE render process at a time. resume.sh renders only the missing frames.
- If a frame takes more than 30 seconds, stop, tell me which shot, and make its water, trees or crowd cheaper. Never lower faces, outlines or textures.
- Encode once from the PNG frames.

## WORKFLOW (fast)
1. Build the boy, the mayor, the steps, the water and the bell → ONE check image with 4 frames: shots 2, 6, 19 and 28, WITH grade.py applied, next to 4 frames from a finished video. Quality must match. Send it to me and continue.
2. Build all shots → ONE contact sheet with all 28 numbered stills, WITH grade.py --test applied → check it yourself first:
   - the number of steps above the water is right in 1, 2, 5, 7-11 and 14
   - river and people move in the right direction, and it never rains
   - none of the old characters appear
   - shots 4 and 24 match, and everybody is on the hill
   - faces are easy to read, no shot is pale or one flat tint, water never cuts through bodies in a strange way
   - look at the sheet without the voice: is the story clear? Name the 3 weakest shots and improve them
   Then send it and WAIT for my OK.
3. Low-resolution preview with the voice. Fix any action that misses its word.
4. 10-frame speed test on the heaviest shots (3, 19, 21), target under 2 s per frame. Tell me the expected total render time before you start.
5. Full render with resume.sh → finish.sh (kit/grade.py, then upscale, then captions, then sound) → /mnt/d/Shorts/ten-steps.mp4.
6. Before saying it is done, check: 59.2 s, 1080x1920, 30 fps, no black or missing frames, voice in sync at the start, at "water." (40.76) and at "teach" (57.28).

ALERTS: if push notifications are on, send me one when the check image is ready, when the contact sheet needs my OK, when something fails, and when the final mp4 is finished.
After each step, update ~/videos/ten-steps/PROGRESS.md, so I can stop and continue later without rebuilding anything.
Tell me the time per frame and the full path when done.
