# Make a YouTube Short story: "The Suitcase"

VOICE: /mnt/d/Downloads/the-suitcase-VOICE.mp3 (57.0 s, already edited and mastered. Do NOT cut, stretch, speed up or re-normalize it.)
OUTPUT: /mnt/d/Shorts/the-suitcase.mp4, 1080x1920, 30 fps, 57.5 s, 1725 frames.

SAME QUALITY AS "THE SMELL OF BREAD" AND "SIX TUGS". Those videos are approved and are the target: same character style, outlines, textures, light, captions, kit/grade.py filter and render settings. Reuse their scripts (render, resume.sh, finish.sh). Only the story, voice and places are new.

FIRST, CHECK: the voice file, kit/grade.py, /mnt/d/Downloads/look-reference.jpg, CHARACTER-STYLE.md, QUALITY-LOOK.md and kit/characters/CAST.md exist. Read PROGRESS.md of smell-of-bread and six-tugs and list the settings that worked. If a file is missing, stop and tell me. If this file conflicts with settings that worked in those videos, those settings win. Tell me in one line.

## STORY IN ONE LINE
An old man refuses to throw his suitcase out of a falling balloon. Inside is his late wife's wedding dress, and it saves everyone.

THE VIEWER MUST UNDERSTAND, WITHOUT ANY EXPLANATION: (1) he bought a ticket for the suitcase, (2) the coats that could close the hole were thrown away, (3) the ticket was meant for his wife, (4) at the end her dress is flying. If a shot does not make its point clear with the sound off, change the shot.

## VOICE TEXT
(Exact word timing with kit/words.py. The times below were measured from this file. If words.py differs by more than 0.1 s, trust words.py.)

The balloon was falling. Everyone threw out everything they had. Except one old man… who wouldn't let go of his suitcase. That morning, he had bought two tickets. One for himself… and one for the suitcase. Everyone laughed. But now, there was a hole above their heads, and the hot air was rushing out. So the food went over the side. Then the tools. Then even their coats. They were still falling. "Throw it out!" they shouted. "Is a suitcase worth our lives?" The old man looked up at the hole. They needed cloth to close it. But the coats… were gone. So he opened the suitcase. Inside… was a wedding dress. All her life, his wife had dreamed of flying. They saved for years to buy two tickets. But she never got to use hers. He held the dress one last time… and pushed it into the hole. The hot air pressed it tight. And slowly… they stopped falling. When they landed, the boy who had laughed the loudest whispered, "I'm sorry about her dress." The old man looked up, and smiled. "Don't be. She's finally flying."

## CAST (names are only for you, never on screen)
Exactly FIVE people in the basket, in every balloon shot:
- GUS, the old man: existing design, purple cardigan, grey flat cap. He never wears a coat.
- PIP, the boy: existing design, plus a RED coat at the start.
- THE PILOT: new woman, leather cap with goggles, GREEN coat at the start.
- PASSENGER 1: new big man, curly beard, MUSTARD coat at the start.
- PASSENGER 2: new thin woman, round glasses, BLUE coat at the start.
In memories only:
- ROSA: existing young design and her older version if the kit has it. In the wedding photo she wears the dress from the suitcase.
- YOUNG GUS: existing young version.
New people are built fast from the crew body. No character sheets.

## SETS AND PROPS
REUSE: village square, kitchen or bakery room, wedding photo, trees, plants, clouds.
BUILD ONLY WHAT IS MISSING, save to kit/sets/:
1. hot-air-balloon.blend: big balloon with wide cream and teal stripes, wicker basket, ropes, burner. Built so the tear can be shown or hidden. No name or logo.
2. sky-mountains.blend: deep blue sky, 3 layers of soft painted clouds that can rush past, sharp mountain rocks far below. Clouds are cards or simple meshes, NO volumetrics.
3. sunset-meadow.blend: grass, small flowers, hills, low sun.
4. Props: old brown suitcase with two brass locks and a leather strap, two tickets with only a small balloon drawing and no text, coin jar.
5. THE WEDDING DRESS: white with lace collar, long wide skirt. The SAME dress in the suitcase, in the wedding photo, in the hole and at the end. If the existing photo shows another dress, update the photo.

## CONTINUITY (must be right in every shot)
- COATS: the four others WEAR their coats in shots 1-9, throw them away in shot 10, and have NO coats from 11 to the end (except the morning, 4-6, where they wear them).
- THE HOLE: low in the balloon, right above the basket, always the same place and size. Visible in 1-3 and 7-21. Not there in 4-6. Closed by the dress from 22 on.
- THE SECOND TICKET is under the suitcase strap from shot 5. In shot 16 it lies on the dress.
- Falling = clouds move UP. After shot 23 they stop and drift sideways.
- The dress stays in the balloon after the landing. Gus does not take it back.

## LOOK: LIGHT, SHADOWS, REFLECTIONS, FILTERS
THE MAIN RULE STAYS: SHADOWS ARE COOL BLUE-PURPLE, LIGHTS ARE WARM. Never tint the whole picture with one color.

COLOR
- This is our brightest video. Sky: rich, deep blue at the top, lighter at the horizon, clean white clouds with blue-purple undersides. Never pale, grey or cream.
- Rocks below: blue-purple and dark, clearly dangerous.
- The basket is warm brown, the coats are strong clear colors, faces are clean cream-white and the brightest thing after the sun and the dress.
- The DRESS is the only pure white object in the video. Keep clouds and shirts a little darker, so it shines.
- Memories (17-18): soft, golden, slightly faded. Kitchen (19): one warm lamp, blue evening light from the window.
- Sunset (23-26): orange low light, long blue-purple shadows on the grass, sky from orange to deep blue.

LIGHT AND SHADOWS
- One warm key light (about #FFC98A), BLUE fill (about #6F8CFF), a rim light behind every character.
- In the basket, the balloon throws one large soft blue shadow over part of the people. While falling, light and shadow move slowly over the faces, because the basket turns.
- Contact shadows and ambient occlusion ON. Feet touch the basket floor, hands really hold things.

REFLECTIONS
- Screen Space Reflections ON for brass locks, burner, goggles and the coin jar. Small warm sun glints, one on the locks in shot 15. Characters and clothes stay matte.

TEXTURES
- Hand-painted look: woven wicker, stitched balloon cloth with soft folds, worn leather with scratches, lace on the dress, rocks with painted color patches, grass in small tufts. No Voronoi, nothing flat, nothing plastic.

OUTLINES
- Inverted-hull (Solidify) on characters, balloon, basket, suitcase, dress and key props. NO Freestyle.

DEPTH
- Mountains and clouds are softer and bluer than the people. Close-ups: strong background blur, a rope or basket edge soft in front. Faces always sharp.

FILTERS
- kit/grade.py on the raw, UNGRADED PNG frames, exactly like the earlier videos. Nothing else on top: no second grade, glow, vignette or grain.
- If a shot looks wrong, first fix the lights in Blender, then change that shot's "strength".

Save this as ~/videos/the-suitcase/shots.json (update it if a cut moves):
```json
[
{"start": 1, "end": 44, "look": "day", "strength": 0.7},
{"start": 45, "end": 103, "look": "day", "strength": 0.7},
{"start": 104, "end": 201, "look": "day", "strength": 0.7},
{"start": 202, "end": 288, "look": "day", "strength": 0.6},
{"start": 289, "end": 329, "look": "day", "strength": 0.6},
{"start": 330, "end": 364, "look": "day", "strength": 0.6},
{"start": 365, "end": 472, "look": "day", "strength": 0.7},
{"start": 473, "end": 518, "look": "day", "strength": 0.7},
{"start": 519, "end": 543, "look": "day", "strength": 0.7},
{"start": 544, "end": 583, "look": "day", "strength": 0.7},
{"start": 584, "end": 626, "look": "day", "strength": 0.7},
{"start": 627, "end": 727, "look": "day", "strength": 0.7},
{"start": 728, "end": 820, "look": "day", "strength": 0.7},
{"start": 821, "end": 873, "look": "day", "strength": 0.7},
{"start": 874, "end": 930, "look": "day", "strength": 0.7},
{"start": 931, "end": 1006, "look": "day", "strength": 0.7},
{"start": 1007, "end": 1092, "look": "memory"},
{"start": 1093, "end": 1161, "look": "memory"},
{"start": 1162, "end": 1214, "look": "indoor", "strength": 0.6},
{"start": 1215, "end": 1275, "look": "day", "strength": 0.6},
{"start": 1276, "end": 1318, "look": "day", "strength": 0.6},
{"start": 1319, "end": 1364, "look": "day", "strength": 0.6},
{"start": 1365, "end": 1428, "look": "golden", "strength": 0.6},
{"start": 1429, "end": 1560, "look": "golden", "strength": 0.7},
{"start": 1561, "end": 1626, "look": "golden", "strength": 0.7},
{"start": 1627, "end": 1725, "look": "golden", "strength": 0.7}
]
```

## SHOTS (26, start and end in seconds)

HOOK
1. 0.00-1.45 | VOICE: The balloon was falling. | START IN MOTION, no fade in: the camera falls next to the balloon, clouds rush upwards, the basket swings, five scared faces. Mountains far below. Deep blue sky.
2. 1.45-3.42 | VOICE: Everyone threw out everything they had. | Inside the basket, fast: bags, boxes and a sandbag fly over the edge toward the camera. Four people grab whatever they find.
3. 3.42-6.70 | VOICE: Except one old man… who wouldn't let go of his suitcase. | The chaos goes on, blurred, around Gus. He stands still and hugs the old brown suitcase with both arms. Slow push-in on his face and the suitcase.

THAT MORNING
4. 6.70-9.60 | VOICE: That morning, he had bought two tickets. One for himself… | Sunny village square, the balloon stands ready, calm and beautiful. Gus holds up two tickets. On "One for himself" he puts one into his cardigan pocket.
5. 9.60-10.97 | VOICE: and one for the suitcase. | Close-up: he carefully tucks the second ticket under the suitcase strap and pats it twice.
6. 10.97-12.15 | VOICE: Everyone laughed. | The passengers laugh. Pip laughs the loudest, bent over, pointing at the suitcase. Gus just smiles.

THE HOLE
7. 12.15-15.75 | VOICE: But now, there was a hole above their heads, and the hot air was rushing out. | Look up from inside the basket: a long tear low in the balloon, cloth edges flapping, hot air shimmering out of it. The burner flame roars but does not help.
8. 15.75-17.25 | VOICE: So the food went over the side. | From outside: a picnic basket tips over the edge, apples, bread and cheese tumble down toward the clouds.
9. 17.25-18.10 | VOICE: Then the tools. | Quick close-up: the pilot throws the toolbox. Spanners spin in the sun.
10. 18.10-19.42 | VOICE: Then even their coats. | All four pull off their coats and throw them. HOLD on four colored coats floating away in the wind like birds. This shot must be remembered.
11. 19.42-20.85 | VOICE: They were still falling. | Wide from the side: tiny balloon, huge sharp rocks below, coming closer. Fast downward move.

THE SUITCASE
12. 20.85-24.22 | VOICE: "Throw it out!" they shouted. "Is a suitcase worth our lives?" | Low angle from the suitcase: four angry, scared faces lean in from all sides, hands reach for it. On "worth our lives", cut closer to Pip, close to tears.
13. 24.22-27.35 | VOICE: The old man looked up at the hole. They needed cloth to close it. | Gus slowly looks up. His eyes follow the tear, then the flapping cloth. Close-up: he understands something.
14. 27.35-29.10 | VOICE: But the coats… were gone. | The others look at their empty hands, then over the edge: four tiny colored dots far below. Shocked faces.
15. 29.10-31.00 | VOICE: So he opened the suitcase. | Extreme close-up: old hands open two brass locks, click, click. The lid rises, a soft warm glow of reflected sun on his face. We do NOT see inside yet.
16. 31.00-33.55 | VOICE: Inside… was a wedding dress. | Everything goes calm. On "was a wedding dress" (32.09) the camera looks into the suitcase: a folded white wedding dress with lace, and the second ticket lying on it. All four stop shouting.

ROSA
17. 33.55-36.40 | VOICE: All her life, his wife had dreamed of flying. | Memory: young Rosa on a green hill, arms open like wings, a small balloon far away in the sky. Young Gus watches her, in love.
18. 36.40-38.70 | VOICE: They saved for years to buy two tickets. | Memory: a glass jar on a kitchen shelf fills with coins while the light changes from season to season. Two hands, then two older hands. Their wedding photo stands behind it: Rosa in THIS dress.
19. 38.70-40.45 | VOICE: But she never got to use hers. | The same kitchen, quiet evening. Old Gus alone at the table, two tickets in front of him, an empty chair with her shawl. Very still.

THE RESCUE
20. 40.45-42.50 | VOICE: He held the dress one last time… | Back in the falling basket: he holds the dress to his chest and closes his eyes. The wind moves the lace.
21. 42.50-43.95 | VOICE: and pushed it into the hole. | He STANDS ON THE SUITCASE to reach. The others hold his legs. On "pushed" (42.77) he pushes the dress up into the tear.
22. 43.95-45.48 | VOICE: The hot air pressed it tight. | Close-up of the tear: the cloth is sucked in and pulled flat, the hole is closed. The shimmering air stops. The skirt hangs down and moves softly.
23. 45.48-47.60 | VOICE: And slowly… they stopped falling. | Wide from the side: the balloon slows down just above the rocks, hangs still, then floats. The sun comes out from behind a mountain. The most beautiful shot of the video.

THE ANSWER
24. 47.60-52.00 | VOICE: When they landed, the boy who had laughed the loudest whispered, "I'm sorry about her dress." | Meadow at sunset, basket on the grass, the balloon still standing above it. Pip walks to Gus, eyes down, and holds out the empty suitcase. Long blue shadows on the grass.
25. 52.00-54.20 | VOICE: The old man looked up, and smiled. | Close-up of Gus from slightly below, warm light on his face. He looks up. On "smiled" (53.42) a small, real smile, wet eyes.
26. 54.20-57.50 | VOICE: "Don't be. She's finally flying." | What he sees: high above, the white dress shines against the orange and blue sky. On "She's finally flying" the wind lifts the skirt and for a moment it looks as if somebody is dancing up there. Slow crane up toward it. In the last 8 frames the balloon and sky fill the frame, so it loops into shot 1.

## CAMERA AND ANIMATION
- 1-3 and 7-14: fast, tilted, shaking a little, wind in clothes, hair and ropes. 4-6: calm and sunny. From 15 on: slow and quiet, even while they still fall.
- Everyone alive: blinks, breathing, holding on to ropes. No looping animation.
- Start each action a few frames before its word, so it lands ON the word.
- Mouths move only for quoted lines, if the kit supports it.

## CAPTIONS
The saved Poppins Bold default from QUALITY-LOOK.md: ONE word at a time (two only for very short words like "of a"), all lowercase, pure white, ~62 px, thin 2.5 px dark outline #1A1A1A, small soft shadow, centered at about 62% of the height, quick pop-in, no colored words, no boxes. If a face is there, move the camera framing, not the caption style.

## SOUND
The voice is always clearly on top and stays untouched. Music around -24 dB. Final mix peak at or below -1 dB.
- 0.00: rushing wind, creaking ropes, flapping cloth. The wind gets quieter while the voice speaks.
- 1-3: fast tense music. 4-6: HARD CUT to birds and a happy little tune, laughter on "laughed".
- 7: hissing air and the burner. 8-10: one whoosh for each thing that flies away.
- 12: voices of the crowd only as short, wordless shouts, very low.
- 14 "were gone": the music stops. Only wind.
- 15: two clear lock clicks. 16: wind fades almost to silence, one soft piano note on "dress".
- 17-19: quiet piano, coins in the jar on 18.
- 21-22: cloth pulled tight, then the hissing STOPS. This silence tells the viewer that it worked.
- 23: strings open up, warm and wide.
- 24-26: evening birds, soft piano. After "flying", one last note and a breath of wind that leads back to the start.
Use only sounds and music I already have rights to, or make them. No copyrighted music.

## RULES
Original characters only. No real brands, logos, flags, place names or readable text. Nobody falls, nobody gets hurt, no smoking.

## RENDER SETTINGS (AMD RX 6600 8 GB, Windows Blender 4.1.1 called from WSL)
- The same settings that worked for the earlier videos: EEVEE, 720x1280 upscaled to 1080x1920 with lanczos, 16 samples, no Freestyle.
- If the sky shows color bands, raise ONLY that shot to 32 samples.
- PNG frames go to /mnt/d/render-cache/the-suitcase/. Only ONE render process at a time. resume.sh renders only the missing frames.
- If a frame takes more than 30 seconds, stop, tell me which shot, and make its clouds, ropes or grass cheaper. Never lower faces, outlines or textures.
- Encode once from the PNG frames.

## WORKFLOW (fast)
1. Build the balloon, sky, suitcase and dress → ONE check image with 4 frames: shots 1, 10, 16 and 26, WITH grade.py applied, next to 4 frames from the finished bread video. Quality must match. Send it to me and continue.
2. Build all shots → ONE contact sheet with all 26 numbered stills, WITH grade.py --test applied → check it yourself first:
   - exactly 5 people in the basket, coats and hole follow the CONTINUITY rules
   - the same dress in 16, 18, 20-22 and 26, and the second ticket in 5 and 16
   - the sky is deep blue, no shot is pale or one flat tint, and faces are easy to read
   - nothing cuts through bodies, hands, ropes or the basket
   - look at the sheet without the voice: is the story clear? Name the 3 weakest shots and improve them
   Then send it and WAIT for my OK.
3. Low-resolution preview with the voice. Fix any action that misses its word.
4. 10-frame speed test on the heaviest shots (1, 11, 24), target under 2 s per frame. Tell me the expected total render time before you start.
5. Full render with resume.sh → finish.sh (kit/grade.py, then upscale, then captions, then sound) → /mnt/d/Shorts/the-suitcase.mp4.
6. Before saying it is done, check: 57.5 s, 1080x1920, 30 fps, no black or missing frames, voice in sync at the start, at "wedding" (32.28) and at "flying." (56.01).

After each step, update ~/videos/the-suitcase/PROGRESS.md, so I can stop and continue later without rebuilding anything.
Tell me the time per frame and the full path when done.
