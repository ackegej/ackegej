#!/usr/bin/env python3
"""Per-shot color grade with a DIFFERENT color world for every act. Unlike grade.py and grade2.py it never pushes shadows to blue.

  python grade7.py FRAMES_DIR shots.json OUT_DIR          grade all frames (one fixed filter per shot, so no flicker)
  python grade7.py FRAMES_DIR shots.json OUT_DIR --test   grade only the middle frame of each shot

FRAMES_DIR holds ungraded 0001.png, 0002.png ...  shots.json: [{"start":1,"end":60,"look":"garden"}, ...]
Looks: garden, city, sunset, roots, morning, storm, kitchen, peach,
       meadow, candle, steam, crimson, soda, sulfur, lava, dusk,
       market, rain, evening, lantern, rosegold, honey, candlelit,
       frost, pasture, peachmoon, soup, cranberry, battle, hearth,
       street, wind, brass, jade, brick, cloud, velvet.  Optional per shot: "strength" 0-1 (default 0.7).
Prints the blue share of every shot before and after, and of the whole video.
Needs numpy and ffmpeg. Captions go on top afterwards, never before.
"""
import json,os,subprocess as sp,sys
import numpy as np
W=np.array([.2126,.7152,.0722])
# sh / hl = color of the shadows / lights, away = where leftover blue haze goes, con = contrast, sat = saturation, glow = color of the glow
T={
 "garden": dict(sh=(.10,.34,.24),hl=(1.,.95,.66),away=(.22,.62,.52),con=1.06,sat=1.12,glow=(1.,.95,.70)),
 "city":   dict(sh=(.40,.17,.10),hl=(1.,.86,.60),away=(.30,.66,.62),con=1.08,sat=1.12,glow=(1.,.80,.50)),
 "sunset": dict(sh=(.38,.10,.30),hl=(1.,.70,.45),away=(.80,.38,.42),con=1.08,sat=1.12,glow=(1.,.60,.50)),
 "roots":  dict(sh=(.26,.14,.07),hl=(1.,.78,.34),away=(.50,.32,.18),con=1.12,sat=1.10,glow=(1.,.72,.25)),
 "morning":dict(sh=(.34,.34,.18),hl=(1.,.92,.80),away=(.55,.76,.58),con=1.02,sat=1.10,glow=(1.,.88,.72)),
 "storm":  dict(sh=(.17,.22,.09),hl=(.98,.84,.50),away=(.42,.46,.24),con=1.12,sat=1.04,glow=(1.,.82,.45)),
 "kitchen":dict(sh=(.40,.14,.09),hl=(1.,.95,.84),away=(.92,.80,.62),con=1.05,sat=1.12,glow=(1.,.90,.72)),
 "peach":  dict(sh=(.42,.18,.26),hl=(1.,.80,.62),away=(.96,.62,.52),con=1.04,sat=1.12,glow=(1.,.72,.52)),
 # Summer Snow
 "meadow": dict(sh=(.30,.32,.12),hl=(1.,.96,.86),away=(.72,.80,.52),con=1.05,sat=1.12,glow=(1.,.90,.84)),
 "candle": dict(sh=(.30,.13,.06),hl=(1.,.80,.42),away=(.52,.34,.22),con=1.10,sat=1.10,glow=(1.,.74,.32)),
 "steam":  dict(sh=(.08,.36,.33),hl=(1.,.94,.80),away=(.32,.76,.60),con=1.03,sat=1.10,glow=(.90,1.,.92)),
 "crimson":dict(sh=(.34,.06,.12),hl=(1.,.62,.36),away=(.52,.25,.20),con=1.12,sat=1.12,glow=(1.,.38,.24)),
 "soda":   dict(sh=(.46,.20,.05),hl=(1.,.93,.76),away=(1.,.74,.42),con=1.05,sat=1.14,glow=(1.,.84,.56)),
 "sulfur": dict(sh=(.34,.24,.05),hl=(1.,.94,.52),away=(.74,.68,.34),con=1.10,sat=1.06,glow=(1.,.90,.46)),
 "lava":   dict(sh=(.28,.07,.04),hl=(1.,.68,.26),away=(.42,.17,.12),con=1.15,sat=1.15,glow=(1.,.50,.14)),
 "dusk":   dict(sh=(.36,.20,.34),hl=(1.,.84,.66),away=(.96,.72,.60),con=1.03,sat=1.08,glow=(1.,.78,.62)),
 # The Statue
 "market": dict(sh=(.40,.22,.14),hl=(1.,.92,.70),away=(.60,.80,.58),con=1.06,sat=1.12,glow=(1.,.88,.62)),
 "rain":   dict(sh=(.12,.26,.20),hl=(.94,.96,.76),away=(.38,.56,.44),con=1.08,sat=1.02,glow=(.96,.96,.70)),
 "evening":dict(sh=(.42,.16,.16),hl=(1.,.74,.36),away=(.90,.50,.36),con=1.08,sat=1.12,glow=(1.,.66,.30)),
 "lantern":dict(sh=(.26,.10,.24),hl=(1.,.78,.36),away=(.44,.26,.29),con=1.12,sat=1.10,glow=(1.,.70,.28)),
 "rosegold":dict(sh=(.40,.24,.22),hl=(1.,.90,.76),away=(.96,.74,.66),con=1.02,sat=1.10,glow=(1.,.84,.70)),
 "honey":  dict(sh=(.44,.24,.05),hl=(1.,.90,.50),away=(.94,.78,.42),con=1.05,sat=1.14,glow=(1.,.86,.46)),
 "candlelit":dict(sh=(.20,.11,.10),hl=(1.,.82,.50),away=(.32,.22,.20),con=1.12,sat=1.06,glow=(1.,.76,.38)),
 # Forty Wolves
 "frost":  dict(sh=(.34,.25,.14),hl=(1.,.95,.84),away=(.84,.66,.42),con=1.04,sat=.94,glow=(1.,.95,.84)),
 "pasture":dict(sh=(.24,.28,.06),hl=(1.,.92,.56),away=(.66,.78,.36),con=1.06,sat=1.14,glow=(1.,.88,.50)),
 "peachmoon":dict(sh=(.32,.12,.11),hl=(1.,.74,.50),away=(.60,.31,.20),con=1.12,sat=1.08,glow=(1.,.66,.46)),
 "soup":   dict(sh=(.44,.16,.08),hl=(1.,.86,.54),away=(.96,.62,.36),con=1.05,sat=1.14,glow=(1.,.74,.40)),
 "cranberry":dict(sh=(.42,.10,.10),hl=(1.,.93,.86),away=(1.,.60,.48),con=1.05,sat=1.10,glow=(1.,.86,.80)),
 "battle": dict(sh=(.26,.08,.05),hl=(1.,.72,.34),away=(.46,.24,.13),con=1.15,sat=1.12,glow=(1.,.58,.22)),
 "hearth": dict(sh=(.32,.15,.05),hl=(1.,.86,.56),away=(.62,.42,.24),con=1.08,sat=1.10,glow=(1.,.78,.38)),
 # Floor 1000
 "street": dict(sh=(.38,.20,.14),hl=(1.,.93,.76),away=(.72,.82,.46),con=1.06,sat=1.12,glow=(1.,.90,.66)),
 "wind":   dict(sh=(.16,.30,.20),hl=(1.,.97,.80),away=(.64,.84,.40),con=1.05,sat=1.08,glow=(.96,1.,.80)),
 "brass":  dict(sh=(.36,.20,.04),hl=(1.,.86,.40),away=(.70,.50,.20),con=1.10,sat=1.10,glow=(1.,.80,.34)),
 "jade":   dict(sh=(.04,.32,.22),hl=(.96,1.,.78),away=(.16,.62,.44),con=1.08,sat=1.12,glow=(.80,1.,.76)),
 "brick":  dict(sh=(.34,.11,.05),hl=(1.,.74,.44),away=(.60,.34,.10),con=1.12,sat=1.12,glow=(1.,.62,.32)),
 "cloud":  dict(sh=(.48,.24,.20),hl=(1.,.95,.86),away=(1.,.74,.34),con=1.03,sat=1.08,glow=(1.,.86,.72)),
 "velvet": dict(sh=(.32,.07,.05),hl=(1.,.80,.46),away=(.50,.22,.09),con=1.12,sat=1.12,glow=(1.,.72,.38)),
}
def finish(look):
    """Tight glow + wide glow in the color of the act."""
    r,g,b=T[look]["glow"]; t=f"colorchannelmixer=rr={r}:gg={g}:bb={b},"
    return ("split=3[a][b][c];"
      f"[b]curves=master='0/0 0.62/0 1/0.75',{t}gblur=sigma=7[g1];"
      f"[c]curves=master='0/0 0.66/0 1/0.85',{t}gblur=sigma=38[g2];"
      "[a][g1]blend=all_mode=screen:all_opacity=0.26[h];[h][g2]blend=all_mode=screen:all_opacity=0.34,"
      "format=gbrp,vignette=angle=0.24,unsharp=5:5:0.40:5:5:0,noise=alls=2:allf=t")

def load(path,w=270,h=480):
    r=sp.run(["ffmpeg","-v","error","-i",path,"-vf",f"scale={w}:{h}:flags=area","-frames:v","1","-f","rawvideo","-pix_fmt","rgb24","-"],capture_output=True)
    if r.returncode or not r.stdout: sys.exit(f"cannot read {path}: {r.stderr.decode()[:200]}")
    return np.frombuffer(r.stdout,np.uint8).reshape(-1,3)/255.

def hsv(c):
    mx,mn=c.max(-1),c.min(-1); D=mx-mn+1e-9
    h=np.where(mx==c[...,0],((c[...,1]-c[...,2])/D)%6,np.where(mx==c[...,1],(c[...,2]-c[...,0])/D+2,(c[...,0]-c[...,1])/D+4))*60
    return h,D/(mx+1e-9),mx

def blue_share(p):
    h,s,_=hsv(p); return float(((h>200)&(h<270)&(s>.15)).mean())

def sm(x,a,b):
    t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)

def make(p,look,k):
    t=T[look]; q=np.percentile(p@W,[2,50,98]); piv=float(np.clip(q[1],.18,.55))
    lift=float(np.clip(.36-q[1],-.03,.05))*k                          # dark shots get a little light, bright ones stay
    con=1+(t["con"]-1)*k; sat=1+(t["sat"]-1)*k
    unit=lambda v:np.array(v)/(np.array(v)@W)                          # same brightness, only color
    sh,hl,aw=unit(t["sh"]),unit(t["hl"]),unit(t["away"])
    def f(c):
        L=c@W; h,s,_=hsv(c)
        nL=L+lift*4*L*(1-L); e=sm(nL,0,.10)*(1-sm(nL,.90,1.))         # black outlines stay black, white stays white
        nL=nL+(con-1)*(nL-piv)*e; nL=np.clip(nL,0,1)
        o=c*(nL/np.maximum(L,1e-4))[:,None]; g=nL[:,None]
        blue=sm(h,190,212)*(1-sm(h,262,285))*sm(s,.05,.25)             # leftover blue haze goes to the color of the act
        o=o+(g*aw-o)*(blue*.85*k)[:,None]
        soft=1-.75*sm(s,.45,.85)*(1-blue)                              # strong character colors stay as they are
        a=(1-sm(nL,.12,.62))*e*soft*.42*k; b=sm(nL,.35,.85)*e*soft*.22*k
        o=o+(g*sh-o)*a[:,None]; o=o+(g*hl-o)*b[:,None]
        l=(o@W)[:,None]; o=l+(o-l)*sat; o=o+(g-(o@W)[:,None])
        m=np.max(np.maximum((o-1)/np.maximum(o-g,1e-6)*(o>1),(-o)/np.maximum(g-o,1e-6)*(o<0)),1,keepdims=True)
        return np.clip(g+(o-g)*(1-np.clip(m,0,1)),0,1)                 # stay in range without changing hue
    return f

def cube(f,path,n=33):
    v=np.linspace(0,1,n); b,g,r=np.meshgrid(v,v,v,indexing="ij")
    o=f(np.stack([r.ravel(),g.ravel(),b.ravel()],1))
    with open(path,"w") as h:
        h.write(f"LUT_3D_SIZE {n}\n"); h.writelines("%.5f %.5f %.5f\n"%tuple(x) for x in o)

def main():
    a=[x for x in sys.argv[1:] if x!="--test"]; test="--test" in sys.argv
    if len(a)!=3: sys.exit(__doc__)
    fr,shots,out=a[0],json.load(open(a[1])),a[2]; os.makedirs(out,exist_ok=True); tot=b0=b1=0
    for n,s in enumerate(shots,1):
        if s["look"] not in T: sys.exit(f"shot {n}: unknown look {s['look']}")
        A,B=s["start"],s["end"]; name=lambda i:os.path.join(fr,f"{i:04d}.png")
        missing=[i for i in range(A,B+1) if not os.path.exists(name(i))]
        if missing: sys.exit(f"shot {n}: {len(missing)} frames missing, first is {missing[0]}")
        pick=sorted({A+(B-A)*j//4 for j in range(1,4)}|{(A+B)//2})
        p=np.concatenate([load(name(i)) for i in pick])
        lut=f"lut_{n:02d}.cube"; cube(make(p,s["look"],float(s.get("strength",.7))),os.path.join(out,lut))
        first,count=((A+B)//2,1) if test else (A,B-A+1)
        sp.run(["ffmpeg","-v","error","-y","-start_number",str(first),"-i",os.path.abspath(os.path.join(fr,"%04d.png")),"-frames:v",str(count),
                "-vf",f"format=gbrp,lut3d={lut}:interp=tetrahedral,{finish(s['look'])},format=rgb24","-start_number",str(first),"%04d.png"],cwd=out,check=True)
        g=load(os.path.join(out,f"{(A+B)//2:04d}.png")); x,y=blue_share(p),blue_share(g); n_=B-A+1; tot+=n_; b0+=x*n_; b1+=y*n_
        print(f"shot {n:2d} {s['look']:8s} blue {x*100:3.0f}% -> {y*100:3.0f}%"+("   <- STILL BLUE: change the lights or materials" if y>.35 else ""))
    print(f"whole video: blue {b0/tot*100:.0f}% -> {b1/tot*100:.0f}%  (goal: under 20%)")
if __name__=="__main__": main()
