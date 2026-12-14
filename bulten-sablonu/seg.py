import numpy as np, cv2, onnxruntime as ort
sess=ort.InferenceSession('/tmp/seg/u2net_human_seg.onnx',providers=['CPUExecutionProvider'])
def alpha(img_bgr):
    h,w=img_bgr.shape[:2]
    x=cv2.resize(cv2.cvtColor(img_bgr,cv2.COLOR_BGR2RGB),(320,320),interpolation=cv2.INTER_AREA).astype(np.float32)/255
    x=(x-[0.485,0.456,0.406])/[0.229,0.224,0.225]
    x=x.transpose(2,0,1)[None].astype(np.float32)
    o=sess.run(None,{sess.get_inputs()[0].name:x})[0][0,0]
    o=(o-o.min())/(o.max()-o.min()+1e-8)
    a=cv2.resize(o,(w,h),interpolation=cv2.INTER_CUBIC)
    return np.clip(a,0,1)
