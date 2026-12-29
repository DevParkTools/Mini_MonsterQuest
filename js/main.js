'use strict';
const TOUCH=('ontouchstart' in window)||(window.matchMedia&&matchMedia('(pointer:coarse)').matches);
function showCtl(){return S.joy===1||(S.joy===0&&TOUCH)}
function resize(){
const vw=innerWidth,vh=innerHeight,sc=showCtl(),port=vh>vw;
wrap.className=(sc?(port?'port':'land'):'noctl')+(S.lefty?' lefty':'');wrap.style.setProperty('--po',S.po);
let aw=vw,ah=vh;
if(sc){if(port)ah=vh-Math.min(300,vh*.4);else aw=vw-2*Math.min(150,vw*.16)}
let tv=Math.round(H*aw/ah);tv=Math.max(W,Math.min(288,tv));tv-=tv%2;
VW=tv;OX=(VW-W)/2;
const s=Math.min(aw/VW,ah/H);
cv.style.width=Math.floor(VW*s)+'px';cv.style.height=Math.floor(H*s)+'px';
K=Math.max(3,Math.min(12,Math.ceil(s*DPQuality.ratio)));
if(cv.width!==VW*K||cv.height!==H*K){cv.width=VW*K;cv.height=H*K}
if(sc){const r=leftEl.getBoundingClientRect();const u=Math.max(80,Math.min(170,Math.min(r.width,r.height)*.86))*S.ps;wrap.style.setProperty('--u',u+'px')}}
let joyId=-1,jcx=0,jcy=0,jr=1;
function joyUpdate(e){
const dx=e.clientX-jcx,dy=e.clientY-jcy,m=Math.hypot(dx,dy),lim=jr*.6,k=m>lim?lim/m:1;
knob.style.transform='translate('+dx*k+'px,'+dy*k+'px)';
let d=-1;
if(m>jr*.28){const ax=Math.abs(dx),ay=Math.abs(dy);const hz=(joyDir===2||joyDir===3)?ax>ay*.7:ax>ay*1.4;d=hz?(dx>0?3:2):(dy>0?0:1)}
joyDir=d}
joyEl.addEventListener('pointerdown',e=>{e.preventDefault();ac();joyId=e.pointerId;joyEl.setPointerCapture(e.pointerId);const r=joyEl.getBoundingClientRect();jcx=r.left+r.width/2;jcy=r.top+r.height/2;jr=r.width/2;joyUpdate(e)});
joyEl.addEventListener('pointermove',e=>{if(e.pointerId===joyId)joyUpdate(e)});
const joyEnd=e=>{if(e.pointerId===joyId){joyId=-1;joyDir=-1;knob.style.transform='translate(0px,0px)'}};
joyEl.addEventListener('pointerup',joyEnd);joyEl.addEventListener('pointercancel',joyEnd);
function bindBtn(el,fn){
el.addEventListener('pointerdown',e=>{e.preventDefault();ac();el.setPointerCapture(e.pointerId);el.classList.add('on');fn(true)});
const end=()=>{el.classList.remove('on');fn(false)};
el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end)}
bindBtn($('bA'),v=>{if(v)P.a=true;Hd.a=v});
bindBtn($('bB'),v=>{if(v)P.b=true});
bindBtn($('bM'),v=>{if(v)P.m=true});
bindBtn($('bS'),v=>{if(v)P.s=true});
bindBtn($('bI'),v=>{if(v)P.i=true});
bindBtn($('bK'),v=>{if(v)P.k=true});
let cvId=-1,cvx=0,cvy=0,cvMv=false,cvDir=false;
function canWalk(){return mode==='world'&&!ui.dlg&&!ui.scr&&!ui.menu&&!ui.evo&&!ui.end&&!ui.heal&&!ui.lvup}
function tapAt(lx,ly){
const m=ui.menu;
if(m){
if(lx>=m.x&&lx<m.x+m.w&&ly>=m.y&&ly<m.y+m.h){
const c=Math.min(m.cols-1,Math.max(0,((lx-m.x-6)/m.cw)|0)),r=Math.max(0,((ly-m.y-3)/m.rh)|0),i=r*m.cols+c;
if(i<m.items.length){m.sel=i;P.a=true}}
else P.b=true;
return}
if(ui.dlg){P.a=true;return}
const s=ui.scr;
if(s){
if(ly<15){P.b=true;return}
if(s.t==='party'){const i=s.top+(((ly-18)/20)|0);if(ly>=18&&i<s.list.length){s.sel=i;P.a=true}}
else if(s.t==='shop'||s.t==='bag'){const i=s.top+(((ly-17)/17)|0);if(ly>=17&&ly<87&&i<s.list.length){s.sel=i;P.a=true}}
else if(s.t==='dex'){
if(s.det)P.a=true;
else if(ly>=18){const r=((ly-18)/25)|0,i=((r+s.top)<<1)+(lx>=78?1:0);if(r<=4&&i<SP.length){s.sel=i;P.a=true}}}
else if(s.t==='sum'){if(lx<45)swp=2;else if(lx>115)swp=3;else P.b=true}
else if(s.t==='starter'){const i=Math.max(0,Math.min(2,((lx-4)/52)|0));if(s.sel===i)P.a=true;else{s.sel=i;sfx('sel')}}
else P.a=true;
return}
if(B&&B.mode==='menu'){if(lx>=80&&ly>=BOXY){B.sel=(lx>=124?1:0)+(ly>=BOXY+26?2:0);P.a=true}return}
if(B&&B.mode==='moves'){
if(ly>=BOXY){const i=(lx>=88?1:0)+(ly>=BOXY+20?2:0);if(i<B.pm.mv.length){B.msel=i;P.a=true}}
else P.b=true;
return}
P.a=true}
cv.addEventListener('pointerdown',e=>{
ac();
if(e.button===2){P.b=true;return}
if(cvId>=0)return;
cvId=e.pointerId;cv.setPointerCapture(e.pointerId);cvx=e.clientX;cvy=e.clientY;cvMv=false;cvDir=false});
cv.addEventListener('pointermove',e=>{
if(e.pointerId!==cvId)return;
const dx=e.clientX-cvx,dy=e.clientY-cvy,m=Math.hypot(dx,dy),ax=Math.abs(dx),ay=Math.abs(dy);
if(canWalk()){
if(m>=14){cvMv=true;cvDir=true;if(joyId<0)joyDir=ax>ay?(dx>0?3:2):(dy>0?0:1)}
else if(cvDir&&joyId<0)joyDir=-1}
else if(m>22){cvMv=true;swp=ax>ay?(dx>0?3:2):(dy>0?0:1);cvx=e.clientX;cvy=e.clientY}});
const cvEnd=e=>{
if(e.pointerId!==cvId)return;
if(cvDir&&joyId<0)joyDir=-1;
if(!cvMv&&e.type==='pointerup'){const r=cv.getBoundingClientRect();tapAt((e.clientX-r.left)/r.width*VW-OX,(e.clientY-r.top)/r.height*H)}
cvId=-1;cvDir=false};
cv.addEventListener('pointerup',cvEnd);cv.addEventListener('pointercancel',cvEnd);
document.addEventListener('contextmenu',e=>e.preventDefault());
const KM={ArrowUp:1,KeyW:1,ArrowDown:0,KeyS:0,ArrowLeft:2,KeyA:2,ArrowRight:3,KeyD:3};
window.addEventListener('keydown',e=>{
ac();const c=e.code;
if(c in KM){e.preventDefault();const d=KM[c];if(dirs.indexOf(d)<0)dirs.push(d);return}
if(c==='KeyZ'||c==='Enter'||c==='Space'){e.preventDefault();if(!e.repeat)P.a=true;Hd.a=true}
else if(c==='KeyX'||c==='Escape'||c==='Backspace'){e.preventDefault();if(!e.repeat)P.b=true}
else if(c==='KeyM'||c==='KeyC'){if(!e.repeat)P.m=true}
else if(c==='KeyP'){if(!e.repeat)P.s=true}
else if(c==='KeyI'){if(!e.repeat)P.i=true}
else if(c==='KeyK'){if(!e.repeat)P.k=true}});
window.addEventListener('keyup',e=>{
const c=e.code;
if(c in KM){const i=dirs.indexOf(KM[c]);if(i>=0)dirs.splice(i,1)}
else if(c==='KeyZ'||c==='Enter'||c==='Space')Hd.a=false});
window.addEventListener('blur',()=>{dirs.length=0;Hd.a=false;joyDir=-1});
window.addEventListener('resize',resize);
window.addEventListener('orientationchange',()=>setTimeout(resize,120));
function step(){
fr++;readInput();musUpdate();
if(mode!=='title'&&G)G.t++;
if(B){if(B.bp>0)B.bp--;if(B.bf>0)B.bf--;if(B.lp>0)B.lp--;if(B.lf>0)B.lf--}
if(P.s&&!script&&mode==='world'&&G)script=settingsOnly();
if(P.i&&!script&&mode==='world'&&G)script=bagOnly();
if(P.k&&!script&&mode==='world'&&G)script=monOnly();
if((Duel.on&&Duel.m.over)||Duel.menu){P.a=false;P.b=false}
else if(script){const s=script,r=s.next();if(r.done&&script===s)script=null}
else if(mode==='world'&&G)updWorld();
if(mode==='world'){grassUpd();if(ban.f>0)ban.f--}
P.a=false;P.b=false;P.m=false;P.s=false;P.i=false;P.k=false}
let last=0,acc=0;
function loop(t){
requestAnimationFrame(loop);
acc+=Math.min(100,t-last);last=t;
while(acc>=16.667){acc-=16.667;step()}
alpha=acc/16.667;
render()}
resize();
script=titleScript();
requestAnimationFrame(loop);
