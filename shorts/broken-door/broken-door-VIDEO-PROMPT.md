# Make a YouTube Short story: "The Broken Door"

VOICE: /mnt/d/Downloads/broken-door-VOICE.mp3 (61.9 s, already edited and mastered. Do NOT cut, stretch, speed up or re-normalize it.)
OUTPUT: /mnt/d/Shorts/broken-door.mp4, 1080x1920, 30 fps, 62.4 s, 1872 frames.

START FROM the quality of our finished videos (character style, outlines, textures, captions, render scripts) and make this one BETTER: stronger light, more action, more detail, new filter kit/grade2.py. The story, voice and ALL CHARACTERS are new.

FIRST, CHECK: the voice file, /mnt/d/Downloads/grade2.py (copy it to ~/videos/kit/grade2.py), /mnt/d/Downloads/look-reference.jpg, CHARACTER-STYLE.md, QUALITY-LOOK.md and kit/characters/CAST.md exist. Read PROGRESS.md of the finished videos and list the settings and sets that can be reused. If a file is missing, stop and tell me. If this file conflicts with technical settings that worked before, those settings win, except for the filter. Tell me in one line.

## STORY IN ONE LINE
A mob breaks down a man's door because they think he steals coal. He has been burning everything he owns to keep the hospital's babies warm, and the broken door becomes the wood that saves them.

THE VIEWER MUST UNDERSTAND, EVEN WITH THE SOUND OFF: (1) the town is freezing and one chimney smokes, (2) his house is empty and cold, (3) the pipe carries the heat to the babies next door, (4) the man who broke the door burns it to save his own son. If a shot does not make its point clear, change the shot.

## VOICE TEXT
(Exact word timing with kit/words.py. The times below were measured from this file. If words.py differs by more than 0.1 s, trust words.py.)

At midnight, forty people broke down this man's door. One hour later, that broken door saved seven lives. It was the coldest night in a hundred years. The coal train was stuck in the snow. Every house got one bucket a day. But the stove maker's chimney… never stopped smoking. "He's stealing our coal!" shouted the butcher. His son was two days old. And the hospital was freezing. One kick. Two. Three. The door crashed down. But inside… there was no coal. There was no bed. No table. Even half the floor was gone. He had burned everything he owned. And his house was still ice cold. So where was all the heat going? The butcher saw a pipe. He followed it. Up the wall. Across the roof and into the hospital next door. Seven babies were sleeping in the only warm room in town. One of them… was his son. "Why didn't you tell us?" "You didn't ask." Then, the fire started to die. And there was nothing left to burn. So the butcher picked up the door he had broken… and threw it into the fire. By morning, there wasn't one chair left in the whole town. But all seven babies were warm.

## CAST: ALL NEW
Do NOT use Gus, Rosa, Pip, Bruno, Otto, Benny, the Conductor or the people from Ten Steps, not even in the background. No photos of couples.
Same body style as always: round cream-white head, thin black arms and legs, thick outlines.
- THE STOVE MAKER: about 60, thin, long grey beard with one burnt tip, round soot-black goggles on his forehead, patched dark blue coat, soot on his cheeks. Calm eyes. Never angry.
- THE BUTCHER: very big, bald, thick red-brown beard, white apron under a heavy dark red fur-collar coat, rolled sleeves. Loud and strong, but his face shows everything.
- THE NURSE: young woman, white cap without any symbol, teal dress, tired.
- SEVEN BABIES: only round heads in blankets. Hats: red (the butcher's son), yellow, green, blue, orange, purple, pink. Always in this order from the left.
- THE CROWD: 8 detailed people with different coats, hats, scarves and ages, plus simple copies in the dark behind them, so it looks like forty.
Build the stove maker and the butcher with care and save them to kit/characters/.

## SETS
REUSE: village houses with snow added, steam train, snowstorm cards, kit lanterns and wood textures.
BUILD ONLY WHAT IS MISSING, save to kit/sets/:
1. winter-town.blend: narrow street with snow, icicles, frozen fountain. The stove maker's house and the small hospital stand side by side with a gap between them.
2. stove-house.blend: one empty room, half the floorboards missing, one giant black iron stove with an open fire mouth, roof hatch, and a door frame.
3. baby-room.blend: seven wooden cradles around a copper radiator, one window, soft curtains.
4. THE PIPE: thick copper WATER pipe from the stove, up the wall, over the roof, across the gap, into the radiator. It carries hot water only. The smoke goes out through the separate chimney.
5. THE DOOR: old dark blue door with one carved star. Whole in 12, in two halves from 13 on. Everybody must recognize it when it burns.

## CONTINUITY (must be right in every shot)
- The stove maker's house is LEFT, the hospital is RIGHT. The pipe always runs left to right.
- The door is never in its frame again after shot 13. Snow blows in from there until the end of the night.
- The clear orange window in shot 11 is the baby room of shot 24. The same radiator, the same curtains.
- The empty house has NO furniture in any shot from 13 on. In shot 33 there is not one chair in the whole town.
- Nobody touches or hurts the stove maker. The anger is only against the door.
- Midnight in 1-31, first light in 32, sunrise in 33-35.

## LOOK: FIRE AGAINST ICE
THE MAIN RULE: SHADOWS ARE DEEP COLD BLUE, LIGHT IS FIRE ORANGE, both in the same picture. This contrast is the whole look of this video.

COLOR
- Cold: rich royal blue to violet night, light blue snow. Never grey, never a white screen, never pure black.
- Fire: gold in the middle, orange around it, deep red at the edge. It lights only what is near it.
- Outside in the cold, faces are cool on one side and orange on the other. In the baby room, everything is soft gold, with blue only at the window.
- Strongest colors: the red baby hat, the butcher's red coat, the blue door.
- White captions: keep snow behind them mid-blue.

LIGHT
- Every torch, lamp and the stove is a REAL moving light: brightness flickers softly by 10-20%, never like a strobe. Limit it to 3-4 shadow-casting lights per shot, the others are glow cards.
- Blue moonlight as fill (about #5F7FFF), fire as key (about #FF9A3C), and a strong rim light behind every character, so the thick outlines stand out against the storm.
- Light tells the story: when the fire dies (28-29) the picture really gets darker and bluer. When the door burns (31) it becomes the brightest shot of the video.

SHADOWS
- Long, large, moving shadows of the crowd on snow and walls. Soft edges, contact shadows and ambient occlusion ON. Feet sink into the snow and leave footprints.

REFLECTIONS
- Screen Space Reflections ON for ice, frozen windows, copper pipe, iron stove, goggles and wet floor. Broken orange streaks of torch light on ice and icicles. Characters and clothes stay matte.

TEXTURES
- Hand-painted look: snow with wind lines and blue brush strokes, frost flowers on glass, burnt wood edges, hammered copper, black iron with rust and red heat near the fire, knitted wool. No Voronoi, nothing flat, nothing plastic.

PARTICLES (simple cards or instances, NO volumetrics)
- Three layers of snow, breath clouds, sparks that fly UP and die, small ash flakes, steam from the pipe. Never over the eyes.

OUTLINES
- Inverted-hull (Solidify) on characters, door, stove, pipe, cradles and key props, thin on houses. NO Freestyle.

DEPTH
- Something close in front in most shots: torch, icicles, door edge, cradle. Backgrounds softer, darker and bluer. Faces always sharp.

FILTERS
- Use kit/grade2.py INSTEAD of kit/grade.py. Never both. It works the same way, but has two new looks: "fire" (cold night with flames) and "hearth" (room lit by fire), plus an orange glow around flames and lamps.
- Run it on the raw, UNGRADED PNG frames: `python grade2.py FRAMES shots.json OUT`, with `--test` for one frame per shot. Nothing else on top: no second grade, glow, vignette or grain.
- If a shot looks wrong, first fix the lights in Blender, then change that shot's "strength".

Save this as ~/videos/broken-door/shots.json (update it if a cut moves):
```json
[
{"start": 1, "end": 48, "look": "fire", "strength": 0.8},
{"start": 49, "end": 95, "look": "fire", "strength": 0.8},
{"start": 96, "end": 153, "look": "fire", "strength": 0.7},
{"start": 154, "end": 203, "look": "hearth", "strength": 0.7},
{"start": 204, "end": 274, "look": "night", "strength": 0.7},
{"start": 275, "end": 326, "look": "night", "strength": 0.7},
{"start": 327, "end": 387, "look": "fire", "strength": 0.7},
{"start": 388, "end": 470, "look": "fire", "strength": 0.8},
{"start": 471, "end": 539, "look": "fire", "strength": 0.8},
{"start": 540, "end": 591, "look": "fire", "strength": 0.6},
{"start": 592, "end": 646, "look": "night", "strength": 0.7},
{"start": 647, "end": 701, "look": "fire", "strength": 0.8},
{"start": 702, "end": 749, "look": "fire", "strength": 0.8},
{"start": 750, "end": 812, "look": "fire", "strength": 0.6},
{"start": 813, "end": 856, "look": "fire", "strength": 0.6},
{"start": 857, "end": 905, "look": "fire", "strength": 0.6},
{"start": 906, "end": 961, "look": "hearth", "strength": 0.7},
{"start": 962, "end": 1028, "look": "night", "strength": 0.6},
{"start": 1029, "end": 1076, "look": "hearth", "strength": 0.7},
{"start": 1077, "end": 1114, "look": "hearth", "strength": 0.8},
{"start": 1115, "end": 1156, "look": "fire", "strength": 0.7},
{"start": 1157, "end": 1180, "look": "night", "strength": 0.7},
{"start": 1181, "end": 1236, "look": "fire", "strength": 0.7},
{"start": 1237, "end": 1333, "look": "hearth", "strength": 0.8},
{"start": 1334, "end": 1383, "look": "hearth", "strength": 0.8},
{"start": 1384, "end": 1426, "look": "hearth", "strength": 0.7},
{"start": 1427, "end": 1464, "look": "hearth", "strength": 0.7},
{"start": 1465, "end": 1523, "look": "fire", "strength": 0.6},
{"start": 1524, "end": 1574, "look": "night", "strength": 0.6},
{"start": 1575, "end": 1634, "look": "fire", "strength": 0.7},
{"start": 1635, "end": 1684, "look": "fire", "strength": 0.9},
{"start": 1685, "end": 1722, "look": "fire", "strength": 0.8},
{"start": 1723, "end": 1780, "look": "golden", "strength": 0.7},
{"start": 1781, "end": 1810, "look": "hearth", "strength": 0.7},
{"start": 1811, "end": 1872, "look": "hearth", "strength": 0.8}
]
```

## SHOTS (35, start and end in seconds)

HOOK
1. 0.00-1.61 | VOICE: At midnight, forty people | START IN MOTION, no fade in: a crowd with torches runs through a blizzard straight at the camera, boots kick up snow. Low camera racing backwards.
2. 1.61-3.18 | VOICE: broke down this man's door. | From INSIDE the dark house: a boot hits the door, on "door" (2.53) it breaks into two halves and flies past the camera with snow, splinters and orange torch light behind it.
3. 3.18-5.10 | VOICE: One hour later, that broken door | Sudden quiet, slow motion: one half of the door lies on the floor, snowflakes land on it. The camera glides close over the carved star in the wood.
4. 5.10-6.78 | VOICE: saved seven lives. | Seven tiny knitted hats, each a different color, on a line in warm firelight. We do not know yet what they mean.

THE COLD
5. 6.78-9.13 | VOICE: It was the coldest night in a hundred years. | Epic wide: small mountain town under huge stars and blowing snow, icicles as long as people, a frozen fountain. Fast drone flight down between the roofs.
6. 9.13-10.85 | VOICE: The coal train was stuck in the snow. | A steam train buried to its lamp in a giant snowdrift. Tiny men with shovels. The lamp flickers. The camera flies past its side.
7. 10.85-12.90 | VOICE: Every house got one bucket a day. | A long line of freezing people. One small bucket of coal is put into two shaking hands. Breath clouds, a lantern swings.
8. 12.90-15.65 | VOICE: But the stove maker's chimney… never stopped smoking. | Look up from the line: all chimneys are dead and white, only ONE glows orange and throws sparks into the night. All heads turn toward it.

THE MOB
9. 15.65-17.97 | VOICE: "He's stealing our coal!" shouted the butcher. | The big butcher jumps on a sledge, torch high, and shouts. Torches light up behind him one after another. Quick push-in.
10. 17.97-19.70 | VOICE: His son was two days old. | He looks down: in his big hand lies one tiny RED knitted hat. His angry face breaks for a moment.
11. 19.70-21.55 | VOICE: And the hospital was freezing. | The little hospital next to the stove maker's house: every window is thick with ice. CLUE: one single window is clear and softly orange. Nobody notices it.

THE DOOR
12. 21.55-23.38 | VOICE: One kick. Two. Three. | Three fast cuts from three angles, one kick on each number: 21.59, 22.22, 22.77. Snow falls from the roof, the hinges bend, the wood cracks. Camera shakes with each kick.
13. 23.38-24.98 | VOICE: The door crashed down. | The butcher and the snowstorm burst into the house. The camera falls back with the door. Torch light races over the walls.
14. 24.98-27.05 | VOICE: But inside… there was no coal. | Everybody stops. He turns in a circle with the torch: bare walls, dust, an empty coal bucket rolls over the floor.
15. 27.05-28.55 | VOICE: There was no bed. No table. | Torch light finds only light marks on the wall and floor where the bed and the table stood. One quick move for each.
16. 28.55-30.17 | VOICE: Even half the floor was gone. | A man almost steps into the hole: half the floorboards are missing, only beams and dark below. Another man grabs him by the collar.
17. 30.17-32.02 | VOICE: He had burned everything he owned. | The stove maker, thin, in a blanket, feeds the last chair leg into a huge iron stove. Sparks. He does not look angry, only very tired.

THE MYSTERY
18. 32.02-34.25 | VOICE: And his house was still ice cold. | Frost grows over the inside wall, breath freezes in the air, his fingers shake. The torches almost go out in the wind.
19. 34.25-35.87 | VOICE: So where was all the heat going? | Close-up of the butcher: he holds his hand over the roaring stove, then looks around the frozen room. He understands that something is wrong.
20. 35.87-37.13 | VOICE: The butcher saw a pipe. | Behind the stove, a thick copper water pipe glows in the firelight and trembles with heat. Water drips and hisses. Fast push-in.

THE CHASE
21. 37.13-38.55 | VOICE: He followed it. Up the wall. | He runs along the pipe, climbs up the wall and pushes open a roof hatch. Snow blows in. One continuous camera move with him.
22. 38.55-39.35 | VOICE: Across the roof | On the icy roof in the storm he follows the steaming pipe, SLIPS and slides toward the edge. The stove maker grabs his hand. They look at each other: the man whose door he broke just saved him.
23. 39.35-41.20 | VOICE: and into the hospital next door. | The camera shoots along the pipe over the gap between the two houses, through the wall and into darkness.

THE ANSWER
24. 41.20-44.42 | VOICE: Seven babies were sleeping in the only warm room in town. | Out of the dark into golden light: seven little cradles around a hot copper radiator, seven colored hats. A nurse sleeps on a chair. Slow, silent glide. The most beautiful shot of the video.
25. 44.42-46.10 | VOICE: One of them… was his son. | The butcher, snow on his shoulders, kneels at a cradle and puts the red hat on his baby. The tiny hand holds his finger.
26. 46.10-47.55 | VOICE: "Why didn't you tell us?" | He turns around, wet eyes. The stove maker stands in the doorway, half in shadow.
27. 47.55-48.80 | VOICE: "You didn't ask." | Close-up of the stove maker. No anger. HOLD, almost still, only firelight moves on his face.

THE LAST FIRE
28. 48.80-50.78 | VOICE: Then, the fire started to die. | The big stove: flames sink, the orange light on the walls gets smaller, blue cold comes in from the corners.
29. 50.78-52.45 | VOICE: And there was nothing left to burn. | Frost creeps over the warm radiator and toward the seven cradles. The nurse wakes up. In the empty house everybody looks at empty hands.
30. 52.45-54.45 | VOICE: So the butcher picked up the door he had broken… | He walks back to the doorway and stops in front of the broken door. On "he had broken" (53.81) he lifts both halves out of the snow. Ashamed, then sure.
31. 54.45-56.15 | VOICE: and threw it into the fire. | He throws the wood into the open stove. On "fire" (55.43) the flames EXPLODE upwards, a storm of sparks, gold light hits every face. The biggest action moment of the video.

ALL TOGETHER
32. 56.15-57.41 | VOICE: By morning, there wasn't | Fast montage in one moving shot: people run through the snow with chairs, stools and a rocking chair, passing them from hand to hand to the stove.
33. 57.41-59.35 | VOICE: one chair left in the whole town. | Sunrise, wide: the whole town sits in the snow on buckets, sledges and the frozen fountain, tired, laughing, with hot cups. Not one chair anywhere.
34. 59.35-60.33 | VOICE: But all seven | Along the seven cradles, seven colored hats, one after another, morning sun through the window.
35. 60.33-62.40 | VOICE: babies were warm. | The butcher and the stove maker sit side by side on the floor under one blanket, asleep, the baby with the red hat between them. Through the window, snow falls. In the last 8 frames a torch passes the window, so it loops into shot 1.

## CAMERA AND ANIMATION
- 1-2 and 12-13: wild, fast, close. 14-20: slow and nervous. 21-23: a real chase. 24-27: almost still. 28-29: slowly sinking. 30-32: big and fast. 33-35: calm.
- A different camera move and angle in every shot. Never two similar shots after each other. No shot where somebody only stands and waits, except 27.
- Real weight: the big butcher makes snow jump, the door bends before it breaks, people slip on ice. Short anticipation before every hit, small overshoot after it.
- Everyone alive: shivering, blinking, breath, cloth in the wind. No looping animation.
- Start each action a few frames before its word, so it lands ON the word.
- Mouths move only for quoted lines, if the kit supports it.

## CAPTIONS
The saved Poppins Bold default from QUALITY-LOOK.md: ONE word at a time (two only for very short words like "of a"), all lowercase, pure white, ~62 px, thin 2.5 px dark outline #1A1A1A, small soft shadow, centered at about 62% of the height, quick pop-in, no colored words, no boxes. If a face is there, move the camera framing, not the caption style.

## SOUND
The voice is always clearly on top and stays untouched. Music around -24 dB. Final mix peak at or below -1 dB.
- 0.00: blizzard, running boots, torches, low drums. 2: door crash on "door". 3: everything drops to a deep quiet wind. 4: one soft music-box note.
- 5-8: icy wind, low strings, creaking snow. 9: wordless crowd murmur, drums return.
- 12: three heavy hits, each louder. 13: crash, wood on the floor, storm rushes in.
- 14: SILENCE, one bucket rolls. 15-20: nervous low notes, stove roar.
- 21-23: fast strings, wind, a foot slipping on ice, a hand grab.
- 24: the storm is suddenly gone. Music box and soft breathing.
- 27 "You didn't ask.": no music at all.
- 28-29: the fire crackles slower and slower, frost creaks.
- 31: big WHOOSH of flames exactly on "fire", music opens up full and warm.
- 32: joyful fast strings, wood passed from hand to hand. 33-35: piano, birds, tiny baby sound at the end.
Use only sounds and music I already have rights to, or make them. No copyrighted music, because the video is longer than one minute.

## RULES
Original characters only. No real brands, logos, flags, place names or readable text. No red cross on the hospital or the nurse. Nobody is hurt, nobody dies, no weapons, no smoking.

## RENDER SETTINGS (AMD RX 6600 8 GB, Windows Blender 4.1.1 called from WSL)
- EEVEE with the settings that worked for the finished videos, no Freestyle.
- QUALITY TEST: render the 3 heaviest shots (1, 24, 31) with 10 frames each at 864x1536 / 16 samples. If the average is under 3 s per frame, use 864x1536 for the whole video. If not, use 720x1280. Upscale to 1080x1920 with lanczos. Tell me which one you chose and the expected total time.
- If a dark shot shows noise or color bands, raise ONLY that shot to 32 samples.
- PNG frames go to /mnt/d/render-cache/broken-door/. Only ONE render process at a time. resume.sh renders only the missing frames.
- If a frame takes more than 30 seconds, stop, tell me which shot, and make its snow, sparks or crowd cheaper. Never lower faces, outlines or textures.
- Encode once from the PNG frames.

## WORKFLOW (fast)
1. Build both main characters, the door, the stove, the pipe and the baby room → ONE check image with 4 frames: shots 2, 9, 24 and 31, WITH grade2.py applied, next to 4 frames from a finished video. This one must look better. Send it to me and continue.
2. Build all shots → ONE contact sheet with all 35 numbered stills, WITH grade2.py --test applied → check it yourself first:
   - cold blue AND fire orange are both visible, no shot is one flat tint, too dark or grey
   - the star door is easy to recognize in 2, 3, 12, 13, 30 and 31
   - the pipe runs left to right and connects in 20-24, and the clear window is visible in 11
   - seven babies, seven hats in the right order, the red one is the butcher's son
   - none of the old characters appear, no chair in 33
   - no two neighboring shots have the same angle, nothing cuts through bodies
   - look at the sheet without the voice: is the story clear? Name the 5 weakest shots and improve them
   Then send it and WAIT for my OK.
3. Low-resolution preview with the voice. Fix any action that misses its word, above all the kicks (21.59, 22.22, 22.77) and the flames (55.43).
4. The quality test from RENDER SETTINGS.
5. Full render with resume.sh → finish.sh (kit/grade2.py, then upscale, then captions, then sound) → /mnt/d/Shorts/broken-door.mp4.
6. Before saying it is done, check: 62.4 s, 1080x1920, 30 fps, no black or missing frames, voice in sync at the start, at the kicks and at "warm." (60.97).

ALERTS: if push notifications are on, send me one when the check image is ready, when the contact sheet needs my OK, when something fails, and when the final mp4 is finished.
After each step, update ~/videos/broken-door/PROGRESS.md, so I can stop and continue later without rebuilding anything.
Tell me the time per frame and the full path when done.
