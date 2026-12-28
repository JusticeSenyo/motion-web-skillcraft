# original score, synthesised: 120 BPM, hits line up with the picture's cuts (0, 3, 6.5 s)
import numpy as np, wave, sys
S=48000;T=10;n=S*T;t=np.arange(n)/S;mix=np.zeros((n,2));rng=np.random.default_rng(4)
def put(x,at,g=1,pan=0):
    i=int(at*S);m=min(len(x),n-i);mix[i:i+m,0]+=x[:m]*g*(1-max(0,pan));mix[i:i+m,1]+=x[:m]*g*(1+min(0,pan))
def kick():
    a=np.arange(int(.42*S))/S;return np.sin(2*np.pi*(48*a+14*(1-np.exp(-a*28))/2.8*1.6))*np.exp(-a*9)*np.minimum(1,a*900)
def tick():
    a=np.arange(int(.06*S))/S;x=rng.standard_normal(len(a));return np.diff(x,prepend=0)*np.exp(-a*90)
def note(f,d):
    a=np.arange(int(d*S))/S;return sum(np.sin(2*np.pi*f*k*a+.6*np.sin(2*np.pi*f*a)*np.exp(-a*6))/k**1.6 for k in(1,2,3))*np.exp(-a*4/d)*np.minimum(1,a*300)
def rise(d):
    a=np.arange(int(d*S))/S;x=np.cumsum(rng.standard_normal(len(a)))*.02;x-=np.convolve(x,np.ones(400)/400,'same');return x*(a/d)**3*6
for b in np.arange(0,8.01,.5):
    if b not in(6.0,): put(kick(),b,.8)
for b in np.arange(.25,8,.25): put(tick(),b,.10 if b%.5 else .05,.4*(-1)**int(b*4))
for i,b in enumerate(np.arange(0,8,.5)): put(note([55,55,65.4,73.4,82.4,55,49,65.4][i%8]*2,.45),b+.25 if i%3==1 else b,.16)
for b in(3,6.5): put(rise(.6),b-.6,.35)
for f,p in((220,-.4),(277.2,.4),(329.6,0),(440,.2)): put(note(f,3.2),6.5,.11,p)
for f in(110,440,554.4): put(note(f,2.2),7.5,.12)
fade=np.clip((T-t)/.8,0,1)[:,None];mix=np.tanh(mix*1.1*fade);mix*=.84/np.abs(mix).max()
w=wave.open(sys.argv[1],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(S);w.writeframes((mix*32767).astype('<i2').tobytes());w.close()
