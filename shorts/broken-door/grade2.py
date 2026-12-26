#!/usr/bin/env python3
"""Per-shot color grade: cool shadows + warm highlights, matched to the reference sheet.

  python grade2.py FRAMES_DIR shots.json OUT_DIR          grade all frames (one fixed filter per shot, so no flicker)
  python grade2.py FRAMES_DIR shots.json OUT_DIR --test   grade only the middle frame of each shot

FRAMES_DIR holds ungraded 0001.png, 0002.png ...  shots.json: [{"start":1,"end":60,"look":"night"}, ...]
Looks: day, golden, indoor, night, memory, fire (cold night + strong flames), hearth (room lit by a fire).  Optional per shot: "strength" 0-1 (default 0.7).
Needs numpy and ffmpeg. Captions go on top afterwards, never before.
"""
import json,os,subprocess as sp,sys
import numpy as np
W=np.array([.2126,.7152,.0722])
# Measured from the reference: q = brightness at 2/25/50/75/98 %, rb = red minus blue in shadows/mids/highlights.
T={"day": {"q": [0.16, 0.391, 0.547, 0.675, 0.918], "rb": [-0.063, -0.048, 0.151], "sat": 0.401}, "golden": {"q": [0.127, 0.296, 0.447, 0.585, 0.85], "rb": [-0.036, 0.096, 0.358], "sat": 0.449}, "indoor": {"q": [0.074, 0.133, 0.211, 0.37, 0.882], "rb": [0.041, 0.08, 0.205], "sat": 0.537}, "night": {"q": [0.045, 0.084, 0.139, 0.251, 0.762], "rb": [-0.251, -0.283, -0.169], "sat": 0.705}}
T["memory"]=dict(q=[.17,.36,.50,.65,.88],rb=[.03,.16,.30],sat=.38)
# Not measured from the sheet: made for fire against cold blue.
T["fire"]=dict(q=[.045,.10,.18,.32,.88],rb=[-.17,-.04,.32],sat=.60)
T["hearth"]=dict(q=[.05,.13,.22,.40,.90],rb=[-.06,.08,.34],sat=.56)
WARM={"fire","hearth","indoor","golden","memory"}
def finish(look):
    """Tight glow + wide glow. In warm looks the glow around flames and lamps is orange, like on film."""
    t="colorchannelmixer=rr=1:gg=0.70:bb=0.42," if look in WARM else ""
    return ("split=3[a][b][c];"
      f"[b]curves=master='0/0 0.62/0 1/0.75',{t}gblur=sigma=7[g1];"
      f"[c]curves=master='0/0 0.66/0 1/0.85',{t}gblur=sigma=38[g2];"
      "[a][g1]blend=all_mode=screen:all_opacity=0.28[h];[h][g2]blend=all_mode=screen:all_opacity=0.40,"
      "format=gbrp,vignette=angle=0.28,unsharp=5:5:0.35:5:5:0,noise=alls=2:allf=t")

def load(path,w=270,h=480):
    r=sp.run(["ffmpeg","-v","error","-i",path,"-vf",f"scale={w}:{h}:flags=area","-frames:v","1","-f","rawvideo","-pix_fmt","rgb24","-"],capture_output=True)
    if r.returncode or not r.stdout: sys.exit(f"cannot read {path}: {r.stderr.decode()[:200]}")
    return np.frombuffer(r.stdout,np.uint8).reshape(-1,3)/255.

def stats(p):
    L=p@W; a,b=np.percentile(L,[33,66]); mx,mn=p.max(1),p.min(1)
    z=[p[L<=a],p[(L>a)&(L<=b)],p[L>b]]
    rb=[float((x[:,0]-x[:,2]).mean()) if len(x) else 0. for x in z]
    return dict(q=np.percentile(L,[2,25,50,75,98]),rb=np.array(rb),sat=float(((mx-mn)/np.maximum(mx,1e-6)).mean()),
                lum=[float((x@W).mean()) if len(x) else 0. for x in z])

def make(p,look,k):
    t=T[look]; s=stats(p)
    src=np.maximum.accumulate(s["q"]+np.arange(5)*1e-3)
    move=np.clip(k*.6*(np.array(t["q"])-src),[-.04,-.04,-.015,0,0],[.03,.04,.05,.06,.07])          # brightness: gentle, capped
    X=np.concatenate([[0],src,[1]]); Y=np.concatenate([[0],src+move,[1]])
    for i in range(1,7):                                       # no crushed or reversed tones
        Y[i]=np.clip(Y[i],Y[i-1]+.55*(X[i]-X[i-1]),Y[i-1]+1.7*(X[i]-X[i-1])+.03)
    Y=np.minimum(Y,1)
    d=np.clip(k*(np.array(t["rb"])-s["rb"]),[-.17,-.10,-.05],[.05,.08,.14])          # warm/cool shift per zone
    ls=np.maximum.accumulate(np.array(s["lum"])+np.arange(3)*1e-3)
    sat=float(np.clip(1+k*(t["sat"]/max(s["sat"],.05)-1),1.06,1.25))  # never duller
    def f(c):
        L=c@W; nL=np.interp(L,X,Y)
        o=c*(nL/np.maximum(L,1e-4))[:,None]
        fade=np.clip(nL/.08,0,1)*np.clip((1-nL)/.10,0,1)       # keep outlines black and pure white white
        mx,mn=c.max(1),c.min(1); chroma=(mx-mn)/np.maximum(mx,1e-4)
        s2=np.interp(L,ls,d)*fade*(1-.65*np.clip((chroma-.25)/.5,0,1))   # strong character colors stay as they are
        cool=np.minimum(s2,0); warm=np.maximum(s2,0)
        o=o+np.stack([warm*.55+cool*.30,warm*.12+cool*.22,-warm*.45-cool*.70],1)  # shadows go blue-purple, never green
        l=(o@W)[:,None]; o=l+(o-l)*sat
        o=o+(nL-(o@W))[:,None]
        l=nL[:,None]; m=np.max(np.maximum((o-1)/np.maximum(o-l,1e-6)*(o>1),(-o)/np.maximum(l-o,1e-6)*(o<0)),1,keepdims=True)
        return np.clip(l+(o-l)*(1-np.clip(m,0,1)),0,1)         # stay in range without changing hue
    return f

def cube(f,path,n=33):
    v=np.linspace(0,1,n); b,g,r=np.meshgrid(v,v,v,indexing="ij")
    o=f(np.stack([r.ravel(),g.ravel(),b.ravel()],1))
    with open(path,"w") as h:
        h.write(f"LUT_3D_SIZE {n}\n"); h.writelines("%.5f %.5f %.5f\n"%tuple(x) for x in o)

def main():
    a=[x for x in sys.argv[1:] if x!="--test"]; test="--test" in sys.argv
    if len(a)!=3: sys.exit(__doc__)
    fr,shots,out=a[0],json.load(open(a[1])),a[2]; os.makedirs(out,exist_ok=True)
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
        q=stats(load(os.path.join(out,f"{(A+B)//2:04d}.png"))); o=stats(p)
        v=lambda z:" ".join(f"{x*255:+4.0f}" for x in z)
        print(f"shot {n:2d} {s['look']:7s} warm/cool shadows,mids,lights: {v(o['rb'])} -> {v(q['rb'])}  (target {v(T[s['look']]['rb'])})  sat {o['sat']*100:.0f}->{q['sat']*100:.0f}")
if __name__=="__main__": main()
