from PIL import Image, ImageDraw
import math
W,H=1280,640
img=Image.new('RGB',(W,H),'#F6F2E8'); d=ImageDraw.Draw(img)
G,R,Y='#1F6F50','#B5452B','#D9A62E'
# growing stacks of chips (implied future pots) on the right
for i,(x,h,c) in enumerate([(700,2,G),(800,4,G),(900,6,Y),(1000,9,Y),(1100,13,R)]):
    for k in range(h):
        y=520-k*22
        d.ellipse([x-50,y-14,x+50,y+14],fill=c,outline='#23201a',width=3)
        d.rectangle([x-50,y-2,x+50,y+4],fill=c)
        d.ellipse([x-50,y-14,x+50,y+14],outline='#23201a',width=3)
# arc from small pot to big pot
pts=[(150+t*5.5, 470-math.sin(t/100*math.pi)*260-t*1.4) for t in range(0,101)]
d.line(pts,fill=G,width=8)
ex,ey=pts[-1]; d.polygon([(ex+18,ey+14),(ex-22,ey-6),(ex+4,ey-30)],fill=G)
# draw: five cards outline fan, one gold (the out)
for i in range(5):
    a=math.radians(-20+i*10); cx,cy=300,330
    pts=[(-55,-80),(55,-80),(55,80),(-55,80)]
    rot=[(cx+i*55+px*math.cos(a)-py*math.sin(a), cy+60-abs(i-2)*10+px*math.sin(a)+py*math.cos(a)) for px,py in pts]
    d.polygon(rot,fill='#fffdf7' if i!=4 else Y,outline='#23201a')
    d.line(rot+[rot[0]],fill='#23201a',width=3)
d.ellipse([420,250,620,490],outline=R,width=10)
img.save('assets/banner.webp','WEBP',quality=88)
