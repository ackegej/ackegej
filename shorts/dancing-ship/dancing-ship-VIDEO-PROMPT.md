# Make a YouTube Short story: "The Dancing Ship"

VOICE: /mnt/d/Downloads/dancing-ship-VOICE.mp3 (70.0 s, already edited and mastered. Do NOT cut, stretch, speed up or re-normalize it.)
OUTPUT: /mnt/d/Shorts/dancing-ship.mp4, 1080x1920, 30 fps, 70.5 s, 2115 frames.

START FROM the quality of our finished videos (character style, outlines, textures, captions, render scripts). This story is a fast, funny CARTOON ADVENTURE in the Arctic night: music, dancing, explosions, ice and northern lights. The story, voice and ALL CHARACTERS are new.

FIRST, CHECK: the voice file, kit/grade2.py (if it is missing there, copy it from /mnt/d/Downloads/grade2.py), /mnt/d/Downloads/look-reference.jpg, CHARACTER-STYLE.md, QUALITY-LOOK.md and kit/characters/CAST.md exist. Read PROGRESS.md of the finished videos and list settings and sets that can be reused, above all the sailing ship from rice-ship. If a needed file is missing, stop and tell me. If this file conflicts with technical settings that worked before, those settings win, except for the filter. Tell me in one line.

## STORY IN ONE LINE
Two ships are trapped in ice. One captain uses dynamite, the other makes his crew dance from side to side. The dancing rocks the ship free, and the loser gets the waltz he joked about.

THE VIEWER MUST UNDERSTAND, EVEN WITH THE SOUND OFF: (1) both ships are stuck and the ice will crush them, (2) dynamite does not help and breaks his own ship, (3) the dancing makes the ship roll, like wiggling a boot in mud, (4) the captain saves his rival and dances with him. If a shot does not make its point clear, change the shot.

## VOICE TEXT
(Exact word timing with kit/words.py. The times below were measured from this file. If words.py differs by more than 0.1 s, trust words.py.)

The ship was trapped in ice, so the captain ordered everyone to dance. "Dance?" Right beside them, a second ship is stuck too. And its captain laughs so hard, he drops his dynamite. "Save me a waltz!" But they don't have much time. Every hour, the ice squeezes tighter. By morning, it will crush both ships like walnuts. So the big captain lights a fuse. BOOM! A giant hole. But the broken ice slides right back, and freezes solid again. Next door, somebody starts to play the violin. "Everybody left!" Fifty sailors stomp to the left. "Everybody right!" They stomp to the right. Nothing happens. They think he's lost his mind. The big captain lights ten sticks at once. BOOM! The ice cracks. And so does his ship. Then, on the dancing ship, a cup slides off the table. "Faster!" Ever had your boot stuck in deep mud? Pull it straight up, and it won't move. But wiggle it from side to side, and it pops right out. That's what fifty dancing sailors do to a ship. She rolls to the left, and pushes the ice away. She rolls to the right, and pushes it again. CRACK! Black water opens all around her, and the ship slides free. Behind them, the big captain stands on a sinking ship, with one wet stick of dynamite. A rope lands at his feet. He climbs up, frozen, and doesn't say a word. The captain holds out his hand. "I saved you a waltz."

## CAST: ALL NEW
Do NOT use Gus, Rosa, Pip, Bruno, Otto, Benny, the Conductor or characters from Ten Steps, The Broken Door and The Rice Ship. No photos of couples.
Same body style as always: round cream-white head, thin black arms and legs, thick outlines.
- THE DANCING CAPTAIN: young man, small and thin, wild curly orange hair under a blue captain's hat, bright yellow scarf, blue coat, big smile, gap between his teeth. Never stops moving. The opposite of the calm tiny captain in The Rice Ship.
- THE BIG CAPTAIN: huge, square shoulders, black mustache as wide as his face, long black fur coat, dark red hat. Proud and loud.
- THE VIOLIN PLAYER: old, very long white beard tucked into his belt, fingerless gloves, eyes closed when he plays.
- DANCING CREW: 10 detailed sailors in colorful wool sweaters and hats, plus simple copies, so it looks like fifty.
- STEAMSHIP CREW: 6 sailors in dark red jackets.
- THE FARMER BOY only in 27-29: straw hat, yellow boots.
Build both captains with care and save them to kit/characters/.

## SETS
REUSE: the sailing ship from rice-ship (new look: dark blue hull, white sails, ice on the ropes), water, snow cards, lanterns, wood textures, cabin.
BUILD ONLY WHAT IS MISSING, save to kit/sets/:
1. ice-sea.blend: thick ice field with plates, ridges and snow, that can crack and open (pre-cut pieces with simple keyframes, NO physics simulation).
2. steamship.blend: black iron ship, dark red funnel, bow with railing. No name, no flag.
3. aurora: soft green and violet northern lights as animated transparent curtains, NO volumetrics.
4. explosion kit: stylized fireball shapes, sparks, snow burst, flying ice blocks. Hand-animated and drawn-looking, no smoke simulation.
5. mud-field.blend: small sunny field with a cutaway of the mud.

## CONTINUITY (must be right in every shot)
- The sailing ship is LEFT, the steamship is RIGHT. The sailing ship sails away to the LEFT.
- Ship rolling: 0 degrees until shot 24. About 2 degrees in 25, 10 in 30, 20 in 31, 25 in 32. Left and right as the voice says, seen from the crew's side.
- The steamship has its crack from shot 24 on and leans more in 36-38.
- All 6 steamship sailors are safe on the thick ice before 36, and on the sailing ship in 39-41. Nobody is hurt.
- Dynamite is a cartoon prop: plain red sticks without text, never close to a face when it explodes.
- Night with northern lights in the whole story, except the sunny boot scene 27-29.

## LOOK: LIGHT, SHADOWS, REFLECTIONS, FILTERS
THE MAIN RULE STAYS: SHADOWS ARE COOL BLUE-PURPLE, LIGHTS ARE WARM, both in the same picture.

COLOR
- Arctic night: rich royal blue to violet, light blue ice with turquoise edges, green and violet northern lights. Never grey, never a white screen.
- Deck of the dancing ship: many warm lanterns, colorful sweaters, the yellow scarf. It is the only warm place in a cold world.
- Steamship: black, dark red, only one cold lamp. After the explosions orange light for a moment.
- Boot scene: bright green, blue sky, warm brown mud.
- White captions: keep ice and snow behind them mid-blue.

LIGHT AND SHADOWS
- Lanterns as warm key (about #FF9A3C), blue moonlight as fill (about #5F7FFF), a soft green rim light from the northern lights behind the characters.
- The shadows of the dancing crowd run large over sails, deck and ice. When the ship rolls, lanterns and shadows swing with it.
- Contact shadows and ambient occlusion ON. Boots touch the deck.

REFLECTIONS (important in this video)
- Screen Space Reflections ON for ice, black water, brass, iron and the tin cup. Northern lights and lanterns reflect as broken, painterly streaks on ice and water. Clothes and faces stay matte.

TEXTURES
- Hand-painted look: ice with blue cracks and white brush strokes, frosted planks and ropes, knitted wool, riveted iron with rust, fur with simple tufts. No Voronoi, nothing flat, nothing plastic.

OUTLINES
- Inverted-hull (Solidify) on characters, ships, ice plates close to the camera, violin, cup and key props. NO Freestyle.

DEPTH
- Something close in front in most shots: icicles, rope, lantern, shoulder. Backgrounds softer, darker and bluer. Faces always sharp.

FILTERS
- kit/grade2.py on the raw, UNGRADED PNG frames. Not kit/grade.py, never both. Nothing else on top: no second grade, glow, vignette or grain.
- If the northern lights lose their green, lower that shot's "strength" to 0.5.
- If a shot looks wrong, first fix the lights in Blender, then change that shot's "strength".

Save this as ~/videos/dancing-ship/shots.json (update it if a cut moves):
```json
[
{"start": 1, "end": 48, "look": "night", "strength": 0.7},
{"start": 49, "end": 110, "look": "fire", "strength": 0.7},
{"start": 111, "end": 135, "look": "fire", "strength": 0.7},
{"start": 136, "end": 203, "look": "night", "strength": 0.7},
{"start": 204, "end": 288, "look": "fire", "strength": 0.7},
{"start": 289, "end": 323, "look": "fire", "strength": 0.7},
{"start": 324, "end": 362, "look": "night", "strength": 0.7},
{"start": 363, "end": 428, "look": "night", "strength": 0.7},
{"start": 429, "end": 509, "look": "hearth", "strength": 0.7},
{"start": 510, "end": 564, "look": "fire", "strength": 0.8},
{"start": 565, "end": 585, "look": "fire", "strength": 0.9},
{"start": 586, "end": 620, "look": "night", "strength": 0.7},
{"start": 621, "end": 676, "look": "night", "strength": 0.7},
{"start": 677, "end": 717, "look": "night", "strength": 0.7},
{"start": 718, "end": 784, "look": "fire", "strength": 0.7},
{"start": 785, "end": 816, "look": "fire", "strength": 0.7},
{"start": 817, "end": 867, "look": "fire", "strength": 0.8},
{"start": 868, "end": 924, "look": "fire", "strength": 0.8},
{"start": 925, "end": 952, "look": "night", "strength": 0.6},
{"start": 953, "end": 993, "look": "fire", "strength": 0.6},
{"start": 994, "end": 1058, "look": "fire", "strength": 0.8},
{"start": 1059, "end": 1079, "look": "fire", "strength": 0.9},
{"start": 1080, "end": 1110, "look": "night", "strength": 0.7},
{"start": 1111, "end": 1150, "look": "night", "strength": 0.7},
{"start": 1151, "end": 1232, "look": "hearth", "strength": 0.8},
{"start": 1233, "end": 1258, "look": "fire", "strength": 0.8},
{"start": 1259, "end": 1313, "look": "day", "strength": 0.7},
{"start": 1314, "end": 1361, "look": "day", "strength": 0.7},
{"start": 1362, "end": 1437, "look": "day", "strength": 0.7},
{"start": 1438, "end": 1511, "look": "night", "strength": 0.7},
{"start": 1512, "end": 1576, "look": "night", "strength": 0.8},
{"start": 1577, "end": 1634, "look": "night", "strength": 0.8},
{"start": 1635, "end": 1659, "look": "night", "strength": 0.9},
{"start": 1660, "end": 1711, "look": "night", "strength": 0.8},
{"start": 1712, "end": 1756, "look": "night", "strength": 0.9},
{"start": 1757, "end": 1835, "look": "night", "strength": 0.7},
{"start": 1836, "end": 1886, "look": "night", "strength": 0.7},
{"start": 1887, "end": 1928, "look": "night", "strength": 0.7},
{"start": 1929, "end": 2003, "look": "fire", "strength": 0.7},
{"start": 2004, "end": 2052, "look": "fire", "strength": 0.8},
{"start": 2053, "end": 2115, "look": "fire", "strength": 0.8}
]
```

## SHOTS (41, start and end in seconds)

HOOK
1. 0.00-1.60 | VOICE: The ship was trapped in ice, | START IN MOTION, no fade in: fast flight over a frozen sea straight toward a wooden ship, tilted and gripped by thick ice. Northern lights above. Ice cracks and groans.
2. 1.60-3.66 | VOICE: so the captain ordered everyone to dance. | On deck: the young captain jumps on a barrel, opens his arms wide and points at the crew with a huge smile. Lanterns swing, the sailors freeze in the middle of what they do.
3. 3.66-4.50 | VOICE: "Dance?" | Close-up of three sailors with icicles on their beards, looking at each other. One icicle falls off.

THE RIVAL
4. 4.50-6.78 | VOICE: Right beside them, a second ship is stuck too. | The camera slides sideways over the ice to a big black iron steamship with a dark red funnel, also stuck.
5. 6.78-9.60 | VOICE: And its captain laughs so hard, he drops his dynamite. | The huge captain laughs with his arms full of dynamite sticks. One falls, rolls between his feet, his crew jumps back in panic. Not lit, harmless.
6. 9.60-10.76 | VOICE: "Save me a waltz!" | He bows like a gentleman and dances a silly turn with a dynamite stick as his partner.

THE CLOCK
7. 10.76-12.05 | VOICE: But they don't have much time. | Close-up of the hull: ice grows up the wood like white fingers.
8. 12.05-14.28 | VOICE: Every hour, the ice squeezes tighter. | Low angle on the ice: big plates push against the ship, planks bend, frost dust falls.
9. 14.28-16.98 | VOICE: By morning, it will crush both ships like walnuts. | The captain shows it at the table: he puts a walnut in a nutcracker, on "walnuts" CRACK. Pieces fly, the sailors swallow.

BOOM ONE
10. 16.98-18.80 | VOICE: So the big captain lights a fuse. | Extreme close-up: spark runs along a fuse over the ice. He runs away with tiny fast steps, fingers in his ears.
11. 18.80-19.50 | VOICE: BOOM! | Big orange explosion, snow and ice blocks fly past the camera. Everything shakes.
12. 19.50-20.65 | VOICE: A giant hole. | Top view: a perfect round black hole in the ice. He stands beside it, arms up like a champion.
13. 20.65-22.54 | VOICE: But the broken ice slides right back, | The ice blocks slide back into the hole one after another like puzzle pieces. His arms sink slowly.
14. 22.54-23.90 | VOICE: and freezes solid again. | Frost races over the hole, tick, tick, tick, closed. His hat freezes too.

THE DANCE
15. 23.90-26.14 | VOICE: Next door, somebody starts to play the violin. | An old sailor in fingerless gloves plays on the deck by lantern light. Snow dances around the bow. Slow circle around him.
16. 26.14-27.19 | VOICE: "Everybody left!" | The captain shouts and swings his whole arm to the left.
17. 27.19-28.89 | VOICE: Fifty sailors stomp to the left. | Low camera at foot height: a wall of boots stomps to the left side of the deck, all in one rhythm, wood shakes.
18. 28.89-30.79 | VOICE: "Everybody right!" They stomp to the right. | High view from the mast: the crowd flows across the deck like a wave to the right.
19. 30.79-31.75 | VOICE: Nothing happens. | Wide, quiet: the ship does not move at all. One snowflake lands. HOLD.
20. 31.75-33.10 | VOICE: They think he's lost his mind. | Two sailors whisper, one circles a finger beside his head. The captain keeps dancing alone, completely happy.

BOOM TWO
21. 33.10-35.27 | VOICE: The big captain lights ten sticks at once. | He grins crazily, ten sparkling fuses light his face from below. His crew is already running away behind him.
22. 35.27-35.96 | VOICE: BOOM! | A much bigger explosion, seen from the dancing ship: orange light flashes over all faces, hats fly off.
23. 35.96-37.01 | VOICE: The ice cracks. | A long crack runs like lightning over the ice. He points at it proudly.
24. 37.01-38.35 | VOICE: And so does his ship. | The crack climbs up the iron hull right behind him, slowly, crrrk. He turns his head. His smile disappears.

THE CUP
25. 38.35-41.08 | VOICE: Then, on the dancing ship, a cup slides off the table. | Very quiet close-up: a tin cup on the cabin table. It trembles, slides, stops, slides again and falls. The captain catches it. His eyes light up: the ship is moving.
26. 41.08-41.95 | VOICE: "Faster!" | He kicks the cabin door open and shouts to the whole deck, wind and snow in his hair.

THE SIMPLE TRUTH
27. 41.95-43.76 | VOICE: Ever had your boot stuck in deep mud? | HARD CUT to a sunny green field: a yellow boot deep in brown mud, a farmer boy pulls. Friendly and bright.
28. 43.76-45.38 | VOICE: Pull it straight up, and it won't move. | He pulls with both hands, gets red in the face, his foot slips out of the boot, he sits in the mud.
29. 45.38-47.90 | VOICE: But wiggle it from side to side, and it pops right out. | Cutaway of the mud: the boot rocks left and right, gaps open on both sides, POP, it flies out.
30. 47.90-50.36 | VOICE: That's what fifty dancing sailors do to a ship. | MATCH CUT: the rocking boot becomes the rocking hull in the same position. Cutaway of ship and ice, tiny sailors run on the deck.

THE BREAKOUT
31. 50.36-52.52 | VOICE: She rolls to the left, and pushes the ice away. | Outside, big and heavy: the ship leans left, the hull presses the ice plates apart, water sprays up.
32. 52.52-54.45 | VOICE: She rolls to the right, and pushes it again. | Now the other side, even further. On deck everyone dances wildly, the violin player's bow smokes.
33. 54.45-55.30 | VOICE: CRACK! | The whole ice field breaks at once, white cracks shoot to the horizon.
34. 55.30-57.02 | VOICE: Black water opens all around her, | Top view: a dark ring of water opens around the ship, northern lights mirror in it.
35. 57.02-58.52 | VOICE: and the ship slides free. | Epic low shot: the sails drop and fill with wind, the ship glides forward through floating ice, the whole crew cheers. The best shot of the video.

THE WALTZ
36. 58.52-61.18 | VOICE: Behind them, the big captain stands on a sinking ship, | The steamship leans, its crew already stands safe on the thick ice with their bags. Only he is still on the bow, very straight, water around his boots.
37. 61.18-62.88 | VOICE: with one wet stick of dynamite. | Close-up: he tries to light it. The match goes pfff. Water drips from the stick.
38. 62.88-64.26 | VOICE: A rope lands at his feet. | A rope falls into the frame. He looks at it, then up along it to the dancing ship.
39. 64.26-66.78 | VOICE: He climbs up, frozen, and doesn't say a word. | He stands on the deck, covered in frost, his mustache one single icicle. Both crews in blankets make room and look at him in silence.
40. 66.78-68.40 | VOICE: The captain holds out his hand. | Close-up: a warm hand in a mitten reaches into the frame, golden lantern light, snow falls softly between them.
41. 68.40-70.50 | VOICE: "I saved you a waltz." | The small captain and the huge captain dance a slow, clumsy waltz under the northern lights, both crews around them, violin. The big one finally smiles. In the last 10 frames the camera rises until the ship is small on the frozen sea, so it loops into shot 1.

## CAMERA AND ANIMATION
- CARTOON TIMING: clear anticipation, fast action, small overshoot, then a short hold on the funny face.
- THE DANCE is the star: arms, knees, hats and scarves move, not only the feet. Use 4 different dance loops, shifted in time, so nobody looks copied. All boots land together on the beat.
- A different angle and camera move in every shot. Never two similar shots after each other, except the planned pairs 11/22, 29/30 and 31/32.
- 19, 25 and 40 are almost still, so the loud shots feel louder.
- Weight: the ship moves slowly and heavily, ice plates tilt before they break.
- Start each action a few frames before its word, so it lands ON the word.
- Mouths move only for quoted lines, if the kit supports it.

## CAPTIONS
The saved Poppins Bold default from QUALITY-LOOK.md: ONE word at a time (two only for very short words like "of a"), all lowercase, pure white, ~62 px, thin 2.5 px dark outline #1A1A1A, small soft shadow, centered at about 62% of the height, quick pop-in, no colored words, no boxes. If a face is there, move the camera framing, not the caption style.

## SOUND
The voice is always clearly on top and stays untouched. Music around -24 dB. Final mix peak at or below -1 dB.
- 1: arctic wind, deep ice groans. 2: one happy violin note. 3: silence, an icicle breaks.
- 5-6: silly brass tune for the big captain. 7-9: ticking low strings, nutcracker crack exactly on "walnuts".
- 10: fuse hiss. 11 and 22: explosion exactly on "BOOM", the second one bigger, but never louder than the voice needs.
- 13-14: ice blocks sliding, a sad brass note.
- 15: solo violin starts, a lively dance in three-four time. 16-18: boots stomp on the beat.
- 19: music stops, one gust of wind. 24: long iron crack.
- 25: only a small tin sound, sliding, stop, sliding. No music.
- 26: the violin comes back faster, drums and accordion join. 27-29: the same melody as a cheerful little country tune, a pop on "pops".
- 30-32: full dance music, wood and ice groan in the rhythm. 33: everything stops for a giant CRACK. 34-35: the melody opens up big and beautiful.
- 37: a wet pfff. 39: silence and wind. 40-41: the same melody as a slow, warm waltz for solo violin.
The dance melody must be our own or free to use. No copyrighted music, because the video is longer than one minute.

## RULES
Original characters only. No real brands, logos, flags, place names or readable text. Nobody is hurt, no blood, no smoking.

## RENDER SETTINGS (AMD RX 6600 8 GB, Windows Blender 4.1.1 called from WSL)
- EEVEE with the settings that worked for the finished videos, no Freestyle.
- QUALITY TEST: render the 3 heaviest shots (18, 33, 35) with 10 frames each at 864x1536 / 16 samples. If the average is under 3 s per frame, use 864x1536 for the whole video. If not, use 720x1280. Upscale to 1080x1920 with lanczos. Tell me which one you chose and the expected total time.
- If northern lights or dark sky show noise or color bands, raise ONLY that shot to 32 samples.
- PNG frames go to /mnt/d/render-cache/dancing-ship/. Before every Blender job, check that no other render is running. Never stop a render you did not start. resume.sh renders only the missing frames.
- If a frame takes more than 30 seconds, stop, tell me which shot, and make its crowd, ice or northern lights cheaper. Never lower faces, outlines or textures.
- Encode once from the PNG frames.

## WORKFLOW (fast)
1. Build both captains, the ice, the ships, the northern lights and one dance loop → ONE check image with 4 frames: shots 1, 2, 18 and 41, WITH grade2.py applied, next to 4 frames from a finished video. Quality must match or be better. Send it to me and continue.
2. Build all shots → ONE contact sheet with all 41 numbered stills, WITH grade2.py --test applied → check it yourself first:
   - sailing ship left, steamship right, in every wide shot
   - the ship stands straight until 24 and really leans in 30-32
   - the boot in 29 and the hull in 30 have the same position and movement
   - none of the old characters appear, and everyone is safe in 36-41
   - faces are easy to read, no shot is grey, too dark or one flat tint
   - nothing cuts through bodies, ropes or the deck
   - look at the sheet without the voice: is the story clear? Name the 5 weakest shots and improve them
   Then send it and WAIT for my OK.
3. Low-resolution preview with the voice. Fix any action that misses its word, above all both explosions (18.88 and 35.34), the cup (40.06) and "CRACK" (54.55).
4. The quality test from RENDER SETTINGS.
5. Full render with resume.sh → finish.sh (kit/grade2.py, then upscale, then captions, then sound) → /mnt/d/Shorts/dancing-ship.mp4.
6. Before saying it is done, check: 70.5 s, 1080x1920, 30 fps, no black or missing frames, voice in sync at the start, at both explosions and at "waltz." (69.12).

ALERTS: if push notifications are on, send me one when the check image is ready, when the contact sheet needs my OK, when something fails, and when the final mp4 is finished.
After each step, update ~/videos/dancing-ship/PROGRESS.md, so I can stop and continue later without rebuilding anything.
Tell me the time per frame and the full path when done.
