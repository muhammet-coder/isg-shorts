import json,re,subprocess,os
import os
SP=os.path.dirname(os.path.abspath(__file__))
W=SP;t=json.load(open(W+'/t.json'))
def ts(x):
    h=int(x//3600);m=int(x%3600//60);s=x%60
    return f"{h:02d}:{m:02d}:{s:06.3f}".replace('.',',')
cues=[]
def chunks(text,maxc=60):
    sents=re.findall(r'[^.!?]+[.!?]?',text);out=[]
    for s in sents:
        s=s.strip()
        if not s: continue
        w=s.split();k=max(1,-(-len(s)//maxc));n=-(-len(w)//k)
        for i in range(0,len(w),n): out.append(' '.join(w[i:i+n]))
    return out
def place(text,a,b):
    cs=chunks(text);tot=sum(len(c) for c in cs);x=a
    for c in cs:
        d=(b-a)*len(c)/tot;cues.append((x,x+d,c));x+=d
M0=16.0+t['dj']+1
def vtt(p):
    out=[];import re as _r
    txt=open(p,encoding='utf-8').read()
    for m in _r.finditer(r'(\d+):(\d+):(\d+)[.,](\d+) --> (\d+):(\d+):(\d+)[.,](\d+)\s*\n(.+?)(?:\n\n|\Z)',txt,_r.S):
        g=m.groups();a=int(g[0])*3600+int(g[1])*60+int(g[2])+int('0.'+g[3]) if False else int(g[0])*3600+int(g[1])*60+int(g[2])+float('0.'+g[3])
        b=int(g[4])*3600+int(g[5])*60+int(g[6])+float('0.'+g[7]);out.append((a,b,' '.join(g[8].split())))
    return out
def put(cs,off):
    for a,b,c in cs:
        ch=chunks(c);tot=sum(len(x) for x in ch) or 1;x0=a
        for x in ch:
            d=(b-a)*len(x)/tot;cues.append((off+x0,off+x0+d,x));x0+=d
def group(cs,maxc=44):
    out=[];cur=[]
    def flush():
        if cur: out.append([cur[0][0],cur[-1][1]+0.1,' '.join(x[2] for x in cur)])
    for a,b,c in cs:
        if cur:
            text=' '.join(x[2] for x in cur)
            if a-cur[-1][1]>0.3 or len(text)+1+len(c)>maxc:
                flush();cur=[]
        cur.append((a,b,c))
    flush()
    for i in range(len(out)-1):
        if out[i][1]>out[i+1][0]: out[i][1]=out[i+1][0]-0.02
    return [tuple(x) for x in out]
mk=group(vtt(SP+'/assets/mark.vtt'));mu=group(vtt(SP+'/assets/muhammet.vtt'))
put(mk,M0);U0=M0+t['dm']+1;put(mu,U0)
srt=''.join(f"{i+1}\n{ts(a)} --> {ts(b)}\n{c}\n\n" for i,(a,b,c) in enumerate(cues))
open(W+'/alt.srt','w').write(srt)
main=W+'/main.mp4';T=t['main']
# end card 6s
card=W+'/card.mp4'
ft='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
vf=(f"drawtext=fontfile={ft}:text='Bu yayın İSG-PRO katkılarıyla hazırlandı':fontsize=64:fontcolor=white:x=(w-tw)/2:y=330,"
f"drawtext=fontfile={ft}:text='isg-pro.com':fontsize=96:fontcolor=0xFF8C00:x=(w-tw)/2:y=470,"
f"drawtext=fontfile={ft}:text='ABONE OL':fontsize=70:fontcolor=white:box=1:boxcolor=0xE62117:boxborderw=28:x=(w-tw)/2:y=700:enable='lt(t,3)',"
f"drawtext=fontfile={ft}:text='✓ ABONE OLUNDU':fontsize=60:fontcolor=white:box=1:boxcolor=0x555555:boxborderw=28:x=(w-tw)/2:y=700:enable='gte(t,3)',"
f"drawtext=fontfile={ft}:text='Yarın akşam görüşmek üzere':fontsize=44:fontcolor=0xFFD84D:x=(w-tw)/2:y=880")
subprocess.run(['ffmpeg','-v','error','-y','-f','lavfi','-i','color=c=0x0D1B2A:s=1920x1080:r=24:d=6','-vf',vf,'-c:v','libx264','-pix_fmt','yuv420p',card],check=True)
sub=f"subtitles={W}/alt.srt:force_style='FontName=DejaVu Sans,Bold=1,FontSize=13,PrimaryColour=&HFFFFFF&,OutlineColour=&H000000&,BorderStyle=3,BackColour=&H99000000&,MarginV=88,Alignment=2'"
subprocess.run(['ffmpeg','-v','error','-y','-i',main,'-vf',sub+',drawtext=fontfile='+ft+':text=İSG-PRO.COM:fontsize=34:fontcolor=0x0D1B2A:box=1:boxcolor=0xFF8C00:boxborderw=14:x=w-tw-22:y=44','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',W+'/mainsub.mp4'],check=True)
open(W+'/c.txt','w').write(f"file '{W}/mainsub.mp4'\nfile '{card}'\n")
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',W+'/c.txt','-i',W+'/audio.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','160k','-shortest',W+'/isgpro_bulten_14aralik_v5.mp4'],check=True)
print('OK')
