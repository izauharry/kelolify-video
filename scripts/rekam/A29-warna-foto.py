from PIL import Image,ImageFilter
import numpy as np, colorsys
def rgb2hsv(a): return np.asarray(Image.fromarray(a).convert('HSV')).astype(np.float32)
def ubah(f,pilih,warna,gelap=1.0):
  im=Image.open(f).convert('RGB');a=np.asarray(im);h=rgb2hsv(a);m=pilih(h).astype(np.uint8)*255
  m=Image.fromarray(m).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.GaussianBlur(1.2));m=np.asarray(m)[...,None]/255.
  L=(a@np.array([.299,.587,.114]))[...,None];t=np.array(warna,float);md=np.median(L[m[...,0]>.8]);b=np.clip(t*(L/md)**gelap,0,255)
  return Image.fromarray((a*(1-m)+b*m).astype(np.uint8))
ubah('A05/gamis-dua-warna.jpg',lambda h:(h[...,0]>29)&(h[...,0]<90)&(h[...,1]>42),(25,31,60),.8).save('A29/gamis-raisa.jpg',quality=92)
ubah('A24/tunik-salma.jpg',lambda h:(h[...,0]>125)&(h[...,0]<190)&(h[...,1]>35),(196,142,140)).save('A29/tunik-raisa.jpg',quality=92)
ubah('A07/rok-nabila.jpg',lambda h:(h[...,0]>55)&(h[...,0]<120)&(h[...,1]>40),(150,108,82)).save('A29/rok-raisa.jpg',quality=92)
k=Image.open('A22/khimar-sabrina.jpg').convert('RGB');k.crop((0,0,540,1080)).save('/tmp/a29/k.png')
x=ubah('/tmp/a29/k.png',lambda h:(h[...,0]>55)&(h[...,0]<120)&(h[...,1]>25),(140,62,78));c=Image.new('RGB',(1080,1080))
l=x.crop((0,0,2,1080)).resize((270,1080));r=x.crop((536,0,538,1080)).resize((272,1080));c.paste(l,(0,0));c.paste(x,(270,0));c.paste(r,(808,0));c.save('A29/khimar-raisa.jpg',quality=92)
s=Image.new('RGB',(2000,500))
for i,n in enumerate(['gamis','tunik','rok','khimar']): s.paste(Image.open(f'A29/{n}-raisa.jpg').resize((500,500)),(i*500,0))
s.save('/tmp/a29/as.jpg')
