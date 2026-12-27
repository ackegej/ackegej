# Make a YouTube Short story: "The Wrong Way"

VOICE: /mnt/d/Downloads/wrong-way-VOICE.mp3 (70.2 s, already edited and mastered. Do NOT cut, stretch, speed up or re-normalize it.)
OUTPUT: /mnt/d/Shorts/wrong-way.mp4, 1080x1920, 30 fps, 70.6 s, 2118 frames.

START FROM the quality of our finished videos (character style, outlines, textures, captions, render scripts). This story is a fast, funny CARTOON ADVENTURE high in the sky: balloons, forty geese, huge clouds, big colors. The story, voice and ALL CHARACTERS are new.

FIRST, CHECK: the voice file, kit/grade2.py (if it is missing there, copy it from /mnt/d/Downloads/grade2.py), /mnt/d/Downloads/look-reference.jpg, CHARACTER-STYLE.md, QUALITY-LOOK.md and kit/characters/CAST.md exist. Read PROGRESS.md of the finished videos and list settings and sets that can be reused. If a needed file is missing, stop and tell me. If this file conflicts with technical settings that worked before, those settings win, except for the filter. Tell me in one line.

## STORY IN ONE LINE
A baron with forty geese races an old lady with a ball of wool. She reads the wind with her thread and wins, his geese fly south for the winter with him on board, and in spring they bring back the socks he had to wash.

THE VIEWER MUST UNDERSTAND, EVEN WITH THE SOUND OFF: (1) the finish line is on the RIGHT and she floats LEFT, (2) the thread shows that the wind below blows the other way, (3) she goes down and flies right, (4) the geese finish the bread, turn around and take the baron away, (5) the clean socks are HER socks from the bet. If a shot does not make its point clear, change the shot.

## VOICE TEXT
(Exact word timing with kit/words.py. The times below were measured from this file. If words.py differs by more than 0.1 s, trust words.py.)

The balloon race starts, and she flies the wrong way. "The finish line is over there, Grandma!" yells the baron. He has tied forty geese to his basket, with a loaf of bread hanging in front of their beaks. And he shoots ahead like a rocket. The bet is simple. The loser washes the winner's socks. But the old lady just drifts backwards, knitting. Then she drops her ball of wool over the side. It falls, and falls, until a long red thread hangs under her balloon. By sunset, the baron can see the finish line. So he puts on his sleeping cap. "Wake me when I've won." Now the old lady looks down. And the bottom of her thread is pointing the other way. Right at the finish line. So she lets out some hot air. The balloon sinks, slows down, and starts flying forward. Fast. Ever seen two escalators, side by side? One goes up, one goes down. You don't push them. You just step on the right one. That's the sky. Up here, the wind blows south. Down there, it blows north. A balloon can't steer. It can only pick a floor. Meanwhile, the geese eat the last crumb of bread. They look around. It's autumn. And in autumn, geese only fly one way. At sunrise, the old lady crosses the finish line, still knitting. The baron wakes up, and stretches. "Did I win?" A camel looks at him. Then, in spring, the geese finally come home. And every single one is carrying a clean sock.

## CAST: ALL NEW
Do NOT use Gus, Rosa, Pip, Bruno, Otto, Benny, the Conductor or characters from Ten Steps, The Broken Door, The Rice Ship and The Dancing Ship. No photos of couples.
Same body style as always: round cream-white head, thin black arms and legs, thick outlines.
- THE OLD LADY: very small and round, huge round glasses that make her eyes big, lavender hair in a bun with two knitting needles in it, mustard-yellow cardigan, green scarf. Always relaxed, always knitting.
- THE BARON: very tall and thin, very long chin, lilac tailcoat, silver top hat, brass goggles. Loud, proud, long waving arms. At night: striped sleeping cap over the goggles.
- FORTY GEESE: 3 detailed geese for close-ups, simple copies for the rest. Tiny goggles. They act like ONE person: all heads turn at the same moment.
- THE CAMEL: long eyelashes, completely unimpressed, chews slowly.
- Other racers and the crowd: simple, different faces and colors.
Build the old lady, the baron and one goose with care and save them to kit/characters/.

## SETS
REUSE: sky, clouds, grass, trees, flowers, wood and cloth textures, crowd copies.
BUILD ONLY WHAT IS MISSING, save to kit/sets/:
1. balloon.blend: ONE hot-air balloon model with basket and burner, used with different cloth. Old lady = colorful patchwork, like a knitted blanket. Baron = black and silver stripes. Other racers = plain colors.
2. cloud-sky.blend: two cloud layers, high and low, that move in opposite directions. Clouds are painted meshes and cards, NO volumetrics.
3. goose-team: V formation with soft ribbons and the loaf on a fishing rod. One wing loop, shifted in time.
4. thread: a curve that can bend LEFT at the top and RIGHT at the bottom. Hand-animated, NO cloth or rope simulation.
5. escalators.blend: small bright hall, two escalators, no signs or text.
6. finish: two wooden towers with a checkered ribbon. desert.blend: dunes, one palm tree.

## CONTINUITY (must be right in every shot)
- DIRECTION IS THE WHOLE STORY: finish line = north = RIGHT of the picture. South = LEFT. Never mirror a shot.
- HIGH wind blows LEFT, LOW wind blows RIGHT. Clouds, scarves, smoke and the thread always follow the wind of their own height.
- The old lady flies LEFT until 21, hangs still in 21, and flies RIGHT from 22 on.
- The baron flies RIGHT until 33 and LEFT from 34 on.
- Her sack of red-and-white socks hangs on the BARON'S basket from 8 until the desert. In 38 it still hangs there.
- The loaf gets smaller: whole in 5, half in 15, one crumb in 31.
- The red thread hangs under her balloon from 12 on, also at the finish in 35.
- The ribbons on the geese are loose and soft. No animal is hurt, all geese are happy, the baron is unhurt.
- No sand, dunes or palm tree may be recognizable before 38, that is the joke. In 37 the background is only a soft blur.

## LOOK: LIGHT, SHADOWS, REFLECTIONS, FILTERS
THE MAIN RULE STAYS: SHADOWS ARE COOL BLUE-PURPLE, LIGHTS ARE WARM. Never tint the whole picture with one color.

COLOR
- Day: rich deep blue sky, crisp white clouds with lilac undersides, many bright balloons. Never pale.
- Sunset: orange and pink cloud tops, violet valleys. Night: royal blue, big moon, silver cloud edges. Sunrise: giant orange sun with purple shadows.
- Desert: warm sand against a strong blue sky and blue shadows, NOT everything yellow.
- The red thread is the strongest color in 11-12 and 17-18. Keep other red things out of those shots.
- White captions: keep the clouds behind them mid-blue or mid-lilac, never pure white.

LIGHT AND SHADOWS
- One warm key light (about #FFC98A), BLUE fill (about #6F8CFF), a rim light behind every character.
- Balloons throw one large, clear shadow over clouds, fields and roofs in wide shots.
- The burner flame lights faces warmly from below at sunset and at night.
- Contact shadows and ambient occlusion ON. Hands really hold wool, ropes and cup.

REFLECTIONS
- Screen Space Reflections ON for glasses, goggles, brass, the cup, the tea and the escalator metal. Clouds and sun mirror in the glasses as painterly streaks. Clothes and faces stay matte.

TEXTURES
- Hand-painted look: knitted wool with visible stitches, patchwork cloth with seams, woven basket, soft feathers with brush strokes, brushed clouds. No Voronoi, nothing flat, nothing plastic.

OUTLINES
- Inverted-hull (Solidify) on characters, geese near the camera, balloons, thread and key props. NO Freestyle.
- The thread must be easy to see on a phone: make it thicker in wide shots.

DEPTH
- Something close in front in most shots: basket edge, rope, wing, cloud. Backgrounds softer and bluer. Faces always sharp.

FILTERS
- kit/grade2.py on the raw, UNGRADED PNG frames. Not kit/grade.py, never both. Nothing else on top: no second grade, glow, vignette or grain.
- If a shot looks wrong, first fix the lights in Blender, then change that shot's "strength".

Save this as ~/videos/wrong-way/shots.json (update it if a cut moves):
```json
[
{"start": 1, "end": 36, "look": "day", "strength": 0.7},
{"start": 37, "end": 82, "look": "day", "strength": 0.7},
{"start": 83, "end": 157, "look": "day", "strength": 0.7},
{"start": 158, "end": 214, "look": "day", "strength": 0.7},
{"start": 215, "end": 274, "look": "day", "strength": 0.7},
{"start": 275, "end": 328, "look": "day", "strength": 0.8},
{"start": 329, "end": 359, "look": "day", "strength": 0.7},
{"start": 360, "end": 418, "look": "day", "strength": 0.7},
{"start": 419, "end": 491, "look": "day", "strength": 0.7},
{"start": 492, "end": 561, "look": "day", "strength": 0.7},
{"start": 562, "end": 612, "look": "day", "strength": 0.7},
{"start": 613, "end": 689, "look": "day", "strength": 0.7},
{"start": 690, "end": 758, "look": "golden", "strength": 0.7},
{"start": 759, "end": 806, "look": "golden", "strength": 0.7},
{"start": 807, "end": 842, "look": "golden", "strength": 0.7},
{"start": 843, "end": 894, "look": "golden", "strength": 0.7},
{"start": 895, "end": 969, "look": "golden", "strength": 0.7},
{"start": 970, "end": 1006, "look": "golden", "strength": 0.7},
{"start": 1007, "end": 1058, "look": "fire", "strength": 0.7},
{"start": 1059, "end": 1085, "look": "golden", "strength": 0.7},
{"start": 1086, "end": 1106, "look": "golden", "strength": 0.7},
{"start": 1107, "end": 1151, "look": "golden", "strength": 0.8},
{"start": 1152, "end": 1174, "look": "golden", "strength": 0.8},
{"start": 1175, "end": 1234, "look": "day", "strength": 0.7},
{"start": 1235, "end": 1273, "look": "day", "strength": 0.7},
{"start": 1274, "end": 1332, "look": "day", "strength": 0.7},
{"start": 1333, "end": 1362, "look": "golden", "strength": 0.7},
{"start": 1363, "end": 1408, "look": "golden", "strength": 0.7},
{"start": 1409, "end": 1448, "look": "golden", "strength": 0.7},
{"start": 1449, "end": 1528, "look": "golden", "strength": 0.7},
{"start": 1529, "end": 1598, "look": "night", "strength": 0.7},
{"start": 1599, "end": 1622, "look": "night", "strength": 0.6},
{"start": 1623, "end": 1642, "look": "night", "strength": 0.7},
{"start": 1643, "end": 1717, "look": "night", "strength": 0.8},
{"start": 1718, "end": 1811, "look": "golden", "strength": 0.8},
{"start": 1812, "end": 1867, "look": "day", "strength": 0.7},
{"start": 1868, "end": 1893, "look": "day", "strength": 0.7},
{"start": 1894, "end": 1934, "look": "day", "strength": 0.7},
{"start": 1935, "end": 2012, "look": "day", "strength": 0.8},
{"start": 2013, "end": 2118, "look": "day", "strength": 0.8}
]
```

## SHOTS (40, start and end in seconds)

HOOK
1. 0.00-1.21 | VOICE: The balloon race starts, | START IN MOTION, no fade in: a starting flag whips past the lens, a crowd of colorful balloons shoots up around the camera, all heading RIGHT.
2. 1.21-2.72 | VOICE: and she flies the wrong way. | One patchwork balloon drifts LEFT, straight through all the others, bumping them softly. The tiny old lady in it knits and does not even look up. Everybody stares.
3. 2.72-5.22 | VOICE: "The finish line is over there, Grandma!" yells the baron. | The baron leans far out of his basket and points RIGHT with his whole long arm. His goggles jump on his nose.

THE GEESE
4. 5.22-7.13 | VOICE: He has tied forty geese to his basket, | Big reveal: the camera pulls back along soft ribbons to forty geese in a V in front of his balloon, all with tiny goggles.
5. 7.13-9.15 | VOICE: with a loaf of bread hanging in front of their beaks. | Close-up: a golden loaf swings on a fishing rod, forty beaks snap after it and miss.
6. 9.15-10.92 | VOICE: And he shoots ahead like a rocket. | WHOOSH: the geese pull, the balloon stretches like rubber and flies off to the RIGHT, his hat stays in the air for a second and then follows him.

THE BET
7. 10.92-11.98 | VOICE: The bet is simple. | Quick look back to the starting field: the baron and the old lady shake hands. Behind them are both baskets, each with a big sack.
8. 11.98-13.95 | VOICE: The loser washes the winner's socks. | PLANT, must be very clear: the old lady hangs her big sack of dirty RED-AND-WHITE striped socks on the baron's basket. He holds his nose, one sock has a little stink cloud.

THE PLAN
9. 13.95-16.36 | VOICE: But the old lady just drifts backwards, knitting. | Calm wide shot: high above the clouds she floats LEFT, tea cup on the edge of the basket, needles click.
10. 16.36-18.70 | VOICE: Then she drops her ball of wool over the side. | Close-up: she looks at the red ball, weighs it in her hand, and lets it fall on purpose. A small clever smile.
11. 18.70-20.40 | VOICE: It falls, and falls, | The camera falls together with the red ball, through one cloud, then a second, a surprised bird looks after it.
12. 20.40-22.98 | VOICE: until a long red thread hangs under her balloon. | Very tall shot from the side: tiny balloon at the top, the endless red thread straight down through the whole picture.

THE SLEEP
13. 22.98-25.27 | VOICE: By sunset, the baron can see the finish line. | Orange sky: far away on the RIGHT, two towers with a checkered ribbon between them. The baron looks through a brass telescope, a huge eye fills the lens.
14. 25.27-26.85 | VOICE: So he puts on his sleeping cap. | He pulls the cap down over his goggles and gets into a bed that fills the whole basket.
15. 26.85-28.05 | VOICE: "Wake me when I've won." | He says it to the nearest goose. The goose only looks at the bread. CLUE: the loaf is already half eaten.

THE THREAD
16. 28.05-29.80 | VOICE: Now the old lady looks down. | She lifts her huge glasses and leans over the edge. View straight down, deep and dizzy.
17. 29.80-32.30 | VOICE: And the bottom of her thread is pointing the other way. | KEY SHOT, side view: the upper half of the thread bends LEFT, the lower half bends clearly RIGHT. High clouds move left, low clouds move right. Hold until everybody understands.
18. 32.30-33.55 | VOICE: Right at the finish line. | The camera follows the lower end of the thread to the RIGHT: tiny towers glow on the horizon.

THE FLOOR
19. 33.55-35.25 | VOICE: So she lets out some hot air. | She puts the knitting down for the first time and pulls a rope. The top of the balloon opens, warm air shimmers out, the burner flame gets small.
20. 35.25-36.18 | VOICE: The balloon sinks, | The balloon sinks through a thick pink cloud, only the top still looks out, then it is gone.
21. 36.18-36.86 | VOICE: slows down, | Below the cloud: she hangs still. Her scarf falls down. HOLD, one breath of silence.
22. 36.86-38.38 | VOICE: and starts flying forward. | The scarf lifts and whips to the RIGHT, then the thread, then the whole balloon.
23. 38.38-39.14 | VOICE: Fast. | She races RIGHT over treetops and roofs, the tea stands horizontal in the air. She knits again.

THE SIMPLE TRUTH
24. 39.14-41.15 | VOICE: Ever seen two escalators, side by side? | HARD CUT to a bright, clean hall: two escalators side by side, one red, one blue. The old lady stands in front with her bag.
25. 41.15-42.44 | VOICE: One goes up, one goes down. | Front view: a man rides up, a dog rides down, they look at each other in the middle.
26. 42.44-44.40 | VOICE: You don't push them. You just step on the right one. | A strong man pushes against the wrong escalator, sweating, and gets nowhere. The old lady simply steps on the other one and glides away.
27. 44.40-45.40 | VOICE: That's the sky. | MATCH CUT: the two escalators become two rivers of wind in the sky, one above the other, same position and colors: red above, blue below.
28. 45.40-46.93 | VOICE: Up here, the wind blows south. | Upper layer: painted red wind lines and clouds stream LEFT, a kite flies along.
29. 46.93-48.28 | VOICE: Down there, it blows north. | The camera drops down: painted blue wind lines and clouds stream RIGHT, the old lady shoots through.
30. 48.28-50.93 | VOICE: A balloon can't steer. It can only pick a floor. | Side view like a cartoon elevator: the balloon goes up, stops, goes LEFT. Goes down, stops, goes RIGHT. A small bell each time.

THE LAST CRUMB
31. 50.93-53.25 | VOICE: Meanwhile, the geese eat the last crumb of bread. | Night, big moon, the finish line is very close on the RIGHT. One crumb floats in the moonlight, one goose snaps it. The baron snores.
32. 53.25-54.07 | VOICE: They look around. | Forty geese turn their heads at the same moment, left, right, then into the camera. HOLD.
33. 54.07-54.74 | VOICE: It's autumn. | One orange leaf sails slowly through the picture. Forty pairs of eyes follow it.
34. 54.74-57.22 | VOICE: And in autumn, geese only fly one way. | All forty turn around together. The basket swings in a big circle, the baron sleeps on, and they fly LEFT, away from the finish line. The towers get small behind them.

THE FINISH
35. 57.22-60.37 | VOICE: At sunrise, the old lady crosses the finish line, still knitting. | Epic wide shot in front of a giant sun: she flies through the checkered ribbon, confetti, a cheering crowd. The ribbon wraps around her like a scarf. The best shot of the video.

THE CAMEL
36. 60.37-62.24 | VOICE: The baron wakes up, and stretches. | Close-up: he stretches happily in his bed, eyes still closed, big smile, warm light. We see only him and the pillow.
37. 62.24-63.10 | VOICE: "Did I win?" | He pushes up his sleeping cap, opens his arms and waits for applause. Behind him the picture is still out of focus and yellow.
38. 63.10-64.46 | VOICE: A camel looks at him. | Wide: an endless desert, the balloon hangs flat over a palm tree. A camel stands right beside the bed and chews. Nobody moves. HOLD.

THE SOCKS
39. 64.46-67.05 | VOICE: Then, in spring, the geese finally come home. | Green field with flowers. The old lady sits at a table with the winner's cup, looks up: a big V of geese comes from the LEFT.
40. 67.05-70.60 | VOICE: And every single one is carrying a clean sock. | The camera flies along the V: forty geese, forty shining clean red-and-white socks waving like flags. Last in the line, the tired baron rides the camel, soap foam on his head, clothes pegs on his coat. One sock lands on her cup. In the last 10 frames a new race flag swings past the lens, so it loops into shot 1.

## CAMERA AND ANIMATION
- CARTOON TIMING: clear anticipation, fast action, small overshoot, then a short hold on the funny face. Squash and stretch on balloons, bread and geese, never on human heads.
- FEEL THE HEIGHT: look down past the basket, clouds rush by close to the lens, tiny villages far below.
- A different angle and camera move in every shot. Never two similar shots after each other, except the planned pair 26/27.
- 21, 32 and 38 are almost still, so the fast shots feel faster.
- In every shot longer than 2.3 seconds add one extra visual change (a reveal, a second action or a funny background detail), but not in 17 and 38. One clear main action per shot.
- Everyone alive: blinks, breathing, cloth, feathers. Geese never flap in perfect copy, but their heads turn together.
- Start each action a few frames before its word, so it lands ON the word.
- Mouths move only for quoted lines, if the kit supports it.

## CAPTIONS
The saved Poppins Bold default from QUALITY-LOOK.md: ONE word at a time (two only for very short words like "of a"), all lowercase, pure white, ~62 px, thin 2.5 px dark outline #1A1A1A, small soft shadow, centered at about 62% of the height, quick pop-in, no colored words, no boxes. If a face is there, move the camera framing, not the caption style.

## SOUND
The voice is always clearly on top and stays untouched. Music around -24 dB. Final mix peak at or below -1 dB.
- 1: flag snap, burners, crowd, fast happy music. 2: the music stumbles, only knitting needles click.
- 4-6: geese honk like a small brass band, big whoosh on "rocket".
- 9-12: soft wind, needles, a light pizzicato tune. 11: a long falling whistle.
- 13-15: lazy proud tune, a yawn. 17: music stops, one clear bell when the thread bends.
- 19: hiss of air. 21: total silence. 23: wind and full music hit on "Fast".
- 24-26: silly elevator music, our own. 30: one "ding" per floor.
- 31: snoring, crickets, one small "snap". 32: silence. 33: a leaf rustles. 34: one loud honk, then drums.
- 35: the melody opens up big and beautiful, crowd and confetti.
- 36: birds and a harp. 38: everything stops. Only slow chewing and a little wind.
- 39-40: happy music returns, honking in rhythm, a small bell when the sock lands.
Use only sounds and music I already have rights to, or make them. No copyrighted music, because the video is longer than one minute.

## RULES
Original characters only. No house or basket carried by bunches of small balloons, and nothing that looks like a character from a known film. No real brands, logos, flags of countries, place names or readable text. Nobody and no animal is hurt, no weapons, no smoking.

## RENDER SETTINGS (AMD RX 6600 8 GB, Windows Blender 4.1.1 called from WSL)
- EEVEE with the settings that worked for the finished videos, no Freestyle.
- QUALITY TEST: render the 3 heaviest shots (1, 35, 40) with 10 frames each at 864x1536 / 16 samples. If the average is under 3 s per frame, use 864x1536 for the whole video. If not, use 720x1280. Upscale to 1080x1920 with lanczos. Tell me which one you chose and the expected total time.
- If sky or night shots show noise or color bands, raise ONLY that shot to 32 samples.
- PNG frames go to /mnt/d/render-cache/wrong-way/. Before every Blender job, check that no other render is running. Never stop a render you did not start. resume.sh renders only the missing frames.
- If a frame takes more than 30 seconds, stop, tell me which shot, and make its clouds, geese or crowd cheaper. Never lower faces, outlines or textures.
- Encode once from the PNG frames.

## WORKFLOW (fast)
1. Build the old lady, the baron, the goose, the balloon and the cloud sky → ONE check image with 4 frames: shots 2, 4, 17 and 38, WITH grade2.py applied, next to 4 frames from a finished video. Quality must match or be better. Send it to me and continue.
2. Build all shots → ONE contact sheet with all 40 numbered stills, WITH grade2.py --test applied → check it yourself first:
   - directions: finish RIGHT, high wind LEFT, low wind RIGHT, in every shot
   - the thread in 17 clearly bends two ways, even when the picture is small
   - her sock sack hangs on the baron's basket, and the socks in 40 have the same stripes
   - the escalators in 26 and the winds in 27 have the same position and colors
   - none of the old characters appear, the desert cannot be recognized before 38
   - faces are funny and easy to read, no shot is pale, too dark or one flat tint
   - nothing cuts through bodies, baskets, ribbons or wings
   - look at the sheet without the voice: is the story clear? Name the 5 weakest shots and improve them
   Then send it and WAIT for my OK.
3. Low-resolution preview with the voice. Fix any action that misses its word, above all "rocket" (10.27), "Fast" (38.38), the turn of the geese (from 54.78) and the camel (63.34).
4. The quality test from RENDER SETTINGS.
5. Full render with resume.sh → finish.sh (kit/grade2.py, then upscale, then captions, then sound) → /mnt/d/Shorts/wrong-way.mp4.
6. Before saying it is done, check: 70.6 s, 1080x1920, 30 fps, no black or missing frames, voice in sync at the start, at "Fast", at "camel" and at "sock" (69.41).

ALERTS: if push notifications are on, send me one when the check image is ready, when the contact sheet needs my OK, when something fails, and when the final mp4 is finished.
After each step, update ~/videos/wrong-way/PROGRESS.md, so I can stop and continue later without rebuilding anything.
Tell me the time per frame and the full path when done.
