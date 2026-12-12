(()=>{
const $=i=>document.getElementById(i),rnd=Math.random,PI=Math.PI;
if(!window.THREE){$('ld').innerHTML='<p>The 3D engine could not load. Check your connection and reload.</p>';return}
let S={best:0,coins:0,hero:0,mus:1,sfx:1,tb:1,vol:.7};
try{Object.assign(S,JSON.parse(localStorage.getItem('crsh')||'{}'))}catch(e){}
const sv=()=>{try{localStorage.setItem('crsh',JSON.stringify(S))}catch(e){}},show=(...a)=>document.querySelectorAll('.s').forEach(e=>e.classList.toggle('on',a.includes(e.id)));
/* audio */
let AC,AM,AF,mt,mi=0;
const vol=()=>{if(AC){AM.gain.value=S.mus?S.vol*.4:0;AF.gain.value=S.sfx?S.vol:0}},
tn=(f,d,ty,v,sl,o,t0)=>{if(!AC)return;const t=AC.currentTime+(t0||0),a=AC.createOscillator(),g=AC.createGain();a.type=ty||'square';a.frequency.setValueAtTime(f,t);sl&&a.frequency.exponentialRampToValueAtTime(Math.max(40,f*sl),t+d);g.gain.setValueAtTime(v||.15,t);g.gain.exponentialRampToValueAtTime(.001,t+d);a.connect(g);g.connect(o||AF);a.start(t);a.stop(t+d+.05)},
au=()=>{if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)();AM=AC.createGain();AF=AC.createGain();AM.connect(AC.destination);AF.connect(AC.destination);vol();const B=[110,110,131,98],A=[440,523,659,784,659,523,587,494];mt=setInterval(()=>{if(!S.mus||document.hidden)return;const i=mi++;if(i%4==0)tn(B[(i>>2)%4],.5,'triangle',.5,1,AM);tn(A[i%8]*(i%32>15?1.25:1),.14,'square',.1,1,AM)},180)}catch(e){}}AC&&AC.state=='suspended'&&AC.resume()},
X={jump:()=>tn(320,.25,'square',.14,2),coin:()=>{tn(990,.08,'square',.1);tn(1320,.2,'square',.1,1,0,.07)},hit:()=>{tn(180,.6,'sawtooth',.3,.2);tn(70,.7,'square',.3,.5)},pw:()=>[523,659,784,1047].forEach((f,i)=>tn(f,.16,'triangle',.2,1,0,i*.07)),ui:()=>tn(700,.07,'triangle',.15),st:()=>tn(110+rnd()*30,.05,'triangle',.07),sw:()=>tn(500,.12,'sine',.08,1.8),sl:()=>tn(520,.3,'sawtooth',.06,.4)};
/* scene */
const R=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'}),SC=new THREE.Scene(),CAM=new THREE.PerspectiveCamera(58,1,.1,280);
document.body.prepend(R.domElement);
SC.background=new THREE.Color(0x7fd3ff);SC.fog=new THREE.Fog(0x7fd3ff,45,175);
const HL=new THREE.HemisphereLight(0xffffff,0x556677,1),DL=new THREE.DirectionalLight(0xfff0d0,.9);DL.position.set(-6,14,8);SC.add(HL,DL);
const rs=()=>{const w=document.body.clientWidth,h=document.body.clientHeight;R.setPixelRatio(Math.min(devicePixelRatio,1.75));R.setSize(w,h,false);CAM.aspect=w/h;CAM.updateProjectionMatrix()};
addEventListener('resize',rs);addEventListener('orientationchange',()=>setTimeout(rs,200));rs();
const BG=new THREE.BoxGeometry(1,1,1),CY=new THREE.CylinderGeometry(.5,.5,.06,20),CO=new THREE.ConeGeometry(.5,1,10),OC=new THREE.OctahedronGeometry(.55),CG=new THREE.CylinderGeometry(.38,.38,.1,14).rotateX(PI/2),MC={};
const M=(c,e)=>MC[c+'|'+e]||(MC[c+'|'+e]=new THREE.MeshLambertMaterial(e?{color:c,emissive:c,emissiveIntensity:e}:{color:c}));
const bx=(p,w,h,l,c,x,y,z,e)=>{const m=new THREE.Mesh(BG,c.isMaterial?c:M(c,e));m.scale.set(w,h,l);m.position.set(x||0,y||0,z||0);p&&p.add(m);return m};
/* heroes */
const HE=[
{n:'Thunder Hero',c:[0x1e4fd8,0xc0c8d8,0xffd9a8],d:'Storm warrior who swings a mighty hammer.',a:'Static Charge: nearby coins fly to you.',mag:4.5},
{n:'Iron Hero',c:[0xc4161c,0xf2c200,0xf2c200],d:'Futuristic armored genius.',a:'Armor Plating: every run starts with a shield.',sh:6},
{n:'Green Titan',c:[0x3fae2a,0x6a2a9a,0x3fae2a],d:'Enormous strength and an even bigger temper.',a:'Smash: crush cones, barriers and blocks.',smash:1,big:1},
{n:'Shield Hero',c:[0x1c4ea8,0xc8102e,0xffd9a8],d:'Brave soldier with a round shield.',a:'Guardian: survive one crash per run.',life:1},
{n:'Web Hero',c:[0xd01c1c,0x1c3fa8,0xd01c1c],d:'Agile wall-crawler with spider sense.',a:'Web Jump: double jump in mid-air.',dj:1},
{n:'Mystic Hero',c:[0x5a2aa8,0x2a1a6a,0xffd9a8],d:'Magic master with a glowing orb.',a:'Arcane Power: power-ups last 50% longer.',pwm:1.5},
{n:'Panther Hero',c:[0x1b1b26,0x34344a,0x1b1b26],d:'Silent stealth guardian of the night.',a:'Shadow Step: super-fast lane changes.',ls:24},
{n:'Speed Hero',c:[0xe01c24,0xffd21f,0xe01c24],d:'The fastest hero alive.',a:'Super Speed: faster start and +25% score.',sp:1.12,sc:1.25}];
function mk(h,i){const g=new THREE.Group(),b=new THREE.Group(),s=h.big?1.3:1,[c,a,k]=h.c;g.add(b);
const lm=(x,y,w,hh,col)=>{const p=new THREE.Group();p.position.set(x,y,0);bx(p,w,hh,w,col,0,-hh/2+.05,0);b.add(p);return p};
bx(b,.8*s,.9,.45*s,c,0,1.15,0);bx(b,.84*s,.14,.5*s,a,0,.72,0);bx(b,.55,.55,.55,k,0,1.85,0);
const L=lm(-.22*s,.75,.3*s,.8,a),Rr=lm(.22*s,.75,.3*s,.8,a),A=lm(-.55*s,1.55,.27*s,.75,c),B=lm(.55*s,1.55,.27*s,.75,c);g.u={b,L,R:Rr,A,B};
const ey=(x,col,w)=>bx(b,w||.13,.1,.04,col,x,1.9,-.29,1.6),ch=(w,hh,col,e)=>bx(b,w,hh,.05,col,0,1.4,-.25,e);
switch(i){
case 0:bx(b,.6,.18,.6,0xffe14a,0,2.17,0);bx(b,.9,1.3,.06,0xd01c1c,0,1.2,.3);bx(B,.1,.9,.1,0x6b4a2a,0,-.7,-.25);bx(B,.5,.32,.32,0x9aa5b8,0,-1.15,-.25);ey(-.13,0xfff7a0);ey(.13,0xfff7a0);ch(.3,.3,0xffe14a,1);break;
case 1:bx(b,.42,.34,.06,0xdfe6ee,0,1.85,-.29);ey(-.11,0x7df9ff,.12);ey(.11,0x7df9ff,.12);ch(.24,.24,0x7df9ff,1.8);bx(A,.16,.1,.16,0x7df9ff,0,-.8,0,1.8);bx(B,.16,.1,.16,0x7df9ff,0,-.8,0,1.8);break;
case 2:bx(b,.6,.16,.6,0x14301a,0,2.17,0);bx(b,.42,.07,.04,0x111111,0,1.98,-.29);ey(-.12,0xffffff,.1);ey(.12,0xffffff,.1);break;
case 3:bx(b,.6,.3,.6,0x1c4ea8,0,2.1,0);ch(.3,.3,0xffffff);{const m=new THREE.Mesh(CY,M(0xc8102e)),n=new THREE.Mesh(CY,M(0xffffff));m.rotation.x=n.rotation.x=PI/2;m.scale.set(1.2,1,1.2);n.scale.set(.5,1,.5);m.position.set(-.1,-.55,-.28);n.position.set(-.1,-.55,-.32);A.add(m,n)}ey(-.13,0xffffff);ey(.13,0xffffff);break;
case 4:ey(-.14,0xffffff,.2);ey(.14,0xffffff,.2);bx(b,.2,.32,.05,0x111111,0,1.4,-.25);bx(b,.5,.06,.5,0x1c3fa8,0,2.0,0);break;
case 5:bx(b,1,1.5,.06,0xd01c4a,0,1.1,.3);bx(b,1.05,.35,.55,0xd01c4a,0,1.68,0);bx(B,.3,.3,.3,0x7df9ff,0,-.95,-.15,1.8);ey(-.13,0x7df9ff);ey(.13,0x7df9ff);bx(b,.6,.14,.6,0x2a1a6a,0,2.15,0);break;
case 6:[-.2,.2].forEach(x=>{const e=new THREE.Mesh(CO,M(0x1b1b26));e.scale.set(.28,.36,.28);e.position.set(x,2.3,0);b.add(e)});ey(-.13,0xffffff);ey(.13,0xffffff);ch(.12,.6,0x8a4dff,1.4);bx(A,.05,.24,.05,0xdddddd,0,-.9,-.1);bx(B,.05,.24,.05,0xdddddd,0,-.9,-.1);break;
case 7:bx(b,.1,.24,.3,a,-.33,2,0);bx(b,.1,.24,.3,a,.33,2,0);bx(b,.5,.14,.05,0x27d8ff,0,1.9,-.29,1.6);ch(.18,.36,a,.8);bx(L,.34,.2,.34,a,0,-.7,0,.7);bx(Rr,.34,.2,.34,a,0,-.7,0,.7)}
return g}
function an(g,m,t){const u=g.u,s=Math.sin(t*13),q=Math.sin(t*2.4);let y=0,tl=0,l=0,r=0,a=0,b=0,z=0;
if(m=='run'){l=s*.95;r=-l;a=-s*.9;b=s*.9;y=Math.abs(s)*.12;tl=-.14}
else if(m=='jump'){l=.7;r=-.5;a=b=2.7;tl=-.06}
else if(m=='slide'){tl=1.2;l=r=.1;a=b=.3;z=-.85}
else{y=q*.03;a=q*.08;b=-a}
u.b.position.set(0,y,z);u.b.rotation.x=tl;u.L.rotation.x=l;u.R.rotation.x=r;u.A.rotation.x=a;u.B.rotation.x=b}
/* city */
const mkT=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t};
const rt=mkT(64,64,g=>{g.fillStyle='#2c313d';g.fillRect(0,0,64,64);g.fillStyle='#ffd23f';g.fillRect(1,0,2,64);g.fillRect(61,0,2,64);g.fillStyle='#e8ecff';g.fillRect(21,0,2,32);g.fillRect(42,0,2,32)});rt.repeat.set(1,4);
const wt=mkT(64,128,g=>{g.fillStyle='#5a6482';g.fillRect(0,0,64,128);for(let y=6;y<124;y+=14)for(let x=6;x<60;x+=14){g.fillStyle=rnd()<.6?'#ffe08a':'#1d2440';g.fillRect(x,y,8,9)}});
const BM=[0xffffff,0xffd0e8,0xd0f0ff,0xe8ffd0].map(c=>new THREE.MeshLambertMaterial({color:c,map:wt,emissive:0xffffff,emissiveMap:wt,emissiveIntensity:0}));
const BT=[14,24,36].map(h=>{const g=new THREE.BoxGeometry(8,h,8),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setY(i,u.getY(i)*h/16);return g});
const RG=new THREE.PlaneGeometry(8,40).rotateX(-PI/2),RM=new THREE.MeshLambertMaterial({map:rt});
const LH=new THREE.MeshLambertMaterial({color:0xfff2a0,emissive:0xfff2a0,emissiveIntensity:.2}),NEO=new THREE.MeshBasicMaterial({color:0xff3d8b}),BEA=new THREE.MeshBasicMaterial({color:0xff3030});
function rg(g){g.u.bl.forEach(m=>{const k=rnd()*3|0,h=[14,24,36][k];m.geometry=BT[k];m.material=BM[rnd()*4|0];m.position.y=h/2;m.u.bc.position.y=h/2+.5});g.u.br.visible=rnd()<.35}
const CH=[],NC=6,CL=40;
for(let i=0;i<NC;i++){const g=new THREE.Group();g.position.z=40-i*CL;g.add(new THREE.Mesh(RG,RM));g.u={bl:[]};
[-1,1].forEach(d=>{bx(g,2.6,.3,CL,0x7b8296,d*5.3,.15,0);const z=d*9;bx(g,.15,5,.15,0x3a4052,d*4.4,2.5,z);bx(g,1,.12,.2,0x3a4052,d*3.9,5,z);bx(g,.45,.14,.35,LH,d*3.4,4.92,z);
[[11,-10],[11,10],[19.6,0]].forEach(([x,zz])=>{const m=new THREE.Mesh(BT[0],BM[0]);m.position.set(d*x,0,zz);m.u={bc:bx(m,.9,.9,.9,BEA,0,0,0)};g.add(m);g.u.bl.push(m)})});
bx(g,.12,3,.12,0x555566,6.6,1.5,-13);bx(g,1.9,1,.1,0x1b8a4b,6.6,3.3,-13);bx(g,1.5,.14,.12,0xffffff,6.6,3.3,-13);
bx(g,.12,3,.12,0x555566,-6.6,1.5,15);bx(g,1.9,1,.1,0x1b5ea8,-6.6,3.3,15);bx(g,1.5,.14,.12,0xffffff,-6.6,3.3,15);
const br=new THREE.Group();bx(br,1,9,1.4,0x59627a,-6.3,4.5,0);bx(br,1,9,1.4,0x59627a,6.3,4.5,0);bx(br,14,1.2,2.4,0x59627a,0,9,0);bx(br,13,.2,2.5,NEO,0,8.3,0);g.add(br);g.u.br=br;rg(g);SC.add(g);CH.push(g)}
const stp=new Float32Array(480);for(let i=0;i<160;i++)stp.set([(rnd()-.5)*300,25+rnd()*90,-172],i*3);
const stg=new THREE.BufferGeometry();stg.setAttribute('position',new THREE.BufferAttribute(stp,3));
const STR=new THREE.Points(stg,new THREE.PointsMaterial({size:1.6,fog:false,transparent:true,opacity:0}));SC.add(STR);
const dC=new THREE.Color(0x7fd3ff),nC=new THREE.Color(0x0b0e30);let T=0;
function dn(){const x=(1-Math.cos(T*.045))/2,n=x*x*(3-2*x);SC.background.lerpColors(dC,nC,n);SC.fog.color.copy(SC.background);HL.intensity=1.05-.6*n;DL.intensity=.9-.65*n;BM.forEach(m=>{m.emissiveIntensity=n*1.1});LH.emissiveIntensity=.2+n*1.6;STR.material.opacity=n}
/* player + effects */
const PL=new THREE.Group();SC.add(PL);let H3;
const SH=new THREE.Mesh(new THREE.CircleGeometry(.6,16).rotateX(-PI/2),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.4,depthWrite:false}));SC.add(SH);
const AU=new THREE.Mesh(new THREE.SphereGeometry(1.5,16,12),new THREE.MeshBasicMaterial({color:0x2fd6ff,transparent:true,opacity:.28,depthWrite:false}));AU.visible=false;SC.add(AU);
const RN=new THREE.Mesh(new THREE.TorusGeometry(1.1,.07,6,24),new THREE.MeshBasicMaterial({color:0xff3b3b}));RN.visible=false;SC.add(RN);
const sh=i=>{H3&&PL.remove(H3);H3=mk(HE[i],i);PL.add(H3)};
const NP=150,PP=new Float32Array(NP*3).fill(-99),PC=new Float32Array(NP*3),PV=new Float32Array(NP*3),PLf=new Float32Array(NP);let pi=0;
const PG=new THREE.BufferGeometry();PG.setAttribute('position',new THREE.BufferAttribute(PP,3));PG.setAttribute('color',new THREE.BufferAttribute(PC,3));
const PT=new THREE.Points(PG,new THREE.PointsMaterial({size:.4,vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));PT.frustumCulled=false;SC.add(PT);
function burst(x,y,z,c,n){const C=new THREE.Color(c);for(let k=0;k<n;k++){const i=pi++%NP;PP[i*3]=x;PP[i*3+1]=y;PP[i*3+2]=z;PV[i*3]=(rnd()-.5)*7;PV[i*3+1]=rnd()*6;PV[i*3+2]=(rnd()-.5)*7;PC[i*3]=C.r;PC[i*3+1]=C.g;PC[i*3+2]=C.b;PLf[i]=.6}PG.attributes.color.needsUpdate=true}
function upP(dt,dz){for(let i=0;i<NP;i++)if(PLf[i]>0){PLf[i]-=dt;PP[i*3]+=PV[i*3]*dt;PP[i*3+1]+=PV[i*3+1]*dt;PP[i*3+2]+=PV[i*3+2]*dt+dz;PV[i*3+1]-=14*dt;if(PLf[i]<=0)PP[i*3+1]=-99}PG.attributes.position.needsUpdate=true}
/* gameplay */
const ob=[],cn=[],pu=[],LW=2.4,COL=[0xe53935,0x1e88e5,0x43a047,0xfdd835,0x8e24aa,0xff7043],CM=M(0xffc21a,.7);
const PD={magnet:[0xff3b3b,'🧲 Magnet',9],shield:[0x2fd6ff,'🛡 Shield',12],boost:[0xffa21a,'⚡ Boost',5],dbl:[0xffe14a,'2× Coins',10],inv:[0xc86bff,'⭐ Invincible',6]},PK=Object.keys(PD);
let mode='load',G={};
const clr=a=>{a.forEach(o=>SC.remove(o));a.length=0},
toast=s=>{const e=$('ts');e.textContent=s;e.classList.remove('on');void e.offsetWidth;e.classList.add('on')},
tbv=()=>$('tb').classList.toggle('on',!!S.tb&&(mode=='play'||mode=='pause')),
bk=(o,i)=>{burst(o.position.x,1,o.position.z,0xffb347,16);SC.remove(o);ob.splice(i,1)};
function reset(){const H=HE[S.hero];clr(ob);clr(cn);clr(pu);G={x:0,y:0,vy:0,ln:0,sl:0,dj:H.dj||0,sp:14*(H.sp||1),d:0,sc:0,co:0,pw:{magnet:0,shield:H.sh||0,boost:0,dbl:0,inv:0},life:H.life||0,nx:12,ft:0,shk:0,st:0,ot:0,ht:0,fd:0};H3.rotation.x=0}
function coin(x,y,z){const m=new THREE.Mesh(CG,CM);m.position.set(x,y,z);SC.add(m);cn.push(m)}
const line=(x,z)=>{const n=4+(rnd()*3|0);for(let i=0;i<n;i++)coin(x,.9,z-i*1.7)},arc=(x,z)=>{for(let i=0;i<5;i++)coin(x,.9+1.9*Math.sin(PI*i/4),z+3-i*1.5)};
function pup(x,z){const k=PK[rnd()*5|0],m=new THREE.Mesh(OC,M(PD[k][0],1.2));m.position.set(x,1.3,z);m.u={k};SC.add(m);pu.push(m)}
const car=(g,c,mv)=>{const l=mv?0xfff5a0:0xff2020;bx(g,1.8,.7,3.6,c,0,.55,0);bx(g,1.5,.55,1.8,0xa8dcff,0,1.15,.2,.2);bx(g,.4,.2,.1,l,-.6,.6,1.8,1.5);bx(g,.4,.2,.1,l,.6,.6,1.8,1.5);bx(g,2,.3,3.2,0x111111,0,.15,0)};
function obs(t,l,z){const g=new THREE.Group(),c=COL[rnd()*6|0];let u;g.position.set(l*LW,0,z);
switch(t){
case 'car':car(g,c);u={w:1.9,l:3.6,y0:0,y1:1.5};break;
case 'mv':car(g,c,1);u={w:1.9,l:3.6,y0:0,y1:1.5,mv:9};break;
case 'bus':bx(g,2.2,2.4,8,c,0,1.5,0);bx(g,2.25,.7,7.2,0xa8dcff,0,2.2,0,.2);bx(g,2.3,.3,7.8,0x111111,0,.25,0);u={w:2.3,l:8,y0:0,y1:3.2};break;
case 'bar':bx(g,2.2,.45,.35,0xff6a00,0,.75,0);bx(g,2.22,.14,.38,0xffffff,0,.75,0);bx(g,.15,.7,.15,0x444444,-.9,.35,0);bx(g,.15,.7,.15,0x444444,.9,.35,0);u={w:2.3,l:.6,y0:0,y1:1.05,sm:1};break;
case 'cone':{const m=new THREE.Mesh(CO,M(0xff6a00));m.scale.set(.8,1,.8);m.position.y=.5;g.add(m);bx(g,.5,.15,.5,0xffffff,0,.55,0);bx(g,1,.08,1,0x333333,0,.04,0);u={w:1,l:1,y0:0,y1:1,sm:1}}break;
case 'blk':bx(g,1.9,1.5,1.9,0xf0b400,0,.75,0);bx(g,1.95,.3,1.95,0x222222,0,.9,0);u={w:2,l:2,y0:0,y1:1.55,sm:1};break;
case 'gap':bx(g,2.3,.1,6,0x03040a,0,.03,0);bx(g,2.3,.25,.3,0xff6a00,0,.15,-3.1,.6);bx(g,2.3,.25,.3,0xff6a00,0,.15,3.1,.6);u={w:2.3,l:6,y0:-9,y1:.12};break;
default:bx(g,.2,4,.2,0x666a7a,-1,2,0);bx(g,.2,4,.2,0x666a7a,1,2,0);bx(g,2.4,.8,.3,0xff2d55,0,2,0,.7);u={w:2.4,l:.6,y0:1.3,y1:4}}
g.u=u;SC.add(g);ob.push(g)}
function row(z){const d=Math.min(1,G.d/2000),fr=(rnd()*3|0)-1;
for(let l=-1;l<=1;l++){const x=l*LW;if(l==fr){rnd()<.7&&line(x,z);continue}
if(rnd()<.55+.3*d){const r=rnd();let t=r<.2?'car':r<.32?'bus':r<.46?'bar':r<.56?'cone':r<.66?'blk':r<.76?'gap':r<.88?'ovr':'mv';
if(G.d<400&&(t=='mv'||t=='gap'))t='car';
obs(t,l,z);if(t=='bar'||t=='gap')arc(x,z)}}
rnd()<.1&&pup(fr*LW,z)}
function mv(d){if(mode!='play')return;const n=Math.max(-1,Math.min(1,G.ln+d));if(n!=G.ln){G.ln=n;X.sw()}}
function jp(){if(mode!='play')return;if(G.y<.05&&G.vy<=0){G.vy=17;G.sl=0;X.jump();burst(G.x,.2,0,0xffffff,8)}else if(G.dj>0){G.dj--;G.vy=15;X.jump();burst(G.x,G.y,0,0x7df9ff,10)}}
function sd(){if(mode!='play')return;if(G.y>.05)G.vy=-24;if(G.sl<=0)X.sl();G.sl=.8}
function die(){mode='over';G.ot=.9;G.shk=.7;X.hit();burst(G.x,1,0,0xff5533,30);tbv()}
function fin(){const sc=Math.floor(G.sc),nb=sc>S.best,rw=Math.floor(G.d/100);S.coins+=G.co+rw;if(nb)S.best=sc;sv();$('gi').innerHTML=`Score <b>${sc}</b>${nb?' 🏆 New best!':''}<br>Distance <b>${Math.floor(G.d)} m</b><br>Coins collected <b>${G.co}</b> (+${rw} distance reward)<br>Best score <b>${S.best}</b><br>Total coins <b>${S.coins}</b>`;show('go')}
function upd(dt,dz){const H=HE[S.hero],p=G.pw,pl=mode=='play';
if(mode=='over'){G.sp*=Math.max(0,1-dt*3);H3.rotation.x=Math.min(1.4,H3.rotation.x+dt*5);if((G.ot-=dt)<=0&&!G.fd){G.fd=1;fin()}}
if(pl){for(const k in p)p[k]=Math.max(0,p[k]-dt);
const tg=(14+Math.min(16,G.d/90))*(H.sp||1)*(p.boost>0?1.55:1);G.sp+=(tg-G.sp)*Math.min(1,dt*2);
G.d+=G.sp*dt;G.sc+=G.sp*dt*(H.sc||1);G.ft+=dt*G.sp/14;
G.x+=(G.ln*LW-G.x)*Math.min(1,dt*(H.ls||12));
if(G.y>0||G.vy>0){G.vy-=50*dt;G.y+=G.vy*dt;if(G.y<=0){G.y=0;G.vy=0;G.dj=H.dj||0;burst(G.x,.1,0,0xffffff,5)}}
if(G.sl>0)G.sl-=dt;
if(G.y==0&&G.sl<=0&&(G.st-=dt)<=0){G.st=4.2/G.sp;X.st()}
if((G.nx-=dz)<=0){row(-150);G.nx=12+G.sp*.55}
if(p.boost>0&&rnd()<.6)burst(G.x,.6,1,0xffa21a,1);if(p.dbl>0&&rnd()<.12)burst(G.x,2.2,0,0xffe14a,1)}
G.shk=Math.max(0,G.shk-dt);
const ph=G.sl>0?.8:1.8,inv=p.inv>0||p.boost>0;
for(let i=ob.length-1;i>=0;i--){const o=ob[i],u=o.u;o.position.z+=dz+(pl?(u.mv||0)*dt:0);
if(o.position.z>12){SC.remove(o);ob.splice(i,1);continue}
if(pl&&Math.abs(o.position.z)<u.l/2+.35&&Math.abs(o.position.x-G.x)<u.w/2+.3&&G.y<u.y1&&G.y+ph>u.y0){
if(inv||(H.smash&&u.sm)){bk(o,i);G.sc+=20}
else if(p.shield>0){p.shield=0;bk(o,i);X.pw();G.shk=.3}
else if(G.life>0){G.life--;bk(o,i);X.hit();G.shk=.4}
else{die();return}}}
const mg=p.magnet>0?9:(H.mag||0);
for(let i=cn.length-1;i>=0;i--){const c=cn[i];c.position.z+=dz;c.rotation.y+=dt*5;
if(pl&&mg){const dx=G.x-c.position.x,dy=G.y+.9-c.position.y,dd=c.position.z;if(Math.hypot(dx,dy,dd)<mg){const k=Math.min(1,dt*10);c.position.x+=dx*k;c.position.y+=dy*k;c.position.z-=dd*k*.6}}
if(pl&&Math.abs(c.position.z)<.9&&Math.abs(c.position.x-G.x)<.9&&Math.abs(c.position.y-G.y-.9)<1.3){const m=p.dbl>0?2:1;G.co+=m;G.sc+=10*m;X.coin();burst(c.position.x,c.position.y,0,0xffd23f,4);SC.remove(c);cn.splice(i,1);continue}
if(c.position.z>12){SC.remove(c);cn.splice(i,1)}}
for(let i=pu.length-1;i>=0;i--){const o=pu[i];o.position.z+=dz;o.rotation.y+=dt*3;o.position.y=1.3+Math.sin(T*4)*.2;
if(pl&&Math.abs(o.position.z)<1.1&&Math.abs(o.position.x-G.x)<1.2&&G.y<2.4){const k=o.u.k;p[k]=PD[k][2]*(H.pwm||1);toast(PD[k][1]);X.pw();burst(G.x,1.2,0,PD[k][0],18);SC.remove(o);pu.splice(i,1)}
else if(o.position.z>12){SC.remove(o);pu.splice(i,1)}}
if(pl&&(G.ht-=dt)<=0){G.ht=.1;$('sc').textContent=Math.floor(G.sc);$('di').textContent=Math.floor(G.d)+'m';$('cn').textContent=G.co;$('sp').textContent=Math.round(G.sp*3.6);
const a=Object.keys(p).filter(k=>p[k]>0).map(k=>PD[k][1]+' '+Math.ceil(p[k])+'s'),e=$('pw');e.style.visibility=a.length?'visible':'hidden';e.textContent=a.join('  ')}}
/* camera + visuals */
const TP=new THREE.Vector3(),TL=new THREE.Vector3(),LK=new THREE.Vector3(0,1.3,0);CAM.position.set(0,2.1,5.5);let lp='';
function vis(dt){const pl=mode=='play'||mode=='over',pt=CAM.aspect<.8,p=G.pw;let fv=pt?74:58;
if(pl){PL.position.set(G.x,G.y,0);PL.rotation.y=0;an(H3,mode=='over'?'idle':G.y>.05?'jump':G.sl>0?'slide':'run',G.ft);
TP.set(G.x*.55,(pt?6.3:4.9)+G.y*.2,pt?11.5:8.6);TL.set(G.x*.45,1.4+G.y*.2,-8);fv+=Math.min(12,(G.sp-14)*.5)+(p.boost>0?10:0)}
else if(mode=='select'){const m=['idle','run','jump','slide'][(T/1.6|0)%4];an(H3,m,T);PL.position.set(0,m=='jump'?Math.sin((T%1.6)/1.6*PI)*1.3:0,0);PL.rotation.y=T*.9;TP.set(0,1.7,5.2);TL.set(0,.5,0);if(m!=lp){lp=m;$('hm').textContent='Animation: '+m}}
else{const a=Math.sin(T*.35)*.8;an(H3,'run',T);PL.position.set(0,0,0);PL.rotation.y=PI+Math.sin(T*.5)*.3;TP.set(Math.sin(a)*5.2,2.1,Math.cos(a)*5.2);TL.set(0,1.3,0)}
const k=1-Math.exp(-dt*(pl?6:3));CAM.position.lerp(TP,k);LK.lerp(TL,k);CAM.fov+=(fv-CAM.fov)*k;CAM.updateProjectionMatrix();
const s=G.shk*1.5;CAM.lookAt(LK.x+(rnd()-.5)*s,LK.y+(rnd()-.5)*s,LK.z);
SH.position.set(PL.position.x,.04,PL.position.z);SH.scale.setScalar(Math.max(.4,1-PL.position.y*.2));
const pn=mode=='play';AU.visible=pn&&(p.shield>0||p.inv>0||p.boost>0);
if(AU.visible){AU.position.set(G.x,G.y+1.1,0);AU.material.color.setHSL(p.inv>0?(T*.8)%1:p.boost>0?.09:.53,1,.55);AU.scale.set(1,1,p.boost>0?1.8:1)}
RN.visible=pn&&p.magnet>0;if(RN.visible){RN.position.set(G.x,G.y+1.1,0);RN.rotation.set(PI/2+Math.sin(T*6)*.35,Math.cos(T*6)*.35,0)}
NEO.color.setHSL((T*.2)%1,1,.6);BEA.color.setHex(Math.sin(T*5)>0?0xff3030:0x4a1010)}
let lt=0;
function loop(t){requestAnimationFrame(loop);const dt=Math.min(.05,(t-lt)/1000||0);lt=t;
if(mode=='pause'){R.render(SC,CAM);return}
T+=dt;const pl=mode=='play'||mode=='over',dz=pl?G.sp*dt:5*dt;
CH.forEach(c=>{c.position.z+=dz;if(c.position.z>50){c.position.z-=NC*CL;rg(c)}});
dn();if(pl)upd(dt,dz);upP(dt,dz);vis(dt);R.render(SC,CAM)}
/* ui + input */
const on=(i,f)=>{$(i).onclick=()=>{au();X.ui();f()}};
function menu(){mode='menu';reset();show('mm');tbv();$('mb').textContent='🏆 '+S.best+'    🪙 '+S.coins;$('bm').textContent=S.mus||S.sfx?'🔊 SOUND ON':'🔇 SOUND OFF'}
function start(){reset();for(let z=-50;z>-150;z-=22)row(z);mode='play';PL.rotation.set(0,0,0);$('hr').textContent='🦸 '+HE[S.hero].n;$('pw').style.visibility='hidden';show('hud');tbv();toast('SWIPE TO RUN!')}
function pause(v){if(v&&mode=='play'){mode='pause';show('hud','ps');tbv()}else if(!v&&mode=='pause'){mode='play';show('hud');tbv()}}
let cur=0;
const hsUp=()=>{const h=HE[cur];$('hn').textContent=h.n;$('hd').textContent=h.d;$('ha').textContent='✨ '+h.a;$('hy').textContent=cur==S.hero?'SELECTED ✓':'SELECT'},
stUp=()=>{$('tm').textContent='Music: '+(S.mus?'ON':'OFF');$('tf').textContent='Sound effects: '+(S.sfx?'ON':'OFF');$('tt').textContent='On-screen buttons: '+(S.tb?'ON':'OFF');$('vo').value=S.vol;vol()};
on('bs',start);on('gr',start);on('bh',()=>{cur=S.hero;mode='select';hsUp();show('hs')});
on('hl',()=>{cur=(cur+7)%8;sh(cur);hsUp()});on('hx',()=>{cur=(cur+1)%8;sh(cur);hsUp()});
on('hy',()=>{S.hero=cur;sv();hsUp()});on('hb',()=>{sh(S.hero);menu()});
on('bt',()=>{show('st');stUp()});on('sb',()=>{sv();menu()});
on('tm',()=>{S.mus^=1;stUp()});on('tf',()=>{S.sfx^=1;stUp()});on('tt',()=>{S.tb^=1;stUp()});
$('vo').oninput=e=>{S.vol=+e.target.value;vol()};
on('bm',()=>{const v=S.mus||S.sfx?0:1;S.mus=S.sfx=v;vol();sv();menu()});
on('pb',()=>pause(1));on('pr',()=>pause(0));on('pm',menu);on('gm',menu);
document.querySelectorAll('#tb button').forEach(b=>b.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();({l:()=>mv(-1),r:()=>mv(1),u:jp,d:sd})[b.dataset.k]()}));
addEventListener('keydown',e=>{const k=e.key;if(k=='ArrowLeft'||k=='a')mv(-1);else if(k=='ArrowRight'||k=='d')mv(1);else if(k=='ArrowUp'||k=='w'||k==' ')jp();else if(k=='ArrowDown'||k=='s')sd();else if(k=='p'||k=='Escape')pause(mode=='play');if(k.startsWith('Arrow')||k==' ')e.preventDefault()});
let sx=null,sy=0,sf=0;const DB=document.body;
DB.addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY;sf=0});
DB.addEventListener('pointermove',e=>{if(sf||sx===null)return;const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))>26){sf=1;if(Math.abs(dx)>Math.abs(dy))mv(dx>0?1:-1);else if(dy<0)jp();else sd()}});
DB.addEventListener('pointerup',()=>{sx=null});
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause(1);AC&&AC.suspend()}else AC&&AC.resume()});
sh(S.hero);reset();requestAnimationFrame(loop);setTimeout(menu,1700);
})();
