// P15 label printer - 40 x 12 mm BLACK background (Photoshop CS6)
// Photoshop version of P15_40x12mm_black_background(.json / _rounded.json)
//
// Run: File > Scripts > Browse... and pick this file.
// It asks whether you want rounded corners:
//   Yes = black rounded background (like the sticker shape)
//   No  = black fills the whole label (square corners)
// The text colour is set to white, so you can type with the Text tool (T) right away.

#target photoshop
app.bringToFront();

// ---- Settings you can change ------------------------------------------
var W_PX   = 320;  // 40 mm at 203 ppi
var H_PX   = 96;   // 12 mm at 203 ppi
var PPI    = 203;
var SAFE   = 8;    // ~1 mm safe margin (guides)
var INSET  = 4;    // rounded version: distance from the label edge, px
var RADIUS = 10;   // rounded version: corner roundness, px (~1.25 mm)
// ------------------------------------------------------------------------

var rounded = confirm("P15 40 x 12 mm black background\n\n" +
                      "Rounded corners?\n\n" +
                      "Yes = rounded black shape\nNo = full black (square corners)");

var oldUnits = app.preferences.rulerUnits;
var oldDialogs = app.displayDialogs;
app.preferences.rulerUnits = Units.PIXELS;
app.displayDialogs = DialogModes.NO;

try {
    var doc = app.documents.add(
        W_PX, H_PX, PPI,
        rounded ? "P15 40x12 black rounded" : "P15 40x12 black",
        NewDocumentMode.GRAYSCALE,
        DocumentFill.WHITE
    );

    var black = new SolidColor();
    black.rgb.red = 0; black.rgb.green = 0; black.rgb.blue = 0;

    var bg = doc.artLayers.add();
    bg.name = "Black background";

    if (rounded) {
        // Path coordinates are in points: build the path at 72 ppi (no resampling)
        doc.resizeImage(undefined, undefined, 72, ResampleMethod.NONE);
        var path = makeRoundedRectPath(doc, "Rounded label shape",
            INSET, INSET, W_PX - INSET, H_PX - INSET, RADIUS);
        doc.resizeImage(undefined, undefined, PPI, ResampleMethod.NONE);
        path.makeSelection(0, true, SelectionType.REPLACE);
    } else {
        doc.selection.selectAll();
    }
    doc.selection.fill(black);
    doc.selection.deselect();

    // Guides: 1 mm safe area + centre lines
    doc.guides.add(Direction.VERTICAL,   px(SAFE));
    doc.guides.add(Direction.VERTICAL,   px(W_PX - SAFE));
    doc.guides.add(Direction.HORIZONTAL, px(SAFE));
    doc.guides.add(Direction.HORIZONTAL, px(H_PX - SAFE));
    doc.guides.add(Direction.VERTICAL,   px(W_PX / 2));
    doc.guides.add(Direction.HORIZONTAL, px(H_PX / 2));

    var design = doc.artLayers.add();
    design.name = "Design (use white)";

    // White foreground colour, so text and brushes are white by default
    var white = new SolidColor();
    white.rgb.red = 255; white.rgb.green = 255; white.rgb.blue = 255;
    app.foregroundColor = white;
} catch (e) {
    alert("P15 black background script error:\n" + e);
} finally {
    app.preferences.rulerUnits = oldUnits;
    app.displayDialogs = oldDialogs;
}

function px(v) { return new UnitValue(v, "px"); }

function makeRoundedRectPath(doc, name, l, t, r, b, rad) {
    var k = rad * 0.5523;
    var pts = [];
    pts.push(pt([l + rad, t], [l + rad - k, t], [l + rad, t]));
    pts.push(pt([r - rad, t], [r - rad, t], [r - rad + k, t]));
    pts.push(pt([r, t + rad], [r, t + rad - k], [r, t + rad]));
    pts.push(pt([r, b - rad], [r, b - rad], [r, b - rad + k]));
    pts.push(pt([r - rad, b], [r - rad + k, b], [r - rad, b]));
    pts.push(pt([l + rad, b], [l + rad, b], [l + rad - k, b]));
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
