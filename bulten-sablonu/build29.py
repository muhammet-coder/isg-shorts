import numpy as np, cv2, json, subprocess, sys, glob
from PIL import Image, ImageDraw, ImageFont
import os
BASE=os.path.dirname(os.path.abspath(__file__)); SP=BASE
FP='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
def F(s): return ImageFont.truetype(FP,s)
T=json.load(open(BASE+'/t.json')); dj,dm,du,dk=T['dj'],T['dm'],T['du'],T['dk']
B=dj+1+dm+1+du+1+dk+0.33
G0=15.7; GEND=16+B; FPS=24; NF=int(round((GEND-G0)*FPS))
NAVY=(13,27,42); OR=(255,140,0); WH=(255,255,255); NV2=(22,44,68)
# ---------- plate with brand screens
plate=cv2.imread(BASE+'/assets/pl_001.png')
m=np.zeros(plate.shape[:2],np.uint8); m[386:502,1119:1162]=255
plate=cv2.inpaint(plate,m,5,cv2.INPAINT_TELEA)
def tex(lines,w=640,h=360,sub=None,yfrac=0.5):
    im=Image.new('RGB',(w,h)); d=ImageDraw.Draw(im)
    for y in range(h):
        k=y/h; d.line([(0,y),(w,y)],fill=(int(10+14*k),int(30+34*k),int(78+70*k)))
    d.rectangle([0,0,w-1,h-1],outline=(120,180,255),width=6)
    d.rectangle([0,h-26,w,h],fill=(255,140,0))
    n=len(lines); fs=int(h*(0.30 if n==1 else 0.25)) if max(len(x) for x in lines)<=7 else int(h*(0.20 if n==1 else 0.19))
    y0=(h-26)*yfrac*2/2 if False else ((h-26)/2-(n-1)*fs*0.55 if yfrac==0.5 else h*yfrac)
    for i,l in enumerate(lines):
        f=F(fs)
        while d.textlength(l,font=f)>w*0.88: fs-=2; f=F(fs)
        d.text((w/2,y0+i*fs*1.1),l,font=f,fill=(255,255,255),anchor='mm')
    if sub: d.text((w/2,h-62),sub,font=F(int(h*0.09)),fill=(255,190,100),anchor='mm')
    return cv2.cvtColor(np.array(im),cv2.COLOR_RGB2BGR)
def put(base,img,quad):
    h,w=img.shape[:2]; src=np.float32([[0,0],[w,0],[w,h],[0,h]]); dst=np.float32(quad)
    M=cv2.getPerspectiveTransform(src,dst)
    wr=cv2.warpPerspective(img,M,(1920,1080),flags=cv2.INTER_AREA if False else cv2.INTER_LINEAR)
    mk=cv2.warpPerspective(np.full((h,w),255,np.uint8),M,(1920,1080)); mk=cv2.GaussianBlur(mk,(0,0),0.9).astype(np.float32)[...,None]/255
    return (wr*mk+base*(1-mk))
plate=plate.astype(np.float32)
SCR=[ ([(52,342),(380,385),(378,582),(52,588)], ['MBC','WORLD TV'], None),
      ([(503,478),(657,480),(657,566),(503,568)], ['İSG-PRO'], None),
      ([(772,378),(1118,374),(1118,572),(772,574)], ['İSG-PRO'], None),
      ([(1298,470),(1465,467),(1465,568),(1298,572)], ['MBC','WORLD TV'], None),
      ([(1632,392),(1878,350),(1878,600),(1632,610)], ['İSG-PRO'], 'MBC WORLD TV') ]
for q,l,s in SCR: plate=put(plate,tex(l,sub=s,yfrac=(0.30 if q[0]==(772,378) else 0.5)),q)
plate=np.clip(plate,0,255).astype(np.uint8)
# ---------- avatars
def load(p,scale=1.0):
    a=np.load(p)
    if scale!=1.0:
        a=np.stack([cv2.resize(x,None,fx=scale,fy=scale,interpolation=cv2.INTER_AREA) for x in a])
    return a
SETS={'W':load(BASE+'/assets/set_B4.npy'),'M':load(BASE+'/assets/set_B3.npy',0.873),'U':load(BASE+'/assets/set_F1.npy')}
print({k:v.shape for k,v in SETS.items()},flush=True)
SPEED=0.2
def interp(arr,f):
    n=len(arr); p=(f*SPEED)%(2*(n-1)); p=p if p<=n-1 else 2*(n-1)-p
    i0=int(p); i1=min(n-1,i0+1); w=p-i0
    return arr[i0].astype(np.float32)*(1-w)+arr[i1].astype(np.float32)*w
# ---------- timeline
b1=16+dj+1; b2=b1+dm+1; b3=b2+du+1
def ss(x): x=min(1,max(0,x)); return x*x*(3-2*x)
def weights(g):
    s1=ss((g-(b1-.25))/.5); s2=ss((g-(b2-.25))/.5); s3=ss((g-(b3-.25))/.5)
    return {'W':(1-s1)+s3,'M':s1-s2,'U':s2-s3}
def zoomset(k,g):
    if k=='W':
        if g<b1: return 1.0+0.9*ss((g-G0)/(b1-G0)),0
        return 1.9+0.1*ss((g-b3)/(GEND-b3)),0
    if k=='M': return 1.9+0.15*ss((g-b1)/(b2-b1)),30
    return (1.95+0.15*ss((g-b2)/(b3-b2))),-30
# ---------- lower third
def wrap(d,txt,font,maxw):
    out=[];cur=''
    for w in txt.split():
        t=(cur+' '+w).strip()
        if d.textlength(t,font=font)<=maxw: cur=t
        else: out.append(cur);cur=w
    if cur: out.append(cur)
    return out
def lt_img(sp,nvis):
    im=Image.new('RGBA',(1920,330),(0,0,0,0)); d=ImageDraw.Draw(im)
    d.rectangle([0,0,1920,330],fill=NAVY+(255,)); d.rectangle([0,0,1920,5],fill=OR+(255,))
    if sp.get('kind')=='big':
        d.text((70,50),sp['a'],font=F(98),fill=WH+(255,)); d.text((70,185),sp['b'],font=F(52),fill=OR+(255,)); return np.array(im)
    hf=F(42); hw=int(d.textlength(sp['header'],font=hf))+44
    d.rounded_rectangle([60,24,60+hw,84],radius=12,fill=OR+(255,)); d.text((82,29),sp['header'],font=hf,fill=NAVY+(255,))
    lines=sp['lines'][:nvis]; lf=F(46); pitch=56
    maxl=3
    flat=[]
    for l in lines:
        for k,w in enumerate(wrap(d,l,lf,1740)): flat.append((w,k==0))
    flat=flat[-maxl:] if len(flat)>maxl else flat
    y=108
    for w,first in flat:
        d.text((90,y),('• ' if first else '   ')+w,font=lf,fill=WH+(255,)); y+=pitch
    return np.array(im)
m0=dj+1; u0=m0+dm+1; k0=u0+du+1
def L(t0,t1,who,spec): return dict(t0=t0,t1=t1,who=who,spec=spec)
S=[]
S.append(L(-1,m0,'W',dict(kind='big',a='İSG-PRO HABER',b='AKŞAM BÜLTENİ · 14 ARALIK 2026')))
S.append(L(m0,m0+39.6,'M',dict(header='HABER 1 · BURSA / İNEGÖL',lines=['Yenişehir yolunda gizli buzlanma','İki işçi servisi kaza yaptı','Servis otobüsü yol kenarındaki hendeğe yuvarlandı','Minibüs yolun ortasında devrildi','Yaralılar hastanelere kaldırıldı'],fr=[.04,.2,.42,.62,.82])))
S.append(L(m0+39.6,m0+56.2,'M',dict(header='HABER 2 · İZMİR / KEMALPAŞA',lines=['Soğukpınar mahallesinde inşaat','56 yaşındaki işçi yüksekten düştü','Olay yerinde hayatını kaybetti'],fr=[.08,.35,.7])))
S.append(L(m0+56.2,m0+76.9,'M',dict(header='HABER 3 · TRABZON / AKÇAABAT',lines=['Kapı boyama atölyesi büyütülürken','Tavandan beton kütlesi düştü','Çalışan beton altında kaldı','Kurtarılamadı · Kaynak: AA'],fr=[.06,.3,.55,.78])))
S.append(L(m0+76.9,u0,'M',dict(kind='big',a='UZMAN GÖRÜŞÜ',b='Muhammet Çelikel · İSG Uzmanı')))
S.append(L(u0,u0+10.7,'U',dict(header='BAŞSAĞLIĞI',lines=['Kemalpaşa ve Akçaabat’ta hayatını kaybeden işçilerimize Allah’tan rahmet, ailelerine ve sevenlerine başsağlığı dileriz'],fr=[.02])))
S.append(L(u0+10.7,u0+16.1,'U',dict(header='ÜÇ OLAY',lines=['Nedenini inceleme gösterecek'],fr=[.05])))
S.append(L(u0+16.1,u0+44.0,'U',dict(header='6331 SAYILI KANUN · MADDE 4',lines=['Risk değerlendirmesi yapılır','Eğitim ve bilgilendirme dahil tedbirler alınır','Tedbirlere uyulup uyulmadığı izlenir ve denetlenir','Dışarıdan hizmet alınsa da sorumluluk kalkmaz','Tedbirlerin maliyeti çalışana yansıtılamaz'],fr=[.05,.22,.42,.62,.82])))
S.append(L(u0+44.0,u0+53.1,'U',dict(header='SAHADA · YÜKSEKTE ÇALIŞMA',lines=['Korkuluk','Emniyet kemeri','Yaşam hattı','Bunlar yoksa iş başlamasın'],fr=[.05,.28,.5,.75])))
S.append(L(u0+53.1,u0+63.2,'U',dict(header='SAHADA · ATÖLYE VE BİNA',lines=['Tavana dokunmadan önce yapının durumuna bakılsın','Destek olmadan kimse tavan altında çalışmasın'],fr=[.08,.5])))
S.append(L(u0+63.2,u0+76.25,'U',dict(header='SAHADA · KIŞ VE İŞÇİ SERVİSİ',lines=['Sürücü dinlenmiş olsun','Lastik ve fren bakımı istenin','Yol buzluysa hız ve hareket saati ayarlansın'],fr=[.06,.36,.64])))
S.append(L(u0+76.25,k0,'U',dict(header='GÜVENLİ ÇALIŞMALAR',lines=['Hepinize iyi akşamlar'],fr=[.05])))
S.append(L(k0,B+1,'W',dict(header='İSG-PRO · isg-pro.com',lines=['Belge isteme','Termin takibi','Kurulum onayı'],fr=[.05,.25,.45])))
LT={}
for si,s in enumerate(S):
    sp=s['spec']
    if sp.get('kind')=='big': LT[(si,0)]=lt_img(sp,0)
    else:
        for n in range(1,len(sp['lines'])+1): LT[(si,n)]=lt_img(sp,n)
def label_img(txt):
    f=F(40); d0=ImageDraw.Draw(Image.new('RGB',(10,10))); w=int(d0.textlength(txt,font=f))+56
    im=Image.new('RGBA',(w,76),(0,0,0,0)); d=ImageDraw.Draw(im)
    d.rounded_rectangle([0,0,w-1,75],radius=10,fill=OR+(255,)); d.text((28,17),txt,font=f,fill=NAVY+(255,)); return np.array(im)
LAB={'W':label_img('Sunucu'),'M':label_img('Haber Sunucusu'),'U':label_img('Muhammet Çelikel · İSG Uzmanı')}
def seg_at(bt):
    for i,s in enumerate(S):
        if s['t0']<=bt<s['t1']: return i,s
    return len(S)-1,S[-1]
state={'key':None,'t':0,'prev':None}
def lower_third(base,g):
    bt=g-16; si,s=seg_at(bt); sp=s['spec']; d=s['t1']-s['t0']; lt=bt-s['t0']
    n=0 if sp.get('kind')=='big' else max(1,sum(1 for fr in sp['fr'] if lt>=fr*d))
    key=(si,n)
    if state['key']!=key: state['prev']=state['key']; state['key']=key; state['t']=g
    a=min(1.0,(g-state['t'])/0.3)
    y0=750
    reg=base[y0:1080]
    pk=state['prev']
    if pk is not None and a<1 and pk in LT:
        im=LT[pk]; reg=im[...,2::-1][...,::-1]*0+im[...,:3][...,::-1]*(im[...,3:4]/255)+reg*(1-im[...,3:4]/255)
    im=LT[key]; al=im[...,3:4]/255*a
    reg=im[...,:3][...,::-1]*al+reg*(1-al)
    base[y0:1080]=reg
def frame_at(g,f):
    base=plate.astype(np.float32).copy()
    w=weights(g); z=0; px=0
    for k in 'WMU':
        if w[k]>1e-4:
            zk,pk=zoomset(k,g); z+=w[k]*zk; px+=w[k]*pk
    # avatars (composited before zoom)
    for k in 'WMU':
        if w[k]<=1e-4: continue
        fr=interp(SETS[k],f); h,wd=fr.shape[:2]; x0=int(960-wd/2); y0=632-h
        al=fr[...,3:4]/255*w[k]; reg=base[y0:y0+h,x0:x0+wd]
        base[y0:y0+h,x0:x0+wd]=fr[...,:3]*al+reg*(1-al)
    Mx=np.float32([[z,0,960*(1-z)-px],[0,z,600*(1-z)]])
    base=cv2.warpAffine(base,Mx,(1920,1080),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
    lower_third(base,g)
    for k in 'WMU':
        la=min(1.0,max(0.0,(w[k]-0.5)*2))
        if k=='W' and ((g>b1 and g<b3+0.5) ): la=0
        if k=='W' and g>16+10 and g<b1: la=0
        if k=='W' and g>b3+8: la=0
        if la>0:
            lb=LAB[k]; h2,w2=lb.shape[:2]; reg=base[40:40+h2,40:40+w2]; al=lb[...,3:4]/255*la
            base[40:40+h2,40:40+w2]=lb[...,2::-1].astype(np.float32)*al+reg*(1-al)
    return np.clip(base,0,255).astype(np.uint8)
if __name__=='__main__':
    if len(sys.argv)>1 and sys.argv[1]=='test':
        gs=[float(x) for x in sys.argv[2:]]; tiles=[]
        for g in gs:
            state['key']=None
            frame_at(g-0.8,int((g-0.8-G0)*FPS)); frame_at(g-0.4,int((g-0.4-G0)*FPS))
            fr=frame_at(g,int((g-G0)*FPS)); cv2.putText(fr,str(g),(900,60),cv2.FONT_HERSHEY_SIMPLEX,1.6,(0,255,255),3); tiles.append(cv2.resize(fr,(960,540)))
        rows=[np.hstack(tiles[i:i+2]) for i in range(0,len(tiles),2)]
        if len(rows[-1][0])<1920: rows[-1]=np.hstack([rows[-1],np.zeros_like(tiles[0])])
        cv2.imwrite(BASE+'/assets/test29.png',np.vstack(rows)); sys.exit()
    enc=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s','1920x1080','-r','24','-i','-','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p',BASE+'/scene.mp4'],stdin=subprocess.PIPE)
    for f in range(NF):
        g=G0+f/FPS
        enc.stdin.write(frame_at(g,f).tobytes())
        if f%480==0: print(f,NF,flush=True)
    enc.stdin.close(); enc.wait(); print('SCENE DONE',GEND-G0,flush=True)
