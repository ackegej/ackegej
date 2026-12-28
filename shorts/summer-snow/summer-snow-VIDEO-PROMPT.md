# Make a YouTube Short story: "Summer Snow"

VOICE: /mnt/d/Downloads/summer-snow-VOICE.mp3 (72.8 s, already edited and mastered. Do NOT cut, stretch, speed up or re-normalize it.)
OUTPUT: /mnt/d/Shorts/summer-snow.mp4, 1080x1920, 30 fps, 73.2 s, 2196 frames.

USE THE NEW LOOK FROM "THE TALLEST TOWER": own colors for every act, full detailed scenes, effects, three layers of animation. Never go back to the blue look of the older videos. The story, voice and ALL CHARACTERS are new. This one is a funny mystery that turns into a big action chase.

FIRST, CHECK: the voice file, /mnt/d/Downloads/grade4.py (copy it to kit/grade4.py, keep kit/grade3.py), CHARACTER-STYLE.md, QUALITY-LOOK.md and kit/characters/CAST.md exist. Read PROGRESS.md of tallest-tower and the other finished videos and list sets, effects and scripts that can be reused. If a needed file is missing, stop and tell me.
WHERE QUALITY-LOOK.md OR look-reference.jpg SAY "blue shadows", "blue fill" OR "blue night", THIS FILE WINS. For all other technical settings that worked, the old ones win. Tell me in one line.

## STORY IN ONE LINE
White flakes fall in summer and the mayor sells ski tickets. One girl sees that they do not melt: it is ash, the mountain is waking up. Nobody listens, so she offers free ice cream and saves the whole town.

THE VIEWER MUST UNDERSTAND, EVEN WITH THE SOUND OFF: (1) the flakes do not melt, (2) every danger sign becomes a new ticket for the mayor, (3) the mountain is like a shaken bottle and he is hitting the cap, (4) the free ice cream was a trick to save them. If a shot does not make its point clear, change the shot.

## VOICE TEXT
(Exact word timing with kit/words.py. The times below were measured from this file. If words.py differs by more than 0.1 s, trust words.py.)

It's snowing in the middle of summer, and only one girl notices it isn't melting. Everyone else goes crazy. Kids build snowmen. And the mayor puts on his skis. "The world's first summer ski resort! Five coins each!" But the girl holds a snowflake over a candle. Nothing. It smells like burnt matches. "Mr. Mayor, that's not snow!" "Of course it is, sweetie. Five coins." The next morning, the fountain is boiling. "A hot tub!" cheers the mayor. Ten coins. That night, the top of the mountain glows red. "Free lighting!" Ever shaken a bottle of soda? From the outside, you see nothing. But inside, it's just waiting for someone to open it. That's the mountain. And right now, the mayor is on top of it, hammering in his flag. She yells. She rings the church bell. Nobody listens. So she stops warning them. "FREE ICE CREAM! Across the river!" Ten seconds later, the whole town is empty. Up on the mountain, the mayor swings one last time. Clink. BOOM! And it turns out, he really can ski. Down the mountain, through the town, straight through his own ticket booth, with a river of lava right behind him. The bridge is burning. He jumps. He lands on the other side, face first. The lava hits the water, hisses, and stops. Everyone is safe. The mayor looks up at the girl. "How did you know?" "Snow melts." Then the whole town turns to her. "So... where's the ice cream?"

## CAST: ALL NEW
Do NOT use any character from the earlier videos (see kit/characters/CAST.md). No photos of couples.
Same body style as always: round cream-white head, thin black arms and legs, thick outlines.
- THE GIRL: about nine, small, short curly black hair, mustard beret, violet dungarees, big coral scarf that she pulls over her nose outside. A bag with jars and tweezers. Calm, curious, speaks with her eyebrows.
- THE MAYOR: pear-shaped, bald with ONE long hair combed over his head, white sideburns, much too tight raspberry-and-white striped ski suit, golden chain. His one hair is a running joke: proud, wet, standing up, in his face. In 14-15 a long striped swimsuit.
- THE TOWN: 12 different people in swimsuits and winter hats together, then mixed copies with other colors, sizes and poses. Seen again and again: a grandpa on a tray, a dog with a snow hat, a woman with a melon.
- The girl's cat, a pigeon, a yellow rubber duck.
CLOTHES: no blue or navy on anybody. Save the girl and the mayor to kit/characters/.

## SETS
REUSE from the kit: houses, market stands, laundry, church, trees, bridge parts, dust, leaves, light beams and fireworks cards, wood and stone textures. Change their colors and place them differently, so it does not look like the Tallest Tower city.
BUILD ONLY WHAT IS MISSING, save to kit/sets/:
1. summer-town.blend: small town on a slope with a square, fountain, main street straight down to the river, wooden bridge on the RIGHT, a hill on the other side.
2. mountain.blend: outside with a round summit like a bottle cap, and a cutaway with glowing pressure. The summit can fly off in pieces.
3. attic.blend: the girl's room with jars, stones, drawings, candle.
4. ticket-booth.blend: unfolds like a pop-up book, breaks into about 30 pieces.
5. soda.blend: glass bottle without a label, bubbles inside, crown cap.
6. lava.blend: a flow as a mesh with an animated glowing texture that moves along the street, a dark crust, and a hard black version. NO fluid simulation.
7. bell-tower.blend: one small room, bell, rope, window.

## COLOR: 8 COLOR WORLDS
Set lights, sky, fog color and materials for each one in Blender. The filter only finishes it, it cannot save a wrongly lit shot.
- MEADOW (shots 1-7, 11-12, 24, 26, 28-31): lime and warm green hills, coral roofs, sunflower yellow, towels in pink and red, flakes white with a hint of pink. Shadows olive. The sky is pale mint to cream, not blue.
- CANDLE (shots 8-10, 25, 27): amber flame, dark chocolate wood, small gold reflections in jars. Shadows brown.
- STEAM (shots 13-15): mint and turquoise-green steam, cream stone, coral swimsuits. Shadows deep green.
- CRIMSON (shots 16-17): wine-red night, black mountain, glowing orange crown. Shadows burgundy. NO blue night.
- SODA (shots 18-20): bright orange and cream studio, glass with golden bubbles. Shadows burnt orange.
- SULFUR (shots 21-23, 32-33): lemon and mustard sky, brown rock, pale steam. Shadows dark ochre.
- LAVA (shots 34-41, 43): red, gold and orange against black smoke, strong contrast. Shadows dark red-brown.
- DUSK (shots 42, 44-50): peach and apricot sky, soft rose ash, last gold rim light. Shadows plum-rose.
RULES
- The fill light takes the shadow color of its world. NO standard blue fill light, NO blue world background.
- Blue may cover less than 20% of the whole video. grade4.py prints the number for every shot. If a shot says STILL BLUE, change its lights or materials, do not just raise "strength".
- When the story changes place, the color changes hard with the cut. That makes every part feel new.
- Faces stay clean cream-white in every world and are the brightest thing near the center.
- White captions: keep the area behind them medium or dark, never white or pale yellow.

## DETAIL: NO EMPTY PICTURES
- Every wide shot has THREE layers: something close to the lens (rope, leaf, bucket, railing), the action, and a living background.
- Every wide shot has at least 5 small things that move: laundry, doves, smoke from chimneys, a cat, a waving child, flags, a wheelbarrow.
- No empty floor or empty sky larger than a third of the picture. Fill it with paths, puddles, tools, shadows, clouds with shape, birds.
- Every important prop has wear: scratches, patches, paint drips, moss, nails, stitches.
- Copies in a group differ in size, color, pose and timing. No two neighbors may look the same.
- Hidden jokes in the background: the grandpa on the tray, the duck that survives everything, snowmen with sunglasses.

## EFFECTS (cheap, made of meshes and cards, no simulation, no volumetrics)
- FALLING ASH in every outside shot before 34: three layers of flakes (big and blurry close to the lens, medium, tiny far away). It falls slower and more crooked than snow and lies as soft grey-white layers on everything.
- Steam curtains (13-15, 43-44), bubbles, small sparks and embers with a glow, heat shimmer as a light moving distortion card.
- ERUPTION (34): 1 white flash frame, summit pieces, a layered red-gold fountain, black smoke balls with copper lightning, a shock wave ring, 12 frames of camera shake.
- CHASE (35-41): speed lines, ski tracks with sparks, flying tickets and coins, orange light that flickers over all walls.
- Slow motion only in 41 and the first half of 32.
- Use at most 3 effects per shot, and never in front of a face or behind the captions.

## LIGHT, SHADOWS, REFLECTIONS, TEXTURES
- One warm key light, a clear direction of the sun, a strong rim light behind every character, contact shadows and ambient occlusion ON.
- One large, clear shadow in every wide shot: the mountain falls over the town, sunflowers over the square, the running crowd over the bridge.
- Screen Space Reflections ON for fountain water, glass, golden chain, coins, river and the bell.
- Hand-painted textures with visible brush strokes: stone, plaster, wood, ash layers, rock, wool, cloth. No Voronoi, nothing flat, nothing plastic.
- Inverted-hull (Solidify) outlines on characters and key props, NO Freestyle. Thinner lines on small background things, so detail does not become black noise.
- Depth of field: background soft, faces always sharp.

## FILTER
- kit/grade4.py on the raw, UNGRADED PNG frames. Only this one, never two filters. Nothing else on top: no second grade, glow, vignette or grain.
- If a shot looks too strong, lower its "strength" to 0.5.

Save this as ~/videos/summer-snow/shots.json (update it if a cut moves):
```json
[
{"start": 1, "end": 52, "look": "meadow", "strength": 0.7},
{"start": 53, "end": 97, "look": "meadow", "strength": 0.7},
{"start": 98, "end": 128, "look": "meadow", "strength": 0.8},
{"start": 129, "end": 172, "look": "meadow", "strength": 0.7},
{"start": 173, "end": 204, "look": "meadow", "strength": 0.7},
{"start": 205, "end": 252, "look": "meadow", "strength": 0.7},
{"start": 253, "end": 341, "look": "meadow", "strength": 0.7},
{"start": 342, "end": 407, "look": "candle", "strength": 0.8},
{"start": 408, "end": 427, "look": "candle", "strength": 0.8},
{"start": 428, "end": 476, "look": "candle", "strength": 0.8},
{"start": 477, "end": 528, "look": "meadow", "strength": 0.7},
{"start": 529, "end": 593, "look": "meadow", "strength": 0.7},
{"start": 594, "end": 657, "look": "steam", "strength": 0.7},
{"start": 658, "end": 706, "look": "steam", "strength": 0.7},
{"start": 707, "end": 737, "look": "steam", "strength": 0.7},
{"start": 738, "end": 804, "look": "crimson", "strength": 0.8},
{"start": 805, "end": 840, "look": "crimson", "strength": 0.8},
{"start": 841, "end": 881, "look": "soda", "strength": 0.8},
{"start": 882, "end": 920, "look": "soda", "strength": 0.8},
{"start": 921, "end": 1006, "look": "soda", "strength": 0.8},
{"start": 1007, "end": 1035, "look": "sulfur", "strength": 0.8},
{"start": 1036, "end": 1088, "look": "sulfur", "strength": 0.8},
{"start": 1089, "end": 1124, "look": "sulfur", "strength": 0.8},
{"start": 1125, "end": 1144, "look": "meadow", "strength": 0.7},
{"start": 1145, "end": 1180, "look": "candle", "strength": 0.7},
{"start": 1181, "end": 1210, "look": "meadow", "strength": 0.7},
{"start": 1211, "end": 1251, "look": "candle", "strength": 0.7},
{"start": 1252, "end": 1282, "look": "meadow", "strength": 0.8},
{"start": 1283, "end": 1314, "look": "meadow", "strength": 0.8},
{"start": 1315, "end": 1338, "look": "meadow", "strength": 0.8},
{"start": 1339, "end": 1378, "look": "meadow", "strength": 0.7},
{"start": 1379, "end": 1461, "look": "sulfur", "strength": 0.8},
{"start": 1462, "end": 1481, "look": "sulfur", "strength": 0.8},
{"start": 1482, "end": 1509, "look": "lava", "strength": 1},
{"start": 1510, "end": 1568, "look": "lava", "strength": 0.9},
{"start": 1569, "end": 1589, "look": "lava", "strength": 0.9},
{"start": 1590, "end": 1610, "look": "lava", "strength": 0.9},
{"start": 1611, "end": 1654, "look": "lava", "strength": 0.9},
{"start": 1655, "end": 1707, "look": "lava", "strength": 0.9},
{"start": 1708, "end": 1739, "look": "lava", "strength": 0.9},
{"start": 1740, "end": 1763, "look": "lava", "strength": 0.9},
{"start": 1764, "end": 1827, "look": "dusk", "strength": 0.8},
{"start": 1828, "end": 1862, "look": "lava", "strength": 0.9},
{"start": 1863, "end": 1901, "look": "dusk", "strength": 0.7},
{"start": 1902, "end": 1942, "look": "dusk", "strength": 0.7},
{"start": 1943, "end": 1985, "look": "dusk", "strength": 0.7},
{"start": 1986, "end": 2020, "look": "dusk", "strength": 0.7},
{"start": 2021, "end": 2057, "look": "dusk", "strength": 0.7},
{"start": 2058, "end": 2114, "look": "dusk", "strength": 0.7},
{"start": 2115, "end": 2196, "look": "dusk", "strength": 0.7}
]
```

## SHOTS (50: start and end in seconds, color world, voice, picture)

HOOK
1. 0.00-1.75 | meadow | VOICE: It's snowing in the middle of summer, | START IN MOTION, no fade in: people in swimsuits, sunflowers, a melon stand, and thick white flakes fall on everything. The camera races through the square at child height.
2. 1.75-3.24 | meadow | VOICE: and only one girl notices | Everybody runs past the camera cheering. Only one girl stands completely still in the crowd and looks at her hand.
3. 3.24-4.25 | meadow | VOICE: it isn't melting. | Extreme close-up: a flake lies on her warm palm in full sun. One second. Nothing. It is a tiny grey-white crumb, not a star. Her eyes get narrow.

SUMMER SNOW
4. 4.25-5.73 | meadow | VOICE: Everyone else goes crazy. | Fast wide shot: snowball fight in swimsuits, a grandpa on a tray, a dog with a snow hat, a man skis down the market stand.
5. 5.73-6.81 | meadow | VOICE: Kids build snowmen. | A row of snowmen with sunglasses and ice cones. CLUE: they are grey underneath, and one crumbles to dust when a child sneezes.
6. 6.81-8.41 | meadow | VOICE: And the mayor puts on his skis. | Close-up: old wooden skis click on, the camera goes up along a much too tight striped ski suit to his proud face with ONE long hair.
7. 8.41-11.38 | meadow | VOICE: "The world's first summer ski resort! Five coins each!" | He pulls a rope: a big colorful ticket booth unfolds like a pop-up book. A line of people forms in one second. Coins rain into his hat.

THE CANDLE
8. 11.38-13.58 | candle | VOICE: But the girl holds a snowflake over a candle. | HARD CUT to her dark attic room, full of jars, stones and drawings: tweezers hold the flake above the flame, gold light on her face.
9. 13.58-14.24 | candle | VOICE: Nothing. | Macro: the flame dances around the flake. It does not melt, it only glows a little at the edge. HOLD.
10. 14.24-15.86 | candle | VOICE: It smells like burnt matches. | She sniffs, her nose wrinkles. Beside her the cat sneezes and jumps away from the window, where white flakes fall.
11. 15.86-17.61 | meadow | VOICE: "Mr. Mayor, that's not snow!" | She pushes to the front of the line and holds the jar up to him. He is three times as tall.
12. 17.61-19.76 | meadow | VOICE: "Of course it is, sweetie. Five coins." | He pats her hat, does not look at the jar and sticks a ticket on her forehead.

IT GETS WORSE
13. 19.76-21.90 | steam | VOICE: The next morning, the fountain is boiling. | Early turquoise light: big bubbles in the town fountain, steam rolls over the square, a pigeon lifts its feet and flies off.
14. 21.90-23.55 | steam | VOICE: "A hot tub!" cheers the mayor. | The mayor sits on the edge in a striped swimsuit with a rubber duck, feet high above the water. He holds up a sign with a bathtub picture on it.
15. 23.55-24.57 | steam | VOICE: Ten coins. | A coin lands on the counter: cling. The girl drops an egg into the fountain with a spoon, and takes it out hard-boiled. She looks into the camera.
16. 24.57-26.80 | crimson | VOICE: That night, the top of the mountain glows red. | Big night shot: dark wine-red sky, black mountain, a red glowing crown, red light on all roofs. Quiet and beautiful and scary.
17. 26.80-28.00 | crimson | VOICE: "Free lighting!" | The mayor turns off a street lamp with a satisfied face, his whole face is red from the mountain.

THE SIMPLE TRUTH
18. 28.00-29.37 | soda | VOICE: Ever shaken a bottle of soda? | HARD CUT to a bright orange world: a hand shakes a glass bottle wildly, no label.
19. 29.37-30.68 | soda | VOICE: From the outside, you see nothing. | The bottle stands still on the table. Harmless. One drop runs down.
20. 30.68-33.54 | soda | VOICE: But inside, it's just waiting for someone to open it. | The camera dives through the glass: thousands of bubbles push each other up against the cap. Slowly a finger comes to the cap.

THE MOUNTAIN
21. 33.54-34.50 | sulfur | VOICE: That's the mountain. | MATCH CUT: the bottle becomes the mountain in the same position and shape. Cutaway: glowing pressure below, the summit is the cap.
22. 34.50-36.27 | sulfur | VOICE: And right now, the mayor is on top of it, | The camera shoots up through the rock and comes out at the top: the tiny mayor stands on the smoking summit, yellow sky.
23. 36.27-37.47 | sulfur | VOICE: hammering in his flag. | Clang: he hits the flagpole. With every hit a crack runs around the pole and a little steam comes out. He waves it away.

NOBODY LISTENS
24. 37.47-38.15 | meadow | VOICE: She yells. | She stands on a barrel, whole body yells. All the people wear ear warmers.
25. 38.15-39.33 | candle | VOICE: She rings the church bell. | Inside the tower: she hangs on the rope, flies up and down with the huge bell, dust and light beams.
26. 39.33-40.34 | meadow | VOICE: Nobody listens. | Below, the people dance to the bell as if it was music. HOLD on her face in the tower window.
27. 40.34-41.70 | candle | VOICE: So she stops warning them. | Slow push-in on her: she breathes out, looks at an ice cream cone in the crowd. One eyebrow goes up.
28. 41.70-42.74 | meadow | VOICE: "FREE ICE CREAM! | She yells through a gramophone horn from the tower, the sound waves blow hats off.
29. 42.74-43.80 | meadow | VOICE: Across the river!" | All heads turn at once. Pupils get big. One frame of total silence, then all run.
30. 43.80-44.61 | meadow | VOICE: Ten seconds later, | Stampede across the bridge to the RIGHT: grandpa on the tray, dog, bathers, the ticket line, a baby carriage with skis. Dust cloud.
31. 44.61-45.94 | meadow | VOICE: the whole town is empty. | Empty square, one ski still turns, a hat lands. The last snowman falls to dust. CLUE: even the cats are gone.

THE CLINK
32. 45.94-48.70 | sulfur | VOICE: Up on the mountain, the mayor swings one last time. | Extreme low angle: he lifts the hammer slowly far behind his head, tongue out, clouds turn around him.
33. 48.70-49.36 | sulfur | VOICE: Clink. | Tiny sound, tiny crack. He looks down. Total stillness, one pebble rolls. HOLD.

BOOM
34. 49.36-50.30 | lava | VOICE: BOOM! | THE BEST SHOT OF THE VIDEO: the summit flies off like a bottle cap, a gigantic red-gold fountain, glowing rocks, lightning in the black smoke, the shock wave rolls down over the forest.

THE CHASE
35. 50.30-52.28 | lava | VOICE: And it turns out, he really can ski. | The mayor shoots out of the smoke on his skis, flag in his hand, the one hair stands straight up. Perfect elegant turns, mouth wide open.
36. 52.28-52.98 | lava | VOICE: Down the mountain, | Camera skis backwards in front of him, trees and rocks whip past close to the lens, sparks fly.
37. 52.98-53.67 | lava | VOICE: through the town, | He races through narrow streets, laundry wraps around his head like a scarf, windows glow orange.
38. 53.67-55.14 | lava | VOICE: straight through his own ticket booth, | CRASH: wood, tickets and coins explode around the camera. A ticket sticks to his forehead, like hers before.
39. 55.14-56.90 | lava | VOICE: with a river of lava right behind him. | From the front: his face big, behind him a wall of glowing lava fills the main street. The lava pushes the rubber duck in front of it.
40. 56.90-57.98 | lava | VOICE: The bridge is burning. | He sees it: flames on the wooden bridge, planks fall. His eyes jump to the camera and back.
41. 57.98-58.76 | lava | VOICE: He jumps. | SLOW MOTION: he flies over the river, arms and skis spread, burning bridge below, sparks, the crowd's faces on the other side.

SAFE
42. 58.76-60.90 | dusk | VOICE: He lands on the other side, face first. | SPLAT into soft mud, he slides ten meters and stops exactly in front of the girl's shoes.
43. 60.90-62.05 | lava | VOICE: The lava hits the water, | Glowing lava meets the river: white steam shoots up like a curtain.
44. 62.05-63.36 | dusk | VOICE: hisses, and stops. | The front turns black and hard, cracks glow, get dark. A black wall stands at the river bank.
45. 63.36-64.75 | dusk | VOICE: Everyone is safe. | Calm wide shot, peach evening: the whole town stands on the hill, grey with ash, wrapped in towels. Behind the river the houses still stand. One long quiet breath.
46. 64.75-66.16 | dusk | VOICE: The mayor looks up at the girl. | He lifts his muddy face very slowly, the hair falls over his nose. She stands above him against the light.
47. 66.16-67.32 | dusk | VOICE: "How did you know?" | Close-up of him, small voice, big eyes.
48. 67.32-68.56 | dusk | VOICE: "Snow melts." | Close-up of her: calm. She opens her hand, the same flake is still there. She blows it away.
49. 68.56-70.45 | dusk | VOICE: Then the whole town turns to her. | A hundred heads turn at the same time. Spoons and empty cones come up. Zoom on her, she swallows.
50. 70.45-73.20 | dusk | VOICE: "So... where's the ice cream?" | The grandpa asks, the dog holds a bowl. She smiles too wide and slowly walks backwards out of the picture. In the last 10 frames a real white snowflake falls on the lens, so it loops into shot 1.

## CONTINUITY (must be right in every shot)
- DIRECTION: mountain LEFT, river and bridge RIGHT. The crowd runs RIGHT, the mayor skis RIGHT, the lava flows RIGHT.
- The flakes never melt, never become water, and turn to dust when touched. In 3 and 48 it is the same flake.
- The ash layer grows: thin in 1, ankle-deep in 7, knee-deep at the fountain, grey instead of white in 24.
- The girl wears her scarf over her nose outside, until 47.
- Nobody touches the boiling water. The mayor sits on the edge with his feet up.
- Bottle in 19 and mountain in 21: same position, same outline.
- Everyone, all animals too, is across the bridge before 34. The lava never touches a person or an animal. It stays in the main street, the houses still stand in 45. Nobody is hurt, the mayor lands in soft mud.
- The mayor: flag in his hand from 34 to 41, a ticket on his forehead from 38 on.

## CAMERA AND ANIMATION
- THE CAMERA TELLS THE MYSTERY: slow and close with the girl, fast and wide with the crazy town. From 35 to 41 the camera never stands still.
- Three layers of movement in every shot: the main action, the body (breath, blink, hair, cloth) and the world (leaves, dust, birds, clouds).
- CARTOON TIMING: anticipation, fast action, overshoot, settle, then a short hold on the face. Animate on curves, no linear moves, no sliding feet.
- REACTIONS: every joke gets a face. Use eye darts, slow blinks, a dropped jaw, one raised eyebrow. The reaction comes 4-8 frames AFTER the action.
- Squash and stretch on the mayor's belly, booth, bell and bottle, never on heads.
- A different angle and camera move in every shot, except the planned pair 19/21.
- 9, 26, 33 and 48 are almost still. That makes the loud shots stronger.
- Start each action a few frames before its word, so it lands ON the word.
- Mouths move only for quoted lines, if the kit supports it.

## CAPTIONS
The saved Poppins Bold default from QUALITY-LOOK.md: ONE word at a time (two only for very short words like "of a"), all lowercase, pure white, ~62 px, thin 2.5 px dark outline #1A1A1A, small soft shadow, centered at about 62% of the height, quick pop-in, no colored words, no boxes. If a face is there, move the camera framing, not the caption style.

## SOUND
The voice is always clearly on top and stays untouched. Music around -24 dB. Final mix peak at or below -1 dB.
- 1: summer music and sleigh bells together, funny and wrong. 3: the music gets quiet, one low strange note.
- 4-7: happy oompah band, cash register. 8-9: only the candle and her breath.
- 12: stamp sound. 13: big bubbles. 15: one coin.
- 16: deep hum of the mountain, crickets stop.
- 18-20: happy jingle, our own, shaking, then a pressure hiss that gets higher and higher and cuts off.
- 21-23: low rumble, three metal hits in rhythm, each one with a small hiss.
- 25: huge bell. 27: silence, one breath. 28: echo over the whole valley. 29: silence, then a wild drum roll and feet.
- 31: wind and one squeaking ski. 32: a long rising tone. 33: a tiny "clink" in complete silence.
- 34: the biggest sound of the video, short, then a ringing tone. 35-39: fast chase music with drums, skis, crash of wood.
- 41: everything stops, only wind. 42: splat. 43-44: loud hiss that slowly dies.
- 45-48: soft single notes, birds come back. 49: a slow creak while all heads turn. 50: a small cheeky final chord.
Use only sounds and music I already have rights to, or make them. No copyrighted music, because the video is longer than one minute.

## RULES
Original characters only. No real brands, logos, country flags, place names or readable text (the mayor's flag shows only one hair on raspberry red). Nobody is hurt, no weapons, no smoking.

## RENDER SETTINGS (AMD RX 6600 8 GB, Windows Blender 4.1.1 called from WSL)
- EEVEE, no Freestyle.
- SHARPNESS TEST with the 3 heaviest shots (4, 34, 39), 5 frames each, 16 samples: 1080x1920, then 864x1536, then 720x1280. Take the LARGEST size that stays under 5 seconds per frame on average. Upscale to 1080x1920 with lanczos only if needed. Tell me the size and the expected total time before the full render.
- If the detail is too heavy: link copies instead of duplicating them, use fewer polygons far away, hide what the camera does not see. Do not remove the detail near the camera.
- If a shot shows noise or color bands, raise ONLY that shot to 32 samples.
- PNG frames go to /mnt/d/render-cache/summer-snow/. Before every Blender job, check that no other render is running. Never stop a render you did not start. resume.sh renders only the missing frames.
- If a frame takes more than 30 seconds, stop, tell me which shot and make its background cheaper.
- Encode once from the PNG frames, high quality (x264, CRF 16, preset slow, yuv420p).

## WORKFLOW
1. Build the girl, the mayor, the town, the attic, the mountain and the ash → ONE check image with 8 frames, ONE FROM EVERY COLOR WORLD: shots 1, 8, 13, 16, 20, 23, 34 and 47, WITH grade4.py applied, and below them 4 frames from The Tallest Tower. The 8 must look clearly different from each other and at least as rich as the tower. Send it to me and WAIT for my OK, because this decides the look.
2. Build all shots → CONTACT SHEETS WITH 2 STILLS PER SHOT (first action and reaction), 100 pictures, numbered 1a, 1b, 2a, 2b and so on, on 4 sheets of 25 pictures, WITH grade4.py applied. Check them yourself first:
   - a and b of a shot are clearly different, otherwise the shot has too little animation
   - blue under 20%, no shot marked STILL BLUE, at least 6 color worlds easy to see from far away
   - no large empty areas, no copies that look the same
   - mountain left, river right, everyone runs right
   - the flakes look like strange snow at first and like ash later, never like rain or feathers
   - bottle and mountain match, the bridge is empty before the eruption
   - faces are funny and easy to read, effects never cover faces or captions
   - nothing cuts through bodies, skis or walls
   - hands, props and body shapes cannot be misread as anything rude. Change the pose if they can
   - look at the sheets without the voice: is the story clear? Name the 6 weakest shots and improve them
   Then send them and WAIT for my OK.
   (grade4.py --test grades only the middle frame. For the two stills, make a second shots file with one entry per still, or grade a small folder with those frames.)
3. Low-resolution preview WITH sound. Fix any action that misses its word, above all "FREE" (41.74), "Clink" (48.76), "BOOM" (49.48), "booth" (54.92) and "jumps" (58.13).
4. The sharpness test from RENDER SETTINGS.
5. Full render with resume.sh → finish.sh (kit/grade4.py, then upscale if needed, then captions, then sound) → /mnt/d/Shorts/summer-snow.mp4.
6. Before saying it is done, check: 73.2 s, 1080x1920, 30 fps, no black or missing frames, voice in sync at the start, at "BOOM" and at "cream" (72.06), and tell me the blue share of the whole video.

ALERTS: if push notifications are on, send me one when the check image needs my OK, when the contact sheets need my OK, when something fails, and when the final mp4 is finished.
After each step, update ~/videos/summer-snow/PROGRESS.md, so I can stop and continue later without rebuilding anything.
Tell me the time per frame and the full path when done.
