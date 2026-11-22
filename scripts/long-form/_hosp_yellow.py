import sys, numpy as np, colorsys
from PIL import Image
from scipy import ndimage as ndi
def ymask(im):
    hsv = np.asarray(im.convert('HSV')).astype(float)
    h = hsv[...,0]*360/255; s = hsv[...,1]/255; v = hsv[...,2]/255
    return (h>38)&(h<70)&(s>0.45)&(v>0.55), hsv
if __name__=="__main__":
    for n in sys.argv[1:]:
        im=Image.open(n+'.png').convert('RGB'); m,_=ymask(im)
        lab,k=ndi.label(ndi.binary_dilation(m,iterations=6))
        out=[]
        for i in range(1,k+1):
            a=(lab==i)&m
            if a.sum()<150: continue
            ys,xs=np.where(a); out.append((int(a.sum()),int(xs.min()),int(ys.min()),int(xs.max()),int(ys.max())))
        print(n,sorted(out,reverse=True))
