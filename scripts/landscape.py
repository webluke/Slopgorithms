"""Regenerate the original pixel illustration with Python and Pillow."""
from PIL import Image, ImageDraw
import random as r
r.seed(9)
im = Image.new('RGB',(360,150))
d = ImageDraw.Draw(im)
def blend(a,b,t):
    return tuple(round(i*(1-t)+j*t) for i,j in zip(bytes.fromhex(a),bytes.fromhex(b)))
for y in range(100):
    color = blend('151447','822d9b',y/54) if y<54 else blend('822d9b','ff836b',(y-54)/46)
    d.line((0,y,360,y),color)
for _ in range(155):
    x,y=r.randrange(360),r.randrange(67)
    d.point((x,y),r.choice(['#e4baff','#997bfc','#ffefff']))
for x,y in [(100,30),(267,18),(308,43),(141,12)]:
    d.line((x-1,y,x+1,y),'#ffcdea')
    d.line((x,y-1,x,y+1),'white')
for y in range(19,95):
    w=int((38**2-(57-y)**2)**.5)
    if y not in [51,57,63,64,70,71,77,78,79,85,86,87]:
        d.line((188-w,y,188+w,y),blend('fff587','ff236f',(y-19)/76))
for _ in range(68):
    x,y=r.randrange(360),r.randrange(40,88)
    if abs(x-188)>44:
        d.line((x,y,x+r.randrange(2,30),y),blend('ae429e','ff7590',(y-40)/48))
for layer,(base,lit) in enumerate([('#592481','#c850b4'),('#321960','#833bb0'),('#191441','#4e258a')]):
    x=-18
    while x<360:
        y=int(85-abs(x-188)*.24)+r.randrange(-13,14)+layer*8
        w=r.randrange(23,52)
        d.polygon([(x-w,y+w),(x,y),(x+w,y+w),(x+w,118),(x-w,118)],base)
        s=1 if x<188 else -1
        for j in range(w):
            a=x+s*j
            d.line((a,y+j,a-s*r.randrange(2,9),y+j+r.randrange(1,6)),lit)
        x+=r.randrange(24,49)
for x in range(139,235,4):
    y=r.randrange(81,98)
    d.rectangle((x,y,x+4,103),'#211644')
    if x%3==0:d.line((x+2,y-4,x+2,y),'#241443')
    for j in range(y+1,100,3):
        d.point((x+r.choice([1,3]),j),r.choice(['#ff837d','#76ddff']))
d.rectangle((0,100,360,150),'#24134c')
for i in range(450):
    x,y=r.randrange(360),r.randrange(100,150)
    d.line((x,y,x+r.randrange(2,17),y),r.choice(['#3b1d68','#100f30']))
def pine(x,y,h,c):
    d.line((x,y-h,x,y),c)
    for i in range(2,h):
        w=int(i*.22*(1-(i%max(3,h//5))/h*2))
        d.line((x-w,y-h+i,x+w,y-h+i),c)
for i in range(260):
    x=r.randrange(360)
    if abs(x-188)>43:
        pine(x,r.randrange(98,120),int(abs(x-188)*r.uniform(.04,.45)),'#100e2c')
for x,h in [(8,97),(40,81),(304,67),(343,108),(323,86),(65,56)]:
    pine(x,135,h,'#080a21')
d.polygon([(181,99),(193,99),(324,150),(36,150)],'#100f2c')
for x,c in [(41,'#f742b0'),(49,'#933482'),(318,'#f742b0'),(310,'#933482')]:
    d.line((187,97,x,150),c,2)
for i in [2,5,10,18,32,51]:
    for s in [-1,1]:
        d.line((187+s*i,99+i,187+s*(i+i//2),99+i+i//2),'#ffc297',max(1,i//10))
# Rear view of a low-slung coupe
for y,w,c in [(144,43,'#361041'),(141,40,'#891652'),(139,38,'#fe286d'),(137,39,'#080819')]:
    d.line((187-w,y,187+w,y),c,3)
for x in [149,215]:
    d.rectangle((x,126,x+10,141),'#060619')
d.polygon([(147,136),(147,120),(158,116),(167,105),(207,105),(216,116),(227,120),(227,136)],'#060722')
d.polygon([(151,119),(159,116),(167,105),(207,105),(215,116),(224,119)],'#519eff')
d.polygon([(161,116),(168,107),(206,107),(213,116)],'#191141')
for j in range(4):
    d.line((168-j*2,108+j*2,206+j*2,108+j*2),'#7144bb')
d.rectangle((148,118,226,121),'#5833af')
d.line((149,118,225,118),'#65f7ff')
for x in [150,202]:
    d.rectangle((x,123,x+22,129),'#aa155a')
    for j in range(3):
        d.rectangle((x+1+j*7,124,x+6+j*7,128),'#ff305d')
        d.line((x+1+j*7,125,x+6+j*7,125),'#ffdb94')
d.rectangle((181,130,193,133),'#85cdff')
d.line((148,136,226,136),'#79217d')
im.resize((1440,600),Image.Resampling.NEAREST).save('public/images/2026-12-15-shortest-route-home.png')
