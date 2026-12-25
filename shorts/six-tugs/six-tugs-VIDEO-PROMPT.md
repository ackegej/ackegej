# Make a YouTube Short story: "Six Tugs"

VOICE: /mnt/d/Downloads/six-tugs-VOICE.mp3 (58.6 s, already edited and mastered. Do NOT cut, stretch, speed up or re-normalize it.)
OUTPUT: /mnt/d/Shorts/six-tugs.mp4, 1080x1920, 30 fps, 59.1 s, 1773 frames. It must stay under 60 seconds.

SAME QUALITY AS "THE SMELL OF BREAD". That video is approved and is the target: same characters style, outlines, textures, light, captions, kit/grade.py filter and render settings. Reuse its scripts (render, resume.sh, finish.sh). Only the story, voice, people and places are new.

FIRST, CHECK: the voice file, kit/grade.py, /mnt/d/Downloads/look-reference.jpg, CHARACTER-STYLE.md, QUALITY-LOOK.md and kit/characters/CAST.md exist. Read ~/videos/smell-of-bread/PROGRESS.md and list the settings that worked there. If a file is missing, stop and tell me. If this file conflicts with the settings that worked in the bread video, those settings win. Tell me in one line.

## STORY IN ONE LINE
A guide counts his five climbers in a storm by tugging the rope, but six answer: a lost hiker has grabbed the loose end.

## VOICE TEXT
(Exact word timing with kit/words.py. The times below were measured from this file. If words.py differs by more than 0.1 s, trust words.py.)

Five climbers were tied to one rope. But in the storm… six tugged back. The snow was so thick, nobody could see. The wind was so loud, nobody could hear. So their guide had one rule. He pulls the rope once… and everyone behind him answers with one tug. One. Two. Three. Four. Five. Six. He must have counted wrong. So he pulled again. Six. At the very back, the smallest climber felt it too. She was the last one. Behind her, there was only the loose end of the rope… and it was heavy. Finally, they reached the cabin. The guide held the door and counted faces. One. Two. Three. Four. Five. Everyone was inside. But the rope… was still tight. So he pulled. And out of the white… came a man. For two days, they had searched this mountain for one lost hiker. That morning, they had given up. He was too weak to shout. But then, in the snow, the end of a rope slid past his hand. They never found him. He found them.

## CAST
Every face sits inside a COLORED hood or hat with a dark edge, because cream-white heads disappear against snow.
- THE GUIDE: reuse Bruno (orange hard hat, black mustache, stubble). Add a small headlamp on the helmet, a dark blue winter coat and thick gloves. Never write or show his name.
- FIVE CLIMBERS: new random people built fast from the crew body, no character sheets. ALWAYS in this order on the rope:
  1. tall man, red coat, grey beard
  2. woman, teal coat, round glasses
  3. round man, purple coat, thick eyebrows
  4. young man, green coat, freckles
  5. THE SMALLEST: small young woman, bright yellow coat with a hood too big for her
- THE LOST HIKER: brown coat, dark green wool hat, snowy short beard, tired kind eyes. ONE red mitten, the other hand is bare.
- SEARCHERS (shot 20 only): the guide plus 5 simple figures, far away.

## SETS (build only these, save to kit/sets/)
1. snow-mountain.blend: narrow ridge path, rocks with snow caps, a few bent pine trees, big mountain shapes behind. Used for the storm, the clear day and the sunrise by changing only light and sky.
2. mountain-cabin.blend: small log cabin outside, plus one room inside: stone fireplace, benches, table, lamp, hooks, blankets, kettle, snowshoes on the wall. Reuse kit lanterns, wood textures and props.
3. snowstorm.blend: 3 layers of flying snow (big soft flakes near the camera, small fast ones behind) made from simple cards or instances, plus drifting mist cards. NO volumetrics.
4. rope: one reusable curve rig that can hang loose, go tight, and send a visible jerk along it.

## CONTINUITY (must be right in every shot)
- The rope order is guide, 1, 2, 3, 4, 5, loose end. The guide is NOT one of the five.
- In side shots they walk left to right. The cabin is on the RIGHT, the loose end is always on the LEFT.
- The wind always blows right to left, into their faces.
- One tug = one clear jerk that everybody can see, exactly on its number.
- The hiker is NEVER visible before shot 19. No shape, shadow or silhouette. He must be a surprise.
- Shots 1-19 are one evening. 20-21 are memories in clear weather. 22-23 are the same storm, a little earlier. 24-25 are in the cabin afterwards.

## THE ROPE (the key visual)
Bright orange, thick, with twist detail and a dark outline. It is the strongest color outside and must be readable in EVERY storm shot. Loose = soft curve touching the snow. Tight = straight line, shaking snow off itself.

## FAIR-PLAY CLUES (viewers will rewatch)
- Shot 4: a RED MITTEN lies in the snow at the edge of the path, small, slightly out of focus. Nobody looks at it. The hiker wears the other one from shot 19.
- Shot 6: just before the cut, the rope behind the fifth climber is already a little too straight.

## LOOK: LIGHT, SHADOWS, SNOW, FILTERS
THE MAIN RULE STAYS: SHADOWS ARE COOL BLUE-PURPLE, LIGHTS ARE WARM. Never tint the whole picture with one color.

COLOR
- Storm: rich blue evening, never grey and never a white screen. Snow is light blue in the light and blue-purple in the shadow. It is always DARKER than the faces. Pure white only for a few flakes close to a lamp.
- Every storm shot has one warm light: headlamp, lantern or cabin window.
- Cabin: dark wood with purple-brown shadows, amber pools from fire and lamp, cold blue light through the door.
- Clear day (20): deep blue sky at the top, lighter at the horizon, long blue shadows. Sunrise (21): orange low light, purple-blue snow shadows.
- Captions are white: keep the snow behind them mid-blue, so they stay easy to read.

LIGHT AND SHADOWS
- Warm key light (about #FFC98A), BLUE fill (about #6F8CFF), and a rim light behind every character.
- One large, clear blue-purple shadow shape in every wide shot. Contact shadows and ambient occlusion ON: feet sink slightly into the snow and leave footprints. Nothing floats.
- Firelight moves gently on the cabin walls. Faces are the brightest thing after the lamps.

REFLECTIONS
- Screen Space Reflections ON for ice patches, window glass, brass and the kettle. Soft warm streaks on ice under lamps. Snow has only a few tiny sparkles. Characters and clothes stay matte.

TEXTURES
- Hand-painted look: snow with soft brushed ridges and wind lines, rocks with painted color patches, wood with grain, wool with simple knit lines, frost on hoods and beards. No Voronoi, nothing flat, nothing plastic.

OUTLINES
- Inverted-hull (Solidify) on characters, rope, lamps, cabin and key props. NO Freestyle.

DEPTH
- Backgrounds softer, darker and bluer than the characters. Close-ups: strong background blur, big soft flakes in front. Flakes must never cover the eyes.

FILTERS
- kit/grade.py on the raw, UNGRADED PNG frames, exactly like the bread video. Nothing else on top: no second grade, glow, vignette or grain.
- If a shot looks wrong, first fix the lights in Blender, then change that shot's "strength".
- Memory shots 20-21: a little softer and slightly faded.

Save this as ~/videos/six-tugs/shots.json (update it if a cut moves):
```json
[
{"start": 1, "end": 92, "look": "night", "strength": 0.6},
{"start": 93, "end": 135, "look": "night", "strength": 0.6},
{"start": 136, "end": 208, "look": "night", "strength": 0.6},
{"start": 209, "end": 280, "look": "night", "strength": 0.6},
{"start": 281, "end": 374, "look": "night", "strength": 0.6},
{"start": 375, "end": 452, "look": "night", "strength": 0.6},
{"start": 453, "end": 552, "look": "night", "strength": 0.6},
{"start": 553, "end": 592, "look": "night", "strength": 0.6},
{"start": 593, "end": 664, "look": "night", "strength": 0.6},
{"start": 665, "end": 706, "look": "night", "strength": 0.6},
{"start": 707, "end": 790, "look": "night", "strength": 0.6},
{"start": 791, "end": 832, "look": "night", "strength": 0.6},
{"start": 833, "end": 948, "look": "night", "strength": 0.6},
{"start": 949, "end": 998, "look": "golden", "strength": 0.6},
{"start": 999, "end": 1064, "look": "night", "strength": 0.5},
{"start": 1065, "end": 1146, "look": "indoor"},
{"start": 1147, "end": 1190, "look": "indoor"},
{"start": 1191, "end": 1256, "look": "indoor"},
{"start": 1257, "end": 1348, "look": "night", "strength": 0.5},
{"start": 1349, "end": 1455, "look": "day", "strength": 0.6},
{"start": 1456, "end": 1498, "look": "golden", "strength": 0.6},
{"start": 1499, "end": 1544, "look": "night", "strength": 0.6},
{"start": 1545, "end": 1656, "look": "night", "strength": 0.6},
{"start": 1657, "end": 1704, "look": "indoor"},
{"start": 1705, "end": 1773, "look": "indoor"}
]
```

## SHOTS (25, start and end in seconds)

HOOK
1. 0.00-3.05 "Five climbers were tied to one rope. But in the storm…" START IN MOTION, no fade in: the orange rope snaps tight across the frame in the first 5 frames. Then a wide side view: the guide in front, five climbers behind him, bent into the wind on a narrow snowy ridge. All six people countable. Fast slide along the rope.
2. 3.05-4.50 "six tugged back." Extreme close-up of the guide's glove on the rope. Six hard jerks run through it, fast, the last one on "back". His eyes go wide.

THE STORM
3. 4.50-6.95 "The snow was so thick, nobody could see." A climber holds a hand out in front of the face and it fades into the snow. The next person on the rope is only a soft shape.
4. 6.95-9.35 "The wind was so loud, nobody could hear." Two climbers face each other. One shouts with a wide open mouth, the other points at an ear and shakes the head. Hoods flap hard. Small camera shake.
5. 9.35-12.45 "So their guide had one rule. He pulls the rope once…" Low angle, hero shot: the guide stops, raises one finger, takes the rope in both hands. On "pulls" he gives one strong tug.
6. 12.45-15.05 "and everyone behind him answers with one tug." Follow the tug: the camera flies backwards along the rope and passes each climber as the wave of the tug runs by. END on the fifth climber. Do not show what is behind her.

THE COUNT
7. 15.05-18.40 "One. Two. Three. Four. Five." Five quick close-ups, one climber on each number: 15.14, 15.73, 16.27, 16.95, 17.64. Each gives one tug, each has a different face and color. After "Five" the guide relaxes and starts to turn away.
8. 18.40-19.75 "Six." At 18.75 the rope in his hand jerks once more. He freezes. HOLD, almost still, only snow moves.
9. 19.75-22.15 "He must have counted wrong. So he pulled again." He shakes his head, counts on his fingers, looks back into the white. On "pulled" he tugs again, harder.
10. 22.15-23.55 "Six." Close on his face, rope in front, out of focus. At 22.54 the sixth jerk. Slow push-in, his smile disappears.

THE END OF THE ROPE
11. 23.55-26.35 "At the very back, the smallest climber felt it too." She stands at the back in her big yellow hood. The rope at her waist pulls BACKWARDS, away from the group. She looks down at it.
12. 26.35-27.75 "She was the last one." Wide from the front: five people ahead in a line, her at the end, and then empty white. She turns her head slowly.
13. 27.75-31.60 "Behind her, there was only the loose end of the rope… and it was heavy." Over her shoulder: the rope runs into the storm and disappears. It should hang loose, but on "heavy" (30.84) it lifts out of the snow and goes TIGHT. Nothing else is visible, no shape, no shadow.

THE CABIN
14. 31.60-33.25 "Finally, they reached the cabin." A small wooden cabin with glowing windows appears through the snow. The group hurries to the door, long blue shadows behind them. Slow crane up.
15. 33.25-35.45 "The guide held the door and counted faces." From inside the dark doorway looking out: he holds the door open against the wind, warm light on his face, cold blue behind him.
16. 35.45-38.20 "One. Two. Three. Four. Five." Same five climbers in the same order as shot 7. One face passes the lamp on each number: 35.51, 35.98, 36.46, 37.05, 37.59. The smallest climber is number five.
17. 38.20-39.65 "Everyone was inside." Warm cabin, fire, five tired people drop on benches, smiling. Everything seems fine. In the foreground the rope still runs out through the door.
18. 39.65-41.85 "But the rope… was still tight." Low close-up along the floor: the rope goes over the doorstep into the dark. On "tight" (41.08) it creaks and trembles. One after another, the five faces turn to the door.

THE ANSWER
19. 41.85-44.95 "So he pulled. And out of the white… came a man." He pulls hand over hand in the doorway. On "out of the white" a dark shape grows in the snow. On "came a man" (44.07) the lost hiker walks into the light: tired, snowy beard, holding the rope end with his bare hand. Alive and standing. The best shot of the video.
20. 44.95-48.50 "For two days, they had searched this mountain for one lost hiker." Memory, bright cold day, deep blue sky: the guide and searchers with lanterns and poles cross a huge snowfield, calling. Tiny people, giant mountain. A red mitten lies in the snow and nobody sees it.
21. 48.50-49.95 "That morning, they had given up." Memory, sunrise: the guide puts out his lantern and lowers his head. Long blue shadows on the snow. Very calm.
22. 49.95-51.45 "He was too weak to shout." In the storm, earlier the same day: the hiker sits against a rock, half covered in snow. He opens his mouth, only a small cloud of breath comes out. In the far distance, small lamps move past.
23. 51.45-55.20 "But then, in the snow, the end of a rope slid past his hand." Ground level: his bare hand in the snow. At 53.77 the orange rope end slides into the frame, past his fingers. On "hand" (54.64) he grabs it. The rope goes tight.
24. 55.20-56.80 "They never found him." Back in the cabin, quiet. The guide sits by the fire and looks at the rope in his hands. He follows it with his eyes across the floor.
25. 56.80-59.10 "He found them." At the other end sits the hiker in a blanket with a cup of tea, the five climbers around him, the red mitten on his other hand. He smiles and gives the rope ONE small tug. In the last 8 frames the rope snaps tight across the frame, so it loops into shot 1.

## CAMERA AND ANIMATION
- Fast and shaky in the storm, slower from the cabin on, almost still in 24-25.
- Everybody leans into the wind, hoods and coats flap, breath makes small clouds. Blinks and breathing everywhere. No looping animation.
- Start each action a few frames before its word, so it lands ON the word.

## CAPTIONS
The saved Poppins Bold default from QUALITY-LOOK.md: ONE word at a time (two only for very short words like "of a"), all lowercase, pure white, ~62 px, thin 2.5 px dark outline #1A1A1A, small soft shadow, centered at about 62% of the height, quick pop-in, no colored words, no boxes. If a face is there, move the camera framing, not the caption style.

## SOUND
The voice is always clearly on top and stays untouched. Music around -24 dB. Final mix peak at or below -1 dB.
- 0.00: rope snap and a wall of wind. The wind stays under all storm shots, lower while the voice speaks.
- 1-6: low tense pulse, boots in snow, flapping coats.
- 7: one rope creak on each number, each slightly higher.
- 8 and 10 "Six.": ALL music and wind drop to silence just before the word. Only one deep rope creak.
- 13: a long, slow rope creak on "heavy".
- 16: the storm is muffled, fire crackles, one soft step per number.
- 18: the fire sound fades, the rope creaks again.
- 19: a long low note grows and opens into warm strings on "came a man".
- 20-23: quiet piano, soft wind. On "hand", one glove-on-rope sound.
- 24-25: fire and a solo piano. After "them", one small rope creak that leads back to the start.
Use only sounds and music I already have rights to, or make them. No copyrighted music.

## RULES
Original characters only. No real brands, logos, flags, place names or readable text. Nobody is injured or dead, no blood, no smoking, and no monster or ghost images.

## RENDER SETTINGS (AMD RX 6600 8 GB, Windows Blender 4.1.1 called from WSL)
- The same settings that worked for the bread video: EEVEE, 720x1280 upscaled to 1080x1920 with lanczos, 16 samples, no Freestyle.
- PNG frames go to /mnt/d/render-cache/six-tugs/. Only ONE render process at a time. resume.sh renders only the missing frames.
- If a frame takes more than 30 seconds, stop, tell me which shot, and make its snow or mist cheaper. Never lower faces, outlines or textures.
- Encode once from the PNG frames.

## WORKFLOW (fast)
1. Build the mountain, storm, rope and cabin → ONE check image with 4 frames: shots 1, 8, 14 and 18, WITH grade.py applied, next to 4 frames from the finished bread video. Quality must match. Send it to me and continue.
2. Build all shots → ONE contact sheet with all 25 numbered stills, WITH grade.py --test applied → check it yourself first:
   - guide + exactly 5 climbers, always the same order, colors and direction
   - the hiker cannot be seen anywhere before shot 19
   - the red mitten is visible in 4 and 20, and on his hand in 19 and 25
   - every face is readable against the snow, and no shot is grey, white or one flat tint
   - the rope is readable and never cuts through bodies, hands or the door
   - name the 3 weakest shots yourself and improve them
   Then send it and WAIT for my OK.
3. Low-resolution preview with the voice. Every tug must land on its number.
4. 10-frame speed test on the heaviest shots (1, 13, 19), target under 2 s per frame. Tell me the expected total render time before you start.
5. Full render with resume.sh → finish.sh (kit/grade.py, then upscale, then captions, then sound) → /mnt/d/Shorts/six-tugs.mp4.
6. Before saying it is done, check: 59.1 s, 1080x1920, 30 fps, no black or missing frames, voice in sync at the start, at the first "six." after the count (18.75) and at "he found them." (57.02).

After each step, update ~/videos/six-tugs/PROGRESS.md, so I can stop and continue later without rebuilding anything.
Tell me the time per frame and the full path when done.
