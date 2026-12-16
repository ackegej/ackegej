# CHARACTER STYLE — round-head stick figures (measured from the cowboy reference video)

Use the SAME STYLE and proportions, but always make our own characters (own outfits, hair, mustaches, colors).
Never copy one specific character from the reference 1:1.

```
CHARACTER STYLE (must match the reference video exactly in shape and shading)

REFERENCE: extract 6–8 frames with clear character shots from the reference video
(/mnt/d/Downloads/reference-cowboy.mp4) with ffmpeg and LOOK at them before building.
After building, render a character test sheet and compare it side by side with the reference frames.
Repeat until the shapes match. Only then render shots.

PROPORTIONS (total height = 100%)
- Head: big circle, ~21% of height (diameter = 1 unit). Slightly squashed sphere (scale Z 0.95).
  NO neck: the head sits directly on the torso and overlaps it a little.
- Torso: tall rounded pill/capsule, ~30% of height, SAME width as the head (~0.95–1.0 unit),
  slightly narrower at the top. The clothes ARE the torso (shirt/vest/jacket painted on it).
- Legs: very long, thin, straight black sticks, ~48% of height (≈2.3x the head diameter),
  thickness ≈ 7% of head diameter, spaced ~35% of head width apart. No visible knees, slight bend when walking.
- Feet: small black boots/shoes (rounded, pointing forward).
- Arms: thin black sticks (same thickness as legs), attached at the torso sides at ~25% below the top
  of the torso, long enough to reach mid-thigh. Hands: small black rounded mittens with a thumb.
- Silhouette check: from far away it must read as "big ball on a pill on two long sticks".

FACE (FLAT 2D, drawn ON the head — this is the most important part)
- NO 3D eyeballs, NO bulging spheres, NO glasses unless the story needs them.
- Eyes: flat shapes on the head surface (Grease Pencil strokes or thin decal planes shrinkwrapped to the head):
  white ovals with a black outline and small black dot pupils, close together, in the middle of the face.
- Expressions come from eyelids and brows: a half-closed upper lid line (bored/cool), raised brows (surprised),
  angled brows (angry), wide round eyes with tiny pupils (shocked), a sweat drop (nervous).
- Mouth: a single black line or small open shape (D-shape with teeth for shock, wavy line for worry).
- Optional: mustache (black flat shape), a straw in the mouth, small dirt/stubble dots, blush spots.
- Face features sit slightly LOW on the head (eyes at ~45% from the top).

SHADING (toon / cel look, not smooth plastic)
- Skin: warm cream (#F1E6CF). Toon shader: Diffuse BSDF → Shader to RGB → ColorRamp (Constant or
  Ease with a very narrow transition) with 2 tones: lit #F4EAD4 / shadow #D9C3A0,
  plus a subtle Noise-texture smudge pattern (small darker spots) at ~10% strength.
- Clothes: the same 2-tone toon ramp per color (e.g. red #D8352F / shadow #9E211F),
  plus painted details: stitch lines, pockets, buttons, a belt with a round buckle, collar/lapels.
- Very low specular (0–0.1). No glossy plastic highlights.
- Cast shadows still ON (characters must cast long shadows on the ground).

OUTLINES
- Thick black outline around every character part: Grease Pencil Line Art modifier
  (thickness ~10–14 px at 1080x1920, silhouette + crease + intersection), OR an inverted-hull
  Solidify (thickness ~4% of head diameter, black emission material, backface culling).
- Line weight must look hand-drawn: thicker on the outer silhouette, thinner on inner details.

ACCESSORIES (per story)
- Hats are 3D, slightly oversized (cowboy hat brim ≈ 1.6x head width), with the same toon shading and outline.
- Props held by characters are a bit oversized and simple, with outlines.

ANIMATION
- Bouncy and expressive: squash and stretch on landings, an anticipation before big moves, overshoot and settle.
- Blinks every 2–4 s. Head tilts and eye darts while listening.
- Walk: stiff stick legs swinging from the hip, torso bobbing up and down.
- Expression swaps happen in 1–2 frames (pop), like 2D animation.

TEST BEFORE RENDERING SHOTS
- Render a character sheet: front, 3/4, side, and 4 expressions (neutral, bored, shocked, nervous),
  next to 3 reference frames. Show it to me and wait for my OK.
```
