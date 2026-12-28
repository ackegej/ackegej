# Make a YouTube Short story: "The Statue"

VOICE: /mnt/d/Downloads/the-statue-VOICE.mp3 (64.7 s, already edited and mastered. Do NOT cut, stretch, speed up or re-normalize it. The silent moment at 32.1-33.7 is planned.)
OUTPUT: /mnt/d/Shorts/the-statue.mp4, 1080x1920, 30 fps, 67.8 s, 2034 frames.

USE THE NEW QUALITY of The Tallest Tower and Summer Snow: own colors for every act, full detailed scenes, effects, three layers of animation. Never go back to the blue look of the older videos. The story, voice and ALL CHARACTERS are new. This one is a warm comedy with a real, emotional ending. It has fast jokes, but the last 15 seconds must be calm and honest.

FIRST, CHECK: the voice file, /mnt/d/Downloads/grade5.py (copy it to kit/grade5.py, keep the older ones), CHARACTER-STYLE.md, QUALITY-LOOK.md and kit/characters/CAST.md exist. Read PROGRESS.md of the finished videos and list sets, effects and scripts that can be reused. If a needed file is missing, stop and tell me.
WHERE QUALITY-LOOK.md OR look-reference.jpg SAY "blue shadows", "blue fill" OR "blue night", THIS FILE WINS. For all other technical settings that worked, the old ones win. Tell me in one line.

## STORY IN ONE LINE
An innocent man hides from the police as a statue, secretly helps the people who tell him their secrets, and in the end the police chief apologizes to the statue without knowing that it is him.

THE VIEWER MUST UNDERSTAND, EVEN WITH THE SOUND OFF: (1) he is a real man covered in plaster and the town thinks he is the new statue, (2) he did not steal the watch, (3) at night he fixes what people told him, (4) the magpie was the thief, (5) the chief is sorry and gets his answer. If a shot does not make its point clear, change the shot.

## VOICE TEXT
(Exact word timing with kit/words.py. The times below were measured from this file. If words.py differs by more than 0.1 s, trust words.py.)

The police are right behind him. So he jumps onto an empty pedestal, and freezes. And the whole town starts clapping. Because he's covered in white plaster from head to toe. And today, everyone is waiting for the new statue. "It looks so real!" says the mayor. They think he stole the mayor's gold watch. He didn't. But nobody believed him. So now he can't move. Not when it rains. Not when he has to sneeze. Not even when a dog lifts its leg. But in the evening, people come to the statue, and tell him their secrets. The baker's roof is leaking. A boy's kite is stuck on the church. And an old lady is afraid of the dark. So when the town falls asleep, the statue climbs down. In the morning, the roof is fixed. The kite is back. And a little lamp is burning at the old lady's door. "It's a miracle!" Now they bring him flowers. And cake. So much cake. Only the police chief keeps on searching. He even hangs the wanted poster on the statue. Then, on day ten, a magpie lands on the statue's head. And in its beak is the mayor's gold watch. The whole square goes silent. That night, the chief comes back alone. He takes off his hat. "I hunted an innocent man. And now I can never tell him I'm sorry." The statue looks down at him. "You just did."

## CAST: ALL NEW
Do NOT use any character from the earlier videos (see kit/characters/CAST.md). No photos of couples.
Same body style as always: round cream-white head, thin black arms and legs, thick outlines.
- THE MAN / THE STATUE: tall, slim, messy hair, big nose, rolled-up sleeves, vest, big boots, GREEN EYES. Two versions: before the plaster (olive vest, brown hair, sponge in his belt, only in 1 and 8-10) and as the statue: everything matte white with fine cracks, only the eyes stay green. The eyes do the acting.
- HIS POSE: a frozen running step, one foot in the air, one arm stretched out. EXACTLY the same pose in every day shot. Save it as a pose and reuse it.
- THE POLICE CHIEF: stocky, big grey mustache, tired eyes, dark green uniform, too small hat. Serious, stubborn, a good man. No weapon.
- THE MAYOR: a tall lady in a coral dress with a ribbon and a big golden chain. Not the mayor from Summer Snow.
- THE SCULPTOR: tiny man with a giant beret and clay on his hands. A small running joke.
- THE BAKER (round, flour, yellow umbrella), THE BOY (gap in his teeth, red kite), THE OLD LADY (very small, green shawl, no glasses).
- THE MAGPIE, black and white, clever. THE DOG, small and proud.
- TOWN: 12 different people in their best clothes, then mixed copies with other colors, sizes and poses.
CLOTHES: no blue or navy on anybody. Save the man, the statue version and the chief to kit/characters/.

## SETS
REUSE from the kit: houses, market stands, church, laundry, bakery props, lanterns, flowers, confetti, dust, rain, light beams, wood and stone textures. Change colors and layout, so it does not look like the earlier towns.
BUILD ONLY WHAT IS MISSING, save to kit/sets/:
1. statue-square.blend: round square with the stone pedestal in the middle, red curtain on a wooden frame, steps, fountain, bakery LEFT, church BEHIND, a narrow lane RIGHT.
2. mayor-office.blend: small corner with a window, velvet cushion, ladder outside.
3. bakery-inside, only a small corner. Bakery roof and church tower tip for the night work.
4. plaster cart that bursts (white cards and puffs, NO simulation).
5. cake mountain: 8 different cakes, mixed.

## COLOR: 7 COLOR WORLDS
Set lights, sky, fog color and materials for each one in Blender. The filter only finishes it, it cannot save a wrongly lit shot.
- MARKET (shots 1-7, 11, 14, 31-32): apricot walls, terracotta roofs, mint-green awnings, cream sky, red curtain. Shadows warm brown.
- HONEY (shots 8-10, 18, 28-30, 33-36): honey yellow, cream, chocolate, colorful cakes and flowers. Shadows caramel.
- RAIN (shots 12-13, 17): moss green and olive rain, wet shining stones, one yellow umbrella. Shadows dark green. NOT blue.
- EVENING (shots 15-16): coral and orange sky, long shadows, first lamps. Shadows wine red.
- LANTERN (shots 19-23, 26): plum-brown night, AMBER moon, warm windows. Shadows aubergine. NO blue night.
- ROSEGOLD (shots 24-25, 27, 44): rose and pale gold morning, dew, soft mist. Shadows soft red-brown.
- CANDLELIT (shots 37-43): almost monochrome dark brown, only ONE warm lantern, white statue. Shadows deep brown. The quietest picture of the video.
- THE WHITE STATUE is the brightest, calmest thing in every picture. Everything around him is colorful, so the eye finds him in half a second.
RULES
- The fill light takes the shadow color of its world. NO standard blue fill light, NO blue world background.
- Blue may cover less than 20% of the whole video. grade5.py prints the number for every shot. If a shot says STILL BLUE, change its lights or materials, do not just raise "strength".
- When the story changes place, the color changes hard with the cut. That makes every part feel new.
- Faces stay clean cream-white in every world and are the brightest thing near the center.
- White captions: keep the area behind them medium or dark, never white or pale yellow.

## DETAIL: NO EMPTY PICTURES
- Every wide shot has THREE layers: something close to the lens (rope, leaf, bucket, railing), the action, and a living background.
- Every wide shot has at least 5 small things that move: laundry, doves, smoke from chimneys, a cat, a waving child, flags, a wheelbarrow.
- No empty floor or empty sky larger than a third of the picture. Fill it with paths, puddles, tools, shadows, clouds with shape, birds.
- Every important prop has wear: scratches, patches, paint drips, moss, nails, stitches.
- Copies in a group differ in size, color, pose and timing. No two neighbors may look the same.
- Hidden jokes in the background: the sculptor signs autographs, the dog comes back every day, the magpie steals a button in 1, a spoon in 6 and a ring in 11.

## EFFECTS (cheap, made of meshes and cards, no simulation, no volumetrics)
- PLASTER is the effect of this video: the big white burst in 1, small dust from every movement, white footprints at night, fine cracks in 21 and 41, falling pieces in 42-44.
- Confetti and petals in 4, 27 and 28. Rain streaks and splashes in 12. Moon halo and moths around lamps at night.
- Light beams through dust in 24 and 44. A soft gold sparkle on the watch in 35.
- In 37-42 NO effects except a little dust in the lantern light.
- Use at most 3 effects per shot, and never in front of a face or behind the captions.

## LIGHT, SHADOWS, REFLECTIONS, TEXTURES
- One warm key light, a clear direction of the sun, a strong rim light behind every character, contact shadows and ambient occlusion ON.
- One large, clear shadow in every wide shot: the statue's running shadow falls across the square and moves with the time of day.
- Screen Space Reflections ON for wet stones, fountain, gold watch, golden chain, magnifying glass and windows. The plaster stays matte.
- Hand-painted textures with visible brush strokes: stone, plaster with fine cracks, wood, roof tiles, cloth, cream and dough. No Voronoi, nothing flat, nothing plastic.
- Inverted-hull (Solidify) outlines on characters and key props, NO Freestyle. Thinner lines on small background things, so detail does not become black noise.
- Depth of field: background soft, faces always sharp.

## FILTER
- kit/grade5.py on the raw, UNGRADED PNG frames. Only this one, never two filters. Nothing else on top: no second grade, glow, vignette or grain.
- If a shot looks too strong, lower its "strength" to 0.5.

Save this as ~/videos/the-statue/shots.json (update it if a cut moves):
```json
[
{"start": 1, "end": 46, "look": "market", "strength": 0.7},
{"start": 47, "end": 94, "look": "market", "strength": 0.7},
{"start": 95, "end": 118, "look": "market", "strength": 0.7},
{"start": 119, "end": 173, "look": "market", "strength": 0.7},
{"start": 174, "end": 242, "look": "market", "strength": 0.7},
{"start": 243, "end": 311, "look": "market", "strength": 0.7},
{"start": 312, "end": 367, "look": "market", "strength": 0.7},
{"start": 368, "end": 426, "look": "honey", "strength": 0.7},
{"start": 427, "end": 444, "look": "honey", "strength": 0.7},
{"start": 445, "end": 479, "look": "honey", "strength": 0.7},
{"start": 480, "end": 522, "look": "market", "strength": 0.7},
{"start": 523, "end": 552, "look": "rain", "strength": 0.8},
{"start": 553, "end": 586, "look": "rain", "strength": 0.7},
{"start": 587, "end": 646, "look": "market", "strength": 0.7},
{"start": 647, "end": 700, "look": "evening", "strength": 0.8},
{"start": 701, "end": 738, "look": "evening", "strength": 0.8},
{"start": 739, "end": 778, "look": "rain", "strength": 0.7},
{"start": 779, "end": 823, "look": "honey", "strength": 0.7},
{"start": 824, "end": 884, "look": "lantern", "strength": 0.7},
{"start": 885, "end": 923, "look": "lantern", "strength": 0.8},
{"start": 924, "end": 964, "look": "lantern", "strength": 0.8},
{"start": 965, "end": 989, "look": "lantern", "strength": 0.8},
{"start": 990, "end": 1012, "look": "lantern", "strength": 0.8},
{"start": 1013, "end": 1054, "look": "rosegold", "strength": 0.7},
{"start": 1055, "end": 1082, "look": "rosegold", "strength": 0.7},
{"start": 1083, "end": 1152, "look": "lantern", "strength": 0.8},
{"start": 1153, "end": 1185, "look": "rosegold", "strength": 0.7},
{"start": 1186, "end": 1226, "look": "honey", "strength": 0.7},
{"start": 1227, "end": 1247, "look": "honey", "strength": 0.7},
{"start": 1248, "end": 1289, "look": "honey", "strength": 0.7},
{"start": 1290, "end": 1347, "look": "market", "strength": 0.7},
{"start": 1348, "end": 1409, "look": "market", "strength": 0.7},
{"start": 1410, "end": 1443, "look": "honey", "strength": 0.7},
{"start": 1444, "end": 1494, "look": "honey", "strength": 0.8},
{"start": 1495, "end": 1567, "look": "honey", "strength": 0.8},
{"start": 1568, "end": 1628, "look": "honey", "strength": 0.7},
{"start": 1629, "end": 1683, "look": "candlelit", "strength": 0.8},
{"start": 1684, "end": 1720, "look": "candlelit", "strength": 0.8},
{"start": 1721, "end": 1772, "look": "candlelit", "strength": 0.8},
{"start": 1773, "end": 1843, "look": "candlelit", "strength": 0.8},
{"start": 1844, "end": 1896, "look": "candlelit", "strength": 0.8},
{"start": 1897, "end": 1934, "look": "candlelit", "strength": 0.8},
{"start": 1935, "end": 1966, "look": "candlelit", "strength": 0.8},
{"start": 1967, "end": 2034, "look": "rosegold", "strength": 0.8}
]
```

## SHOTS (44: start and end in seconds, color world, voice, picture)

HOOK
1. 0.00-1.55 | market | VOICE: The police are right behind him. | START IN MOTION, no fade in: he runs straight at the camera through the market, fruit flies, three whistling policemen right behind him. He looks back and crashes into a cart with plaster sacks: WHITE explosion over the whole picture.
2. 1.55-3.12 | market | VOICE: So he jumps onto an empty pedestal, | He bursts out of the white cloud, white from head to toe, jumps behind a red curtain on the square and lands on the empty stone pedestal.
3. 3.12-3.92 | market | VOICE: and freezes. | Close-up: he stops in the middle of a running step, ONE foot in the air, one arm stretched out. Only his green eyes move. The curtain in front of him starts to shake.
4. 3.92-5.76 | market | VOICE: And the whole town starts clapping. | The curtain falls. Reverse shot over his shoulder: the WHOLE town stands in front of him in its best clothes, one second of silence, then huge applause, hats fly.

THE MISTAKE
5. 5.76-8.05 | market | VOICE: Because he's covered in white plaster from head to toe. | The camera circles up around him from shoe to hair: perfect white, like marble. A little plaster falls from his nose.
6. 8.05-10.38 | market | VOICE: And today, everyone is waiting for the new statue. | Banner ribbons, brass band, cake table. In the third row the sculptor holds a tiny ugly lump of clay, very embarrassed. He looks at the statue, understands nothing, and takes a bow. This explains why the pedestal was empty.
7. 10.38-12.24 | market | VOICE: "It looks so real!" says the mayor. | The mayor taps on his knee: tock. A bead of sweat runs down the white forehead. The three policemen run past behind the crowd, in the wrong direction.

WHY THEY HUNT HIM
8. 12.24-14.20 | honey | VOICE: They think he stole the mayor's gold watch. | Short flashback: the mayor's office, an empty velvet cushion in the open window. He stands outside on a ladder as a window cleaner, sponge in his hand, everybody points at him. CLUE: one black-and-white feather sinks to the floor.
9. 14.20-14.80 | honey | VOICE: He didn't. | Close-up of him, before the plaster: honest eyes, shakes his head quickly. Behind him a magpie flies past the window with something shiny, out of focus.
10. 14.80-15.96 | honey | VOICE: But nobody believed him. | The chief slams a wanted poster with his drawn face on the wall. He runs.

DO NOT MOVE
11. 15.96-17.40 | market | VOICE: So now he can't move. | Back on the square: children climb on him, someone hangs a bag on his arm. The leg in the air starts to tremble.
12. 17.40-18.40 | rain | VOICE: Not when it rains. | Heavy green-grey rain, he stands there with a bucket-shaped puddle in his open hand. A frog sits in it.
13. 18.40-19.52 | rain | VOICE: Not when he has to sneeze. | Extreme close-up: a pigeon feather tickles his nose, his whole face fights, eyes fill with tears. It goes away. Relief.
14. 19.52-21.52 | market | VOICE: Not even when a dog lifts its leg. | A small proud dog sniffs at the pedestal and lifts its leg. We see only his face: the eyes get very wide. Nothing else is shown.

THE SECRETS
15. 21.52-23.32 | evening | VOICE: But in the evening, people come to the statue, | Quiet, orange-coral evening. One after another they come, sit down on the steps, take off their hats.
16. 23.32-24.60 | evening | VOICE: and tell him their secrets. | Close-up: a hand on the stone foot, a whispering mouth. His eyes slowly look down. He listens. The first tender moment.
17. 24.60-25.92 | rain | VOICE: The baker's roof is leaking. | Little scene: rain drips into dough, bowls and the baker's hat.
18. 25.92-27.44 | honey | VOICE: A boy's kite is stuck on the church. | The boy stands tiny in front of the very high church, a red kite flutters on the tower tip (a simple weather vane, no cross).
19. 27.44-29.46 | lantern | VOICE: And an old lady is afraid of the dark. | A dark lane, one door, she lights a match, it goes out. Two big eyes in the black.

THE NIGHT
20. 29.46-30.76 | lantern | VOICE: So when the town falls asleep, | The windows go dark one after another, tick, tick, tick. The moon is amber. The statue still stands.
21. 30.76-32.14 | lantern | VOICE: the statue climbs down. | He puts the foot down for the first time today: crack, plaster dust. He stretches, everything cracks, he grins.
22. 32.14-32.96 | lantern | VOICE: (none) | NO VOICE, only music: on the bakery roof, a white figure hammers against the giant amber moon, nails in his mouth, a cat watches.
23. 32.96-33.74 | lantern | VOICE: (none) | NO VOICE, only music: he hangs with one hand on the church tower and grabs the red kite, the wind pulls him sideways, tiles fall and he catches them with his foot.

THE MIRACLES
24. 33.74-35.14 | rosegold | VOICE: In the morning, the roof is fixed. | Pink-gold sun: the baker looks up, holds out his hand, no drop. He hugs his dough.
25. 35.14-36.08 | rosegold | VOICE: The kite is back. | The boy opens his window, the kite hangs on the handle. He jumps so high that he leaves the picture.
26. 36.08-38.40 | lantern | VOICE: And a little lamp is burning at the old lady's door. | Same dark lane as shot 19, but now warm light on wet stones. She stands in the door with both hands on her heart. White footprints lead away from the lamp.
27. 38.40-39.50 | rosegold | VOICE: "It's a miracle!" | The whole town storms onto the square and points up at the statue. He stands exactly as before, but now he has a hammer in his back pocket.
28. 39.50-40.85 | honey | VOICE: Now they bring him flowers. | Flowers pile up around him as in time-lapse, a wreath lands on his head, a scarf around his neck.
29. 40.85-41.56 | honey | VOICE: And cake. | One slice of cake is laid at his feet. His eyes look at it.
30. 41.56-42.98 | honey | VOICE: So much cake. | A whole mountain of cakes, he is in it up to his knees. A child looks away and back: one cake is suddenly missing, cream on the statue's mouth.

THE HUNTER
31. 42.98-44.89 | market | VOICE: Only the police chief keeps on searching. | The chief crawls through the market with a huge magnifying glass, looks into barrels, under a cat, under a hat.
32. 44.89-46.96 | market | VOICE: He even hangs the wanted poster on the statue. | He nails the poster to the pedestal and leans on the statue, tired. Poster face and statue face side by side, the same face. He does not see it.

DAY TEN
33. 46.96-48.09 | honey | VOICE: Then, on day ten, | Bright yellow noon, the market is full. A black-and-white bird circles high above the square.
34. 48.09-49.80 | honey | VOICE: a magpie lands on the statue's head. | It lands in his hair, he looks up cross-eyed. Something golden glitters.
35. 49.80-52.24 | honey | VOICE: And in its beak is the mayor's gold watch. | Slow push-in: the gold watch swings on its chain in the sun, tick, tock. Behind it, out of focus, the chief and the wanted poster. The most important picture of the story.
36. 52.24-54.28 | honey | VOICE: The whole square goes silent. | A hundred faces look up, nobody breathes. The mayor feels his empty pocket. The chief lowers his magnifying glass and slowly turns to the poster.

THE APOLOGY
37. 54.28-56.10 | candlelit | VOICE: That night, the chief comes back alone. | Empty square, one lantern in his hand, long shadow, his steps echo. He looks small.
38. 56.10-57.34 | candlelit | VOICE: He takes off his hat. | He stands in front of the statue, takes off the hat and presses it to his chest.
39. 57.34-59.05 | candlelit | VOICE: "I hunted an innocent man. | Close-up, honest and sad, he cannot look up. He tears the poster off the pedestal.
40. 59.05-61.42 | candlelit | VOICE: And now I can never tell him I'm sorry." | He sits down on the step with his back to the statue. His shoulders sink. HOLD.
41. 61.42-63.20 | candlelit | VOICE: The statue looks down at him. | Behind him, softly: the white head turns down slowly. A thin crack runs across the cheek, plaster falls on the chief's shoulder. The chief stops moving.

THE END
42. 63.20-64.45 | candlelit | VOICE: "You just did." | Close-up of the statue: warm green eyes, a small calm smile, plaster breaks away from it.
43. 64.45-65.55 | candlelit | VOICE: (none) | NO VOICE: the chief turns around, mouth open, the hat falls down. Then his eyes fill with tears and he laughs.
44. 65.55-67.80 | rosegold | VOICE: (none) | NO VOICE, the calm final picture: first morning light. The man climbs down, the chief gives him his hand and pulls him into a hug, plaster dust in the sun. In the background the baker, the boy and the old lady stand at their windows and wave. On the pedestal the magpie poses with one leg in the air.

## CONTINUITY (must be right in every shot)
- By day the statue NEVER moves when a person could see it. Only the eyes and tiny signs (sweat, a trembling foot). At night he moves freely.
- Same pose, same place, same direction in every day shot. What people give him stays on him: bag from 11, wreath and scarf from 28.
- The poster hangs on the pedestal from 32 until 39, where the chief tears it off.
- The baker, the boy and the old lady look the same in 15-19, 24-26 and 44.
- 19 and 26: same camera, first dark, then with the lamp.
- The magpie is seen in 1, 9, 33-36 and 44. The viewer must be able to think "of course, the bird!".
- The chief does not know it until 42. He sits with his back to the statue in 40-41.
- Nobody is hurt, no violence, the police only run and whistle.

## CAMERA AND ANIMATION
- THE COMEDY COMES FROM CONTRAST: everything around him moves, he does not. Keep him still for real, no breathing in the wide day shots.
- 1-6 fast and wild. 15-16 slow. 22-23 fast and playful, cut to the music. 37-44 slow, few cuts, small camera moves.
- Three layers of movement in every shot: the main action, the body (breath, blink, hair, cloth) and the world (leaves, dust, birds, clouds).
- CARTOON TIMING: anticipation, fast action, overshoot, settle, then a short hold on the face. Animate on curves, no linear moves, no sliding feet.
- REACTIONS: every joke gets a face. Use eye darts, slow blinks, a dropped jaw, one raised eyebrow. The reaction comes 4-8 frames AFTER the action.
- Squash and stretch on sacks, cakes, dog and hats, never on heads.
- A different angle and camera move in every shot, except the planned pair 19/26.
- The eyes must be large and clear in every close-up of the statue: look left, look down, widen, blink slowly, get wet.
- 13, 36, 40 and 41 are almost still.
- Start each action a few frames before its word, so it lands ON the word.
- Mouths move only for quoted lines, if the kit supports it.

## CAPTIONS
The saved Poppins Bold default from QUALITY-LOOK.md: ONE word at a time (two only for very short words like "of a"), all lowercase, pure white, ~62 px, thin 2.5 px dark outline #1A1A1A, small soft shadow, centered at about 62% of the height, quick pop-in, no colored words, no boxes. If a face is there, move the camera framing, not the caption style.

## SOUND
The voice is always clearly on top and stays untouched. Music around -24 dB (it may rise to -16 dB only in 22-23 and after the last word). Final mix peak at or below -1 dB.
- 1: whistles, running feet, fast strings, a big soft "poff". 3: everything stops. 4: one second of silence, then applause and brass band.
- 7: tock. 8-10: ticking of a watch, it stops at "He didn't".
- 12: rain, a frog. 13: a long breath in, then nothing. 14: tiny trickle, one sad tuba note.
- 15-19: solo piano, simple melody. This is THE MELODY of the video.
- 20-21: windows go tick, tick, crack of plaster. 22-23: the melody as fast, happy night music with hammer hits as drums.
- 24-30: bells and accordion, clinking plates, a quiet "nom" in 30.
- 31-32: sneaky bassoon, two hammer hits.
- 33: wings. 35: music stops, only the watch: tick, tock. 36: the ticking alone.
- 37-41: steps, wind, a very quiet single piano note now and then. 41: a small crack.
- 42: complete silence before and after it. 43: the hat falls. 44: THE MELODY comes back, full and warm, and ends on a finished chord.
Use only sounds and music I already have rights to, or make them. No copyrighted music, because the video is longer than one minute.

## THE ENDING IS THE MOST IMPORTANT PART
- It is NOT a joke. No funny sound, no zoom effect, no fast cut from 37 on.
- Leave the time after "You just did." exactly as planned: his smile, the chief's reaction, the hug. The viewer must see that everything is solved.
- The last picture stands still enough to feel like an ending. No loop trick.

## RULES
Original characters only. No real brands, logos, country flags, religious symbols or place names. The wanted poster shows only his drawn face, no words. Nobody is hurt, no weapons, no smoking, no alcohol.

## RENDER SETTINGS (AMD RX 6600 8 GB, Windows Blender 4.1.1 called from WSL)
- EEVEE, no Freestyle.
- SHARPNESS TEST with the 3 heaviest shots (4, 28, 36), 5 frames each, 16 samples: 1080x1920, then 864x1536, then 720x1280. Take the LARGEST size that stays under 5 seconds per frame on average. Upscale to 1080x1920 with lanczos only if needed. Tell me the size and the expected total time before the full render.
- If the detail is too heavy: link copies instead of duplicating them, use fewer polygons far away, hide what the camera does not see. Do not remove the detail near the camera.
- If a shot shows noise or color bands, raise ONLY that shot to 32 samples.
- PNG frames go to /mnt/d/render-cache/the-statue/. Before every Blender job, check that no other render is running. Never stop a render you did not start. resume.sh renders only the missing frames.
- If a frame takes more than 30 seconds, stop, tell me which shot and make its background cheaper.
- Encode once from the PNG frames, high quality (x264, CRF 16, preset slow, yuv420p).

## WORKFLOW
1. Build the man, the statue version, the chief, the square and the magpie → ONE check image with 8 frames: shots 3, 9, 12, 16, 22, 24, 35 and 42, WITH grade5.py applied, and below them 4 frames from the best finished video. The colors must be clearly different from each other, and the statue must be easy to see in every picture. Send it to me and WAIT for my OK, because this decides the look.
2. Build all shots → CONTACT SHEETS WITH 2 STILLS PER SHOT (first action and reaction), 88 pictures, numbered 1a, 1b, 2a, 2b and so on, on 4 sheets of 22 pictures, WITH grade5.py applied. Check them yourself first:
   - a and b of a shot are clearly different (in the still shots at least the eyes or the light)
   - the pose is exactly the same in all day shots
   - blue under 20%, no shot marked STILL BLUE, at least 6 color worlds easy to see from far away
   - no large empty areas, no copies that look the same
   - the white statue never disappears in a bright background
   - the watch, the poster and the magpie are easy to recognize on a small phone
   - faces are easy to read, effects never cover faces or captions
   - nothing cuts through bodies, cakes or walls
   - hands, props and body shapes cannot be misread as anything rude. Change the pose if they can
   - look at the sheets without the voice: is the story clear? Is the ending touching? Name the 6 weakest shots and improve them
   Then send them and WAIT for my OK.
   (grade5.py --test grades only the middle frame. For the two stills, make a second shots file with one entry per still, or grade a small folder with those frames.)
3. Low-resolution preview WITH sound. Fix any action that misses its word, above all "freezes" (3.21), "clapping" (5.16), "climbs down" (31.33), "watch" (51.65) and "did" (63.81).
4. The sharpness test from RENDER SETTINGS.
5. Full render with resume.sh → finish.sh (kit/grade5.py, then upscale if needed, then captions, then sound) → /mnt/d/Shorts/the-statue.mp4.
6. Before saying it is done, check: 67.8 s, 1080x1920, 30 fps, no black or missing frames, voice in sync at the start, at "watch" and at "You just did", and tell me the blue share of the whole video.

ALERTS: if push notifications are on, send me one when the check image needs my OK, when the contact sheets need my OK, when something fails, and when the final mp4 is finished.
After each step, update ~/videos/the-statue/PROGRESS.md, so I can stop and continue later without rebuilding anything.
Tell me the time per frame and the full path when done.
