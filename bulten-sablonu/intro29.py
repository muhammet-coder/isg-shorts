import numpy as np, cv2, subprocess
from PIL import Image, ImageDraw, ImageFont
FP='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
def F(s): return ImageFont.truetype(FP,s)
def interp(t,pts):
    xs=[p[0] for p in pts]; return [float(np.interp(t,xs,[p[k] for p in pts])) for k in (1,2,3)]
# t -> (cx, cy, w)
PTS=[(12.45,968,650,1200),(12.7,968,640,1200),(13.0,966,625,1180),(13.5,972,548,1100),(14.5,972,519,960),(15.4,972,512,930)]
H=450
def panel(w,h):
    im=Image.new('RGBA',(w,h),(0,0,0,0)); d=ImageDraw.Draw(im)
    g=Image.new('RGBA',(w,h)); gd=ImageDraw.Draw(g)
    for y in range(h):
        k=y/h; gd.line([(0,y),(w,y)],fill=(int(24-10*k),int(100-34*k),int(236-44*k),255))
    m=Image.new('L',(w,h),0); ImageDraw.Draw(m).rounded_rectangle([0,0,w-1,h-1],radius=10,fill=255)
    im.paste(g,(0,0),m)
    d.rounded_rectangle([3,3,w-4,h-4],radius=9,outline=(170,210,255,200),width=3)
    f1=F(int(h*0.43)); f2=F(int(h*0.27))
    d.text((w/2,h*0.30),'MBC',font=f1,fill=(255,255,255,255),anchor='mm')
    d.text((w/2,h*0.68),'WORLD TV',font=f2 if d.textlength('WORLD TV',font=F(int(h*0.30)))>w*0.9 else F(int(h*0.30)),fill=(255,255,255,255),anchor='mm')
    d.rectangle([w*0.30,h*0.88,w*0.70,h*0.88+6],fill=(255,140,0,255))
    return np.array(im)
rd=subprocess.Popen(['ffmpeg','-v','error','-i','../gelen2/ek/haber.mp4','-t','16','-vf','scale=1920:1080:flags=lanczos,fps=24','-f','rawvideo','-pix_fmt','bgr24','-'],stdout=subprocess.PIPE)
enc=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s','1920x1080','-r','24','-i','-','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','I2.mp4'],stdin=subprocess.PIPE)
n=0
while True:
    b=rd.stdout.read(1920*1080*3)
    if len(b)<1920*1080*3: break
    fr=np.frombuffer(b,np.uint8).reshape(1080,1920,3).copy(); t=n/24; n+=1
    if 12.25<=t<=13.2:
        bl=cv2.GaussianBlur(fr,(0,0),26); bw=min(1,(t-12.25)/0.15)*min(1,max(0,(13.2-t)/0.25))
        mk=np.zeros((1080,1920),np.float32); mk[560:1080,150:1750]=bw; mk=cv2.GaussianBlur(mk,(0,0),40)[...,None]
        fr=(bl*mk+fr*(1-mk)).astype(np.uint8)
    if 12.45<=t<=15.5:
        a=min(1,(t-12.45)/0.15)*min(1,max(0,(15.5-t)/0.15))
        cx,cy,w=interp(t,PTS); w=int(w); sc=0.94+0.06*min(1,(t-12.45)/0.3)
        w=int(w*sc); h=int(H*sc); P=panel(w,h)
        x0=int(cx-w/2); y0=int(cy-h/2)
        # soft shadow
        sh=np.zeros((1080,1920),np.float32); sh[max(0,y0+14):y0+h+14,max(0,x0+10):x0+w+10]=0.45
        sh=cv2.GaussianBlur(sh,(0,0),14); fr=(fr*(1-sh[...,None]*a)).astype(np.uint8)
        ys,xe=max(0,y0),min(1920,x0+w); reg=fr[ys:y0+h,max(0,x0):xe].astype(np.float32)
        pp=P[ys-y0:,max(0,x0)-x0:xe-x0]; al=pp[...,3:4]/255*a
        fr[ys:y0+h,max(0,x0):xe]=np.clip(pp[...,2::-1][...,::-1]*0+pp[...,:3][...,::-1]*al+reg*(1-al),0,255).astype(np.uint8)
    enc.stdin.write(fr.tobytes())
enc.stdin.close(); enc.wait(); print('INTRO2 DONE',n)
