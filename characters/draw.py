# Original toon cast: 5 recurring characters. Renders SVG -> PNG with Playwright.
import math, json, sys
OUT = sys.argv[1]
INK = "#1B1714"; SKIN = "#F2E7D0"; SKIN_SH = "#D8C29E"; LW = 9
uid = [0]
def nid(p): uid[0] += 1; return f"{p}{uid[0]}"

def head(cx, cy, r, extra_spots=()):
    cid = nid("hc")
    s = f'<clipPath id="{cid}"><circle cx="{cx}" cy="{cy}" r="{r}"/></clipPath>'
    s += f'<g clip-path="url(#{cid})"><rect x="{cx-r}" y="{cy-r}" width="{2*r}" height="{2*r}" fill="{SKIN_SH}"/>'
    s += f'<circle cx="{cx-0.17*r}" cy="{cy-0.2*r}" r="{r*1.0}" fill="{SKIN}"/>'
    for (dx, dy, rr) in [(-0.55, 0.35, 0.05), (-0.48, 0.48, 0.035), (0.55, -0.25, 0.04), (0.35, 0.6, 0.03)] + list(extra_spots):
        s += f'<circle cx="{cx+dx*r}" cy="{cy+dy*r}" r="{rr*r}" fill="#C9AE85" opacity="0.55"/>'
    s += '</g>'
    s += f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{INK}" stroke-width="{LW}"/>'
    return s

def eye(x, y, r, expr, side):
    rx, ry = 0.15*r, 0.19*r
    s = ""
    if expr == "happy":
        return f'<path d="M{x-rx} {y+0.05*r} Q{x} {y-0.22*r} {x+rx} {y+0.05*r}" fill="none" stroke="{INK}" stroke-width="7" stroke-linecap="round"/>'
    if expr == "shocked": rx, ry = 0.19*r, 0.24*r
    s += f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="#FFFFFF" stroke="{INK}" stroke-width="5.5"/>'
    pr = 0.035*r if expr == "shocked" else 0.06*r
    px = x + (0.06*r if expr == "nervous" else 0.015*r*side*-1)
    py = y + (0.0 if expr == "shocked" else 0.04*r)
    s += f'<circle cx="{px}" cy="{py}" r="{pr}" fill="{INK}"/>'
    if expr == "bored":
        s += f'<path d="M{x-rx-2} {y-0.01*r} L{x+rx+2} {y-0.01*r} L{x+rx+2} {y-ry-4} L{x-rx-2} {y-ry-4} Z" fill="{SKIN}"/>'
        s += f'<line x1="{x-rx-1}" y1="{y-0.01*r}" x2="{x+rx+1}" y2="{y-0.01*r}" stroke="{INK}" stroke-width="6" stroke-linecap="round"/>'
    return s

def face(cx, cy, r, expr, brows="#1B1714", brow_w=7, glasses=False, mustache=None, freckles=False):
    ey = cy - 0.04*r; ex = 0.26*r
    s = ""
    for side in (-1, 1): s += eye(cx + side*ex, ey, r, expr, side)
    # brows
    for side in (-1, 1):
        x = cx + side*ex
        if expr == "shocked": y0 = ey-0.38*r; d = f"M{x-0.13*r} {y0+0.03*r} Q{x} {y0-0.05*r} {x+0.13*r} {y0+0.03*r}"
        elif expr == "nervous": y0 = ey-0.3*r; d = f"M{x-side*0.13*r} {y0-0.05*r} L{x+side*0.12*r} {y0+0.05*r}"
        elif expr == "bored":
            y0 = ey-0.27*r - (0.06*r if side == 1 else 0); d = f"M{x-0.13*r} {y0} L{x+0.13*r} {y0}"
        else: y0 = ey-0.3*r; d = f"M{x-0.12*r} {y0+0.02*r} Q{x} {y0-0.03*r} {x+0.12*r} {y0+0.02*r}"
        s += f'<path d="{d}" fill="none" stroke="{brows}" stroke-width="{brow_w}" stroke-linecap="round"/>'
    if glasses:
        for side in (-1, 1):
            s += f'<circle cx="{cx+side*ex}" cy="{ey}" r="{0.24*r}" fill="#BFE8F5" fill-opacity="0.18" stroke="{INK}" stroke-width="5.5"/>'
        s += f'<path d="M{cx-0.03*r*1-0.02*r} {ey-0.02*r} Q{cx} {ey-0.08*r} {cx+0.05*r} {ey-0.02*r}" fill="none" stroke="{INK}" stroke-width="5"/>'
    if freckles:
        for side in (-1, 1):
            for (dx, dy) in [(0.36, 0.2), (0.44, 0.26), (0.32, 0.29)]:
                s += f'<circle cx="{cx+side*dx*r}" cy="{cy+dy*r}" r="{0.022*r}" fill="#B9854F"/>'
    my = cy + 0.38*r
    if expr == "neutral": s += f'<path d="M{cx-0.13*r} {my-0.02*r} Q{cx} {my+0.08*r} {cx+0.13*r} {my-0.02*r}" fill="none" stroke="{INK}" stroke-width="6.5" stroke-linecap="round"/>'
    elif expr == "happy":
        s += f'<path d="M{cx-0.2*r} {my-0.06*r} Q{cx} {my-0.03*r} {cx+0.2*r} {my-0.06*r} Q{cx+0.17*r} {my+0.22*r} {cx} {my+0.22*r} Q{cx-0.17*r} {my+0.22*r} {cx-0.2*r} {my-0.06*r} Z" fill="#5A1E1E" stroke="{INK}" stroke-width="6" stroke-linejoin="round"/>'
        s += f'<path d="M{cx-0.09*r} {my+0.17*r} Q{cx} {my+0.07*r} {cx+0.09*r} {my+0.17*r} Q{cx} {my+0.21*r} {cx-0.09*r} {my+0.17*r} Z" fill="#E0605E"/>'
    elif expr == "shocked":
        w, h = 0.17*r, 0.2*r
        s += f'<rect x="{cx-w}" y="{my-h*0.6}" width="{2*w}" height="{h*1.5}" rx="{0.08*r}" fill="#FFFFFF" stroke="{INK}" stroke-width="6"/>'
        s += f'<line x1="{cx-w}" y1="{my+0.1*r}" x2="{cx+w}" y2="{my+0.1*r}" stroke="{INK}" stroke-width="4"/>'
        for k in (-1, 0, 1): s += f'<line x1="{cx+k*0.08*r}" y1="{my-h*0.6}" x2="{cx+k*0.08*r}" y2="{my+h*0.9}" stroke="{INK}" stroke-width="4"/>'
    elif expr == "nervous":
        s += f'<path d="M{cx-0.15*r} {my+0.02*r} q{0.05*r} {-0.06*r} {0.1*r} 0 t{0.1*r} 0 t{0.1*r} 0" fill="none" stroke="{INK}" stroke-width="6" stroke-linecap="round"/>'
        s += f'<path d="M{cx+0.72*r} {cy-0.62*r} q{0.1*r} {0.17*r} 0 {0.24*r} q{-0.1*r} {-0.07*r} 0 {-0.24*r} Z" fill="#8FD3F5" stroke="{INK}" stroke-width="5"/>'
    elif expr == "bored": s += f'<path d="M{cx-0.11*r} {my} L{cx+0.14*r} {my-0.03*r}" stroke="{INK}" stroke-width="6.5" stroke-linecap="round"/>'
    if mustache:
        col, big = mustache
        my2 = cy + (0.25 if big else 0.26)*r; w = (0.33 if big else 0.25)*r; h = (0.15 if big else 0.1)*r
        s += f'<path d="M{cx} {my2-h*0.5} C{cx+w*0.5} {my2-h*1.2} {cx+w*1.1} {my2-h*0.2} {cx+w} {my2+h*0.9} C{cx+w*0.6} {my2+h*0.5} {cx+w*0.3} {my2+h*0.6} {cx} {my2+h*0.3} C{cx-w*0.3} {my2+h*0.6} {cx-w*0.6} {my2+h*0.5} {cx-w} {my2+h*0.9} C{cx-w*1.1} {my2-h*0.2} {cx-w*0.5} {my2-h*1.2} {cx} {my2-h*0.5} Z" fill="{col}" stroke="{INK}" stroke-width="5.5" stroke-linejoin="round"/>'
    return s

def torso(x0, yt, w, h, col, sh):
    cid = nid("tc"); rx = w*0.42
    p = f'<rect x="{x0-w/2}" y="{yt}" width="{w}" height="{h}" rx="{rx}"/>'
    s = f'<clipPath id="{cid}">{p}</clipPath><g clip-path="url(#{cid})"><rect x="{x0-w/2}" y="{yt}" width="{w}" height="{h}" fill="{col}"/>'
    s += f'<ellipse cx="{x0+w*0.62}" cy="{yt+h*0.6}" rx="{w*0.32}" ry="{h*0.75}" fill="{sh}"/></g>'
    return s, p, cid

def C(name, role, col, sh, x0, G, scale=1.0, expr="neutral", kind=""):
    D = 200*scale; r = D/2
    legL = (456 if kind != "kid" else 300)*scale
    tw, th = 192*scale, (285 if kind != "kid" else 215)*scale
    yb = G - 14 - legL; yt = yb - th; cy = yt - r + 26*scale
    lw = 14*scale; s = ""
    # legs + boots
    for side in (-1, 1):
        lx = x0 + side*34*scale
        s += f'<line x1="{lx}" y1="{yb-10}" x2="{lx}" y2="{G-14}" stroke="{INK}" stroke-width="{lw}" stroke-linecap="round"/>'
        s += f'<path d="M{lx-16*scale} {G} Q{lx-18*scale} {G-26*scale} {lx} {G-28*scale} Q{lx+side*26*scale+side*6} {G-24*scale} {lx+side*30*scale} {G-6} Q{lx+side*30*scale} {G} {lx+side*20*scale} {G} Z" fill="{INK}"/>'
    # torso
    ts, tp, cid = torso(x0, yt, tw, th, col, sh); s += ts
    det = f'<g clip-path="url(#{cid})">'
    if kind == "host":
        det += f'<path d="M{x0-40*scale} {yt} L{x0} {yt+60*scale} L{x0+40*scale} {yt}" fill="#F6F1E7" stroke="{INK}" stroke-width="6"/>'
        det += f'<line x1="{x0}" y1="{yt+60*scale}" x2="{x0}" y2="{yt+th}" stroke="{INK}" stroke-width="5"/>'
        det += f'<line x1="{x0+9*scale}" y1="{yt+70*scale}" x2="{x0+9*scale}" y2="{yt+th}" stroke="#F4C9A0" stroke-width="3" stroke-dasharray="7 7"/>'
        for side in (-1, 1): det += f'<path d="M{x0+side*25*scale} {yt+th*0.62} L{x0+side*80*scale} {yt+th*0.62} L{x0+side*80*scale} {yt+th*0.86} L{x0+side*25*scale} {yt+th*0.86}" fill="none" stroke="{INK}" stroke-width="5"/>'
        det += f'<rect x="{x0-tw}" y="{yt+th-24*scale}" width="{2*tw}" height="{30*scale}" fill="{sh}" stroke="{INK}" stroke-width="5"/>'
    if kind == "sci":
        det += f'<path d="M{x0-tw/2} {yt} L{x0-30*scale} {yt} L{x0-12*scale} {yt+th} L{x0-tw/2} {yt+th} Z" fill="#F7F7F4" stroke="{INK}" stroke-width="6"/>'
        det += f'<path d="M{x0+tw/2} {yt} L{x0+30*scale} {yt} L{x0+12*scale} {yt+th} L{x0+tw/2} {yt+th} Z" fill="#DDE3E6" stroke="{INK}" stroke-width="6"/>'
        det += f'<rect x="{x0-82*scale}" y="{yt+105*scale}" width="{44*scale}" height="{40*scale}" fill="none" stroke="{INK}" stroke-width="5"/>'
        for k, pc in enumerate(["#E23D3A", "#2F6FD6"]): det += f'<rect x="{x0-(74-k*14)*scale}" y="{yt+88*scale}" width="{8*scale}" height="{30*scale}" rx="3" fill="{pc}" stroke="{INK}" stroke-width="3"/>'
        det += f'<path d="M{x0-18*scale} {yt+20*scale} L{x0} {yt+45*scale} L{x0+18*scale} {yt+20*scale}" fill="none" stroke="{INK}" stroke-width="5"/>'
    if kind == "kid":
        cx2, cy2, R = x0-6*scale, yt+th*0.48, 34*scale
        pts = " ".join(f"{cx2+(R if i%2==0 else R*0.45)*math.sin(i*math.pi/5)},{cy2-(R if i%2==0 else R*0.45)*math.cos(i*math.pi/5)}" for i in range(10))
        det += f'<polygon points="{pts}" fill="#FFFFFF" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>'
        det += f'<path d="M{x0-34*scale} {yt} Q{x0} {yt+26*scale} {x0+34*scale} {yt}" fill="none" stroke="{INK}" stroke-width="6"/>'
        det += f'<rect x="{x0-tw}" y="{yt+th-40*scale}" width="{2*tw}" height="{60*scale}" fill="#3E5FA8" stroke="{INK}" stroke-width="5"/>'
    if kind == "builder":
        det += f'<rect x="{x0-tw}" y="{yt}" width="{2*tw}" height="{th*0.4}" fill="#E9E2D2" stroke="{INK}" stroke-width="5"/>'
        det += f'<rect x="{x0-58*scale}" y="{yt+th*0.3}" width="{116*scale}" height="{th*0.34}" rx="10" fill="{col}" stroke="{INK}" stroke-width="6"/>'
        det += f'<rect x="{x0-30*scale}" y="{yt+th*0.38}" width="{60*scale}" height="{th*0.13}" fill="none" stroke="{INK}" stroke-width="4" stroke-dasharray="6 5"/>'
        for side in (-1, 1):
            det += f'<line x1="{x0+side*52*scale}" y1="{yt+th*0.32}" x2="{x0+side*75*scale}" y2="{yt-5}" stroke="{col}" stroke-width="{20*scale}"/>'
            det += f'<circle cx="{x0+side*45*scale}" cy="{yt+th*0.35}" r="{9*scale}" fill="#F2C14E" stroke="{INK}" stroke-width="4"/>'
        det += f'<rect x="{x0-tw}" y="{yt+th*0.68}" width="{2*tw}" height="{16*scale}" fill="#6B4A2B" stroke="{INK}" stroke-width="5"/>'
        det += f'<rect x="{x0+38*scale}" y="{yt+th*0.66}" width="{24*scale}" height="{40*scale}" fill="#9AA3AD" stroke="{INK}" stroke-width="4"/>'
    if kind == "grandpa":
        det += f'<path d="M{x0-50*scale} {yt} L{x0} {yt+130*scale} L{x0+50*scale} {yt}" fill="#F3EEE2" stroke="{INK}" stroke-width="6"/>'
        det += f'<line x1="{x0}" y1="{yt+130*scale}" x2="{x0}" y2="{yt+th}" stroke="{INK}" stroke-width="5"/>'
        for k in range(4): det += f'<circle cx="{x0+14*scale}" cy="{yt+(150+k*34)*scale}" r="{8*scale}" fill="#F2C14E" stroke="{INK}" stroke-width="4"/>'
        for side in (-1, 1): det += f'<rect x="{x0+side*60*scale-(22*scale if side>0 else 22*scale)}" y="{yt+th*0.66}" width="{44*scale}" height="{36*scale}" fill="none" stroke="{INK}" stroke-width="5"/>'
        det += f'<rect x="{x0-tw}" y="{yt+th-22*scale}" width="{2*tw}" height="{30*scale}" fill="{sh}" stroke="{INK}" stroke-width="4" stroke-dasharray="4 6"/>'
    det += '</g>'
    s += det + f'<rect x="{x0-tw/2}" y="{yt}" width="{tw}" height="{th}" rx="{tw*0.42}" fill="none" stroke="{INK}" stroke-width="{LW}"/>'
    # arms + mittens
    for side in (-1, 1):
        sx = x0 + side*(tw/2 - 6); sy = yt + th*0.25
        hx = sx + side*22*scale; hy = yb + 95*scale*(0.8 if kind == "kid" else 1)
        if kind == "grandpa" and side == 1: hx, hy = sx + 58*scale, yb + 40*scale
        s += f'<path d="M{sx} {sy} Q{sx+side*22*scale} {(sy+hy)/2} {hx} {hy}" fill="none" stroke="{INK}" stroke-width="{lw}" stroke-linecap="round"/>'
        s += f'<ellipse cx="{hx}" cy="{hy+10*scale}" rx="{15*scale}" ry="{19*scale}" fill="{INK}"/><ellipse cx="{hx-side*14*scale}" cy="{hy+2*scale}" rx="{7*scale}" ry="{11*scale}" fill="{INK}" transform="rotate({side*-30} {hx-side*14*scale} {hy+2*scale})"/>'
    if kind == "grandpa":
        cxn = x0 + tw/2 - 6 + 58*scale
        s += f'<path d="M{cxn} {G-4} L{cxn} {yb+20*scale} Q{cxn} {yb-30*scale} {cxn-38*scale} {yb-26*scale}" fill="none" stroke="{INK}" stroke-width="{22*scale}" stroke-linecap="round"/>'
        s += f'<path d="M{cxn} {G-4} L{cxn} {yb+20*scale} Q{cxn} {yb-30*scale} {cxn-38*scale} {yb-26*scale}" fill="none" stroke="#9A6236" stroke-width="{11*scale}" stroke-linecap="round"/>'
        s += f'<ellipse cx="{cxn}" cy="{yb+42*scale}" rx="{15*scale}" ry="{19*scale}" fill="{INK}"/>'
    # back hair / sci side puffs
    if kind == "sci":
        for side in (-1, 1):
            for k in range(3):
                s += f'<circle cx="{x0+side*(r*0.88+k*6*scale)}" cy="{cy-r*0.35+k*r*0.3}" r="{r*0.22}" fill="#D9DDE2" stroke="{INK}" stroke-width="6"/>'
    s += head(x0, cy, r)
    # hair / hats
    if kind == "host":
        s += f'<path d="M{x0-r*0.55} {cy-r*0.8} Q{x0-r*0.6} {cy-r*1.25} {x0-r*0.15} {cy-r*1.05} Q{x0} {cy-r*1.45} {x0+r*0.25} {cy-r*1.08} Q{x0+r*0.65} {cy-r*1.2} {x0+r*0.58} {cy-r*0.78} Q{x0} {cy-r*0.95} {x0-r*0.55} {cy-r*0.8} Z" fill="#6B3F22" stroke="{INK}" stroke-width="7" stroke-linejoin="round"/>'
    if kind == "sci":
        s += f'<path d="M{x0-r*0.25} {cy-r*0.97} q{-r*0.1} {-r*0.25} {r*0.08} {-r*0.3} M{x0+r*0.05} {cy-r*1.0} q{r*0.05} {-r*0.3} {r*0.22} {-r*0.22}" fill="none" stroke="{INK}" stroke-width="6" stroke-linecap="round"/>'
    if kind == "kid":
        s += f'<path d="M{x0-r*0.98} {cy-r*0.12} Q{x0-r*1.0} {cy-r*1.05} {x0} {cy-r*1.05} Q{x0+r*1.0} {cy-r*1.05} {x0+r*0.98} {cy-r*0.12} Q{x0} {cy-r*0.42} {x0-r*0.98} {cy-r*0.12} Z" fill="#2F6FD6" stroke="{INK}" stroke-width="{LW}" stroke-linejoin="round"/>'
        s += f'<path d="M{x0+r*0.6} {cy-r*0.3} Q{x0+r*1.45} {cy-r*0.4} {x0+r*1.5} {cy-r*0.12} Q{x0+r*1.2} {cy-r*0.02} {x0+r*0.85} {cy-r*0.12}" fill="#1F4CA0" stroke="{INK}" stroke-width="7" stroke-linejoin="round"/>'
        s += f'<circle cx="{x0}" cy="{cy-r*1.05}" r="{r*0.09}" fill="#F6C235" stroke="{INK}" stroke-width="5"/>'
    if kind == "builder":
        s += f'<path d="M{x0-r*0.85} {cy-r*0.35} Q{x0-r*0.9} {cy-r*1.2} {x0} {cy-r*1.2} Q{x0+r*0.9} {cy-r*1.2} {x0+r*0.85} {cy-r*0.35} Z" fill="#F28C28" stroke="{INK}" stroke-width="{LW}" stroke-linejoin="round"/>'
        s += f'<path d="M{x0-r*0.12} {cy-r*1.18} L{x0-r*0.12} {cy-r*0.36} M{x0+r*0.12} {cy-r*1.18} L{x0+r*0.12} {cy-r*0.36}" stroke="{INK}" stroke-width="5"/>'
        s += f'<rect x="{x0-r*1.12}" y="{cy-r*0.42}" width="{r*2.24}" height="{r*0.16}" rx="{r*0.08}" fill="#D9701A" stroke="{INK}" stroke-width="7"/>'
        for (dx, dy) in [(-0.35, 0.55), (-0.2, 0.62), (0.2, 0.62), (0.35, 0.55), (-0.05, 0.68), (0.08, 0.7), (-0.42, 0.44), (0.42, 0.44)]:
            s += f'<circle cx="{x0+dx*r}" cy="{cy+dy*r}" r="{r*0.018}" fill="#6E5B48"/>'
    if kind == "grandpa":
        s += f'<path d="M{x0-r*0.92} {cy-r*0.32} Q{x0-r*0.8} {cy-r*1.08} {x0+r*0.05} {cy-r*1.05} Q{x0+r*0.95} {cy-r*1.0} {x0+r*1.25} {cy-r*0.45} Q{x0+r*0.3} {cy-r*0.48} {x0-r*0.92} {cy-r*0.32} Z" fill="#7C7F86" stroke="{INK}" stroke-width="{LW}" stroke-linejoin="round"/>'
        s += f'<path d="M{x0-r*0.7} {cy-r*0.45} Q{x0} {cy-r*0.6} {x0+r*0.95} {cy-r*0.5}" fill="none" stroke="#5B5E64" stroke-width="5"/>'
        for side in (-1, 1): s += f'<path d="M{x0+side*r*0.98} {cy-r*0.25} q{side*r*0.14} {r*0.15} 0 {r*0.3}" fill="#EDEDED" stroke="{INK}" stroke-width="5"/>'
    # face
    kw = dict(glasses=(kind == "sci"), freckles=(kind == "kid"))
    if kind == "builder": kw["mustache"] = (INK, False)
    if kind == "grandpa": kw["mustache"] = ("#F4F4F2", True); kw["brows"] = "#EDEDED"; kw["brow_w"] = 11
    if kind == "sci": kw["brows"] = "#9AA0A8"; kw["brow_w"] = 10
    s += face(x0, cy, r, expr, **kw)
    return s, cy - r*1.5

CAST = [
 ("BENNY", "the host", "#E23D3A", "#A9272A", "host"),
 ("PROF. OTTO", "the scientist", "#18A999", "#0F7A6E", "sci"),
 ("PIP", "the curious kid", "#F6C235", "#C8901A", "kid"),
 ("BRUNO", "the builder", "#2F6FD6", "#1E4C9E", "builder"),
 ("GUS", "the grandpa", "#8B5CC9", "#62399A", "grandpa"),
]
EXPRS = ["neutral", "happy", "shocked", "nervous", "bored"]

def svg_doc(w, h, body, bg=True):
    b = ''
    if bg: b = f'<defs><linearGradient id="bgG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B8FE8"/><stop offset="0.62" stop-color="#9FD0F7"/><stop offset="1" stop-color="#FFD9A0"/></linearGradient></defs><rect width="{w}" height="{h}" fill="url(#bgG)"/>'
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">{b}{body}</svg>'

pages = {}
# 1) lineup
W, H = 2400, 1500; G = 1300; body = f'<rect x="0" y="{G-10}" width="{W}" height="{H-G+10}" fill="#E8C88E"/><rect x="0" y="{G-10}" width="{W}" height="8" fill="#C9A56A"/>'
body += f'<text x="{W/2}" y="110" font-family="Montserrat" font-weight="800" font-size="78" text-anchor="middle" fill="#FFFFFF" stroke="{INK}" stroke-width="10" paint-order="stroke">MEET THE CREW</text>'
for i, (n, role, col, sh, kind) in enumerate(CAST):
    x0 = 260 + i*470
    body += f'<ellipse cx="{x0+30}" cy="{G}" rx="130" ry="18" fill="#000" opacity="0.18"/>'
    c, top = C(n, role, col, sh, x0, G, 1.0, "neutral" if kind not in ("kid",) else "happy", kind); body += c
    body += f'<text x="{x0}" y="{G+95}" font-family="Montserrat" font-weight="800" font-size="56" text-anchor="middle" fill="{col}" stroke="{INK}" stroke-width="9" paint-order="stroke">{n}</text>'
    body += f'<text x="{x0}" y="{G+150}" font-family="Montserrat" font-weight="600" font-size="34" text-anchor="middle" fill="{INK}">{role}</text>'
pages["0-cast-lineup"] = svg_doc(W, H, body)
# 2) each character: full body (transparent) + expression row
for (n, role, col, sh, kind) in CAST:
    slug = n.lower().replace("prof. ", "")
    c, _ = C(n, role, col, sh, 300, 1180, 1.0, "neutral", kind)
    pages[f"{slug}-full"] = svg_doc(600, 1200, c, bg=False)
    W2 = 2200; body = f'<rect width="{W2}" height="560" fill="#F7F2E8"/>'
    for j, e in enumerate(EXPRS):
        x0 = 220 + j*440
        hc, top = C(n, role, col, sh, x0, 1700, 1.0, e, kind)
        cyh = top + 150
        body += f'<g transform="translate(0,{250-cyh})">{hc}</g>'
        body += f'<rect x="{x0-200}" y="0" width="0" height="0"/>'
        body += f'<text x="{x0}" y="535" font-family="Montserrat" font-weight="700" font-size="34" text-anchor="middle" fill="{INK}">{e}</text>'
    body = f'<defs><clipPath id="top"><rect width="{W2}" height="500"/></clipPath></defs><rect width="{W2}" height="560" fill="#F7F2E8"/><g clip-path="url(#top)">{body}</g>' + "".join(
        f'<text x="{220+j*440}" y="540" font-family="Montserrat" font-weight="700" font-size="34" text-anchor="middle" fill="{INK}">{e}</text>' for j, e in enumerate(EXPRS))
    pages[f"{slug}-expressions"] = svg_doc(W2, 560, body, bg=False)
json.dump(pages, open(OUT, "w"))
print(len(pages), "pages")
