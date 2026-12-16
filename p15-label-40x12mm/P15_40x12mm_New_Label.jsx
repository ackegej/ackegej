// P15 label printer - 40 x 12 mm sticker template for Photoshop CS6
// Run: File > Scripts > Browse... and pick this file
// (or copy it into  Photoshop CS6\Presets\Scripts  and restart Photoshop,
//  then it shows up under File > Scripts).
//
// Creates a new document that matches the printer exactly:
//   40 x 12 mm @ 203 ppi  =  320 x 96 px  (P15 print head is 203 dpi)
// with:
//   - guides for the 1 mm safe area and the centre lines
//   - "Rounded frame" layer   : black rounded outline (visible)
//   - "Black background" layer: filled rounded shape (hidden, turn on for
//                               white-on-black stickers)
//   - "Design" layer          : empty, draw/type here
//   - Paths panel: "Rounded label shape" for vector masks / reuse

#target photoshop
app.bringToFront();

// ---- Settings you can change ------------------------------------------
var W_PX   = 320;  // 40 mm at 203 ppi
var H_PX   = 96;   // 12 mm at 203 ppi
var PPI    = 203;
var SAFE   = 8;    // ~1 mm safe margin (guides)
var INSET  = 4;    // frame distance from the label edge, px
var RADIUS = 10;   // corner roundness, px (10 px = ~1.25 mm)
var STROKE = 2;    // frame line thickness, px
// ------------------------------------------------------------------------

var oldUnits = app.preferences.rulerUnits;
var oldDialogs = app.displayDialogs;
app.preferences.rulerUnits = Units.PIXELS;
app.displayDialogs = DialogModes.NO;

try {
    var doc = app.documents.add(
        W_PX, H_PX, PPI,
        "P15 Label 40x12mm",
        NewDocumentMode.GRAYSCALE,
        DocumentFill.WHITE
    );

    var black = new SolidColor();
    black.rgb.red = 0; black.rgb.green = 0; black.rgb.blue = 0;

    // --- Rounded rectangle path -----------------------------------------
    // Path coordinates are in points, so work at 72 ppi (no resampling)
    // while building the path, so that 1 unit = 1 pixel.
    doc.resizeImage(undefined, undefined, 72, ResampleMethod.NONE);

    var path = makeRoundedRectPath(doc, "Rounded label shape",
        INSET, INSET, W_PX - INSET, H_PX - INSET, RADIUS);

    doc.resizeImage(undefined, undefined, PPI, ResampleMethod.NONE);

    // --- Filled background (hidden) -------------------------------------
    var bg = doc.artLayers.add();
    bg.name = "Black background";
    path.makeSelection(0, true, SelectionType.REPLACE);
    doc.selection.fill(black);
    doc.selection.deselect();
    bg.visible = false;

    // --- Frame outline ----------------------------------------------------
    var frame = doc.artLayers.add();
    frame.name = "Rounded frame";
    path.makeSelection(0, true, SelectionType.REPLACE);
    doc.selection.stroke(black, STROKE, StrokeLocation.INSIDE);
    doc.selection.deselect();

    // --- Guides -------------------------------------------------------------
    doc.guides.add(Direction.VERTICAL,   px(SAFE));
    doc.guides.add(Direction.VERTICAL,   px(W_PX - SAFE));
    doc.guides.add(Direction.HORIZONTAL, px(SAFE));
    doc.guides.add(Direction.HORIZONTAL, px(H_PX - SAFE));
    doc.guides.add(Direction.VERTICAL,   px(W_PX / 2));
    doc.guides.add(Direction.HORIZONTAL, px(H_PX / 2));

    // --- Empty layer for the design ---------------------------------------
    var design = doc.artLayers.add();
    design.name = "Design";
} catch (e) {
    alert("P15 label script error:\n" + e);
} finally {
    app.preferences.rulerUnits = oldUnits;
    app.displayDialogs = oldDialogs;
}

function px(v) { return new UnitValue(v, "px"); }

// Builds a closed rounded-rectangle path (clockwise) and returns it.
function makeRoundedRectPath(doc, name, l, t, r, b, rad) {
    var k = rad * 0.5523; // bezier handle length for a quarter circle
    var pts = [];

    // each entry: anchor, in-handle (left), out-handle (right)
    // top edge
    pts.push(pt([l + rad, t], [l + rad - k, t], [l + rad, t]));
    pts.push(pt([r - rad, t], [r - rad, t], [r - rad + k, t]));
    // right edge
    pts.push(pt([r, t + rad], [r, t + rad - k], [r, t + rad]));
    pts.push(pt([r, b - rad], [r, b - rad], [r, b - rad + k]));
    // bottom edge
    pts.push(pt([r - rad, b], [r - rad + k, b], [r - rad, b]));
    pts.push(pt([l + rad, b], [l + rad, b], [l + rad - k, b]));
    // left edge
    pts.push(pt([l, b - rad], [l, b - rad + k], [l, b - rad]));
    pts.push(pt([l, t + rad], [l, t + rad], [l, t + rad - k]));

    var sub = new SubPathInfo();
    sub.closed = true;
    sub.operation = ShapeOperation.SHAPEXOR;
    sub.entireSubPath = pts;

    return doc.pathItems.add(name, [sub]);
}

function pt(anchor, inHandle, outHandle) {
    var p = new PathPointInfo();
    p.kind = PointKind.CORNERPOINT;
    p.anchor = anchor;
    p.leftDirection = inHandle;
    p.rightDirection = outHandle;
    return p;
}
