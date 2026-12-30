"""Writes src/assets/sky.svg, the real sky from Samsun on 30 December 2026 at 17:30 UTC,
and src/assets/stars.json, the data Sky.jsx uses to turn that sky.

Data: hygdata_v40.csv.gz from https://github.com/astronexus/HYG-Database (CC BY-SA 4.0).
Usage: python scripts/sky.py hygdata_v40.csv.gz src/assets/sky.svg src/assets/stars.json
The view below is repeated in Sky.jsx, so that the moving sky starts where the picture stands.
"""
import csv,gzip,json,math,datetime,random,sys
src,out,data=sys.argv[1:4]
LAT,LON=41.29,36.33                                   # Samsun
T=datetime.datetime(2026,12,30,17,30)  # UTC
AZ0,ALT0,FOV=118,32,78 # view centre and width in degrees
W,H=1600,1000; MAG=6
jd=(T-datetime.datetime(2000,1,1,12)).total_seconds()/86400
lst=(280.46061837+360.98564736629*jd+LON)%360
r=math.radians; sl,cl=math.sin(r(LAT)),math.cos(r(LAT)); s0,c0=math.sin(r(ALT0)),math.cos(r(ALT0))
k=W/2/(2*math.tan(r(FOV)/4))
def rgb(bv):
    bv=max(-.4,min(2.,bv)); t=4600*(1/(.92*bv+1.7)+1/(.92*bv+.62))/100
    R=255 if t<=66 else 329.7*(t-60)**-.1332; G=99.47*math.log(t)-161.1 if t<=66 else 288.1*(t-60)**-.0755
    B=255 if t>=66 else 138.5*math.log(t-10)-305
    return '#%02x%02x%02x'%tuple(int(max(0,min(255,v))) for v in (R,G,B))
def project(ra,dec):
    ha=r(lst-ra); d=r(dec)
    alt=math.asin(sl*math.sin(d)+cl*math.cos(d)*math.cos(ha))
    az=math.atan2(-math.cos(d)*math.sin(ha),math.sin(d)*cl-math.cos(d)*sl*math.cos(ha))
    da=az-r(AZ0); c=s0*math.sin(alt)+c0*math.cos(alt)*math.cos(da)
    if c<0: return None
    q=2*k/(1+c); return W/2+q*math.cos(alt)*math.sin(da), H/2-q*(c0*math.sin(alt)-s0*math.cos(alt)*math.cos(da))
COLORS=[rgb(-.2+.25*i) for i in range(8)]
g=[]; stars=[]; clouds=[]

# The Milky Way: soft patches scattered along the real galactic equator.
random.seed(7); GD,LCP=r(27.128),r(122.932)
for i in range(720):
    l=r(i*.5+random.uniform(-2,2)); b=r(random.gauss(0,4)); size=random.choice((2,3,4,6,12)); op=random.uniform(.03,.09)
    dec=math.asin(math.sin(b)*math.sin(GD)+math.cos(b)*math.cos(GD)*math.cos(LCP-l))
    ra=192.859+math.degrees(math.atan2(math.cos(b)*math.sin(LCP-l),math.cos(GD)*math.sin(b)-math.sin(GD)*math.cos(b)*math.cos(LCP-l)))
    ra%=360; dec=math.degrees(dec); clouds+=[round(ra*100),round(dec*100),round(size*10),round(op*1000)]
    p=project(ra,dec); R=r(size)*k
    if p and -R<p[0]<W+R and -R<p[1]<H+R: g.append(f'<circle cx="{p[0]:.0f}" cy="{p[1]:.0f}" r="{R:.0f}" fill="url(#m)" opacity="{op:.2f}"/>')

for s in csv.DictReader(gzip.open(src,'rt',encoding='utf8')):
    m=float(s['mag'])
    if m>MAG or m<-5: continue
    ra,dec=float(s['ra'])*15,float(s['dec']); ci=max(0,min(7,round((float(s['ci'] or .6)+.2)/.25)))
    stars+=[round(ra*100),round(dec*100),round(m*10),ci]
    p=project(ra,dec)
    if not p or not(0<=p[0]<=W and 0<=p[1]<=H): continue
    if m<2.2: g.append(f'<circle cx="{p[0]:.0f}" cy="{p[1]:.0f}" r="{22*10**(-.125*m):.0f}" fill="url(#h)" opacity=".45"/>')
    g.append(f'<circle cx="{p[0]:.0f}" cy="{p[1]:.0f}" r="{max(.8,(2.9 if m<2.2 else 4)*10**(-.125*m)):.1f}" fill="{COLORS[ci]}" opacity="{min(1,10**(-.05*max(0,m-2))):.2f}"/>'.replace('"0.','".'))
CREDIT='Stars: HYG Database v4 by David Nash (astronexus.com), CC BY-SA 4.0. This file is shared under the same licence.'
open(out,'w',encoding='utf8').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice"><!-- {CREDIT} View: Samsun, {T:%Y-%m-%d %H:%M} UTC. --><radialGradient id="m"><stop stop-color="#8ea6dc"/><stop offset="1" stop-color="#8ea6dc" stop-opacity="0"/></radialGradient><radialGradient id="h"><stop stop-color="#cddcff"/><stop offset=".3" stop-color="#cddcff" stop-opacity=".25"/><stop offset="1" stop-color="#cddcff" stop-opacity="0"/></radialGradient>'+''.join(g)+'</svg>')
json.dump({'credit':CREDIT,'siderealTime':round(lst,3),'colors':COLORS,'clouds':clouds,'stars':stars},open(data,'w',encoding='utf8'),separators=(',',':'))
print(len(stars)//4,'stars, sidereal time',round(lst,3))
