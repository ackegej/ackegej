# Builds caption + shot timing for a text-only test (no voice yet).
import json
FPS=30; W=0.34; GAP=0.30; DOTS=0.45
S=[
 ["Ever noticed|that swimming|lane ropes|spin?"],
 ["It's not|decoration."],
 ["Every swimmer|pushes water."],
 ["And that water|makes waves."],
 ["With a|normal rope,|those waves|roll straight|into the|next lane..."],
 ["and slam|into your face|mid-race."],
 ["Then they|bounce off|the wall|and come back|for round two."],
 ["So in 1967,|swimmer|Adolph Kiefer|patented floats|full of holes|that break|waves apart."],
 ["A few|years later,|someone|made them spin."],
 ["Now when|a wave hits,|the discs turn..."],
 ["and part of|the wave's energy|goes into|the spin."],
 ["So the|next lane|stays much calmer."],
 ["Next time|you see them|spin...|they're eating|waves."],
]
t=0.25; caps=[]; sents=[]
for s in S:
    st=t
    for ch in s[0].split('|'):
        n=len(ch.split()); caps.append([round(t,2),ch]); t+=n*W
        if ch.endswith('...'): t+=DOTS
    t+=GAP; sents.append([round(st,2),round(t,2)])
end=t+1.0
json.dump({"fps":FPS,"captions":caps,"sentences":sents,"end":round(end,2)},open('timing.json','w'),indent=1)
print(len(caps),"chunks, duration",round(end,2),"s")
for i,(a,b) in enumerate(sents): print(i+1,a,b)
