# original score, synthesised: 120 BPM, a loom rather than a drum kit
import numpy as np,wave,sys
S=48000;T=16;n=S*T;t=np.arange(n)/S;mix=np.zeros((n,2));rng=np.random.default_rng(9)
def put(x,at,g=1,pan=0):
    i=int(at*S);m=min(len(x),n-i);mix[i:i+m,0]+=x[:m]*g*(1-max(0,pan));mix[i:i+m,1]+=x[:m]*g*(1+min(0,pan))
A=lambda d:np.arange(int(d*S))/S
def wood(f=420,d=.12):a=A(d);return (np.sin(2*np.pi*f*a)+.6*np.sin(2*np.pi*f*2.76*a)+.25*rng.standard_normal(len(a))*np.exp(-a*200))*np.exp(-a*45)*np.minimum(1,a*2000)
def drum(f=62,d=.5):a=A(d);return np.sin(2*np.pi*(f*a+4*(1-np.exp(-a*30))))*np.exp(-a*8)*np.minimum(1,a*900)
def pluck(f,d=.9):a=A(d);return sum(np.sin(2*np.pi*f*k*a)*np.exp(-a*(3+2.4*k))/k for k in(1,2,3,4))*np.minimum(1,a*600)
def whoosh(d):a=A(d);x=rng.standard_normal(len(a));k=np.ones(60)/60;x=np.convolve(x,k,'same');return x*np.sin(np.pi*(a/d)**2)**2*3
for b in np.arange(0,12.5,1):put(drum(),b,.7)
for i,b in enumerate(np.arange(.5,12.5,.5)):put(wood(380 if i%2 else 510),b,.22,.3*(-1)**i)
for i in range(24):put(wood(500+i*22,.07),2.08+i*.055,.28,(i-12)/16)             # one knock for every strip counted
for i in range(11):put(wood(300,.09),4.75+i*.25,.42,.7*(-1)**i);put(whoosh(.2),4.75+i*.25,.16,-.7*(-1)**i)
line=[196,220,261.6,293.7,261.6,220,196,174.6]
for i,b in enumerate(np.arange(0,12.5,.5)):put(pluck(line[i%8]*(1 if i%4 else .5)),b,.2,.2)
for a,d in((1.7,.4),(4.25,.5),(7.35,.4),(10.3,.45),(12.45,.6)):put(whoosh(d),a,.5)
put(drum(48,.9),8.75,1.3);put(wood(240,.2),8.75,.9)
for f,p in((196,-.3),(246.9,.3),(293.7,0),(392,.2)):put(pluck(f,3),13,.3,p)
put(drum(48,.9),13,1);put(pluck(587.3,2),13.9,.16)
for b,f in((14.5,392),(14.75,293.7),(15,246.9)):put(pluck(f,1.2),b,.2,.2);put(wood(420),b,.12)
fade=np.clip((T-t)/1,0,1)[:,None];mix=np.tanh(mix*1.25*fade);mix*=.84/np.abs(mix).max()
w=wave.open(sys.argv[1],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(S);w.writeframes((mix*32767).astype('<i2').tobytes());w.close()
