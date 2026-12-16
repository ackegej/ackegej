# LOOK & QUALITY BIBLE — toon 3D Shorts (paste this block into every video prompt)

Measured from the reference video (24 frames):
- Average saturation 47% (range 28–75%). Colorful, but not neon.
- Average brightness 43% (mid-tones). Night scenes go down to 16%, sunny scenes up to 64%.
- Blacks are only slightly lifted (2% darkest pixels ≈ 13% grey, never pure black except outlines).
- Whites are never clipped (98% brightest pixels ≈ 87%). The sun, sparks and lamps are the only pure white.
- Contrast is strong: every frame has a bright area against a dark one (warm vs cool, light vs shadow).

```
LOOK & QUALITY (must match the reference style)

COLOR
- Complementary palette in every shot: warm orange/golden light vs cool blue/teal shadows and sky.
- Saturated primaries on characters and props (red, teal, yellow, blue), slightly muted environment, so characters pop.
- Average saturation is about 45–50%. No neon and no grey, washed-out frames.
- Sky: gradient from deep blue at the top to light blue/warm at the horizon, plus a few soft stylized clouds.
- Night or indoor scenes: deep blue/purple ambient plus warm practical lights (lamps, windows) as the only bright spots.

BRIGHTNESS & CONTRAST
- Mid-tones are the focus (frame average ~40–45% brightness). Faces are the brightest objects except the sun and lamps.
- Blacks slightly lifted (~10–15% grey). Only outlines are pure black.
- Highlights roll off smoothly and never clip, except the sun, sparks and lamp bulbs.
- Blender color management: Filmic, look "Medium High Contrast" (use "High Contrast" for sunny exteriors), exposure 0, gamma 1.

LIGHTING (one key light, real shadows)
- ONE warm key light per shot (Sun: color ~#FFD8A8, low angle 15–30° for long shadows, angle 3–6° for soft edges).
- Cool fill from the world/sky (~#8FB8FF, strength 0.6–1.0).
- A rim/back light (area light behind the character, warm or white) so heads separate from the background.
- Soft shadows ON, contact shadows ON, ambient occlusion ON (distance 0.5–1.0) to ground characters.
- Every set has its own lights, animated on/off per shot so they never leak into other sets.

TEXTURES (stylized, hand-painted look — never flat colors)
- Every surface uses procedural texture: Noise Texture → ColorRamp between two close shades of the base color (±8% value), scale matched to the object, so surfaces look painted.
- Sand/ground: noise plus small Voronoi pebbles and darker tire tracks/footprints.
- Wood: Wave Texture (bands) for grain plus darker plank gaps.
- Cloth: slightly darker seams and stitch details. Skin: subtle blush and small dirt/freckle spots.
- Edge wear: lighter edges on props via Pointiness/AO node mix.
- Materials: roughness 0.55–0.8, specular 0.2–0.35 (painted, not plastic). Only metal, glass and water are shiny.
- Texture detail must hold up in close-ups: use resolution-independent procedural textures, or image textures of at least 2K.

OUTLINES
- Characters: thick black outline (Solidify inverted hull, ~2% of head size), smooth.
- Props and key objects: thinner outline (Freestyle in EEVEE, line thickness 1.5–2.5 px at 1080p, black, crease + silhouette only).
- Background buildings: no or very thin outlines, so depth reads.

DEPTH & CAMERA EFFECTS
- Depth of field in every shot: close-ups f/1.8–2.8 (background strongly blurred), wides f/4–8.
- Atmospheric depth: a light haze (volume scatter or a mist pass) so far objects get lighter and bluer.
- Motion blur ON (shutter 0.5). Fast objects (bullets, cars, waves) get streaks.
- Bloom ON: threshold 0.9–1.2, intensity 0.05, radius 6 (sun, sparks, lamps, glowing items only).
- Subtle vignette (corners ~10–15% darker).
- Floating dust/particles in sunny shots, embers/sparks for action.
- Lens flare streak only on hero moments (a sun peek or a bright flash).

COLOR CORRECTION (Blender compositor, applied to every frame)
- Color Balance (Lift/Gamma/Gain): lift slightly cool (blue +3%), gain slightly warm (orange +4%).
- Hue/Saturation/Value: saturation 1.10, value 1.0.
- Glare node: Fog Glow, quality High, mix -0.85, threshold 1.0.
- Ellipse Mask → Blur → Multiply for the vignette.
- Check each still: the face is clearly readable, nothing important clipped to white, the frame is not muddy.

RENDER & EXPORT QUALITY
- EEVEE: render samples 64 (minimum 32), soft shadows, cascade shadow size 4096, cube size 2048, high-bit shadows ON.
- Screen Space Reflections ON (half-res trace OFF), refraction ON for water and glass.
- Resolution: 1080x1920 native (no upscaling if the GPU allows), 30 fps.
- Render frames as PNG (16-bit not needed), then encode:
  ffmpeg -framerate 30 -i frames/%04d.png -i audio.wav -c:v libx264 -preset slow -crf 16 -profile:v high -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart out.mp4
- Add very light film grain to stop banding in sky gradients: ffmpeg -vf "noise=alls=3:allf=t".
- Never re-encode a finished video twice (quality loss). Always encode once from the PNG frames.

CAPTIONS (matching the reference)
- One word, sometimes two, at a time, synced to the voice.
- White, bold rounded font (Poppins ExtraBold / Montserrat Black), size ~5.5% of video height, thick black outline (8–10 px) plus a soft shadow.
- Centered at ~70% of the screen height (lower middle), never covering faces.
```
