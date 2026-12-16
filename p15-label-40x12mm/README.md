# P15 label printer – 40 × 12 mm sticker preset (Photoshop CS6)

| Setting      | Value                                 |
|--------------|---------------------------------------|
| Label size   | 40 × 12 mm (landscape)                |
| Resolution   | 203 ppi (the P15's print head is 203 dpi) |
| Pixel size   | **320 × 96 px**                       |
| Color mode   | Grayscale (the printer only prints black) |
| Safe area    | 1 mm (8 px) from every edge           |

## Option A: save it as a New Document preset (once)
1. In Photoshop, go to **File › New…**
2. Set Width **40 mm**, Height **12 mm**, Resolution **203 pixels/inch**,
   Color Mode **Grayscale**, Background **White**.
3. Click **Save Preset…**, name it `P15 40x12mm`, then click OK.
4. Next time, just pick **P15 40x12mm** from the *Preset* dropdown.

## Option B: one-click script (also adds guides)
- **File › Scripts › Browse…** → choose `P15_40x12mm_New_Label.jsx`.
- To have it always in the menu, copy the .jsx into
  `C:\Program Files\Adobe\Adobe Photoshop CS6 (64 Bit)\Presets\Scripts\`
  and restart Photoshop. It then appears under **File › Scripts**.

The new document has guides for the 1 mm safe area and the center lines, and these layers:
- **Rounded frame**: a black outline with rounded corners (on).
- **Black background**: a filled rounded shape. It's hidden; click its eye
  icon for white-on-black stickers.
- **Design**: an empty layer for your text and graphics.

The rounded shape is also saved in the **Paths** panel as "Rounded label shape".
To change the corner roundness or line thickness, edit `RADIUS`, `STROKE` and
`INSET` at the top of the .jsx in Notepad.

## Reference images
- `P15_40x12mm_template_203ppi.png`: an exact 320×96 overlay. Put it on top
  as a layer and set the layer to *Multiply*, or hide it before you export.
- `P15_40x12mm_rounded_frame.png`: a ready-made rounded black frame (transparent inside).
- `P15_40x12mm_rounded_black_bg.png`: a ready-made black rounded background.
  Drag either one into your design. Both are exactly 320×96 px, so they line up.
- `P15_40x12mm_template_preview.png`: an enlarged preview of the layout.

## Tips for clean thermal prints
- Use pure black on white. Gray tones get dithered into dots.
- Keep text at least ~6 pt and lines at least 2 px thick.
- Export with **File › Save As › PNG**, then import it in the printer app.
  If the app asks for the label size, choose 40×12 mm. Rotate 90° only if
  the print comes out sideways.

## Thermoprint web editor (tomladder.github.io/thermoprint)
Label files in the `thermoprint/` folder (40×12 mm, 320×96 px at 8 px/mm):
- `P15_40x12mm_black_background.json`: a full black rectangle covering the label.
- `P15_40x12mm_black_background_rounded.json`: a black background with rounded corners
  (an embedded image, because the app's rectangles can't have rounded corners).

To use one, open the **Library** in the left dock, click **Import**, and choose the .json file.
Add text on top and set its color to white (`#ffffff`).
