# Final color grade (warm toon look), measured against the reference style

Target numbers (average over frames): saturation ~48%, brightness ~43%, darkest 2% ~12% grey,
brightest 2% ~86%, warm balance (R minus B) ~ +8 to +10. Our raw renders were blue (-17) and too saturated (56%).

Apply ONCE, in the final ffmpeg encode (finish.sh), after captions are drawn? NO: apply the grade BEFORE drawing captions,
so the white captions stay pure white.

ffmpeg filter (paste as one line into -vf, before the drawtext/subtitles filter):

colorbalance=rs=0.03:bs=-0.04:rm=0.11:gm=0.03:bm=-0.12:rh=0.07:gh=0.03:bh=-0.06,eq=saturation=0.95:gamma=1.03,curves=master='0/0.05 0.25/0.25 0.5/0.52 0.8/0.86 1/1',split[a][b];[b]gblur=sigma=20,curves=master='0/0 0.55/0 1/0.6'[g];[a][g]blend=all_mode=screen:all_opacity=0.3,vignette=angle=0.45,unsharp=5:5:0.4:5:5:0,noise=alls=2:allf=t

Then encode: -c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart
