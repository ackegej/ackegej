# Make a YouTube Short story: "Floor 1000"

VOICE: /mnt/d/Downloads/floor-1000-VOICE.mp3 (61.4 s, already edited and mastered. Do NOT cut, stretch, speed up or re-normalize it.)
OUTPUT: /mnt/d/Shorts/floor-1000.mp4, 1080x1920, 30 fps, 63.6 s, 1908 frames.

THIS IS A NEW KIND OF VIDEO: "how is it built", told as a funny story with YOU as the hero. The viewer learns something real in every part and laughs at the same time. Quality like The Tallest Tower, Summer Snow, The Statue and Forty Wolves: own colors for every act, detailed scenes, effects, three layers of animation. Never go back to the blue look of the older videos.

FIRST, CHECK: the voice file, /mnt/d/Downloads/grade7.py (copy it to kit/grade7.py, keep the older ones), CHARACTER-STYLE.md, QUALITY-LOOK.md and kit/characters/CAST.md exist. Read PROGRESS.md of the finished videos and list sets, effects and scripts that can be reused. If a needed file is missing, stop and tell me.
WHERE QUALITY-LOOK.md OR look-reference.jpg SAY "blue shadows", "blue fill" OR "blue night", THIS FILE WINS. For all other technical settings that worked, the old ones win. Tell me in one line.

## STORY IN ONE LINE
You live on floor 1000 and forgot your keys in the car. We see how such a tower would be built and what goes wrong, you ride eight elevators down and up, and then the door was never locked, because no burglar gets up there.

THE VIEWER MUST UNDERSTAND, EVEN WITH THE SOUND OFF: (1) the keys are at the very bottom, the door is at the very top, (2) wind: wide at the bottom, thin at the top, (3) the steel rope gets too heavy, so eight elevators one above the other, (4) water climbs from tank to tank, (5) the lowest walls are the thickest, (6) snow at the top, summer at the bottom, (7) the door was open and the burglar was too tired. If a shot does not make its point clear, change the shot.

## VOICE TEXT
(Exact word timing with kit/words.py. The times below were measured from this file. If words.py differs by more than 0.1 s, trust words.py.)

You live on floor one thousand. And you just forgot your keys in the car. Floor one thousand. That's four kilometers above the street. So how do you even build a house like that? Floor by floor. And every time, something new goes wrong. Floor one hundred. The wind pushes so hard that your tower starts to swing. So you build it like a mountain. Wide at the bottom, thin at the top. Floor one hundred twenty-five. The elevator gives up. Its steel rope is so long now, it can hardly carry itself. So everybody gets out, and changes to a second elevator. All the way to the top, you'll need eight of them. Floor three hundred. You open the tap, and nothing comes out. The water is too heavy to push it up in one go. So you hide giant tanks inside the tower, and pump it from tank to tank. Meanwhile, the ground floor has to carry everyone. So its walls get thicker, and thicker, until there's hardly any room left to live. Floor one thousand. Down on the street, people are eating ice cream. Up here, it's snowing. And there's so little air, you're out of breath from opening a window. But it's finished! The best view in the world. And your keys are in the car. So you take eight elevators down. And eight elevators up. You put the key in the door, and you turn it. It was never locked. Because honestly, who would come all the way up here to steal your TV?

## CAST: ALL NEW
Do NOT use any character from the earlier videos (see kit/characters/CAST.md). No photos of couples.
Same body style as always: round cream-white head, thin black arms and legs, thick outlines.
- YOU, THE HERO: a friendly young builder with short messy black hair, freckles, a yellow helmet and a TANGERINE-ORANGE rain jacket. The jacket is the signal color, nobody else in the video wears orange. Big, honest reactions.
- THE BURGLAR (running joke): round, small, striped black-and-cream shirt, flat cap, empty sack. Harmless and funny. He is in the BACKGROUND of 5, 13, 17 and 23, a little more tired every time, and lies at the door in 40. He never gets explained before.
- THE PIGEON: comes along from the street, sits somewhere in every act, wears a scarf at the top.
- PEOPLE IN THE TOWER: 12 really different ones (grandma with soup, a man with a goldfish, a very tall lady, twins with different clothes, a cook, a diver, a musician with a tuba, and so on). Then mixed copies with other colors, sizes and poses. No two neighbors look the same.
CLOTHES: no blue or navy on anybody. Save the hero and the burglar to kit/characters/.

## SETS
REUSE from the kit: street, houses, scaffolding, clouds, snow, wood, windows, lamps, steam, dust, light beams. Change colors and layout. Do not reuse the tower from The Tallest Tower, it must look different.
BUILD ONLY WHAT IS MISSING, save to kit/sets/:
1. tower-1000.blend: one tower in the shape of a slim stepped mountain, built from 6 floor modules as linked copies. Two versions: outside and CUTAWAY like a doll's house.
2. elevator.blend: golden cabin, lobby, shaft with rope and wheel.
3. bathroom.blend and a hidden tank floor with pump and pipes.
4. ground-floor.blend with walls that can move.
5. door-1000.blend: wine-red corridor, door, doormat, stairwell with a view down.
6. top-room.blend: small cozy room with a huge window over the clouds, tiny TV.

## COLOR: 7 COLOR WORLDS
Set lights, sky, fog color and materials for each one in Blender. The filter only finishes it, it cannot save a wrongly lit shot.
- STREET (shots 3-7, 28-29): coral, cream and pale mint, warm summer sun, pale green-cream sky. Shadows warm brown.
- WIND (shots 8-12): fresh mint and cream, fast cream clouds, yellow helmets. Shadows moss green.
- BRASS (shots 13-18, 35-36): brass, honey, dark walnut wood, golden lamps. Shadows caramel brown.
- JADE (shots 19-24): jade green tiles, cream tubs, copper pipes. Shadows deep green, water jade and white, NOT blue.
- BRICK (shots 25-27): brick red, terracotta, dust in orange light. Shadows red-brown.
- CLOUD (shots 1, 30-33, 41-42): sea of peach-colored clouds, cream snow, golden sun. Shadows soft rose-brown. NO blue snow.
- VELVET (shots 2, 34, 37-40): wine-red carpet, dark wood, one golden wall lamp, golden number 1000. Shadows nearly brown-black.
- THE COLOR TELLS YOU HOW HIGH YOU ARE: every problem floor has its own color.
- Shots with a lot of sky (1, 9, 32): make the sky cream, mint or peach. Never plain blue.
RULES
- The fill light takes the shadow color of its world. NO standard blue fill light, NO blue world background.
- Blue may cover less than 20% of the whole video. grade7.py prints the number for every shot. If a shot says STILL BLUE, change its lights or materials, do not just raise "strength".
- When the story changes place, the color changes hard with the cut. That makes every part feel new.
- Faces stay clean cream-white in every world and are the brightest thing near the center.
- White captions: keep the area behind them medium or dark, never white or pale yellow.

## DETAIL: NO EMPTY PICTURES
- Every wide shot has THREE layers: something close to the lens (rope, leaf, bucket, railing), the action, and a living background.
- Every wide shot has at least 5 small things that move: laundry, doves, smoke from chimneys, a cat, a waving child, flags, a wheelbarrow.
- No empty floor or empty sky larger than a third of the picture. Fill it with paths, puddles, tools, shadows, clouds with shape, birds.
- Every important prop has wear: scratches, patches, paint drips, moss, nails, stitches.
- Copies in a group differ in size, color, pose and timing. No two neighbors may look the same.
- Outlines ONLY on characters, animals and important props. Backgrounds have no outline, but rich textures.
- Allowed text, spelled exactly: the numbers 100, 125, 300 and 1000, and floor numbers in the elevator display. No other readable text.

## CUTAWAY SHOTS (9, 15, 18, 22, 24, 25)
- They explain the real thing, so they must be very clear: ONE idea, big shapes, camera calm for at least half a second.
- The important part (rope, water, wall) is the brightest and most colorful thing. Everything else is a little darker.
- Exactly EIGHT elevator shafts in 18, one above the other, not side by side. The person changes at the end of each one.

## EFFECTS (cheap, made of meshes and cards, no simulation, no volumetrics)
- Clouds as soft cards that the camera flies through in 1 and 28. Wind lines and leaves in 8-12.
- Water as simple shaped meshes with a shine, drops and small splashes in 21-24. NO fluid simulation.
- Dust and small stones in 25-27, snow and breath clouds in 30-31, confetti and fireworks in warm colors in 32.
- Motion blur only in 1, 15, 35 and 36. Test the render time first.
- In 38-39 and 42 NO effects.
- Use at most 3 effects per shot, and never in front of a face or behind the captions.

## LIGHT, SHADOWS, REFLECTIONS, TEXTURES
- One warm key light, a clear direction of the sun, a strong rim light behind every character, contact shadows and ambient occlusion ON.
- One large, clear shadow in every wide shot: the tower's shadow across the town, window crosses on the floor, elevator grilles on the faces.
- Screen Space Reflections ON for brass doors, tiles, water, copper pipes, windows, keys and TV screen.
- Hand-painted textures with visible brush strokes: brick, concrete, wood, brass, carpet, snow, clouds. No Voronoi, nothing flat, nothing plastic.
- Inverted-hull (Solidify) outlines on characters and key props, NO Freestyle. Thinner lines on small background things, so detail does not become black noise.
- Depth of field: background soft, faces always sharp.

## FILTER
- kit/grade7.py on the raw, UNGRADED PNG frames. Only this one, never two filters. Nothing else on top: no second grade, glow, vignette or grain.
- If a shot looks too strong, lower its "strength" to 0.5.

Save this as ~/videos/floor-1000/shots.json (update it if a cut moves):
```json
[
{"start": 1, "end": 49, "look": "cloud", "strength": 0.7},
{"start": 50, "end": 108, "look": "velvet", "strength": 0.8},
{"start": 109, "end": 146, "look": "street", "strength": 0.7},
{"start": 147, "end": 194, "look": "street", "strength": 0.7},
{"start": 195, "end": 247, "look": "street", "strength": 0.7},
{"start": 248, "end": 271, "look": "street", "strength": 0.7},
{"start": 272, "end": 333, "look": "street", "strength": 0.7},
{"start": 334, "end": 364, "look": "wind", "strength": 0.7},
{"start": 365, "end": 438, "look": "wind", "strength": 0.7},
{"start": 439, "end": 477, "look": "wind", "strength": 0.7},
{"start": 478, "end": 496, "look": "wind", "strength": 0.7},
{"start": 497, "end": 526, "look": "wind", "strength": 0.7},
{"start": 527, "end": 567, "look": "brass", "strength": 0.7},
{"start": 568, "end": 605, "look": "brass", "strength": 0.7},
{"start": 606, "end": 648, "look": "brass", "strength": 0.7},
{"start": 649, "end": 682, "look": "brass", "strength": 0.7},
{"start": 683, "end": 754, "look": "brass", "strength": 0.7},
{"start": 755, "end": 809, "look": "brass", "strength": 0.7},
{"start": 810, "end": 841, "look": "jade", "strength": 0.7},
{"start": 842, "end": 862, "look": "jade", "strength": 0.7},
{"start": 863, "end": 896, "look": "jade", "strength": 0.7},
{"start": 897, "end": 955, "look": "jade", "strength": 0.7},
{"start": 956, "end": 1014, "look": "jade", "strength": 0.7},
{"start": 1015, "end": 1056, "look": "jade", "strength": 0.7},
{"start": 1057, "end": 1118, "look": "brick", "strength": 0.8},
{"start": 1119, "end": 1174, "look": "brick", "strength": 0.8},
{"start": 1175, "end": 1230, "look": "brick", "strength": 0.8},
{"start": 1231, "end": 1270, "look": "street", "strength": 0.7},
{"start": 1271, "end": 1319, "look": "street", "strength": 0.7},
{"start": 1320, "end": 1352, "look": "cloud", "strength": 0.7},
{"start": 1353, "end": 1433, "look": "cloud", "strength": 0.7},
{"start": 1434, "end": 1464, "look": "cloud", "strength": 0.7},
{"start": 1465, "end": 1509, "look": "cloud", "strength": 0.7},
{"start": 1510, "end": 1557, "look": "velvet", "strength": 0.8},
{"start": 1558, "end": 1603, "look": "brass", "strength": 0.7},
{"start": 1604, "end": 1639, "look": "brass", "strength": 0.7},
{"start": 1640, "end": 1666, "look": "velvet", "strength": 0.8},
{"start": 1667, "end": 1697, "look": "velvet", "strength": 0.8},
{"start": 1698, "end": 1738, "look": "velvet", "strength": 0.8},
{"start": 1739, "end": 1800, "look": "velvet", "strength": 0.8},
{"start": 1801, "end": 1836, "look": "cloud", "strength": 0.7},
{"start": 1837, "end": 1908, "look": "cloud", "strength": 0.7}
]
```

## SHOTS (42: start and end in seconds, color world, voice, picture)

HOOK
1. 0.00-1.62 | cloud | VOICE: You live on floor one thousand. | START IN MOTION, no fade in: the camera shoots from the street up along an endless tower, through clouds, to one tiny lit window at the very top. The hero stands there on the doormat.
2. 1.62-3.61 | velvet | VOICE: And you just forgot your keys in the car. | At the door 1000: the hero digs in every pocket, a banana, a rubber duck, no keys. Then a slow look down through the stairwell: the car is a tiny dot, the keys glitter on its seat.

FLOOR BY FLOOR
3. 3.61-4.86 | street | VOICE: Floor one thousand. | Down on the street, earlier: the hero unrolls a building plan. It rolls and rolls, down the road, around a corner, over a cat.
4. 4.86-6.48 | street | VOICE: That's four kilometers above the street. | The plan stands up beside a mountain and is taller than it. A bird on the mountain top looks up, impressed.
5. 6.48-8.22 | street | VOICE: So how do you even build a house like that? | The hero scratches the helmet. Behind: a tiny shovel stuck in a huge empty lot. BACKGROUND JOKE: the burglar with the striped shirt studies the picture of the top apartment with a TV in the window.
6. 8.22-9.04 | street | VOICE: Floor by floor. | The lower floors stack up like building blocks with a thump each, on the beat, workers of all kinds jump up with them.
7. 9.04-11.11 | street | VOICE: And every time, something new goes wrong. | The hero proudly wipes the hands clean. One screw rolls away in the foreground. The hero looks at the camera: oh no.

FLOOR 100: WIND
8. 11.11-12.14 | wind | VOICE: Floor one hundred. | Sign 100. The hero climbs on the open roof, hair and jacket blow sideways at once.
9. 12.14-14.59 | wind | VOICE: The wind pushes so hard that your tower starts to swing. | Wide shot, whole tower sways slowly like a palm tree. Inside in cutaway: a grandma's soup slides left, right, left, a cat holds on to the curtain.
10. 14.59-15.90 | wind | VOICE: So you build it like a mountain. | The hero draws the outline of a mountain in the air with a pencil, the tower grows into exactly this shape.
11. 15.90-16.52 | wind | VOICE: Wide at the bottom, | Low angle: huge steps and wide wings unfold at the foot, thump, thump, thump.
12. 16.52-17.52 | wind | VOICE: thin at the top. | Quick rise to the slim tip, the wind splits and glides past it. The soup stands still.

FLOOR 125: ELEVATOR
13. 17.52-18.90 | brass | VOICE: Floor one hundred twenty-five. | Golden elevator lobby, sign 125. Hero in the packed elevator with ten different people. The burglar is squeezed in between, a hand on the hat.
14. 18.90-20.16 | brass | VOICE: The elevator gives up. | It stops with a jerk, everybody bounces. The elevator lamp sinks sadly like an eyelid.
15. 20.16-21.60 | brass | VOICE: Its steel rope is so long now, | Cutaway shaft: the camera flies up along the endless steel rope, round after round on a wheel as big as a house.
16. 21.60-22.75 | brass | VOICE: it can hardly carry itself. | The rope hangs down so heavy that the wheel groans and bends. The tiny cabin at the end is nothing compared to it.
17. 22.75-25.12 | brass | VOICE: So everybody gets out, and changes to a second elevator. | Doors open, everybody walks five steps with suitcases, a goldfish and a ladder into the next one, doors close. The burglar is the last and gets his bag stuck.
18. 25.12-26.96 | brass | VOICE: All the way to the top, you'll need eight of them. | The whole tower as a cutaway: eight elevator shafts one above the other light up from bottom to top, one after another, exactly eight.

FLOOR 300: WATER
19. 26.96-28.02 | jade | VOICE: Floor three hundred. | Bathroom in jade green, sign 300 on the door. The hero in a shower cap, rubber duck in the hand.
20. 28.02-28.72 | jade | VOICE: You open the tap, | Close-up: a hand turns the tap, turns, turns again. The pipe shakes.
21. 28.72-29.86 | jade | VOICE: and nothing comes out. | One single drop. It falls in slow motion on the duck. The hero stares into the tap.
22. 29.86-31.82 | jade | VOICE: The water is too heavy to push it up in one go. | Cutaway of the pipe: a column of water with a tired face climbs up, stops halfway and sinks back. The pump on the ground jumps and steams.
23. 31.82-33.79 | jade | VOICE: So you hide giant tanks inside the tower, | A secret floor opens: giant round tanks between the apartments. The burglar tiptoes past with a flashlight, drinks from a tap, already tired.
24. 33.79-35.19 | jade | VOICE: and pump it from tank to tank. | Side view: pumps hand the water up like a bucket chain, gulp, gulp, gulp, until the shower hits the hero's face.

THE GROUND FLOOR
25. 35.19-37.27 | brick | VOICE: Meanwhile, the ground floor has to carry everyone. | Brick-red ground floor, dust falls from the ceiling. Above it as a cutaway all the floors with pianos, bathtubs, an elephant in slippers.
26. 37.27-39.14 | brick | VOICE: So its walls get thicker, and thicker, | Top view of an apartment: the walls push inwards in two steps, exactly on each word "thicker". The furniture moves closer together.
27. 39.14-41.00 | brick | VOICE: until there's hardly any room left to live. | A man sits between two giant walls, table, bed and stove on his knees, and eats spaghetti very carefully with one arm.

FLOOR 1000
28. 41.00-42.34 | street | VOICE: Floor one thousand. | The last block falls into place at the very top. The golden top light goes on, the clouds open.
29. 42.34-43.98 | street | VOICE: Down on the street, people are eating ice cream. | Hot summer street, coral umbrellas, a melting ice cream, a dog lies in a fountain.
30. 43.98-45.07 | cloud | VOICE: Up here, it's snowing. | Hard cut: same framing, on the roof garden: thick snow, a snowman with a builder's helmet, the pigeon from below now wears a scarf.
31. 45.07-47.77 | cloud | VOICE: And there's so little air, you're out of breath from opening a window. | The hero pushes the window open and falls over the sill panting like after a marathon. The pigeon fans air with its wing.

THE KEYS
32. 47.77-48.81 | cloud | VOICE: But it's finished! | Wide shot: the whole tower above a sea of peach-colored clouds, fireworks, all workers cheer on their floors.
33. 48.81-50.30 | cloud | VOICE: The best view in the world. | Slow, quiet: the hero sits at the window with a cup of tea, the sun sinks into the clouds. The most beautiful picture of the video.
34. 50.30-51.89 | velvet | VOICE: And your keys are in the car. | Hard cut to the first door: same picture as in shot 2, banana and duck on the floor. The smile slowly falls off the face.
35. 51.89-53.44 | brass | VOICE: So you take eight elevators down. | Eight very fast matching cuts, elevator doors open and close, the hero gets more wrinkled every time, elevator number display goes down.
36. 53.44-54.63 | brass | VOICE: And eight elevators up. | The same backwards, key in the raised hand like a trophy, snow on the shoes, beard of frost.
37. 54.63-55.53 | velvet | VOICE: You put the key in the door, | Extreme close-up: key and lock, shaking hand, it finally goes in. Everything quiet.
38. 55.53-56.58 | velvet | VOICE: and you turn it. | Close-up of the face, one eye closed, ear on the door. HOLD: no click. The hero frowns.
39. 56.58-57.93 | velvet | VOICE: It was never locked. | The door swings open by itself with a long squeak. The hero stands there, key still in the air. Complete stillness.

THE REASON
40. 57.93-60.01 | velvet | VOICE: Because honestly, who would come all the way up here | The camera slides from the hero to the stairs next to the door: the burglar lies there, flat on his belly, bag as a pillow, tongue out, completely exhausted, one arm reaches for the doormat.
41. 60.01-61.20 | cloud | VOICE: to steal your TV? | Inside: a tiny old TV with a bent antenna, on a wooden box. It shows only snow. The hero and the burglar both look at it.
42. 61.20-63.60 | cloud | VOICE: (none) | NO VOICE, the calm final picture: both sit at the big window with blankets and tea, the pigeon between them, the tiny TV flickers, outside the sun sets over the clouds. The burglar holds the thumb up. HOLD.

## CONTINUITY (must be right in every shot)
- 1-2 is TODAY, 3-33 shows how it was built, 34 is exactly the same moment, door and framing as 2. The viewer must recognize it at once.
- The keys: one big golden key with a tangerine tag. On the car seat in 2, in the hand from 36 on.
- The tower gets higher in every act. In 8-12 it is still short, from 28 on it is finished.
- 29 and 30: same framing, summer below, winter above.
- The burglar gets more tired each time: fresh, sweaty, bent, flat on the floor. He has never stolen anything, the sack is empty.
- Nobody is hurt or in danger. The elevator only stops, it NEVER falls. Nobody stands on an edge without a railing.

## CAMERA AND ANIMATION
- 1-2 fast, and each problem starts with a hard cut and its number sign. 33 calm. 35-36 very fast. 37-39 almost still.
- Three layers of movement in every shot: the main action, the body (breath, blink, hair, cloth) and the world (leaves, dust, birds, clouds).
- CARTOON TIMING: anticipation, fast action, overshoot, settle, then a short hold on the face. Animate on curves, no linear moves, no sliding feet.
- REACTIONS: every joke gets a face. Use eye darts, slow blinks, a dropped jaw, one raised eyebrow. The reaction comes 4-8 frames AFTER the action.
- Squash and stretch on building blocks, soup, water and elevator, never on heads.
- A different angle and camera move in every shot, except the planned pairs 2/34 and 29/30.
- Start each action a few frames before its word, so it lands ON the word. "thicker" and "thicker": one push of the walls on each.
- No mouth movement, because there are no quoted lines. Reactions come from eyes, brows and body.

## CAPTIONS
The saved Poppins Bold default from QUALITY-LOOK.md: ONE word at a time (two only for very short words like "of a"), all lowercase, pure white, ~62 px, thin 2.5 px dark outline #1A1A1A, small soft shadow, centered at about 62% of the height, quick pop-in, no colored words, no boxes. If a face is there, move the camera framing, not the caption style.

## SOUND
The voice is always clearly on top and stays untouched. Music around -24 dB (it may rise to -16 dB only after the last word). Final mix peak at or below -1 dB.
- One sound for every visible action: every block, step, tap, door, pump and pocket gets its own small sound. No sound without a picture.
- 1: whoosh up through the clouds. 2: pockets, banana squeak, then a tiny key jingle very far below.
- Every number sign: one deep, friendly "dong", each one a tone higher than the last. This is the sound sign of the video.
- 9: creaking and sliding soup plate. 14: clunk and a sad elevator bell. 15-16: groaning steel.
- 21: squeak, squeak, silence, one drop. 24: gulp, gulp, gulp, then a shower.
- 26: two heavy stone pushes. 30: hard cut from summer noise to soft wind. 33: music warm and wide.
- 34: music stops. 35-36: elevator music, eight dings down, eight dings up, faster and faster.
- 37-38: silence and the key. 39: one long door squeak. 40: heavy breathing. 41: TV hiss.
- 42: the warm music comes back softly and ends on a finished chord.
Use only sounds and music I already have rights to, or make them. No copyrighted music, because the video is longer than one minute.

## THE ENDING
- 38: hold the missing click. The viewer should notice it before the voice says it.
- 40: the burglar must be readable in half a second, and the viewer should think "that was him the whole time!".
- 42: friendly and calm, the two drink tea. It must feel finished, no loop trick.

## RULES
Original characters only. No real brands, logos, country flags, religious symbols or real buildings. No violence, no weapons, no smoking, no alcohol.

## RENDER SETTINGS (AMD RX 6600 8 GB, Windows Blender 4.1.1 called from WSL)
- EEVEE, no Freestyle.
- SHARPNESS TEST with the 3 heaviest shots (1, 18, 32), 5 frames each, 16 samples: 1080x1920, then 864x1536, then 720x1280. Take the LARGEST size that stays under 5 seconds per frame on average. Upscale to 1080x1920 with lanczos only if needed. Tell me the size and the expected total time before the full render.
- If the detail is too heavy: link copies instead of duplicating them, use fewer polygons far away, hide what the camera does not see. Do not remove the detail near the camera.
- If a shot shows noise or color bands, raise ONLY that shot to 32 samples.
- PNG frames go to /mnt/d/render-cache/floor-1000/. Before every Blender job, check that no other render is running. Never stop a render you did not start. resume.sh renders only the missing frames.
- If a frame takes more than 30 seconds, stop, tell me which shot and make its background cheaper.
- Encode once from the PNG frames, high quality (x264, CRF 16, preset slow, yuv420p).

## WORKFLOW
1. Build the hero, the burglar, the tower outside and as a cutaway, and the door → ONE check image with 8 frames: shots 2, 9, 18, 24, 27, 30, 33 and 40, WITH grade7.py applied, and below them 4 frames from the best finished video. The colors must be clearly different from each other. Send it to me and WAIT for my OK, because this decides the look.
2. Build all shots → CONTACT SHEETS WITH 2 STILLS PER SHOT (first action and reaction), 84 pictures, numbered 1a, 1b, 2a, 2b and so on, on 4 sheets, WITH grade7.py applied. Check them yourself first:
   - a and b of a shot are clearly different (in the HOLD shots at least the eyes)
   - every cutaway shot is understandable in one second without the voice
   - the hero is easy to find in every picture (orange jacket)
   - the burglar is visible in his background shots, but does not steal the attention
   - blue under 20%, no shot marked STILL BLUE, at least 6 color worlds easy to see from far away
   - no large empty areas, no copies that look the same
   - faces are easy to read, effects and captions never cover faces
   - nothing cuts through bodies, walls, doors or furniture
   - props and body shapes cannot be misread as anything rude. Change the pose if they can
   - look at the sheets without the voice: is the story clear? Is the ending funny AND clear? Name the 6 weakest shots and improve them
   Then send them and WAIT for my OK.
   (grade7.py --test grades only the middle frame. For the two stills, make a second shots file with one entry per still, or grade a small folder with those frames.)
3. Low-resolution preview WITH sound. Fix any action that misses its word, above all "swing" (14.14), "gives" (19.49), "nothing" (28.98), "thicker" (38.10 and 38.73), "snowing" (44.69) and "locked" (57.11).
4. The sharpness test from RENDER SETTINGS.
5. Full render with resume.sh → finish.sh (kit/grade7.py, then upscale if needed, then captions, then sound) → /mnt/d/Shorts/floor-1000.mp4.
6. Before saying it is done, check: 63.6 s, 1080x1920, 30 fps, no black or missing frames, voice in sync at the start, at "snowing" and at "locked", no caption on a face, and tell me the blue share of the whole video.

ALERTS: if push notifications are on, send me one when the check image needs my OK, when the contact sheets need my OK, when something fails, and when the final mp4 is finished.
After each step, update ~/videos/floor-1000/PROGRESS.md, so I can stop and continue later without rebuilding anything.
Tell me the time per frame and the full path when done.
