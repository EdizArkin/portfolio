"""Draws src/assets/sky.svg: the real sky from Samsun, 30 December 2026, 17:30 UTC.

Data: hygdata_v40.csv.gz from https://github.com/astronexus/HYG-Database (CC BY-SA 4.0).
Usage: python scripts/sky.py hygdata_v40.csv.gz src/assets/sky.svg 17 30 109 20 78
Arguments after the files: UTC hour, minute, azimuth and altitude of the view centre, view width in degrees.
"""
import csv,gzip,math,datetime,sys
src,out=sys.argv[1:3]
LAT,LON=41.29,36.33                                   # Samsun
T=datetime.datetime(2026,12,30,int(sys.argv[3]),int(sys.argv[4]))  # UTC
AZ0,ALT0=float(sys.argv[5]),float(sys.argv[6]); FOV=float(sys.argv[7]) # view centre and width in degrees
W,H=1600,1000; MAG=6.5
jd=(T-datetime.datetime(2000,1,1,12)).total_seconds()/86400
lst=(280.46061837+360.98564736629*jd+LON)%360
r=math.radians; sl,cl=math.sin(r(LAT)),math.cos(r(LAT)); s0,c0=math.sin(r(ALT0)),math.cos(r(ALT0))
k=W/2/(2*math.tan(r(FOV)/4))
def rgb(bv):
    bv=max(-.4,min(2.,bv)); t=4600*(1/(.92*bv+1.7)+1/(.92*bv+.62))/100
    R=255 if t<=66 else 329.7*(t-60)**-.1332; G=99.47*math.log(t)-161.1 if t<=66 else 288.1*(t-60)**-.0755
    B=255 if t>=66 else 138.5*math.log(t-10)-305
    return '#%02x%02x%02x'%tuple(int(max(0,min(255,v))) for v in (R,G,B))
g=[]
for s in csv.DictReader(gzip.open(src,'rt',encoding='utf8')):
    m=float(s['mag'])
    if m>MAG or m<-5: continue
    ha=r(lst-float(s['ra'])*15); d=r(float(s['dec']))
    alt=math.asin(sl*math.sin(d)+cl*math.cos(d)*math.cos(ha))
    az=math.atan2(-math.cos(d)*math.sin(ha),math.sin(d)*cl-math.cos(d)*sl*math.cos(ha))
    da=az-r(AZ0); c=s0*math.sin(alt)+c0*math.cos(alt)*math.cos(da)
    if c<0: continue
    q=2*k/(1+c); x=W/2+q*math.cos(alt)*math.sin(da); y=H/2-q*(c0*math.sin(alt)-s0*math.cos(alt)*math.cos(da))
    if not(0<=x<=W and 0<=y<=H): continue
    # the atmosphere dims stars near the horizon
    fade=max(0,min(1,(math.degrees(alt)-15)/14)); rad=max(.8,4*10**(-.125*m)); op=min(1,10**(-.065*max(0,m-2)))*fade
    if op<.04: continue
    g.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rad:.1f}" fill="{rgb(float(s["ci"] or .6))}" opacity="{op:.2f}"/>'.replace('0.','.'))
open(out,'w',encoding='utf8').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMin slice"><!-- Stars: HYG Database v4 by David Nash (astronexus.com), CC BY-SA 4.0. This file is shared under the same licence. View: Samsun, {T:%Y-%m-%d %H:%M} UTC. -->'+''.join(g)+'</svg>')
print(len(g),'stars')
