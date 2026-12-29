'use strict';
let AC=null,mg=null,NB=null;
function ac(){if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(C){AC=new C();mg=AC.createGain();mg.gain.value=.5*VOLM[S.vol];mg.connect(AC.destination);NB=AC.createBuffer(1,(AC.sampleRate*.2)|0,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}}if(AC&&AC.state==='suspended')AC.resume()}
function beep(f,t0,d,ty,v){const o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.value=f;const t=AC.currentTime+t0;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(0.001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+0.02)}
const SFX={sel:[[880,0,.05]],ok:[[660,0,.06],[990,.06,.08]],hit:[[180,0,.09],[120,.07,.1]],lv:[[523,0,.1],[659,.1,.1],[784,.2,.1],[1047,.3,.25]],heal:[[523,0,.1],[784,.12,.1],[1047,.24,.2]],ball:[[440,0,.08],[330,.1,.08]],faint:[[300,0,.12],[220,.12,.12],[150,.24,.2]],step:[[220,0,.03]],excl:[[1250,0,.07],[1700,.08,.14]],talk:[[760,0,.04]],exp:[[1300,0,.015]],grass:[[300,0,.04],[380,.03,.04]]};
function roar(){
if(!AC||!S.snd)return;
const t=AC.currentTime,v=VOLM[S.vol],d=2.3;
const out=AC.createGain();out.gain.setValueAtTime(.0001,t);out.gain.exponentialRampToValueAtTime(.5*v+.0001,t+.1);out.gain.setValueAtTime(.5*v+.0001,t+.7);out.gain.exponentialRampToValueAtTime(.0001,t+d);
const lp=AC.createBiquadFilter();lp.type='lowpass';lp.Q.value=5;lp.frequency.setValueAtTime(420,t);lp.frequency.exponentialRampToValueAtTime(2000,t+.28);lp.frequency.exponentialRampToValueAtTime(380,t+d);
const am=AC.createGain();am.gain.value=.65;
const lf=AC.createOscillator(),lg=AC.createGain();lf.frequency.value=34;lg.gain.value=.35;lf.connect(lg);lg.connect(am.gain);lf.start(t);lf.stop(t+d+.1);
am.connect(lp);lp.connect(out);out.connect(AC.destination);
for(let k=0;k<2;k++){const o=AC.createOscillator();o.type='sawtooth';const f0=k?125:84;o.frequency.setValueAtTime(f0*.7,t);o.frequency.exponentialRampToValueAtTime(f0*1.35,t+.3);o.frequency.exponentialRampToValueAtTime(f0*.55,t+d);o.connect(am);o.start(t);o.stop(t+d+.1)}
const ns=AC.createBufferSource(),bp=AC.createBiquadFilter(),ng=AC.createGain();ns.buffer=NB;ns.loop=true;bp.type='bandpass';bp.frequency.value=900;bp.Q.value=.8;ng.gain.value=.5;ns.connect(bp);bp.connect(ng);ng.connect(am);ns.start(t);ns.stop(t+d+.1);
const sb=AC.createOscillator(),sg=AC.createGain();sb.type='sine';sb.frequency.setValueAtTime(70,t);sb.frequency.exponentialRampToValueAtTime(34,t+.6);sg.gain.setValueAtTime(.0001,t);sg.gain.exponentialRampToValueAtTime(.5*v+.0001,t+.05);sg.gain.exponentialRampToValueAtTime(.0001,t+1);sb.connect(sg);sg.connect(AC.destination);sb.start(t);sb.stop(t+1.1);
const sw=AC.createGain(),sl=AC.createBiquadFilter();sl.type='lowpass';sl.frequency.value=700;sw.gain.setValueAtTime(.0001,t);sw.gain.exponentialRampToValueAtTime(.1*v+.0001,t+1.3);sw.gain.exponentialRampToValueAtTime(.0001,t+d+.4);sl.connect(sw);sw.connect(AC.destination);
for(let i=0;i<3;i++){const o=AC.createOscillator();o.type='sawtooth';o.frequency.value=[110,165,220][i];o.connect(sl);o.start(t);o.stop(t+d+.5)}}
function sfx(n){if(!S.snd||!AC)return;const a=SFX[n];for(let i=0;i<a.length;i++)beep(a[i][0],a[i][1],a[i][2],'square',.06*VOLM[S.vol])}
const mf=m=>440*Math.pow(2,(m-69)/12);
const rep2=(a,n)=>{let o=[];for(let i=0;i<n;i++)o=o.concat(a);return o};
const CC=[[48,52,55],[45,48,52],[41,45,48],[43,47,50]];
function chordBass(cs){const o=[],p=[0,2,1,2,0,2,1,2];for(let i=0;i<cs.length;i++)for(let j=0;j<8;j++)o.push([cs[i][p[j]],.5]);return o}
const rn=(a,b,c)=>[[a,.5],[b,.5],[c,.5],[b,.5],[a,.5],[b,.5],[c,1]];
const ar=(a,b,c)=>[[a,1],[b,1],[c,1],[b,1]];
const bt=r=>[0,0,12,0,0,0,12,0].map(k=>[r+k,.5]);
const ar16=(a,b,c)=>{const o=[];for(let i=0;i<4;i++)o.push([a,.25],[b,.25],[c,.25],[b,.25]);return o};
const bb=(r,f)=>[[r,1],[f,1],[r,1],[f,1]];
const ap=(a,b,c)=>[[a,.5],[b,.5],[c,.5],[b,.5],[a,.5],[b,.5],[c,.5],[b,.5]];
const ib=r=>[[r,2],[r+7,2]];
const TRK={
intro:{bpm:88,ch:[
{ty:'square',v:.024,r:.92,n:[[76,2],[72,1],[74,1],[77,2],[76,1],[72,1],[79,2],[76,1],[72,1],[74,3],[71,1],[76,2],[81,1],[79,1],[77,2],[79,1],[77,1],[76,1],[74,1],[71,1],[74,1],[72,4]]},
{ty:'triangle',v:.05,r:.7,n:[].concat(ap(57,60,64),ap(53,57,60),ap(55,60,64),ap(55,59,62),ap(57,60,64),ap(53,57,60),ap(55,59,62),ap(55,60,64))},
{ty:'triangle',v:.075,r:.95,n:[].concat(ib(45),ib(41),ib(48),ib(43),ib(45),ib(41),ib(43),ib(48))}]},
rival:{bpm:172,ch:[
{ty:'square',v:.028,r:.8,n:[[69,.5],[69,.5],[72,.5],[76,.5],[75,.5],[76,.5],[72,.5],[69,.5],[71,.5],[71,.5],[74,.5],[77,.5],[76,.5],[77,.5],[74,.5],[71,.5],[72,.5],[72,.5],[76,.5],[79,.5],[78,.5],[79,.5],[76,.5],[72,.5],[76,1],[74,1],[72,.5],[71,.5],[69,1]]},
{ty:'square',v:.035,r:.8,n:[].concat(bt(45),bt(47),bt(48),bt(40))},
{ty:'drum',v:1,r:1,n:rep2([[1,.5],[2,.5],[3,.5],[2,.5],[1,.5],[1,.5],[3,.5],[2,.5]],4)}]},
leader:{bpm:138,ch:[
{ty:'square',v:.03,r:.95,n:[[72,1.5],[76,.5],[79,1],[76,1],[77,1.5],[81,.5],[84,1],[81,1],[79,1.5],[83,.5],[86,1],[83,1],[84,2],[79,1],[72,1]]},
{ty:'square',v:.016,r:.6,n:[].concat(ar16(60,64,67),ar16(65,69,72),ar16(67,71,74),ar16(64,67,72))},
{ty:'triangle',v:.08,r:.9,n:[].concat(bb(36,43),bb(41,48),bb(43,50),bb(45,52))},
{ty:'drum',v:1,r:1,n:rep2([[1,1],[3,.5],[3,.5],[1,1],[2,1]],4)}]},
field:{bpm:116,ch:[
{ty:'square',v:.03,r:.9,n:[[76,1],[79,1],[76,1],[72,1],[69,1],[72,1],[76,2],[77,1],[81,1],[77,1],[72,1],[74,2],[71,1],[67,1],[76,1],[79,1],[84,1],[79,1],[81,1],[76,1],[72,1],[69,1],[77,1],[76,1],[74,1],[72,1],[74,1],[71,1],[74,2]]},
{ty:'triangle',v:.07,r:.95,n:chordBass([CC[0],CC[1],CC[2],CC[3],CC[0],CC[1],CC[2],CC[3]])}]},
battle:{bpm:156,ch:[
{ty:'square',v:.028,r:.85,n:[].concat(rn(76,81,84),rn(74,79,83),rn(77,81,84),rn(76,80,83),ar(81,84,88),ar(79,83,86),ar(77,81,84),ar(80,83,88))},
{ty:'square',v:.035,r:.8,n:[].concat(bt(45),bt(43),bt(41),bt(40),bt(45),bt(43),bt(41),bt(40))},
{ty:'drum',v:1,r:1,n:rep2([[1,.5],[2,.5],[3,.5],[2,.5],[1,.5],[2,.5],[3,.5],[2,.5]],8)}]}
};
const mk={name:'',g:null,i:[0,0,0,0],nt:[0,0,0,0]};
function note(f,t,d,ty,v,dst){const o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(dst);o.start(t);o.stop(t+d+.02)}
function drum(k,t,dst){
if(k===1){const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(40,t+.12);g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.14);o.connect(g);g.connect(dst);o.start(t);o.stop(t+.16)}
else{const s=AC.createBufferSource(),g=AC.createGain();s.buffer=NB;g.gain.setValueAtTime(k===3?.09:.035,t);g.gain.exponentialRampToValueAtTime(.001,t+(k===3?.12:.04));s.connect(g);g.connect(dst);s.start(t);s.stop(t+.14)}}
function musTick(){
if(!AC||!mk.g)return;
const tr=TRK[mk.name],beat=60/tr.bpm,lim=AC.currentTime+.3;
for(let c=0;c<tr.ch.length;c++){
const ch=tr.ch[c];
while(mk.nt[c]<lim){
const n=ch.n[mk.i[c]];
if(ch.ty==='drum'){if(n[0])drum(n[0],mk.nt[c],mk.g)}
else if(n[0])note(mf(n[0]),mk.nt[c],n[1]*beat*ch.r,ch.ty,ch.v,mk.g);
mk.nt[c]+=n[1]*beat;mk.i[c]=(mk.i[c]+1)%ch.n.length}}}
function setTrack(w){
if(mk.g)mk.g.gain.setTargetAtTime(0,AC.currentTime,.03);
mk.name=w;
if(!w){mk.g=null;return}
mk.g=AC.createGain();mk.g.connect(mg);
const t=AC.currentTime+.08;
for(let c=0;c<4;c++){mk.i[c]=0;mk.nt[c]=t}}
function musUpdate(){
if(!AC)return;
const w=S.bgm?(mode==='battle'?(B&&B.tr&&(B.tr.ch==='rival'||B.tr.ch==='leader')?B.tr.ch:(B&&B.tr&&/^(leader|ldr|el|champ|boss|admin|master)/.test(B.tr.ch))?'leader':'battle'):mode==='prolog'?'intro':'field'):'';
if(w!==mk.name)setTrack(w)}
setInterval(musTick,50);
