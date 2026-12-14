import sys,glob,time; sys.path.insert(0,'/tmp/seg')
import cv2,numpy as np
from seg import alpha
AT=glob.glob('/mnt/user-data/attachments/*/')[0]
F=glob.glob(AT+'f92dafde*.mp4')[0]
cap=cv2.VideoCapture(F); cap.set(cv2.CAP_PROP_POS_MSEC,500)
CR=[(120,300,620,720),(800,330,1180,700),(1300,300,1750,700)]
YC=700
fr=[];al=[];tt=time.time()
for i in range(48):
    ok,im=cap.read()
    if not ok: break
    A=np.zeros(im.shape[:2],np.float32)
    for x0,y0,x1,y1 in CR:
        a=alpha(im[y0:y1,x0:x1]); A[y0:y1,x0:x1]=np.maximum(A[y0:y1,x0:x1],a)
    fr.append(im);al.append(A)
for i in range(1,len(al)): al[i]=0.65*al[i]+0.35*al[i-1]
out=[]
for im,a in zip(fr,al):
    a=np.clip((np.clip(cv2.GaussianBlur(a,(0,0),1.2),0,1)-0.35)/0.4,0,1)
    a[YC:]=0
    a[YC-6:YC]*=np.linspace(1,0.0,6)[:,None]
    out.append((im,a))
ys=[];xs=[]
for im,a in out:
    yy,xx=np.where(a>0.5); ys+=[yy.min(),yy.max()];xs+=[xx.min(),xx.max()]
x0,x1,y0,y1=min(xs),max(xs),min(ys),max(ys); print('bbox',x0,y0,x1,y1,'%.0fs'%(time.time()-tt))
S=0.52
arr=[]
for im,a in out:
    c=im[y0:y1+1,x0:x1+1];ca=a[y0:y1+1,x0:x1+1]
    c=cv2.resize(c,None,fx=S,fy=S,interpolation=cv2.INTER_AREA);ca=cv2.resize(ca,None,fx=S,fy=S,interpolation=cv2.INTER_AREA)
    arr.append(np.dstack([c,(ca*255).astype(np.uint8)]))
arr=np.stack(arr);np.save('set_F1.npy',arr);print(arr.shape)
cv2.imwrite('F1_chk.png',np.hstack([cv2.cvtColor(arr[i][...,:3],cv2.COLOR_BGR2RGB)[...,::-1]*0+arr[i][...,:3]*(arr[i][...,3:4]/255.0) for i in (0,24,47)]).astype(np.uint8))
