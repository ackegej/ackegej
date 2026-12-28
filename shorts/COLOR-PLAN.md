# Color rule from now on (user feedback: every video looked blue)
Measured on 4 finished frames: 71-98% of the picture was blue. Causes: "blue-purple shadows", "blue fill" and "royal blue night" in every prompt.
- Every video gets its OWN palette. No fixed blue fill, no fixed blue shadow, no blue night by default.
- Shadow color comes from the place (green in a garden, plum in a sunset, brown indoors).
- Inside one video, every act has a different main color. Check: a contact sheet must show at least 5 clearly different color worlds, blue under 20% of the whole video.
- Needs a new filter (grade3.py) with one look per act. grade.py and grade2.py both push shadows to blue.
- Also wanted: more detail, richer sets, effects, more animation, more shots (about 45).
## Tallest Tower
Jade garden, terracotta city, magenta sunset, amber roots underground, golden-pink morning, olive-copper storm, cream-and-tomato spaghetti kitchen, peach ending with fireworks.
## Summer Snow
Use grade3.py and the same detail, effects and animation rules as Tallest Tower (user likes them), with its own palettes: lime summer village under white-pink ash, candle amber, steaming turquoise fountain, crimson mountain night, orange soda close-up, lava red and gold chase, calm lavender-peach ending. Needs a "lava" look added to grade3.py.
