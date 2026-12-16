// P15 label printer - 40 x 12 mm sticker template for Photoshop CS6
// Run: File > Scripts > Browse... and pick this file
// (or copy it into  Photoshop CS6\Presets\Scripts  and restart Photoshop,
//  then it shows up under File > Scripts).
//
// Creates a new document that matches the printer exactly:
//   40 x 12 mm @ 203 ppi  =  320 x 96 px  (P15 print head is 203 dpi)
// with guides for the 1 mm safe area and the centre lines.

#target photoshop
app.bringToFront();

var W_PX = 320;      // 40 mm at 203 ppi
var H_PX = 96;       // 12 mm at 203 ppi
var PPI  = 203;
var SAFE = 8;        // ~1 mm margin in px

var oldUnits = app.preferences.rulerUnits;
app.preferences.rulerUnits = Units.PIXELS;

var doc = app.documents.add(
    W_PX, H_PX, PPI,
    "P15 Label 40x12mm",
    NewDocumentMode.GRAYSCALE,
    DocumentFill.WHITE
);

function px(v) { return new UnitValue(v, "px"); }

// Safe area (keep text/logos inside these)
doc.guides.add(Direction.VERTICAL,   px(SAFE));
doc.guides.add(Direction.VERTICAL,   px(W_PX - SAFE));
doc.guides.add(Direction.HORIZONTAL, px(SAFE));
doc.guides.add(Direction.HORIZONTAL, px(H_PX - SAFE));
// Centre lines
doc.guides.add(Direction.VERTICAL,   px(W_PX / 2));
doc.guides.add(Direction.HORIZONTAL, px(H_PX / 2));

// Empty layer ready for the design
var layer = doc.artLayers.add();
layer.name = "Design";

app.preferences.rulerUnits = oldUnits;
