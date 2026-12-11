"""KOMPLEK RIBUT — sintesis audio deterministik (numpy/scipy) → WAV → OGG. Seed tetap."""
import numpy as np, subprocess, os, wave
from scipy import signal
SR=22050; rng=np.random.default_rng(20261210); OUT='web/assets/audio'; os.makedirs(OUT,exist_ok=True); TMP='/tmp/aud'; os.makedirs(TMP,exist_ok=True)
def t_(d): return np.arange(int(SR*d))/SR
def env(n,a=.003,d=.1,s=0,r=None):
    e=np.ones(n); na=max(1,int(a*SR)); e[:na]=np.linspace(0,1,na)
    k=np.exp(-np.arange(n-na)/(max(.001,d)*SR)); e[na:]=k*(1-s)+s; return e
def noise(d): return rng.standard_normal(int(SR*d))
def bp(x,lo,hi,o=2): return signal.sosfilt(signal.butter(o,[lo,hi],'band',fs=SR,output='sos'),x)
def lp(x,f,o=2): return signal.sosfilt(signal.butter(o,f,'low',fs=SR,output='sos'),x)
def hp(x,f,o=2): return signal.sosfilt(signal.butter(o,f,'high',fs=SR,output='sos'),x)
def sweep(f0,f1,d,shape='sin',exp=True):
    t=t_(d); f=f0*(f1/f0)**(t/d) if exp else f0+(f1-f0)*t/d; ph=2*np.pi*np.cumsum(f)/SR
    return np.sin(ph) if shape=='sin' else signal.square(ph) if shape=='sq' else signal.sawtooth(ph)
def norm(x,g=.9): m=np.max(np.abs(x))+1e-9; return x/m*g
def save(name,x,g=.9):
    x=norm(x,g); w=np.int16(np.clip(x,-1,1)*32767); p=f'{TMP}/{name}.wav'
    with wave.open(p,'wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes(w.tobytes())
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',p,'-c:a','libvorbis','-q:a','3',f'{OUT}/{name}.ogg'],check=True)
def mix(*xs):
    n=max(len(x) for x in xs); o=np.zeros(n)
    for x in xs: o[:len(x)]+=x
    return o
def pad(x,n): return np.pad(x,(0,max(0,n-len(x))))[:n]
S={}
# ── pukulan / tendangan
def hit(d,f,nz,low):
    n=int(SR*d); body=sweep(f*1.6,f*.5,d)*env(n,.001,d*.35); cr=hp(noise(d),1500)*env(n,.0005,.03)*nz; th=lp(noise(d),low)*env(n,.001,d*.5)
    return body*.8+cr+th*.6
S['hit_l']=hit(.12,220,.5,1800); S['hit_m']=hit(.18,160,.7,1400); S['hit_h']=hit(.3,100,.9,900)+sweep(70,35,.3)*env(int(SR*.3),.001,.12)*.8
S['whoosh_l']=bp(noise(.14),700,4200)*env(int(SR*.14),.05,.07); S['whoosh_h']=bp(noise(.22),300,3000)*env(int(SR*.22),.09,.1)
S['block']=mix(hp(noise(.1),2000)*env(int(SR*.1),.0005,.025)*.6,sweep(520,300,.1,'sq')*env(int(SR*.1),.001,.04)*.5)
S['perfect']=mix(S['block'],sweep(1200,2400,.25)*env(int(SR*.25),.002,.1)*.7,sweep(1800,3600,.25)*env(int(SR*.25),.002,.08)*.4)
S['armor']=mix(hit(.15,120,.5,800),sweep(300,200,.15,'sq')*env(int(SR*.15),.001,.07)*.4)
S['clang']=sum(np.sin(2*np.pi*f*t_(.4))*env(int(SR*.4),.0005,.12/(i+1))*(.5/(i+1)) for i,f in enumerate([880,1318,2090,2870]))+hp(noise(.4),3000)*env(int(SR*.4),.0003,.02)*.4
S['counter']=mix(S['clang'],S['perfect']*.6)
S['grab']=mix(lp(noise(.15),900)*env(int(SR*.15),.01,.07),sweep(200,120,.15)*env(int(SR*.15),.002,.08)*.6)
S['throw']=bp(noise(.25),400,2600)*env(int(SR*.25),.15,.1)
S['throw_hit']=mix(hit(.35,90,1,700),sweep(120,40,.4)*env(int(SR*.4),.002,.18))
S['thud']=sweep(120,45,.25)*env(int(SR*.25),.001,.09)+lp(noise(.25),500)*env(int(SR*.25),.001,.05)*.5
S['land']=S['thud']*.5; S['jump']=sweep(250,700,.14,'sq')*env(int(SR*.14),.002,.08)*.35
S['deny']=sweep(220,150,.15,'sq')*env(int(SR*.15),.001,.1)*.5
S['dash']=bp(noise(.3),500,5000)*env(int(SR*.3),.12,.12)
S['slash']=hp(noise(.12),3000)*env(int(SR*.12),.003,.04)+sweep(2400,1200,.12)*env(int(SR*.12),.001,.05)*.3
S['tongue']=mix(sweep(300,1200,.2)*env(int(SR*.2),.01,.08)*.5,bp(noise(.2),800,3000)*env(int(SR*.2),.02,.08)*.5)
S['switch']=mix(sweep(600,1200,.1,'sq')*env(int(SR*.1),.001,.04)*.4,pad(sweep(900,1800,.1,'sq')*env(int(SR*.1),.001,.04)*.4,int(SR*.2)))
S['powerup']=sweep(150,1200,.6,'saw')*env(int(SR*.6),.2,.5)*.4+sweep(300,2400,.6)*env(int(SR*.6),.2,.5)*.3
S['rage']=mix(sweep(60,200,.8,'saw')*env(int(SR*.8),.3,.7)*.6,hit(.5,90,1,800)*.7)
S['taunt']=mix(sweep(80,60,.5,'saw')*env(int(SR*.5),.01,.4)*.8,lp(noise(.5),400)*env(int(SR*.5),.05,.3)*.5)
S['teleport']=mix(sweep(2400,300,.3)*env(int(SR*.3),.001,.18)*.4,sweep(300,2400,.3)*np.concatenate([np.zeros(int(SR*.12)),env(int(SR*.18),.001,.1)])*.4 if False else np.zeros(1),bp(noise(.3),2000,8000)*env(int(SR*.3),.01,.1)*.4)
S['energy']=mix(sweep(200,900,.5,'saw')*env(int(SR*.5),.05,.4)*.4,sweep(400,1800,.5)*env(int(SR*.5),.05,.4)*.3,bp(noise(.5),1000,5000)*env(int(SR*.5),.05,.3)*.2)
S['beam']=pad(np.concatenate([sweep(100,500,.4,'saw'),sweep(500,520,1.1,'saw')]),int(SR*1.5))*env(int(SR*1.5),.1,1.2,.5)*.5+bp(noise(1.5),500,4000)*.12
S['whistle']=pad(sum(np.sin(2*np.pi*(2900+60*np.sin(2*np.pi*28*t_(.5)))*t_(.5)*(1+k)/(1))*.3/(1+k*2) for k in range(2)),int(SR*.5))*env(int(SR*.5),.01,.4)
S['scream']=mix(bp(noise(.6),800,3500)*env(int(SR*.6),.03,.35)*.5,sweep(500,900,.6,'saw')*env(int(SR*.6),.02,.4)*.4)
S['spray']=hp(noise(.5),2500)*env(int(SR*.5),.03,.3)*.5
S['splash']=mix(lp(noise(.35),2500)*env(int(SR*.35),.005,.15),bp(noise(.35),1000,6000)*env(int(SR*.35),.02,.1)*.5)
S['slip']=mix(sweep(900,300,.35)*env(int(SR*.35),.005,.2)*.5,sweep(400,1200,.3,'sq')*env(int(SR*.3),.01,.1)*.25)
S['trap']=mix(hit(.2,200,.5,1000),sweep(600,200,.2,'sq')*env(int(SR*.2),.001,.1)*.4)
S['cough']=bp(noise(.2),300,1500)*env(int(SR*.2),.02,.08)*np.abs(np.sin(2*np.pi*18*t_(.2)))
S['wind']=bp(noise(.9),200,1500)*env(int(SR*.9),.3,.5)*.6
S['engine']=pad((signal.sawtooth(2*np.pi*np.cumsum(60+8*np.sin(2*np.pi*9*t_(1)))/SR)+bp(noise(1),100,900)*.6)*env(int(SR*1),.05,.8,.3),int(SR*1))*.6
S['zone']=mix(sweep(300,900,.3,'sq')*env(int(SR*.3),.01,.15)*.3,hit(.2,150,.4,900)*.5)
S['barrier']=mix(hit(.2,130,.7,900),S['clang']*.4)
S['break']=mix(hp(noise(.4),600)*env(int(SR*.4),.001,.15),hit(.3,120,.8,1000)*.5)
S['stamp']=mix(hit(.2,140,.8,900),sweep(900,300,.1,'sq')*env(int(SR*.1),.001,.04)*.3)
S['boom']=mix(sweep(90,30,.7)*env(int(SR*.7),.001,.3),lp(noise(.7),600)*env(int(SR*.7),.001,.25)*.9)
S['ult_cut']=mix(sweep(100,900,.5,'saw')*env(int(SR*.5),.2,.4)*.5,pad(hit(.4,120,1,900),int(SR*.5))*.8,sweep(1800,3000,.5)*env(int(SR*.5),.3,.3)*.3)
S['ult_grab']=mix(hit(.3,110,1,900),S['clang']*.5)
S['ko']=mix(sweep(300,40,1.2,'saw')*env(int(SR*1.2),.001,.5)*.7,hit(.6,70,1,600)*.8,pad(S['boom'],int(SR*1.2))*.5)
# ── UI
def beep(f,d,sh='sq',g=.4): return sweep(f,f,d,sh)*env(int(SR*d),.002,d*.5)*g
S['ui_move']=beep(660,.05); S['ui_ok']=np.concatenate([beep(660,.06),beep(990,.12)]); S['ui_back']=np.concatenate([beep(520,.06),beep(390,.1)])
S['ui_start']=np.concatenate([beep(f,.09) for f in (392,523,659,784)]+[beep(1046,.3)])
S['ui_select']=mix(beep(880,.12,'sin'),pad(beep(1320,.2,'sin'),int(SR*.3)))
S['bell']=sum(np.sin(2*np.pi*f*t_(1.2))*env(int(SR*1.2),.001,.5/(i+1))*(.6/(i+1)) for i,f in enumerate([660,1320,1980,2640]))
S['count']=beep(520,.15,'sin',.6)
S['win']=np.concatenate([beep(f,.12,'sq',.4) for f in (523,659,784,1046,784,1046)]+[beep(1318,.5,'sq',.4)])
S['lose']=np.concatenate([beep(f,.18,'sq',.4) for f in (392,370,349,330)]+[beep(262,.6,'saw',.4)])

# ── SFX keluarga (kelereng, ketapel, ayam, motor, uang, gosip, sarung, perut, sapu, tawa)
def tick(f,d=.05,g=.5): return sweep(f,f*.7,d)*env(int(SR*d),.0005,d*.4)*g
S['marbles']=np.concatenate([pad(tick(2200+int(rng.integers(0,1200)),.05,.5),int(SR*(.035+rng.random()*.03))) for _ in range(9)])
S['splat']=mix(lp(noise(.3),1800)*env(int(SR*.3),.002,.12)*.9,sweep(300,90,.2)*env(int(SR*.2),.001,.1)*.6,bp(noise(.3),1500,6000)*env(int(SR*.3),.001,.05)*.4)
S['sling']=mix(sweep(250,900,.18,'saw')*env(int(SR*.18),.002,.1)*.35,pad(sweep(900,300,.12)*env(int(SR*.12),.001,.06)*.4,int(SR*.3)))
def cluck(f0,d=.18): return sweep(f0,f0*1.6,d,'saw')*env(int(SR*d),.005,d*.4)*.4+bp(noise(d),900,3000)*env(int(SR*d),.01,d*.4)*.3
S['chicken']=np.concatenate([cluck(520),np.zeros(int(SR*.05)),cluck(600,.14),np.zeros(int(SR*.04)),cluck(560,.2),cluck(700,.25)])
S['motor']=mix((signal.sawtooth(2*np.pi*np.cumsum(np.linspace(55,160,int(SR*1.4))+6*np.sin(2*np.pi*14*t_(1.4)))/SR)+bp(noise(1.4),120,1200)*.7)*env(int(SR*1.4),.05,1.2,.4)*.55,pad(sweep(420,420,.35,'sq')*env(int(SR*.35),.01,.3)*.18,int(SR*1.4)))
S['money']=np.concatenate([pad(mix(hp(noise(.07),4500)*env(int(SR*.07),.002,.03)*.5,tick(3000+int(rng.integers(0,1500)),.04,.3)),int(SR*.12)) for _ in range(10)])
S['gossip']=mix(*[pad(bp(noise(.14),400+k*90,1800+k*150)*env(int(SR*.14),.02,.06)*.7,int(SR*(.1*k+.14))) if False else np.concatenate([np.zeros(int(SR*.11*k)),bp(noise(.14),400+k*90,1800+k*150)*env(int(SR*.14),.02,.06)*.7]) for k in range(6)])
S['whip']=mix(hp(noise(.12),2500)*env(int(SR*.12),.001,.03)*.8,sweep(1800,400,.12)*env(int(SR*.12),.001,.05)*.4,pad(lp(noise(.2),700)*env(int(SR*.2),.001,.05)*.5,int(SR*.12)))
S['belly']=mix(sweep(260,90,.35)*env(int(SR*.35),.002,.18)*.9,sweep(90,50,.35)*env(int(SR*.35),.04,.2)*.8,lp(noise(.3),500)*env(int(SR*.3),.002,.06)*.4)
S['broom']=mix(bp(noise(.22),600,4500)*env(int(SR*.22),.08,.09)*.7,pad(hit(.15,170,.6,900),int(SR*.22))*.6)
for k,v in S.items(): save(k,v,.85)
# ── Suara karakter: sintesis formant (pitch di-shift per karakter saat runtime)
V={'a':(800,1200,2600),'o':(500,900,2500),'e':(550,1900,2600),'i':(300,2300,3000),'u':(320,800,2500)}
def voice(vow,d,f0a,f0b,breath=.15,vib=0):
    n=int(SR*d); t=t_(d); f=np.linspace(f0a,f0b,n)*(1+vib*np.sin(2*np.pi*6*t)); ph=np.cumsum(f)/SR; src=signal.sawtooth(2*np.pi*ph)+rng.standard_normal(n)*breath
    out=np.zeros(n)
    for fr,bwf,g in zip(V[vow],(80,100,120),(1,.6,.3)): out+=bp(src,max(60,fr-bwf),fr+bwf,2)*g
    return out
def shout(vow,d,f0a,f0b,e=(.01,.25)): return voice(vow,d,f0a,f0b,.2)*env(int(SR*d),e[0],d*e[1],.35)
Vx={'v_atk':shout('a',.28,200,150),'v_hit':shout('e',.3,260,150),'v_ko':shout('o',.9,220,70,(.01,.5)),
    'v_ult':np.concatenate([shout('a',.35,150,200),shout('i',.5,230,260,(.01,.4))]),'v_win':np.concatenate([shout('a',.2,170,200),shout('o',.2,200,220),shout('a',.45,220,170,(.01,.5))]),
    'v_guard':shout('u',.22,190,160),'v_intro':np.concatenate([shout('e',.2,180,210),shout('a',.35,210,170)])}
Vx['v_laugh']=np.concatenate([shout('a',.09,380,340)*(1-.12*i) if True else 0 for i in range(1)]+[np.concatenate([np.zeros(int(SR*.03)),shout('a',.09,380+30*i,330,(.005,.3))*(1-.1*i)]) for i in range(6)])
for k,v in Vx.items(): save(k,v,.9)
# ── Musik (loop) — tangga nada hijaz/harmonik minor, kendang dangdut, bass, lead square
def midi(n): return 440*2**((n-69)/12)
def note(f,d,sh='sq',g=.3,a=.005,dec=.15):
    t=t_(d); w=signal.square(2*np.pi*f*t,.4) if sh=='sq' else signal.sawtooth(2*np.pi*f*t) if sh=='saw' else np.sin(2*np.pi*f*t); return w*env(len(t),a,dec,.3)*g
def kendang(kind):
    if kind=='dung': return sweep(180,70,.2)*env(int(SR*.2),.001,.09)*.9+lp(noise(.2),400)*env(int(SR*.2),.001,.03)*.3
    if kind=='tak': return bp(noise(.08),1800,5000)*env(int(SR*.08),.0005,.025)*.7+sweep(500,380,.08)*env(int(SR*.08),.0005,.03)*.3
    if kind=='na': return sweep(320,230,.1)*env(int(SR*.1),.0005,.04)*.6+bp(noise(.1),900,3000)*env(int(SR*.1),.0005,.03)*.3
def song(bpm,bars,root,scale,pat_lead,seed,intens):
    r=np.random.default_rng(seed); spb=60/bpm; step=spb/4; steps=bars*16; total=int(SR*(steps*step+1)); o=np.zeros(total)
    def put(x,i): 
        a=int(SR*i*step); o[a:a+len(x)]+=x[:max(0,total-a)] if a<total else 0
    # dangdut: dung . . tak . na . tak | dung . na tak
    ddp=['dung',None,None,'tak',None,'na',None,'tak','dung',None,'na','tak',None,'na','tak',None]
    for s in range(steps):
        k=ddp[s%16]
        if k: put(kendang(k)*(.9 if k=='dung' else .55),s)
        if intens and s%2==0: put(hp(noise(.03),7000)*env(int(SR*.03),.0003,.01)*.12,s)
    prog=[0,0,3,4] if True else [0]
    for b in range(bars):
        rn=root+[0,-2,-4,-5][b%4]
        for q in range(4):
            put(note(midi(rn-12),spb*.9,'sq',.28,.003,.2),b*16+q*4); 
            if intens and q%2==1: put(note(midi(rn-12+7),spb*.45,'sq',.18),b*16+q*4+2)
        if intens or b%2==0:
            for st in (0,6,10): put(note(midi(rn),step*3,'saw',.07,.005,.2)+note(midi(rn+3),step*3,'saw',.05),b*16+st)
    for s in range(steps):
        d=pat_lead[s%len(pat_lead)]
        if d is None: continue
        deg,ln=d; oct_=12*(deg//len(scale)); n=root+12+scale[deg%len(scale)]+oct_
        put(note(midi(n),step*ln*.95,'sq',.2 if intens else .15,.01,.12)*(1+.15*np.sin(2*np.pi*5*t_(step*ln*.95))),s)
    return o[:int(SR*steps*step)]
HIJAZ=[0,1,4,5,7,8,10]
lead_b=[(4,2),None,(5,1),(4,1),(3,2),None,(2,1),(3,1),(4,2),None,(6,2),(5,2),(4,1),(3,1),(2,2),None, (4,1),(4,1),(5,2),(6,1),(7,2),None,(6,1),(5,1),(4,2),None,(3,1),(2,1),(1,2),None,(0,2),None]
lead_m=[(0,3),None,None,(2,1),(3,2),None,(4,2),None,(3,2),None,(2,2),None,(1,3),None,None,None]
bat=song(150,16,57,HIJAZ,lead_b,3,True); men=song(104,8,53,HIJAZ,lead_m,5,False)
for nm,x in (('bgm_battle',bat),('bgm_menu',men)):
    x=lp(x,9000); n=int(SR*.02); x[-n:]*=np.linspace(1,0,n); save(nm,x,.7)
print('ok',len(os.listdir(OUT)))
