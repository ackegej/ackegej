# Make a YouTube Short story: "The Rice Ship"

VOICE: /mnt/d/Downloads/rice-ship-VOICE.mp3 (63.4 s, already edited and mastered. Do NOT cut, stretch, speed up or re-normalize it.)
OUTPUT: /mnt/d/Shorts/rice-ship.mp4, 1080x1920, 30 fps, 63.9 s, 1917 frames.

START FROM the quality of our finished videos (character style, outlines, textures, captions, render scripts). This story is a fast, funny CARTOON ADVENTURE: bigger movements, funnier faces, faster cuts, bright colors. The story, voice and ALL CHARACTERS are new.

FIRST, CHECK: the voice file, kit/grade2.py (if it is missing there, copy it from /mnt/d/Downloads/grade2.py), /mnt/d/Downloads/look-reference.jpg, CHARACTER-STYLE.md, QUALITY-LOOK.md and kit/characters/CAST.md exist. Read PROGRESS.md of the finished videos and list settings and sets that can be reused. If a file is missing, stop and tell me. If this file conflicts with technical settings that worked before, those settings win, except for the filter. Tell me in one line.

## STORY IN ONE LINE
A captain throws wet rice into the sea and everybody laughs. The greedy owner keeps every grain on his other ship, the rice drinks the leak, swells, and bursts the whole ship open.

THE VIEWER MUST UNDERSTAND, EVEN WITH THE SOUND OFF: (1) both ships have the same tiny leak, (2) one ship throws the wet rice away and one keeps it, (3) the water disappears because the rice drinks it, like in a pot, (4) the swollen rice breaks the ship. If a shot does not make its point clear, change the shot.

## VOICE TEXT
(Exact word timing with kit/words.py. The times below were measured from this file. If words.py differs by more than 0.1 s, trust words.py.)

He threw the food overboard because of one tiny leak. "It's one bucket of water!" laughs the owner. He has two ships, both packed to the roof with rice. And the first one to land gets paid double. But the captain plugs the hole and keeps throwing. "Every wet sack! Out!" So the owner jumps over to his other ship. It has a tiny leak too. "We keep every grain," he says. And they sail right past, waving. By midnight, they're miles ahead. Then the owner hears a noise. Creeeak. A nail shoots out of the wall like a cork. Then another. The floor is bending under his feet. "Pump the water out!" But there is no water. The leak is still running… and the ship is dry. So where did it all go? Ever cooked too much rice in a small pot? It drinks the water. It grows. And it lifts the lid right off. Now make that pot a wooden ship with four hundred tons of rice inside. The walls bend. The deck cracks. And at sunrise, the whole ship pops open. An hour later, the slow ship comes by, half empty, and perfectly fine. They pull everyone out of the water. The owner comes last, with rice up to his neck. The captain looks at him for a very long time. Then he hands him a bowl. "Rice?"

## CAST: ALL NEW
Do NOT use Gus, Rosa, Pip, Bruno, Otto, Benny, the Conductor or people from Ten Steps and The Broken Door. No photos of couples.
Same body style as always: round cream-white head, thin black arms and legs, thick outlines.
- THE TINY CAPTAIN: half as tall as the others, huge bushy white eyebrows that almost cover his eyes, navy coat too big for him, captain's hat too big for him. Always completely calm. His face almost never changes, that is the joke.
- THE OWNER: very big and round, shiny gold coat, purple scarf, thin curled mustache, big hat with a feather. Loud, huge gestures. At night: striped nightshirt and sleeping cap.
- THE NERVOUS CAPTAIN of the red ship: tall, very thin, long neck, green coat, always sweating.
- BLUE CREW (4) and RED CREW (6): simple, different faces, headbands, beards and shirts. Blue ship = blue shirts, red ship = red shirts.
- One white seagull that appears in 8, 33, 36 and 37.
Build the tiny captain and the owner with care and save them to kit/characters/.

## SETS
REUSE: sea, water shader, sky, clouds, lanterns, wood textures, barrels, ropes, kitchen props.
BUILD ONLY WHAT IS MISSING, save to kit/sets/:
1. sail-ship.blend: ONE wooden sailing ship model, used twice with BLUE or RED sails and trim. No flags, no names. Deck, rail, hatch, mast.
2. ship-hold.blend: hold with ribs, planks and sacks up to the ceiling. The walls and floor can bend (shape keys).
3. cabin.blend: silly rich cabin with a silk bed.
4. ship-cutaway: side view with the hull cut open, sacks that swell (scale and shape keys).
5. rice-pot: small pot with lid, rice dome that grows (shape key).
6. RICE: sacks as meshes, loose rice as bumpy white surfaces plus instanced grains only near the camera. NO physics simulation of thousands of grains.

## CONTINUITY (must be right in every shot)
- BLUE ship = tiny captain = throws the wet rice away. RED ship = owner = keeps everything. Never mix up the colors.
- Both ships sail LEFT to RIGHT.
- Shots 2 and 11 use the same camera and the same leak.
- Dry sacks are light beige. Wet sacks are darker, rounder and tighter. In the red ship they get a little rounder from shot to shot: 12, 16, 24, 29.
- The hold of the red ship is always DRY on the floor from 21 on.
- Nobody is hurt and nobody drowns: everyone jumps off before the ship bursts, and all 6 red sailors, the nervous captain and the owner are seen safe in 35-37.

## LOOK: LIGHT, SHADOWS, REFLECTIONS, FILTERS
THE MAIN RULE STAYS: SHADOWS ARE COOL BLUE-PURPLE, LIGHTS ARE WARM. Never tint the whole picture with one color.

COLOR
- Day: rich deep blue sky, turquoise to dark blue sea, crisp white clouds and foam. Never pale or yellow.
- Inside the hold: warm lantern pools, purple-brown shadows, blue light from the hatch.
- Night: royal blue with a silver moon road and warm windows. Sunrise: giant orange sun, purple shadows, pink-gold rice.
- Strongest colors: the owner's gold coat, the red sails, the blue sails. Faces stay clean cream-white.

LIGHT AND SHADOWS
- One warm key light (about #FFC98A), BLUE fill (about #6F8CFF), a rim light behind every character.
- One large, clear shadow in every wide shot: sails on the deck, masts, ropes. Lantern shadows swing with the ship.
- Contact shadows and ambient occlusion ON. Feet touch the deck, hands really hold the sacks.

REFLECTIONS
- Screen Space Reflections ON for sea, wet deck, bucket, gold buttons, coins and the pot. Broken, painterly streaks of sun, moon and lanterns. Clothes and faces stay matte.

TEXTURES
- Hand-painted look: planks with grain and dark gaps, rope twist, rough sack cloth with stitches, sails with soft folds, brushed waves with foam lines. No Voronoi, nothing flat, nothing plastic.

OUTLINES
- Inverted-hull (Solidify) on characters, ships, sacks, nails, pot and key props. NO Freestyle.

DEPTH
- Something close in front in most shots: rope, sack, rail, lantern. Backgrounds softer and bluer. Faces always sharp.

FILTERS
- kit/grade2.py on the raw, UNGRADED PNG frames. Not kit/grade.py, never both. Nothing else on top: no second grade, glow, vignette or grain.
- If a shot looks wrong, first fix the lights in Blender, then change that shot's "strength".

Save this as ~/videos/rice-ship/shots.json (update it if a cut moves):
```json
[
{"start": 1, "end": 40, "look": "day", "strength": 0.7},
{"start": 41, "end": 94, "look": "hearth", "strength": 0.7},
{"start": 95, "end": 160, "look": "hearth", "strength": 0.7},
{"start": 161, "end": 188, "look": "day", "strength": 0.7},
{"start": 189, "end": 240, "look": "day", "strength": 0.7},
{"start": 241, "end": 299, "look": "golden", "strength": 0.6},
{"start": 300, "end": 338, "look": "hearth", "strength": 0.7},
{"start": 339, "end": 366, "look": "day", "strength": 0.7},
{"start": 367, "end": 412, "look": "hearth", "strength": 0.7},
{"start": 413, "end": 469, "look": "day", "strength": 0.8},
{"start": 470, "end": 509, "look": "hearth", "strength": 0.7},
{"start": 510, "end": 565, "look": "hearth", "strength": 0.7},
{"start": 566, "end": 620, "look": "day", "strength": 0.8},
{"start": 621, "end": 671, "look": "night", "strength": 0.7},
{"start": 672, "end": 728, "look": "hearth", "strength": 0.7},
{"start": 729, "end": 767, "look": "night", "strength": 0.6},
{"start": 768, "end": 829, "look": "hearth", "strength": 0.8},
{"start": 830, "end": 849, "look": "hearth", "strength": 0.8},
{"start": 850, "end": 904, "look": "hearth", "strength": 0.7},
{"start": 905, "end": 937, "look": "hearth", "strength": 0.8},
{"start": 938, "end": 973, "look": "hearth", "strength": 0.7},
{"start": 974, "end": 1013, "look": "hearth", "strength": 0.7},
{"start": 1014, "end": 1059, "look": "hearth", "strength": 0.7},
{"start": 1060, "end": 1108, "look": "night", "strength": 0.6},
{"start": 1109, "end": 1172, "look": "hearth", "strength": 0.8},
{"start": 1173, "end": 1222, "look": "hearth", "strength": 0.8},
{"start": 1223, "end": 1272, "look": "hearth", "strength": 0.8},
{"start": 1273, "end": 1323, "look": "day", "strength": 0.7},
{"start": 1324, "end": 1387, "look": "day", "strength": 0.7},
{"start": 1388, "end": 1419, "look": "night", "strength": 0.7},
{"start": 1420, "end": 1448, "look": "hearth", "strength": 0.7},
{"start": 1449, "end": 1520, "look": "golden", "strength": 0.9},
{"start": 1521, "end": 1581, "look": "golden", "strength": 0.7},
{"start": 1582, "end": 1630, "look": "golden", "strength": 0.7},
{"start": 1631, "end": 1676, "look": "golden", "strength": 0.7},
{"start": 1677, "end": 1749, "look": "golden", "strength": 0.7},
{"start": 1750, "end": 1826, "look": "golden", "strength": 0.7},
{"start": 1827, "end": 1872, "look": "golden", "strength": 0.7},
{"start": 1873, "end": 1917, "look": "golden", "strength": 0.7}
]
```

## SHOTS (39, start and end in seconds)

HOOK
1. 0.00-1.34 | VOICE: He threw the food overboard | START IN MOTION, no fade in: rice sacks fly over the rail straight at the camera and splash into the sea. The tiny captain throws them with total calm, the crew stares with open mouths.
2. 1.34-3.15 | VOICE: because of one tiny leak. | HARD CUT, extreme close-up in the dark hull: one thin little stream of water, almost cute. Plip, plip. Funny contrast to the chaos before.

THE BET
3. 3.15-5.32 | VOICE: "It's one bucket of water!" laughs the owner. | The owner holds up one small bucket and laughs so hard that his belly and gold buttons jump. The captain only looks at him.
4. 5.32-6.26 | VOICE: He has two ships, | Fast drone shot: two ships side by side on a deep blue sea, one with BLUE sails, one with RED sails.
5. 6.26-8.01 | VOICE: both packed to the roof with rice. | Camera drops through the deck hatch into the hold: a mountain of sacks up to the ceiling, a sailor is squeezed between them, only his face looks out.
6. 8.01-9.98 | VOICE: And the first one to land gets paid double. | The owner's dream: he hugs a huge chest of gold coins on a harbor pier, coins fall like rain. Bright and silly.
7. 9.98-11.28 | VOICE: But the captain plugs the hole | He hammers a wooden plug into the hole, three fast hits. The water stops.
8. 11.28-12.19 | VOICE: and keeps throwing. | Side view, fast: sacks fly over the rail in a perfect rhythm, one after another, a seagull ducks.
9. 12.19-13.74 | VOICE: "Every wet sack! Out!" | Low angle: the captain points at a dark wet sack that is swollen and bulging. CLUE: its seam is already splitting. The crew grabs it.

THE RACE
10. 13.74-15.62 | VOICE: So the owner jumps over to his other ship. | He runs, jumps off the rail, hangs in the air in slow motion with his coat open, and lands on his belly on the red ship. The deck shakes.
11. 15.62-16.96 | VOICE: It has a tiny leak too. | Same close-up as shot 2, same little stream, but in the red ship. The water runs straight into a sack and disappears. CLUE: no puddle.
12. 16.96-18.82 | VOICE: "We keep every grain," he says. | He hugs a sack like a baby. The nervous red-ship captain behind him bites his nails.
13. 18.82-20.65 | VOICE: And they sail right past, waving. | The red ship races past the blue one, white foam, wind in the sails. The owner waves with his hat. The tiny captain drinks tea.

THE NIGHT
14. 20.65-22.36 | VOICE: By midnight, they're miles ahead. | Huge starry night, moon road on the water. The red ship in front, far behind it one tiny warm light.
15. 22.36-24.25 | VOICE: Then the owner hears a noise. | He sleeps in a silk bed in his cabin with a sleeping cap. One eye opens. The lamp swings.
16. 24.25-25.58 | VOICE: Creeeak. | Slow camera move along the dark wooden wall: the boards move as if the ship breathes. HOLD, almost still. Scary and funny.
17. 25.58-27.62 | VOICE: A nail shoots out of the wall like a cork. | A nail wiggles, then POP: it flies through the cabin, through his sleeping cap and sticks in the door. He looks up slowly at the hole in the cap.
18. 27.62-28.30 | VOICE: Then another. | POP, POP, POP: three nails from different sides, he dances between them.
19. 28.30-30.15 | VOICE: The floor is bending under his feet. | The floorboards rise like a hill, his bed slides away behind him, he climbs up in his socks.
20. 30.15-31.22 | VOICE: "Pump the water out!" | Six sailors pump like crazy, sweat flying, the owner screams at them.
21. 31.22-32.43 | VOICE: But there is no water. | Close-up of the pump pipe: one single drop falls out. Everybody bends down and looks at it.
22. 32.43-33.76 | VOICE: The leak is still running… | Quick move to the leak: the little stream still runs.
23. 33.76-35.30 | VOICE: and the ship is dry. | The nervous captain puts his hand flat on the floor and shows it: completely dry. They look at each other in horror.

THE ANSWER
24. 35.30-36.95 | VOICE: So where did it all go? | Slow push-in on the wall of sacks in the dark. One sack moves. A seam goes tick.
25. 36.95-39.05 | VOICE: Ever cooked too much rice in a small pot? | HARD CUT to a cozy kitchen: a small pot, far too much rice falls in, lid on. Friendly, bright, simple.
26. 39.05-40.72 | VOICE: It drinks the water. It grows. | Look inside the pot like a cutaway: the water sinks, the grains swell and push each other. Everybody understands it in one second.
27. 40.72-42.40 | VOICE: And it lifts the lid right off. | The lid rises, wobbles and falls, a round white dome of rice comes out.
28. 42.40-44.11 | VOICE: Now make that pot a wooden ship | MATCH CUT: the round pot becomes the round hull of the red ship in the same position. Cutaway view of the ship from the side.
29. 44.11-46.22 | VOICE: with four hundred tons of rice inside. | In the cutaway, all sacks swell and burst one by one, the white mass fills every corner and presses on the walls.

THE POP
30. 46.22-47.30 | VOICE: The walls bend. | Outside at first light: the red ship gets round like a barrel, boards curve outwards, windows pop open.
31. 47.30-48.27 | VOICE: The deck cracks. | On deck: a crack runs like lightning between the sailors' feet, rice comes up through it. All jump into the lifeboat and into the sea with barrels.
32. 48.27-50.65 | VOICE: And at sunrise, the whole ship pops open. | Epic wide against a giant orange sun. One second of silence, then on "pops" (49.81) the ship bursts open like popcorn: a huge white fountain of rice, boards and red sails, shining in the sun. The best shot of the video.

THE SLOW SHIP
33. 50.65-52.69 | VOICE: An hour later, the slow ship comes by, | A calm sea, white with rice like snow, seagulls eat happily. The blue ship glides in slowly. Soft music.
34. 52.69-54.35 | VOICE: half empty, and perfectly fine. | On the blue deck: tidy, dry, laundry on a line. The tiny captain waters a small plant.
35. 54.35-55.87 | VOICE: They pull everyone out of the water. | Strong action: ropes and nets, sailors climb up one after another, all safe, rice falls out of their boots.
36. 55.87-58.30 | VOICE: The owner comes last, with rice up to his neck. | The net comes up with a big ball of rice in it, only the owner's head looks out, a seagull sits on it.
37. 58.30-60.85 | VOICE: The captain looks at him for a very long time. | Two-shot, nobody moves. Only the seagull pecks one grain from his nose. The captain blinks once. HOLD.
38. 60.85-62.40 | VOICE: Then he hands him a bowl. | Close-up: a small bowl slides slowly into the frame. Steam. We do not see yet what is in it.
39. 62.40-63.90 | VOICE: "Rice?" | The captain, completely serious. Then the owner's face: his eye twitches. In the last 8 frames one sack flies over the rail behind them, so it loops into shot 1.

## CAMERA AND ANIMATION
- CARTOON TIMING: clear anticipation, fast action, small overshoot, then a short hold on the funny face. Squash and stretch on the owner's belly, sacks and the ship, never on heads.
- A different angle and camera move in every shot. Never two similar shots after each other, except the planned pairs 2/11 and 27/28.
- The ship always rocks gently: horizon, lanterns, ropes and people move with it.
- 16, 24 and 37 are almost still, so the fast shots feel faster.
- Everyone alive: blinks, breathing, cloth, wind. No looping animation.
- Start each action a few frames before its word, so it lands ON the word.
- Mouths move only for quoted lines, if the kit supports it.

## CAPTIONS
The saved Poppins Bold default from QUALITY-LOOK.md: ONE word at a time (two only for very short words like "of a"), all lowercase, pure white, ~62 px, thin 2.5 px dark outline #1A1A1A, small soft shadow, centered at about 62% of the height, quick pop-in, no colored words, no boxes. If a face is there, move the camera framing, not the caption style.

## SOUND
The voice is always clearly on top and stays untouched. Music around -24 dB. Final mix peak at or below -1 dB.
- 1: splashes, wind, playful fast music. 2: music stops, only "plip, plip".
- 4-13: funny adventure music (plucked strings, light drums), one whoosh per throw, belly landing with a deep boom.
- 14-15: calm sea, soft snoring. 16: long wood creak, NO music.
- 17-18: cork pops, exactly on each nail. 19-20: fast nervous music, pumps.
- 21: music stops. One drop. 22-24: silence, small creaks.
- 25-27: cheerful kitchen tune, bubbling, lid clink. 28-29: the same tune, but deeper and darker.
- 30-31: wood groans louder and louder. 32: one second of SILENCE, then a giant POP exactly on "pops", then rice falls like rain.
- 33-36: gentle waves, seagulls, relaxed music. 37: total silence except one peck of the seagull.
- 39: no sound before "Rice?". One small "ding" after it.
Use only sounds and music I already have rights to, or make them. No copyrighted music, because the video is longer than one minute.

## RULES
Original characters only. No real brands, logos, flags, place names or readable text. Nobody is hurt, no weapons, no smoking, no pipes.

## RENDER SETTINGS (AMD RX 6600 8 GB, Windows Blender 4.1.1 called from WSL)
- EEVEE with the settings that worked for the finished videos, no Freestyle.
- QUALITY TEST: render the 3 heaviest shots (1, 32, 33) with 10 frames each at 864x1536 / 16 samples. If the average is under 3 s per frame, use 864x1536 for the whole video. If not, use 720x1280. Upscale to 1080x1920 with lanczos. Tell me which one you chose and the expected total time.
- If sea, sky or dark shots show noise or color bands, raise ONLY that shot to 32 samples.
- PNG frames go to /mnt/d/render-cache/rice-ship/. Before every Blender job, check that no other render is running. Never stop a render you did not start. resume.sh renders only the missing frames.
- If a frame takes more than 30 seconds, stop, tell me which shot, and make its water, rice or crowd cheaper. Never lower faces, outlines or textures.
- Encode once from the PNG frames.

## WORKFLOW (fast)
1. Build the tiny captain, the owner, the ship, the hold and the pot → ONE check image with 4 frames: shots 1, 3, 17 and 32, WITH grade2.py applied, next to 4 frames from a finished video. Quality must match or be better. Send it to me and continue.
2. Build all shots → ONE contact sheet with all 39 numbered stills, WITH grade2.py --test applied → check it yourself first:
   - blue and red ship are never mixed up, and both sail left to right
   - the leak looks the same in 2 and 11, and the floor is dry in 23
   - the pot in 27 and the ship in 28 have the same position and shape
   - none of the old characters appear, and everyone is safe in 35-37
   - faces are funny and easy to read, no shot is pale, too dark or one flat tint
   - nothing cuts through bodies, sacks or the rail
   - look at the sheet without the voice: is the story clear? Name the 5 weakest shots and improve them
   Then send it and WAIT for my OK.
3. Low-resolution preview with the voice. Fix any action that misses its word, above all the nail (26.03), "pops" (49.81) and "Rice?" (62.59).
4. The quality test from RENDER SETTINGS.
5. Full render with resume.sh → finish.sh (kit/grade2.py, then upscale, then captions, then sound) → /mnt/d/Shorts/rice-ship.mp4.
6. Before saying it is done, check: 63.9 s, 1080x1920, 30 fps, no black or missing frames, voice in sync at the start, at "pops" and at "rice?".

ALERTS: if push notifications are on, send me one when the check image is ready, when the contact sheet needs my OK, when something fails, and when the final mp4 is finished.
After each step, update ~/videos/rice-ship/PROGRESS.md, so I can stop and continue later without rebuilding anything.
Tell me the time per frame and the full path when done.
