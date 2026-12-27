# Make a YouTube Short story: "The Tallest Tower"

VOICE: /mnt/d/Downloads/tallest-tower-VOICE.mp3 (72.5 s, already edited and mastered. Do NOT cut, stretch, speed up or re-normalize it.)
OUTPUT: /mnt/d/Shorts/tallest-tower.mp4, 1080x1920, 30 fps, 72.9 s, 2187 frames.

THIS VIDEO MUST LOOK CLEARLY BETTER THAN THE LAST ONES. My feedback on the finished videos: every video is blue and has the same filter, the frames have large empty areas, copies look the same, there are few effects and too little animation. Keep the character style, outlines, captions and scripts that work. Change color, detail, effects and animation as described here. The story, voice and ALL CHARACTERS are new.

FIRST, CHECK: the voice file, /mnt/d/Downloads/grade3.py (copy it to kit/grade3.py), CHARACTER-STYLE.md, QUALITY-LOOK.md and kit/characters/CAST.md exist. Read PROGRESS.md of the finished videos and list sets and scripts that can be reused. If a needed file is missing, stop and tell me.
WHERE QUALITY-LOOK.md OR look-reference.jpg SAY "blue shadows", "blue fill" OR "blue night", THIS FILE WINS. Do not use the blue light setup of the old videos. For all other technical settings that worked, the old ones win. Tell me in one line.

## STORY IN ONE LINE
An architect piles stones, tables and a piano into the tallest tower. A gardener waters a dry stick with old roots. In the storm the stiff tower breaks, the bamboo bends, and it catches him by his underpants.

THE VIEWER MUST UNDERSTAND, EVEN WITH THE SOUND OFF: (1) it is a contest for the tallest thing, (2) the stick does nothing for a long time, but the roots below are alive, (3) stiff breaks and soft bends, like spaghetti, (4) the loser gets the toilet brush. If a shot does not make its point clear, change the shot.

## VOICE TEXT
(Exact word timing with kit/words.py. The times below were measured from this file. If words.py differs by more than 0.1 s, trust words.py.)

Forty days to build the tallest tower, and she's watering a stick. "It's dead, darling!" laughs the architect. He has three hundred workers, and a golden helmet. The winner gets the castle. The loser cleans its toilets. All two hundred of them. By day ten, his tower is taller than the church. Her stick is still a stick. By day twenty, he runs out of stones. So he uses tables. Bathtubs. A piano. "Higher!" But nobody looks under the ground. Down there, a hundred old roots are waking up. Then, one morning, something lifts her chair. By night, it's at her window. A week later, it's over her roof. Because that was never a stick. It's bamboo. And bamboo can grow almost a meter a day. Day forty. The architect climbs up, and puts one last chair on top. "I win!" And then comes the wind. Ever tried to snap spaghetti? When it's dry, it breaks. When it's cooked, it just wobbles. His tower is dry. Hers is cooked. The bamboo bows all the way down to the ground, and swings back up. But on the other tower, one chair falls. Then the piano. Then everything. The architect falls too. And the bamboo catches him by his underpants. Now he's hanging above the whole city, higher than anyone has ever been. "So... did I win?" The bamboo slowly bends down to her. She looks at him. And she hands him a toilet brush.

## CAST: ALL NEW
Do NOT use any character from the earlier videos (see kit/characters/CAST.md). No photos of couples.
Same body style as always: round cream-white head, thin black arms and legs, thick outlines.
- THE GARDENER: a young woman, big straw hat with a hole in it, freckles, two short dark braids, tomato-red overalls, green rubber boots. Patient, small clever smile. Not an old lady with glasses.
- THE ARCHITECT: short and wide, enormous golden helmet, orange curled mustache, purple checkered trousers, white shirt with paint spots, a megaphone on a string. Under the trousers: white underpants with red hearts, shown only in 42-48, funny and harmless.
- THE TINY KING: smaller than his crown, very long cloak carried by two pages.
- WORKERS AND CITIZENS: 12 different people (body shape, hair, hat, clothes), then mixed copies with other colors and other poses.
- ANIMALS: the SNAIL (in 2, 11, 25 and 47, a small running joke), a cat, doves, a donkey, a mole.
CLOTHES: no blue or navy on anybody. Save the gardener and the architect to kit/characters/.

## SETS
REUSE only small things: barrels, ropes, baskets, kitchen props, wood and cloth textures.
BUILD, save to kit/sets/:
1. garden.blend: small crooked house, clay pots, vegetables, fence, clothesline, hedge, a path. A second state with the bamboo.
2. tower.blend: stone base with ramps, pulleys and scaffolding, then furniture: tables, beds, bathtubs, lamps, wardrobes, piano. Built from about 60 loose pieces, so it can grow (time-lapse) and burst apart (keyframes per piece, NO physics simulation).
3. old-city.blend: roofs at different heights, church, market stands, laundry between houses, flags, a square, the castle on the hill.
4. underground.blend: cutaway with layers, stones, old roots and a glowing pulse that runs along them (animated emission along the curve).
5. bamboo: stem with rings and leaves on a curve, it can grow, sway and bend down to the ground.
6. castle-hall.blend for 8-9, small kitchen corner for 31-33.

## COLOR: THE MOST IMPORTANT CHANGE
There are 8 COLOR WORLDS. Set lights, sky, fog color and materials for each one in Blender. The filter only finishes it, it cannot save a wrongly lit shot.
- GARDEN (shots 2-4, 11, 17, 21, 23-25): jade and moss green, cream house, red clay pots, yellow flowers. Shadows deep green. Night here = GREEN moonlight and a warm window.
- CITY (shots 1, 5-6, 10, 26-28): terracotta roofs, ochre stone, white dust, turquoise-green sky and shutters. Shadows red-brown.
- SUNSET (shots 12-16): raspberry and orange sky, dark plum silhouettes, hot rim light. Shadows plum.
- ROOTS (shots 18): dark chocolate earth, amber and gold light, small glowing stones. Shadows brown.
- MORNING (shots 7, 19-20, 22): soft pink, butter yellow, fresh light green, dew. Shadows olive.
- STORM (shots 30, 34-42): olive, mustard and copper clouds, pale yellow lightning, bamboo bright green in front. Shadows dark olive. NOT grey, NOT blue.
- KITCHEN (shots 8-9, 31-33): tomato red, cream, basil green, warm copper pots. Shadows wine red.
- PEACH (shots 29, 43-48): peach, apricot and rose clouds, wet shining roofs, golden light. Shadows rose-brown.
RULES
- The fill light takes the shadow color of its world. NO standard blue fill light, NO blue world background.
- Blue may cover less than 20% of the whole video. grade3.py prints the number for every shot. If a shot says STILL BLUE, change its lights or materials, do not just raise "strength".
- When the story changes place, the color changes hard with the cut. That makes every part feel new.
- Faces stay clean cream-white in every world and are the brightest thing near the center.
- White captions: keep the area behind them medium or dark, never white or pale yellow.

## DETAIL: NO EMPTY PICTURES
- Every wide shot has THREE layers: something close to the lens (rope, leaf, bucket, railing), the action, and a living background.
- Every wide shot has at least 5 small things that move: laundry, doves, smoke from chimneys, a cat, a waving child, flags, a wheelbarrow.
- No empty floor or empty sky larger than a third of the picture. Fill it with paths, puddles, tools, shadows, clouds with shape, birds.
- Every important prop has wear: scratches, patches, paint drips, moss, nails, stitches.
- Copies in a group differ in size, color, pose and timing. No two neighbors may look the same.
- Hidden jokes in the background: a man still in the bathtub, the cook who feeds everybody, the mole with a night cap.

## EFFECTS (cheap, made of meshes and cards, no simulation, no volumetrics)
- Stone dust puffs and ground rings when something lands. Speed lines in very fast moves.
- Light beams through dust and clouds as soft transparent cards.
- Flying leaves, petals, paper and confetti, some of them close to the lens and out of focus.
- Rain streaks, splashes on roofs and copper lightning that lights the whole set for 2 frames.
- Growing glow in the roots (18), dew sparkles (19), star flash on the helmet (6), fireworks (48).
- Small camera shake for heavy landings and for the collapse. Slow motion only in 32, 38 and the first half of 41.
- Use at most 3 effects per shot, and never in front of a face or behind the captions.

## LIGHT, SHADOWS, REFLECTIONS, TEXTURES
- One warm key light, a clear direction of the sun, a strong rim light behind every character, contact shadows and ambient occlusion ON.
- One large, clear shadow in every wide shot: the tower falls over the city, bamboo leaves make a moving pattern on her house.
- Screen Space Reflections ON for helmet, brass, puddles, wet roofs, bathtub, piano and tiles.
- Hand-painted textures with visible brush strokes: stone, plaster, wood, bamboo rings, earth, cloth. No Voronoi, nothing flat, nothing plastic.
- Inverted-hull (Solidify) outlines on characters and key props, NO Freestyle. Thinner lines on small background things, so detail does not become black noise.
- Depth of field: background soft, faces always sharp.

## FILTER
- kit/grade3.py on the raw, UNGRADED PNG frames. Not grade.py and not grade2.py, never two filters. Nothing else on top: no second grade, glow, vignette or grain.
- If a shot looks too strong, lower its "strength" to 0.5.

Save this as ~/videos/tallest-tower/shots.json (update it if a cut moves):
```json
[
{"start": 1, "end": 57, "look": "city", "strength": 0.7},
{"start": 58, "end": 102, "look": "garden", "strength": 0.7},
{"start": 103, "end": 138, "look": "garden", "strength": 0.7},
{"start": 139, "end": 166, "look": "garden", "strength": 0.7},
{"start": 167, "end": 207, "look": "city", "strength": 0.7},
{"start": 208, "end": 238, "look": "city", "strength": 0.7},
{"start": 239, "end": 271, "look": "morning", "strength": 0.7},
{"start": 272, "end": 314, "look": "kitchen", "strength": 0.7},
{"start": 315, "end": 361, "look": "kitchen", "strength": 0.7},
{"start": 362, "end": 437, "look": "city", "strength": 0.7},
{"start": 438, "end": 485, "look": "garden", "strength": 0.7},
{"start": 486, "end": 543, "look": "sunset", "strength": 0.7},
{"start": 544, "end": 578, "look": "sunset", "strength": 0.7},
{"start": 579, "end": 599, "look": "sunset", "strength": 0.7},
{"start": 600, "end": 623, "look": "sunset", "strength": 0.7},
{"start": 624, "end": 649, "look": "sunset", "strength": 0.8},
{"start": 650, "end": 701, "look": "garden", "strength": 0.7},
{"start": 702, "end": 779, "look": "roots", "strength": 0.9},
{"start": 780, "end": 811, "look": "morning", "strength": 0.7},
{"start": 812, "end": 852, "look": "morning", "strength": 0.7},
{"start": 853, "end": 897, "look": "garden", "strength": 0.7},
{"start": 898, "end": 945, "look": "morning", "strength": 0.7},
{"start": 946, "end": 998, "look": "garden", "strength": 0.7},
{"start": 999, "end": 1028, "look": "garden", "strength": 0.8},
{"start": 1029, "end": 1103, "look": "garden", "strength": 0.7},
{"start": 1104, "end": 1126, "look": "city", "strength": 0.7},
{"start": 1127, "end": 1157, "look": "city", "strength": 0.7},
{"start": 1158, "end": 1211, "look": "city", "strength": 0.7},
{"start": 1212, "end": 1241, "look": "peach", "strength": 0.8},
{"start": 1242, "end": 1297, "look": "storm", "strength": 0.8},
{"start": 1298, "end": 1341, "look": "kitchen", "strength": 0.8},
{"start": 1342, "end": 1380, "look": "kitchen", "strength": 0.8},
{"start": 1381, "end": 1428, "look": "kitchen", "strength": 0.8},
{"start": 1429, "end": 1466, "look": "storm", "strength": 0.8},
{"start": 1467, "end": 1505, "look": "storm", "strength": 0.8},
{"start": 1506, "end": 1574, "look": "storm", "strength": 0.8},
{"start": 1575, "end": 1606, "look": "storm", "strength": 0.8},
{"start": 1607, "end": 1671, "look": "storm", "strength": 0.8},
{"start": 1672, "end": 1699, "look": "storm", "strength": 0.8},
{"start": 1700, "end": 1738, "look": "storm", "strength": 0.9},
{"start": 1739, "end": 1777, "look": "storm", "strength": 0.8},
{"start": 1778, "end": 1844, "look": "storm", "strength": 0.8},
{"start": 1845, "end": 1903, "look": "peach", "strength": 0.8},
{"start": 1904, "end": 1956, "look": "peach", "strength": 0.8},
{"start": 1957, "end": 2012, "look": "peach", "strength": 0.7},
{"start": 2013, "end": 2074, "look": "peach", "strength": 0.7},
{"start": 2075, "end": 2102, "look": "peach", "strength": 0.7},
{"start": 2103, "end": 2187, "look": "peach", "strength": 0.7}
]
```

## SHOTS (48: start and end in seconds, color world, voice, picture)

HOOK
1. 0.00-1.90 | city | VOICE: Forty days to build the tallest tower, | START IN MOTION, no fade in: the camera shoots straight UP along a crazy half-built tower. Workers, buckets, ropes and doves whip past the lens, stone dust in the sun.
2. 1.90-3.40 | garden | VOICE: and she's watering a stick. | HARD CUT to a tiny green garden: one thin dry stick in the earth. A small watering can goes plip, plip. The gardener smiles at the stick like at a baby. A snail watches.
3. 3.40-4.60 | garden | VOICE: "It's dead, darling!" | The architect's golden helmet and huge grin push into the frame through the hedge. He flicks the stick with one finger, it goes "doing".
4. 4.60-5.55 | garden | VOICE: laughs the architect. | He laughs so hard that the helmet drops over his eyes. Birds fly out of the hedge.

THE BET
5. 5.55-6.90 | city | VOICE: He has three hundred workers, | Crane shot over the building site: ramps, wheelbarrows, pulleys, a donkey, a cook with soup, everybody moves.
6. 6.90-7.92 | city | VOICE: and a golden helmet. | Heroic close-up from below: he polishes the helmet with his sleeve, a star of light flashes across the lens.
7. 7.92-9.02 | morning | VOICE: The winner gets the castle. | The tiny king draws back a curtain: a dream castle with balconies, gardens and fountains, confetti falls.
8. 9.02-10.48 | kitchen | VOICE: The loser cleans its toilets. | A golden toilet brush on a red velvet cushion, presented like a crown. PLANT: this is the brush from the last shot.
9. 10.48-12.04 | kitchen | VOICE: All two hundred of them. | Fast move down an endless hall with toilets left and right, each one different. A lid claps by itself.

THE STICK
10. 12.04-14.58 | city | VOICE: By day ten, his tower is taller than the church. | Time-lapse: sun and shadows race, stones jump on top of each other, the tower grows past the church bell. The bell ringer looks up and drops his sandwich.
11. 14.58-16.16 | garden | VOICE: Her stick is still a stick. | Same camera as shot 2. Nothing has changed. The snail has moved ten centimeters. HOLD.
12. 16.16-18.09 | sunset | VOICE: By day twenty, he runs out of stones. | Pink evening: a worker turns the last basket upside down, one pebble falls out. All look at the architect.
13. 18.09-19.25 | sunset | VOICE: So he uses tables. | SMASH CUT, side view: a table lands on top, soup and candle still on it, dust ring.
14. 19.25-19.96 | sunset | VOICE: Bathtubs. | A bathtub lands on the table, with a man still in it, foam flies.
15. 19.96-20.76 | sunset | VOICE: A piano. | A piano swings in on a rope and lands, all keys ring, one white key flies past the lens.
16. 20.76-21.62 | sunset | VOICE: "Higher!" | He screams into a megaphone straight at the camera, extreme wide lens, his mustache blows forward.

THE SECRET
17. 21.62-23.38 | garden | VOICE: But nobody looks under the ground. | Quiet: she waters. The camera follows ONE drop down, to the earth, and does not stop there.
18. 23.38-25.98 | roots | VOICE: Down there, a hundred old roots are waking up. | Below the ground, cutaway: the drop hits an old root. Golden light runs along it like a fuse, then into ten, then into a hundred roots. A mole with a night cap stares. The first wow moment.

IT WAKES UP
19. 25.98-27.02 | morning | VOICE: Then, one morning, | Soft pink-gold morning, dew, a spider web. She sits down on her chair with a cup of tea.
20. 27.02-28.40 | morning | VOICE: something lifts her chair. | Crack: a green tip pushes out of the earth under the chair and lifts it, tea and all. Her eyes get wide, then she grins.
21. 28.40-29.89 | garden | VOICE: By night, it's at her window. | Garden at night, GREEN moonlight and warm lamp: a bamboo shoot rises past the window, one leaf unrolls and waves. The cat inside falls off the shelf.
22. 29.89-31.51 | morning | VOICE: A week later, it's over her roof. | Fast time-lapse: ten stems shoot up around the little house, laundry and a bird house ride up with them.
23. 31.51-33.26 | garden | VOICE: Because that was never a stick. | Close-up: the old dry stick. Its brown bark cracks and peels off.
24. 33.26-34.25 | garden | VOICE: It's bamboo. | Bright shiny jade green under it. The camera pulls up, a whole green forest opens in the light.
25. 34.25-36.76 | garden | VOICE: And bamboo can grow almost a meter a day. | She stands beside a stem with a measuring stick, it grows past her knee, her hip, her hat. The snail rides up on it, happy.

DAY FORTY
26. 36.76-37.55 | city | VOICE: Day forty. | Big wide shot: the crazy tower LEFT, the bamboo RIGHT, exactly the same height, both in the clouds. The whole city below with flags and food stands.
27. 37.55-38.58 | city | VOICE: The architect climbs up, | He climbs over piano, bathtub, lamps and beds, everything wobbles, he does not notice.
28. 38.58-40.37 | city | VOICE: and puts one last chair on top. | Very careful: tongue out, one eye closed, the chair lands with a tiny "tick". He is one chair higher than the bamboo.
29. 40.37-41.36 | peach | VOICE: "I win!" | He jumps on the chair, arms up, confetti cannons, the crowd screams, the camera flies once around him.

THE WIND
30. 41.36-43.24 | storm | VOICE: And then comes the wind. | The confetti stops in the air, then all of it flies sideways. Olive-green storm wall behind him with copper lightning. His grin stays, only his eyes move.

THE SIMPLE TRUTH
31. 43.24-44.69 | kitchen | VOICE: Ever tried to snap spaghetti? | HARD CUT to a warm Italian kitchen, red and cream: two hands hold a bundle of dry spaghetti, tomatoes, basil, steam.
32. 44.69-45.99 | kitchen | VOICE: When it's dry, it breaks. | SNAP, close-up, slow motion: pieces fly at the lens.
33. 45.99-47.60 | kitchen | VOICE: When it's cooked, it just wobbles. | One cooked noodle on a fork, poked with a finger: it swings left and right and hits the cook's nose.
34. 47.60-48.86 | storm | VOICE: His tower is dry. | MATCH CUT: the dry spaghetti becomes his tower in the same position. It cracks, plaster falls.
35. 48.86-50.18 | storm | VOICE: Hers is cooked. | MATCH CUT: the noodle becomes her bamboo, same swing. Green against the dark storm.

THE STORM
36. 50.18-52.46 | storm | VOICE: The bamboo bows all the way down to the ground, | Huge movement: the whole stem bends in a big arc across the picture until its tip touches the grass. Leaves fly past the lens. She holds her hat.
37. 52.46-53.54 | storm | VOICE: and swings back up. | WHOOSH: it springs back up, the camera flies with the tip, rain drops fly off in a ring.
38. 53.54-55.70 | storm | VOICE: But on the other tower, one chair falls. | Suddenly quiet: the last chair tips over in slow motion, past his face. He watches it, only his eyes move.
39. 55.70-56.63 | storm | VOICE: Then the piano. | The piano slides out, plays a sad run of notes and disappears downwards.
40. 56.63-57.92 | storm | VOICE: Then everything. | EPIC: the tower breaks in the middle and bursts apart, tables, tubes, lamps and beds fly, dust and light beams. The square below is empty, everyone watches from behind the wall. The best shot of the video.
41. 57.92-59.24 | storm | VOICE: The architect falls too. | He falls toward the camera between a lamp and a sock, looks at the lamp, looks at us, screams without sound.
42. 59.24-61.48 | storm | VOICE: And the bamboo catches him by his underpants. | The bamboo tip swings through the picture and hooks him. The pants stretch like rubber: white with red hearts. BOING, up he goes.

THE WINNER
43. 61.48-63.43 | peach | VOICE: Now he's hanging above the whole city, | The clouds break open, warm peach light. He hangs on the tip and turns slowly. Below him the whole tiny city, wet roofs shine.
44. 63.43-65.20 | peach | VOICE: higher than anyone has ever been. | The camera goes up past him into golden clouds, a stork flies by and looks at him, a small rainbow.
45. 65.20-67.05 | peach | VOICE: "So... did I win?" | Close-up: hopeful smile, hair wet, helmet crooked. A drop falls from his nose. HOLD.
46. 67.05-69.14 | peach | VOICE: The bamboo slowly bends down to her. | The bamboo bends down like an elevator, he comes down upside down, until his face is in front of hers.
47. 69.14-70.05 | peach | VOICE: She looks at him. | Two-shot, nobody moves. The snail sits on his helmet. She blinks once.
48. 70.05-72.90 | peach | VOICE: And she hands him a toilet brush. | She gives him the golden brush from shot 8. His smile falls. Behind them fireworks start over the castle. In the last 10 frames the camera shoots UP along the bamboo, so it loops into shot 1.

## CONTINUITY (must be right in every shot)
- When both are visible: his tower LEFT, her bamboo RIGHT.
- Shots 2 and 11 use exactly the same camera. Only the light and the snail are different.
- Order in the tower from bottom to top: stone, table, bathtub, piano, more furniture, the last chair. It falls in the reverse order.
- The stick is dry and brown until 23, only its roots are alive. The bamboo comes out of the earth right beside it.
- Bamboo height: chair in 20, window in 21, over the roof in 22, clouds in 26.
- The storm starts in 30. The square is empty from then on, all people stand safe behind the city wall. Nobody is hurt. From that shot on only the architect is on the tower, no workers, no animals, nobody in the bathtub.
- The architect keeps the crooked helmet until the end. The gardener is never surprised by the storm.
- The golden brush in 8 and 48 is the same model.

## CAMERA AND ANIMATION
- UP AND DOWN IS THE LANGUAGE OF THIS VIDEO: tall pictures, camera moves along the tower and the bamboo. Use the whole 9:16 height.
- Three layers of movement in every shot: the main action, the body (breath, blink, hair, cloth) and the world (leaves, dust, birds, clouds).
- CARTOON TIMING: anticipation, fast action, overshoot, settle, then a short hold on the face. Animate on curves, no linear moves, no sliding feet.
- REACTIONS: every joke gets a face. Use eye darts, slow blinks, a dropped jaw, one raised eyebrow. The reaction comes 4-8 frames AFTER the action.
- Squash and stretch on furniture, bathtub, trousers and bamboo, never on heads.
- A different angle and camera move in every shot, except the planned pairs 2/11, 32/34 and 33/35.
- 11, 38, 45 and 47 are almost still. That makes the loud shots stronger. No effects there.
- Start each action a few frames before its word, so it lands ON the word.
- Mouths move only for quoted lines, if the kit supports it.

## CAPTIONS
The saved Poppins Bold default from QUALITY-LOOK.md: ONE word at a time (two only for very short words like "of a"), all lowercase, pure white, ~62 px, thin 2.5 px dark outline #1A1A1A, small soft shadow, centered at about 62% of the height, quick pop-in, no colored words, no boxes. If a face is there, move the camera framing, not the caption style.

## SOUND
The voice is always clearly on top and stays untouched. Music around -24 dB. Final mix peak at or below -1 dB.
- 1: hammers, pulleys and drums in one fast rhythm. 2: everything stops, only "plip, plip".
- 5-7: proud brass band. 8: choir sings one holy note. 9: toilet lids clap like castanets.
- 10: ticking and building sounds in the rhythm of the music. 11: one cricket.
- 13-15: three heavy landings, each one deeper, then all piano strings. 16: megaphone squeak.
- 17: music fades, one falling drop. 18: deep warm hum that grows, small bells run along the roots.
- 20: crack, tea cup rattles. 22-25: happy growing music, every bamboo ring makes a "pop".
- 28: silence and one tiny "tick". 29: crowd, trumpets, confetti. 30: all of it is blown away by one gust.
- 31-33: little mandolin tune, snap, boing.
- 36-37: wood groans, big whoosh. 38: silence. 39: the piano plays while it falls. 40: huge crash.
- 42: rubber stretch and BOING on "underpants". 43: soft music box. 45-47: only wind and one drop.
- 48: a small sad trombone, then fireworks and the drums from shot 1.
Use only sounds and music I already have rights to, or make them. No copyrighted music, because the video is longer than one minute.

## RULES
Original characters only. No real brands, logos, country flags, place names or readable text. Nobody is hurt. No weapons, no smoking. The toilets are clean, no dirty jokes.

## RENDER SETTINGS (AMD RX 6600 8 GB, Windows Blender 4.1.1 called from WSL)
- EEVEE, no Freestyle.
- SHARPNESS TEST with the 3 heaviest shots (5, 26, 40), 5 frames each, 16 samples: 1080x1920, then 864x1536, then 720x1280. Take the LARGEST size that stays under 5 seconds per frame on average. Upscale to 1080x1920 with lanczos only if needed. Tell me the size and the expected total time before the full render.
- If the detail is too heavy: link copies instead of duplicating them, use fewer polygons far away, hide what the camera does not see. Do not remove the detail near the camera.
- If a shot shows noise or color bands, raise ONLY that shot to 32 samples.
- PNG frames go to /mnt/d/render-cache/tallest-tower/. Before every Blender job, check that no other render is running. Never stop a render you did not start. resume.sh renders only the missing frames.
- If a frame takes more than 30 seconds, stop, tell me which shot and make its background cheaper.
- Encode once from the PNG frames, high quality (x264, CRF 16, preset slow, yuv420p).

## WORKFLOW
1. Build both characters, garden, tower, one city view and the roots → ONE check image with 8 frames, ONE FROM EVERY COLOR WORLD: shots 2, 5, 18, 16, 20, 31, 40 and 43, WITH grade3.py applied, and below them 4 frames from finished videos. The 8 must look clearly different from each other and richer than the old ones. Send it to me and WAIT for my OK, because this decides the look.
2. Build all shots → CONTACT SHEETS WITH 2 STILLS PER SHOT (first action and reaction), 96 pictures, numbered 1a, 1b, 2a, 2b and so on, on 3 sheets of 32 pictures, WITH grade3.py applied. Check them yourself first:
   - a and b of a shot are clearly different, otherwise the shot has too little animation
   - blue under 20%, no shot marked STILL BLUE, at least 5 color worlds easy to see from far away
   - no large empty areas, no copies that look the same
   - tower left, bamboo right, same camera in 2 and 11, matching pictures in 32/34 and 33/35
   - faces are funny and easy to read, effects never cover faces or captions
   - nothing cuts through bodies, furniture or the bamboo
   - hands, props and body shapes cannot be misread as anything rude. Change the pose if they can
   - look at the sheets without the voice: is the story clear? Name the 6 weakest shots and improve them
   Then send them and WAIT for my OK.
   (grade3.py --test grades only the middle frame. For the two stills, make a second shots file with one entry per still, or grade a small folder with those frames.)
3. Low-resolution preview WITH sound. Fix any action that misses its word, above all "Higher" (20.80), "I win" (40.37), "everything" (56.99) and "underpants" (60.73).
4. The sharpness test from RENDER SETTINGS.
5. Full render with resume.sh → finish.sh (kit/grade3.py, then upscale if needed, then captions, then sound) → /mnt/d/Shorts/tallest-tower.mp4.
6. Before saying it is done, check: 72.9 s, 1080x1920, 30 fps, no black or missing frames, voice in sync at the start, at "everything" and at "brush" (71.64), and tell me the blue share of the whole video.

ALERTS: if push notifications are on, send me one when the check image needs my OK, when the contact sheets need my OK, when something fails, and when the final mp4 is finished.
After each step, update ~/videos/tallest-tower/PROGRESS.md, so I can stop and continue later without rebuilding anything.
Tell me the time per frame and the full path when done.
