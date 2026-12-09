# Blender 4.0 scene builder: "Why do swimming pool lane ropes spin?"
# Run: blender -b --factory-startup -P build.py -- <timing.json> <out.blend>
import bpy, bmesh, math, json, sys, random
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1:]
T = json.load(open(argv[0])); OUT = argv[1]
FPS = T["fps"]; SENT = T["sentences"]; END = int(T["end"] * FPS)
F = lambda s: int(round(s * FPS))
random.seed(7)

for o in list(bpy.data.objects): bpy.data.objects.remove(o, do_unlink=True)
sc = bpy.context.scene
sc.render.fps = FPS; sc.frame_start = 1; sc.frame_end = END

# ---------------- helpers ----------------
def lin(h):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return tuple(((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92 for x in c) + (1,)

def M(name, col, rough=0.45, metal=0.0, emit=None, es=0.0, spec=0.5, coat=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = lin(col)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    b.inputs["Specular IOR Level"].default_value = spec
    b.inputs["Coat Weight"].default_value = coat
    if emit:
        b.inputs["Emission Color"].default_value = lin(emit)
        b.inputs["Emission Strength"].default_value = es
    return m

OUTLINE = M("outline", "#111111", rough=1); OUTLINE.use_backface_culling = True
OUTLINE.node_tree.nodes["Principled BSDF"].inputs["Specular IOR Level"].default_value = 0

def link(o, coll=None):
    (coll or sc.collection).objects.link(o); return o

def mesh_obj(name, bm, mat=None, smooth=True):
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    if smooth:
        for p in me.polygons: p.use_smooth = True
    o = bpy.data.objects.new(name, me); link(o)
    if mat: o.data.materials.append(mat)
    return o

def sphere(name, r, loc, mat, seg=32, scale=(1, 1, 1)):
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=seg // 2, radius=r)
    o = mesh_obj(name, bm, mat); o.location = loc; o.scale = scale; return o

def cyl(name, r, depth, loc, mat, seg=24, rot=(0, 0, 0), r2=None):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r if r2 is None else r2, depth=depth)
    o = mesh_obj(name, bm, mat); o.location = loc; o.rotation_euler = rot; return o

def box(name, size, loc, mat, bevel=0.0):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    o = mesh_obj(name, bm, mat, smooth=False); o.scale = size; o.location = loc
    if bevel:
        md = o.modifiers.new("bev", "BEVEL"); md.width = bevel; md.segments = 2
    return o

def outline(o, th=0.02):
    o.data.materials.append(OUTLINE)
    md = o.modifiers.new("outline", "SOLIDIFY")
    md.thickness = th; md.offset = 1; md.use_flip_normals = True
    md.material_offset = len(o.data.materials) - 1; md.use_rim = False
    return o

def key_vis(o, shown_ranges):
    """Show object only inside the given [start,end) frame ranges."""
    o.hide_render = True; o.keyframe_insert("hide_render", frame=0)
    o.hide_viewport = True; o.keyframe_insert("hide_viewport", frame=0)
    for a, b in shown_ranges:
        o.hide_render = False; o.keyframe_insert("hide_render", frame=a)
        o.hide_viewport = False; o.keyframe_insert("hide_viewport", frame=a)
        o.hide_render = True; o.keyframe_insert("hide_render", frame=b)
        o.hide_viewport = True; o.keyframe_insert("hide_viewport", frame=b)

def set_curve(o, path, idx, frames, values, interp="LINEAR"):
    ad = o.animation_data or o.animation_data_create()
    if not ad.action: ad.action = bpy.data.actions.new(o.name + "Act")
    fc = ad.action.fcurves.find(path, index=idx) or ad.action.fcurves.new(path, index=idx)
    n0 = len(fc.keyframe_points); fc.keyframe_points.add(len(frames))
    for i, (f, v) in enumerate(zip(frames, values)):
        kp = fc.keyframe_points[n0 + i]; kp.co = (f, v); kp.interpolation = interp
    fc.update(); return fc

def key(o, path, f, val, idx=None, interp="BEZIER"):
    if idx is None:
        setattr(o, path, val); o.keyframe_insert(path, frame=f)
    else:
        getattr(o, path)[idx] = val; o.keyframe_insert(path, index=idx, frame=f)
    fc = o.animation_data.action.fcurves.find(path, index=idx if idx is not None else 0)
    for kp in fc.keyframe_points:
        if kp.co[0] == f: kp.interpolation = interp

# ---------------- materials ----------------
TILE = bpy.data.materials.new("tile"); TILE.use_nodes = True
nt = TILE.node_tree; b = nt.nodes["Principled BSDF"]
tc = nt.nodes.new("ShaderNodeTexCoord"); br = nt.nodes.new("ShaderNodeTexBrick")
br.offset = 0; br.inputs["Scale"].default_value = 1.0
br.inputs["Brick Width"].default_value = 0.25; br.inputs["Row Height"].default_value = 0.25
br.inputs["Mortar Size"].default_value = 0.012
br.inputs["Color1"].default_value = lin("#27B4E0"); br.inputs["Color2"].default_value = lin("#33C2EA")
br.inputs["Mortar"].default_value = lin("#D9F6FF")
nt.links.new(tc.outputs["Object"], br.inputs["Vector"]); nt.links.new(br.outputs["Color"], b.inputs["Base Color"])
b.inputs["Roughness"].default_value = 0.35

# Water: clear refractive water + white foam on wave crests (height based)
WATER = bpy.data.materials.new("water"); WATER.use_nodes = True
WATER.use_screen_refraction = True; WATER.shadow_method = "NONE"
nt = WATER.node_tree; nt.nodes.clear()
out = nt.nodes.new("ShaderNodeOutputMaterial")
pb = nt.nodes.new("ShaderNodeBsdfPrincipled")
pb.inputs["Base Color"].default_value = lin("#5FE0FF"); pb.inputs["Roughness"].default_value = 0.03
pb.inputs["Transmission Weight"].default_value = 1.0; pb.inputs["IOR"].default_value = 1.33
foam = nt.nodes.new("ShaderNodeBsdfPrincipled")
foam.inputs["Base Color"].default_value = lin("#F4FDFF"); foam.inputs["Roughness"].default_value = 0.4
geo = nt.nodes.new("ShaderNodeNewGeometry"); sep = nt.nodes.new("ShaderNodeSeparateXYZ")
ramp = nt.nodes.new("ShaderNodeValToRGB")
ramp.color_ramp.elements[0].position = 0.43; ramp.color_ramp.elements[1].position = 0.56
mapr = nt.nodes.new("ShaderNodeMapRange")  # z (-0.2..0.4) -> 0..1
mapr.inputs["From Min"].default_value = -0.1; mapr.inputs["From Max"].default_value = 0.3
mix = nt.nodes.new("ShaderNodeMixShader")
nt.links.new(geo.outputs["Position"], sep.inputs[0]); nt.links.new(sep.outputs["Z"], mapr.inputs["Value"])
nt.links.new(mapr.outputs["Result"], ramp.inputs["Fac"]); nt.links.new(ramp.outputs["Color"], mix.inputs["Fac"])
nt.links.new(pb.outputs[0], mix.inputs[1]); nt.links.new(foam.outputs[0], mix.inputs[2])
nt.links.new(mix.outputs[0], out.inputs["Surface"])

SKIN = M("skin", "#F6EBDA", rough=0.55)
WHITE = M("white", "#FFFFFF", rough=0.3)
BLACK = M("black", "#141414", rough=0.4)
DECK = M("deck", "#E9D9BF", rough=0.7)
COPING = M("coping", "#FBF7F0", rough=0.35)
NAVY = M("navy", "#123A73", rough=0.5)
DISC_A = M("discA", "#1E63D6", rough=0.25, coat=0.6)
DISC_B = M("discB", "#F4F4F4", rough=0.25, coat=0.6, emit="#FFD54A", es=0.0)
DISC_R = M("discR", "#E23A3A", rough=0.25, coat=0.6)
CABLE = M("cable", "#DDDDDD", rough=0.3, metal=0.8)
FLOAT_OLD = M("floatOld", "#F2F2F2", rough=0.4)
ROPE_OLD = M("ropeOld", "#B8865A", rough=0.8)
WOOD = M("wood", "#9A6236", rough=0.55)
WALLW = M("wallW", "#3E6E8E", rough=0.8)
BUILD = M("building", "#F0A57A", rough=0.8)
WIN = M("window", "#FFE2A8", emit="#FFC774", es=1.6)
TRUNK = M("trunk", "#8B5A33", rough=0.8)
LEAF = M("leaf", "#2F9E48", rough=0.6)
CYAN = M("cyanArrow", "#3FF5E6", emit="#3FF5E6", es=2.5)
PAPER = M("paper", "#F5EBD0", rough=0.8)
LAMP_BULB = M("bulb", "#FFF2C8", emit="#FFD58A", es=12)
SEATS = [M("seat%d" % i, c, rough=0.4, coat=0.4) for i, c in enumerate(["#E84B3C", "#F6C343", "#2BB3A3"])]
FLAGC = [M("flag%d" % i, c, rough=0.5) for i, c in enumerate(["#E23A3A", "#1E63D6", "#F6C343", "#FFFFFF"])]

# ---------------- world & render ----------------
w = bpy.data.worlds.new("sky"); sc.world = w; w.use_nodes = True
wn = w.node_tree; bg = wn.nodes["Background"]
tcw = wn.nodes.new("ShaderNodeTexCoord"); sepw = wn.nodes.new("ShaderNodeSeparateXYZ")
gr = wn.nodes.new("ShaderNodeValToRGB"); cr = gr.color_ramp
cr.elements[0].position = 0.0; cr.elements[0].color = lin("#FFC98A")
cr.elements[1].position = 0.55; cr.elements[1].color = lin("#2C7FE0")
e = cr.elements.new(0.16); e.color = lin("#8CC8F5")
wn.links.new(tcw.outputs["Generated"], sepw.inputs[0]); wn.links.new(sepw.outputs["Z"], gr.inputs["Fac"])
lp = wn.nodes.new("ShaderNodeLightPath"); bg2 = wn.nodes.new("ShaderNodeBackground")
bg2.inputs[0].default_value = lin("#9CC4F0"); bg2.inputs[1].default_value = 0.9
mixw = wn.nodes.new("ShaderNodeMixShader")
wn.links.new(gr.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = 1.0
wn.links.new(lp.outputs["Is Camera Ray"], mixw.inputs[0])
wn.links.new(bg2.outputs[0], mixw.inputs[1]); wn.links.new(bg.outputs[0], mixw.inputs[2])
wn.links.new(mixw.outputs[0], wn.nodes["World Output"].inputs[0])

sun_d = bpy.data.lights.new("sun", "SUN"); sun_d.energy = 4.6; sun_d.color = (1.0, 0.82, 0.62); sun_d.angle = math.radians(10); sun_d.specular_factor = 0.06
sun = bpy.data.objects.new("sun", sun_d); link(sun)
sun.rotation_euler = (math.radians(62), 0, math.radians(-125))

ee = sc.eevee
ee.taa_render_samples = 12
ee.use_gtao = True; ee.gtao_distance = 0.6
ee.use_bloom = True; ee.bloom_threshold = 1.8; ee.bloom_intensity = 0.04; ee.bloom_radius = 5
ee.use_ssr = True; ee.use_ssr_refraction = True; ee.ssr_thickness = 0.4
ee.use_soft_shadows = True; ee.shadow_cube_size = "1024"; ee.shadow_cascade_size = "2048"
ee.use_motion_blur = True; ee.motion_blur_shutter = 0.5; ee.motion_blur_steps = 1
ee.bokeh_max_size = 60
sc.render.resolution_x = 720; sc.render.resolution_y = 1280; sc.render.resolution_percentage = 100
sc.view_settings.view_transform = "Filmic"
sc.view_settings.look = "High Contrast"
sc.view_settings.exposure = 0.0
sc.render.image_settings.file_format = "PNG"

# ---------------- pool ----------------
PX, PY, PD = 10.0, 12.5, 1.8   # half width, half length, depth
bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
bmesh.ops.scale(bm, vec=(PX * 2, PY * 2, PD), verts=bm.verts); bmesh.ops.translate(bm, vec=(0, 0, -PD / 2), verts=bm.verts)
top = [f for f in bm.faces if f.normal.z > 0.9]; bmesh.ops.delete(bm, geom=top, context="FACES")
bmesh.ops.reverse_faces(bm, faces=bm.faces)
basin = mesh_obj("basin", bm, TILE, smooth=False)

for i in range(8):  # lane stripes on the bottom
    x = -PX + 1.25 + i * 2.5
    box("stripe%d" % i, (0.25, PY * 2 - 4, 0.01), (x, 0, -PD + 0.006), NAVY)
    box("stripeT%d" % i, (1.0, 0.25, 0.01), (x, PY - 2, -PD + 0.006), NAVY)
    box("stripeT2%d" % i, (1.0, 0.25, 0.01), (x, -PY + 2, -PD + 0.006), NAVY)

# deck around (top at z=0.14) + white coping
for n, (sx, sy, lx, ly) in {"N": (60, 20, 0, PY + 10), "S": (60, 20, 0, -PY - 10),
                            "E": (20, PY * 2, PX + 10, 0), "W": (20, PY * 2, -PX - 10, 0)}.items():
    box("deck" + n, (sx, sy, 2.0), (lx, ly, 0.14 - 1.0), DECK)
for n, (sx, sy, lx, ly) in {"N": (PX * 2 + 0.6, 0.3, 0, PY + 0.15), "S": (PX * 2 + 0.6, 0.3, 0, -PY - 0.15),
                            "E": (0.3, PY * 2, PX + 0.15, 0), "W": (0.3, PY * 2, -PX - 0.15, 0)}.items():
    box("coping" + n, (sx, sy, 0.1), (lx, ly, 0.17), COPING, bevel=0.03)

for i in range(8):  # starting blocks at the south end
    x = -PX + 1.25 + i * 2.5
    box("block%d" % i, (0.55, 0.6, 0.7), (x, -PY - 0.55, 0.5), WHITE, bevel=0.04)
    box("blockTop%d" % i, (0.56, 0.62, 0.05), (x, -PY - 0.53, 0.86), SEATS[2])

# water surface with wave modifiers
bm = bmesh.new()
bmesh.ops.create_grid(bm, x_segments=220, y_segments=275, size=1)
bmesh.ops.scale(bm, vec=(PX, PY, 1), verts=bm.verts)
water = mesh_obj("water", bm, WATER)
vg = water.vertex_groups.new(name="waveside")
for v in water.data.vertices:
    x = v.co.x
    wgt = 1.0 if x < -5.0 else max(0.06, 1.0 - (x + 5.0) / 0.5 * 0.94)
    vg.add([v.index], wgt, "REPLACE")

def emitter(name, loc):
    e = bpy.data.objects.new(name, None); e.location = loc; link(e); return e

def wave(name, src, t0, height, speed=0.065, width=0.9, narrow=1.6, cyclic=False, group=None, life=0, damp=40):
    md = water.modifiers.new(name, "WAVE")
    md.start_position_object = src; md.use_x = True; md.use_y = True; md.use_cyclic = cyclic
    md.time_offset = t0; md.speed = speed; md.width = width; md.narrowness = narrow
    md.height = height; md.lifetime = life; md.damping_time = damp; md.use_normal = False
    if group: md.vertex_group = group
    return md

# ambient ripples everywhere
amb = emitter("ambSrc", (-60, -80, 0))
wave("ambient", amb, -2000, 0.018, speed=0.05, width=0.45, narrow=1.5, cyclic=True, life=0, damp=0)

# ---------------- lane ropes (spinning discs) ----------------
def make_disc_unit(colA, colB):
    bm = bmesh.new()
    for k, (yo, mi) in enumerate(((0.0, 0), (0.06, 1))):
        ret = bmesh.ops.create_cone(bm, cap_ends=True, segments=24, radius1=0.085, radius2=0.085, depth=0.032)
        vs = ret["verts"]
        for v in vs:
            ang = math.atan2(v.co.y, v.co.x); idx = int(round((ang % (2 * math.pi)) / (2 * math.pi) * 24)) % 24
            if idx % 2 == 1: v.co.x *= 0.68; v.co.y *= 0.68
        bmesh.ops.rotate(bm, verts=vs, cent=(0, 0, 0), matrix=__import__("mathutils").Matrix.Rotation(math.radians(90), 3, "X"))
        bmesh.ops.translate(bm, vec=(0, yo, 0), verts=vs)
        for f in {f for v in vs for f in v.link_faces}: f.material_index = mi
    me_o = mesh_obj("discUnit", bm, colA, smooth=False); me_o.data.materials.append(colB)
    return me_o

ropes = []
for i in range(7):
    x = -PX + 2.5 * (i + 1)
    edge = i in (0, 6)
    unit = make_disc_unit(DISC_R if edge else DISC_A, DISC_B)
    unit.name = "rope%d" % i
    unit.location = (x, -PY + 0.1, 0.035)
    arr = unit.modifiers.new("arr", "ARRAY"); arr.use_relative_offset = False
    arr.use_constant_offset = True; arr.constant_offset_displace = (0, 0.12, 0); arr.count = int((PY * 2 - 0.2) / 0.12)
    cab = cyl("cable%d" % i, 0.008, PY * 2, (x, 0, 0.035), CABLE, seg=8, rot=(math.radians(90), 0, 0))
    ropes.append(unit)

# old-style rope (simple floats) for the "before" shots
old = []
for i in range(7):
    x = -PX + 2.5 * (i + 1)
    fl = sphere("oldFloat%d" % i, 0.085, (x, -PY + 0.3, 0.02), FLOAT_OLD, seg=16, scale=(1, 1.4, 1))
    arr = fl.modifiers.new("arr", "ARRAY"); arr.use_relative_offset = False; arr.use_constant_offset = True
    arr.constant_offset_displace = (0, 0.55, 0); arr.count = int((PY * 2 - 0.6) / 0.55)
    rp = cyl("oldRope%d" % i, 0.012, PY * 2, (x, 0, 0.02), ROPE_OLD, seg=8, rot=(math.radians(90), 0, 0))
    old += [fl, rp]

# backstroke flags
for yy in (PY - 5, -PY + 5):
    cyl("pole%.0fa" % yy, 0.04, 2.2, (-PX - 0.6, yy, 1.2), WHITE, seg=12)
    cyl("pole%.0fb" % yy, 0.04, 2.2, (PX + 0.6, yy, 1.2), WHITE, seg=12)
    cyl("flagLine%.0f" % yy, 0.006, PX * 2 + 1.2, (0, yy, 2.25), BLACK, seg=6, rot=(0, math.radians(90), 0))
    n = int((PX * 2 + 1.0) / 0.42)
    for k in range(n):
        bm = bmesh.new()
        v1 = bm.verts.new((-0.16, 0, 0)); v2 = bm.verts.new((0.16, 0, 0)); v3 = bm.verts.new((0, 0, -0.34))
        bm.faces.new((v1, v2, v3))
        fo = mesh_obj("flag", bm, FLAGC[k % 4], smooth=False); fo.location = (-PX - 0.4 + k * 0.42, yy, 2.24)
        fo.rotation_euler = (0, 0, random.uniform(-0.15, 0.15))

# ---------------- surroundings ----------------
box("building", (60, 6, 9), (0, PY + 16, 4.5), BUILD)
box("roof", (61, 7, 0.5), (0, PY + 16, 9.1), M("roofM", "#B8573C"))
for r in range(2):
    for c in range(14):
        box("win", (2.0, 0.1, 1.4), (-26 + c * 4, PY + 12.95, 2.6 + r * 3.4), WIN)
def palm(x, y, h):
    t = cyl("trunk", 0.18, h, (x, y, h / 2), TRUNK, seg=10, r2=0.12); t.rotation_euler = (random.uniform(-.08, .08), random.uniform(-.08, .08), 0)
    for k in range(8):
        a = k / 8 * 2 * math.pi
        lf = sphere("leaf", 0.5, (x + math.cos(a) * 1.0, y + math.sin(a) * 1.0, h - 0.15), LEAF, seg=12, scale=(2.2, 0.45, 0.12))
        lf.rotation_euler = (0, math.radians(25), a)
for x in (-22, -15, 15, 22):
    palm(x, PY + 10, random.uniform(6.5, 8.5))
for k in range(5):  # bleachers on the east side
    for s in range(10):
        box("seat", (0.9, 0.55, 0.45), (PX + 5 + k * 0.9, -9 + s * 2.0, 0.4 + k * 0.45), SEATS[(k + s) % 3], bevel=0.05)

# ---------------- characters ----------------
def character(name, cap_col=None, suit_col="#2F7BE0", hair=False):
    root = bpy.data.objects.new(name, None); link(root)
    def P(o): o.parent = root; return o
    head = P(outline(sphere(name + "head", 0.3, (0, 0, 1.55), SKIN, scale=(1, 1, 1.04)), 0.022))
    parts = {"root": root, "head": head, "pupils": []}
    for sx in (-1, 1):
        ew = P(outline(sphere(name + "eye", 0.085, (sx * 0.105, 0.255, 1.6), WHITE, seg=24, scale=(1, 0.55, 1.1)), 0.012))
        pu = P(sphere(name + "pupil", 0.036, (sx * 0.105, 0.3, 1.6), BLACK, seg=16, scale=(1, 0.6, 1)))
        parts["pupils"].append(pu)
    # smile
    bm = bmesh.new(); bmesh.ops.create_circle(bm, cap_ends=False, radius=0.07, segments=24)
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.y > -0.01], context="VERTS")
    sm = mesh_obj(name + "smile", bm, BLACK); sm.modifiers.new("sk", "SKIN")
    for v in sm.data.skin_vertices[0].data: v.radius = (0.011, 0.011)
    sm.rotation_euler = (math.radians(90), 0, 0); sm.location = (0, 0.285, 1.47); P(sm); parts["smile"] = sm
    if cap_col:
        bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=32, v_segments=16, radius=0.315)
        bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z < 0.04], context="VERTS")
        cp = P(outline(mesh_obj(name + "cap", bm, M(name + "capM", cap_col, rough=0.3, coat=0.5)), 0.02))
        cp.location = (0, -0.02, 1.56); cp.scale = (1, 1, 1.05); cp.rotation_euler = (math.radians(-12), 0, 0)
    torso = P(outline(sphere(name + "torso", 0.17, (0, 0, 1.02), M(name + "suit", suit_col, rough=0.4, coat=0.3), seg=24, scale=(1, 0.8, 1.7)), 0.018))
    for sx in (-1, 1):
        P(cyl(name + "leg", 0.022, 0.78, (sx * 0.07, 0, 0.42), BLACK, seg=8))
        sh = bpy.data.objects.new(name + "shoulder", None); link(sh); sh.parent = root; sh.location = (sx * 0.16, 0, 1.22)
        arm = cyl(name + "arm", 0.02, 0.52, (0, 0, -0.26), BLACK, seg=8); arm.parent = sh
        hand = sphere(name + "hand", 0.035, (0, 0, -0.53), BLACK, seg=12); hand.parent = sh
        parts.setdefault("shoulders", []).append(sh)
    return parts

A = character("Ann", cap_col="#E84B3C", suit_col="#E84B3C")
B = character("Ben", cap_col="#F6C343", suit_col="#2BB3A3")
K = character("Kief", cap_col=None, suit_col="#7A5230")   # the inventor (generic stick figure)

# ---------------- workshop set (far away) ----------------
WX = 200
box("wsFloor", (12, 12, 0.2), (WX, 0, -0.1), M("wsFloorM", "#5B3A26", rough=0.7))
box("wsWall", (12, 0.3, 6), (WX, 3.2, 3), M("wsWallM", "#2F5D6E", rough=0.9))
box("table", (2.6, 1.3, 0.12), (WX, 0.6, 0.95), WOOD, bevel=0.02)
for dx in (-1.2, 1.2):
    for dy in (0.05, 1.15): box("tleg", (0.08, 0.08, 0.9), (WX + dx, dy, 0.45), WOOD)
fl = cyl("protoFloat", 0.14, 0.55, (WX - 0.2, 0.4, 1.17), WHITE, seg=32, rot=(0, math.radians(90), 0))
outline(fl, 0.012)
for k in range(5):
    for j in range(6):
        a = j / 6 * 2 * math.pi
        hole = cyl("hole", 0.028, 0.01, (WX - 0.43 + k * 0.115, 0.4 + math.cos(a) * 0.141, 1.17 + math.sin(a) * 0.141), BLACK, seg=12,
                   rot=(a + math.pi / 2, 0, 0))
        hole.parent = None
box("patent", (0.7, 0.5, 0.005), (WX + 0.65, 0.55, 1.015), PAPER).rotation_euler = (0, 0, math.radians(-8))
box("patentSeal", (0.1, 0.1, 0.006), (WX + 0.85, 0.42, 1.02), M("seal", "#C8322B"))
lampbase = cyl("lampBase", 0.12, 0.04, (WX + 1.0, 1.0, 1.03), BLACK, seg=16)
cyl("lampArm", 0.015, 0.8, (WX + 0.85, 1.0, 1.38), BLACK, seg=8, rot=(0, math.radians(-25), 0))
cyl("lampShade", 0.17, 0.22, (WX + 0.62, 0.9, 1.72), M("shade", "#2B6E4F", rough=0.4), seg=20, r2=0.05, rot=(0, math.radians(35), 0))
sphere("bulb", 0.06, (WX + 0.58, 0.88, 1.64), LAMP_BULB, seg=12)
pl = bpy.data.lights.new("lampL", "POINT"); pl.energy = 220; pl.color = (1, 0.78, 0.5); pl.shadow_soft_size = 0.2
plo = bpy.data.objects.new("lampL", pl); link(plo); plo.location = (WX + 0.55, 0.85, 1.55)
fill = bpy.data.lights.new("wsFill", "AREA"); fill.energy = 120; fill.size = 4; fill.color = (0.55, 0.75, 1.0)
fo = bpy.data.objects.new("wsFill", fill); link(fo); fo.location = (WX - 3, -4, 4); fo.rotation_euler = (math.radians(55), 0, math.radians(-35))
K["root"].location = (WX + 0.1, 1.75, 0); K["root"].rotation_euler = (0, 0, math.radians(180))

# ---------------- shot timing ----------------
def sf(i): return F(SENT[i][0]) if i < len(SENT) else END
SH = [  # (first sentence index, last sentence index)
    (0, 0), (1, 1), (2, 3), (4, 4), (5, 5), (6, 6), (7, 7), (8, 8), (9, 9), (10, 10), (11, 11), (12, 12)]
RANGES = []
for k, (a, b) in enumerate(SH):
    s = 1 if k == 0 else sf(a); e = sf(b + 1) if k < len(SH) - 1 else END + 1
    RANGES.append((s, e))
R = RANGES

for lo in (plo, fo): key_vis(lo, [R[6]])
sun.hide_render = False; sun.keyframe_insert("hide_render", frame=0)
sun.hide_render = True; sun.keyframe_insert("hide_render", frame=R[6][0])
sun.hide_render = False; sun.keyframe_insert("hide_render", frame=R[6][1])

# ---------------- rope spin (angle per frame) ----------------
spin_rate = {0: 3.0, 1: 1.2, 2: 1.0, 3: 0, 4: 0, 5: 0, 6: 0, 7: None, 8: None, 9: 9.0, 10: 0.6, 11: 2.2}
ang = 0.0; frames = []; vals = []
for f in range(0, END + 2):
    k = next((i for i, (s, e) in enumerate(R) if s <= f < e), len(R) - 1)
    s, e = R[k]; u = (f - s) / max(1, e - s)
    r = spin_rate[k]
    if k == 7: r = 0.0 if u < 0.35 else 7.0 * min(1, (u - 0.35) / 0.4)          # "made them spin"
    if k == 8: r = 0.4 if u < 0.42 else 10.0 * min(1, (u - 0.42) / 0.12)       # wave hits -> spin up
    ang += r / FPS; frames.append(f); vals.append(ang)
for rp in ropes: set_curve(rp, "rotation_euler", 1, frames, vals)

# ropes vs old ropes visibility: old ropes during the "before" shots (3,4,5)
for rp in ropes: key_vis(rp, [R[0], R[1], R[2], (R[6][0], END + 2)])
for c in bpy.data.objects:
    if c.name.startswith("cable"): key_vis(c, [R[0], R[1], R[2], (R[6][0], END + 2)])
for o in old: key_vis(o, [(R[3][0], R[6][0])])

# ---------------- waves for the story ----------------
srcA = emitter("srcA", (-6.25, -1.0, 0))
wave("wS3", srcA, R[2][0] - 10, 0.0)                   # placeholder (keyed below)
w4 = wave("wS4", srcA, R[3][0] + 6, 0.13, speed=0.07, width=1.0, damp=60)
srcHit = emitter("srcHit", (-6.25, 0.6, 0))
w5 = wave("wS5", srcHit, R[4][0] - 34, 0.30, speed=0.075, width=1.1, damp=80)
srcR = emitter("srcR", (-8.6, -1.0, 0)); srcRm = emitter("srcRm", (-11.4, -1.0, 0))  # wall at x=-10 -> mirrored source
w6 = wave("wS6", srcR, R[5][0] + 2, 0.11, speed=0.07, width=1.0, damp=70)
w6m = wave("wS6m", srcRm, R[5][0] + 2, 0.11, speed=0.07, width=1.0, damp=70)
srcS9 = emitter("srcS9", (-7.6, 1.2, 0))
w9 = wave("wS9", srcS9, R[8][0] - 8, 0.14, speed=0.06, width=1.1, damp=90, group="waveside", cyclic=True)
w9.lifetime = 0
w11 = wave("wS11", srcS9, R[10][0] - 40, 0.16, speed=0.06, width=1.0, damp=0, group="waveside", cyclic=True)
for md, rng in ((w4, [R[3]]), (w5, [R[4]]), (w6, [R[5]]), (w6m, [R[5]]), (w9, [R[8], R[9]]), (w11, [R[10]])):
    h = md.height
    md.height = 0; water.keyframe_insert('modifiers["%s"].height' % md.name, frame=0)
    for a, b2 in rng:
        md.height = 0; water.keyframe_insert('modifiers["%s"].height' % md.name, frame=a - 1)
        md.height = h; water.keyframe_insert('modifiers["%s"].height' % md.name, frame=a)
        md.height = h; water.keyframe_insert('modifiers["%s"].height' % md.name, frame=b2 - 1)
        md.height = 0; water.keyframe_insert('modifiers["%s"].height' % md.name, frame=b2)
for fc in water.animation_data.action.fcurves:
    for kp in fc.keyframe_points: kp.interpolation = "CONSTANT"

# ---------------- character animation ----------------
def swim(P, x, y0, y1, f0, f1, stroke=True, z=-1.33, pitch=20):
    r = P["root"]
    for f, y in ((f0, y0), (f1, y1)):
        r.location = (x, y, z); r.keyframe_insert("location", frame=f)
        r.rotation_euler = (math.radians(pitch), 0, 0); r.keyframe_insert("rotation_euler", frame=f)
    fc = r.animation_data.action.fcurves
    for c in fc:
        for kp in c.keyframe_points:
            if f0 <= kp.co[0] <= f1: kp.interpolation = "LINEAR"
    if stroke:
        fr = list(range(f0, f1 + 1))
        for j, s in enumerate(P["shoulders"]):
            set_curve(s, "rotation_euler", 0, fr, [-(f - f0) / FPS * 5.5 + j * math.pi for f in fr])
    # gentle bob
    set_curve(r, "location", 2, list(range(f0, f1 + 1, 3)), [z + 0.05 * math.sin(f * 0.35) for f in range(f0, f1 + 1, 3)])

def stand(P, loc, rotz, f0, f1):
    r = P["root"]
    for f in (f0, f1):
        r.location = loc; r.keyframe_insert("location", frame=f)
        r.rotation_euler = (0, 0, rotz); r.keyframe_insert("rotation_euler", frame=f)
    for c in r.animation_data.action.fcurves:
        for kp in c.keyframe_points: kp.interpolation = "CONSTANT"
    for j, s in enumerate(P["shoulders"]):
        for f in (f0, f1):
            s.rotation_euler = (0, (1 if j else -1) * 0.18, 0); s.keyframe_insert("rotation_euler", frame=f)

# shot 1-2: on the blocks; 3+: swimming
stand(A, (-6.25, -PY - 0.55, 0.88), 0, 1, R[1][1] - 1)
stand(B, (-3.75, -PY - 0.55, 0.88), 0, 1, R[1][1] - 1)
swim(A, -6.25, -4.0, -0.6, R[2][0], R[2][1])
swim(B, -3.75, -6.0, -3.0, R[2][0], R[2][1], stroke=False)
swim(A, -6.25, -1.6, 1.4, R[3][0], R[3][1]); swim(B, -3.75, -0.8, 0.6, R[3][0], R[3][1], stroke=False)
swim(B, -3.75, 0.2, 0.6, R[4][0], R[4][1], stroke=False, pitch=5)
swim(A, -8.6, -1.6, -1.2, R[5][0], R[5][1], stroke=False); swim(B, -3.75, 0.0, 0.3, R[5][0], R[5][1], stroke=False)
swim(A, -7.5, 1.0, 1.3, R[8][0], R[9][1], stroke=True); swim(B, -2.5, -2.0, 1.5, R[8][0], R[10][1], stroke=True, pitch=15)
swim(A, -7.5, 1.0, 1.3, R[10][0], R[11][1]); swim(B, -2.5, -4.0, 0.0, R[11][0], R[11][1], pitch=15)
# hide characters during the workshop shot
for P in (A, B):
    for o in [P["root"]] + list(P["root"].children_recursive): key_vis(o, [(1, R[6][0]), (R[7][0], END + 2)])
# B gets hit in shot 5: eyes go wide, head jolts back
hit = R[4][0] + int((R[4][1] - R[4][0]) * 0.3)
for pu in B["pupils"]:
    for f, s in ((R[4][0], 1.0), (hit, 1.0), (hit + 3, 0.45), (R[4][1], 0.5)):
        pu.scale = (s, 0.6 * s, s); pu.keyframe_insert("scale", frame=f)
sm = B["smile"]
for f, s in ((R[4][0], 1.0), (hit, 1.0), (hit + 3, -1.0), (R[4][1], -1.0), (R[4][1] + 1, 1.0)):
    sm.rotation_euler = (math.radians(90), 0 if s > 0 else math.pi, 0); sm.keyframe_insert("rotation_euler", frame=f)
    sm.location = (0, 0.285, 1.47 if s > 0 else 1.42); sm.keyframe_insert("location", frame=f)
head = B["head"]
for f, rx in ((R[4][0], 0), (hit, 0), (hit + 4, -0.35), (hit + 14, -0.1), (R[4][1], -0.1)):
    B["root"].rotation_euler = (math.radians(5) + rx, 0, 0); B["root"].keyframe_insert("rotation_euler", frame=f)
# droplets
DROP = M("drop", "#BFF4FF", rough=0.05); DROP.node_tree.nodes["Principled BSDF"].inputs["Transmission Weight"].default_value = 0.6
for k in range(22):
    d = sphere("drop%d" % k, random.uniform(0.02, 0.05), (0, 0, 0), DROP, seg=10)
    a = random.uniform(-1.2, 1.2); spd = random.uniform(0.04, 0.09); up = random.uniform(0.05, 0.11)
    p0 = Vector((-3.95, 0.45, 0.35))
    fr = list(range(hit, hit + 22));
    for idx, f in enumerate(fr):
        t = idx
        d.location = p0 + Vector((math.cos(a) * spd * t * 0.6 - 0.02 * t, math.sin(a) * spd * t, up * t - 0.009 * t * t))
        d.keyframe_insert("location", frame=f)
    key_vis(d, [(hit, hit + 22)])

# energy glow on the discs in shot 10
emi = DISC_B.node_tree.nodes["Principled BSDF"].inputs["Emission Strength"]
for f, v in ((0, 0), (R[9][0], 0), (R[9][0] + 12, 7.0), (R[9][1] - 6, 7.0), (R[9][1], 0)):
    emi.default_value = v; emi.keyframe_insert("default_value", frame=f)

# cyan arrows (shots 4 and 6)
def arrow(name, start, end, rng):
    v = Vector(end) - Vector(start); L = v.length
    shaft = cyl(name, 0.07, L * 0.78, (0, 0, 0), CYAN, seg=12)
    tip = cyl(name + "tip", 0.18, L * 0.22, (0, 0, L * 0.39 + L * 0.11), CYAN, seg=16, r2=0.0)
    root = bpy.data.objects.new(name + "R", None); link(root)
    shaft.parent = root; tip.parent = root
    shaft.location = (0, 0, 0); root.location = Vector(start) + v * 0.5
    root.rotation_euler = v.to_track_quat("Z", "Y").to_euler()
    a, b2 = rng; grow = a + int((b2 - a) * 0.35)
    for f, s in ((a, 0.001), (grow, 0.001), (grow + 8, 1.0), (b2, 1.0)):
        root.scale = (1, 1, s); root.keyframe_insert("scale", frame=f)
    for o in (shaft, tip): key_vis(o, [(grow, b2)])
arrow("arrow4", (-6.0, 0.3, 0.45), (-3.6, 0.3, 0.45), R[3])
arrow("arrow6", (-9.6, -2.6, 0.45), (-7.2, -2.6, 0.45), R[5])

# ---------------- cameras ----------------
def cam(name, rng, p0, p1, t0, t1, lens=35, fstop=2.0, focus=None, shake=0.006, roll=0.0):
    cd = bpy.data.cameras.new(name); cd.lens = lens; cd.sensor_fit = "AUTO"
    cd.dof.use_dof = True; cd.dof.aperture_fstop = fstop; cd.clip_start = 0.02; cd.clip_end = 400
    c = bpy.data.objects.new(name, cd); link(c)
    tg = bpy.data.objects.new(name + "T", None); link(tg)
    con = c.constraints.new("TRACK_TO"); con.target = tg; con.track_axis = "TRACK_NEGATIVE_Z"; con.up_axis = "UP_Y"
    a, b2 = rng
    for f, p, t in ((a, p0, t0), (b2, p1, t1)):
        c.location = p; c.keyframe_insert("location", frame=f)
        tg.location = t; tg.keyframe_insert("location", frame=f)
    for ob in (c, tg):
        for fc in ob.animation_data.action.fcurves:
            for kp in fc.keyframe_points:
                kp.interpolation = "BEZIER"; kp.easing = "EASE_IN_OUT"
    if focus is not None:
        if isinstance(focus, bpy.types.Object): cd.dof.focus_object = focus
        else: cd.dof.focus_object = tg
    if shake:
        for i in range(3):
            fc = c.animation_data.action.fcurves.find("location", index=i)
            nm = fc.modifiers.new("NOISE"); nm.scale = 22; nm.strength = shake * 2; nm.phase = random.uniform(0, 100)
    mk = sc.timeline_markers.new(name, frame=a); mk.camera = c
    return c

def foc(name, loc):
    e = bpy.data.objects.new(name, None); e.location = loc; link(e); return e

r3 = ropes[2]  # rope at x=-2.5
# 1 macro of spinning discs, golden light, slow push-in
cam("c01", R[0], (-2.05, -5.0, 0.42), (-2.2, -4.5, 0.36), (-2.5, -3.4, 0.0), (-2.5, -3.2, 0.0), lens=50, fstop=2.8, focus=1)
# 2 wide: two swimmers on the blocks, from the far end
cam("c02", R[1], (-4.6, -6.0, 1.6), (-4.9, -7.2, 1.5), (-5.0, -PY - 0.5, 1.5), (-5.0, -PY - 0.5, 1.5), lens=32, fstop=2.8, focus=1)
# 3 low water-level shot in front of swimmer A, waves
cam("c03", R[2], (-6.0, 1.6, 0.35), (-6.0, 1.2, 0.32), (-6.25, -2.5, 0.2), (-6.25, -1.0, 0.2), lens=40, fstop=2.0, focus=1)
# 4 top-down: wave crosses the old rope into lane B
cam("c04", R[3], (-5.0, -1.6, 8.0), (-5.0, -1.2, 7.0), (-5.0, 0.3, 0), (-5.0, 0.4, 0), lens=30, fstop=11, focus=1, shake=0.004)
# 5 close side shot of B's face getting hit
c5 = cam("c05", R[4], (-1.6, 2.6, 0.7), (-1.8, 2.35, 0.65), (-3.75, 0.4, 0.25), (-3.75, 0.45, 0.25), lens=35, fstop=2.8, focus=1, shake=0.005)
# camera shake on hit
fcx = c5.animation_data.action.fcurves.find("location", index=0)
nm = fcx.modifiers.new("NOISE"); nm.scale = 2.5; nm.strength = 0.09
nm.use_restricted_range = True; nm.frame_start = hit; nm.frame_end = hit + 12; nm.blend_in = 1; nm.blend_out = 8
# 6 top-down: wave bounces off the wall
cam("c06", R[5], (-7.4, -3.0, 8.0), (-7.4, -2.6, 7.0), (-7.4, -1.0, 0), (-7.4, -0.9, 0), lens=30, fstop=11, focus=1, shake=0.004)
# 7 workshop push-in
cam("c07", R[6], (WX - 0.9, -2.3, 1.75), (WX - 0.55, -1.5, 1.55), (WX - 0.05, 0.55, 1.15), (WX - 0.1, 0.5, 1.15), lens=40, fstop=2.2, focus=1, shake=0.004)
# 8 macro: discs start spinning
cam("c08", R[7], (-2.2, -1.2, 0.2), (-2.25, -0.95, 0.17), (-2.5, 0.6, 0.05), (-2.5, 0.6, 0.04), lens=55, fstop=3.5, focus=1)
# 9 across the rope: wave hits, discs spin, calm in front
cam("c09", R[8], (-0.9, -3.2, 1.25), (-1.3, -2.6, 1.05), (-5.6, 1.2, 0.0), (-5.4, 1.3, 0.0), lens=32, fstop=4, focus=foc("f09", (-5.0, 0.4, 0.04)))
# 10 macro glow on spinning discs
cam("c10", R[9], (-4.55, -0.7, 0.17), (-4.62, -0.45, 0.15), (-5.0, 0.6, 0.04), (-5.0, 0.7, 0.04), lens=55, fstop=3.5, focus=1)
# 11 calm lane: track alongside swimmer B
cam("c11", R[10], (-1.2, -1.6, 0.45), (-1.2, -0.1, 0.45), (-2.5, -0.6, 0.2), (-2.5, 0.9, 0.2), lens=38, fstop=2.2, focus=1)
# 12 sunset: from disc macro pull back + up to wide pool
cam("c12", R[11], (-2.15, -2.4, 0.2), (2.5, -14.0, 5.5), (-2.5, -0.6, 0.04), (-2.5, 2.0, 0.0), lens=40, fstop=2.2, focus=foc("f12", (-2.5, -0.6, 0.04)))

# focus targets for shots using their own target (focus=1 above)
for o in bpy.data.objects:
    if o.type == "CAMERA" and o.data.dof.focus_object is None:
        o.data.dof.focus_object = bpy.data.objects[o.name + "T"]
# shot 5 and 3, 11 focus on the face rather than the target
bpy.data.objects["c05"].data.dof.focus_object = B["head"]
bpy.data.objects["c03"].data.dof.focus_object = A["head"]
bpy.data.objects["c11"].data.dof.focus_object = B["head"]
bpy.data.objects["c02"].data.dof.focus_object = A["head"]

sc.camera = bpy.data.objects["c01"]
bpy.ops.wm.save_as_mainfile(filepath=OUT)
print("BUILD OK", END, "frames", [list(r) for r in R])
