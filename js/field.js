'use strict';
function* stepMove(e,d){
const f=e.d,n=MVF[S.spd],sp=16/n;e.d=d;e.sd=d;e.sp=sp;e.mv=n;
for(let i=0;i<n;i++){e.ox+=DX[d]*sp;e.oy+=DY[d]*sp;e.mv--;yield}
e.x+=DX[d];e.y+=DY[d];e.ox=0;e.oy=0;e.mv=0;e.alt^=1;e.d=f}
function* stepNpc(n,d){yield* stepMove(n,d);n.d=d}
function* doWarp(w){
if(w.need&&!G.flags[w.need]){yield* say(w.msg);yield* stepMove(P1,OP[P1.d]);return}
sfx('step');
yield* fade(1,8);
if(w.rs)G.respawn=w.rs;
enterMap(w.to,w.tx,w.ty,w.d);
if(G.flags.starter&&!w.after)saveGame();
yield* fade(0,8);
if(w.after)yield* w.after()}
function* notice(n){excl=n;sfx('excl');yield* wait(34);excl=null}
function* approach(n){
for(let i=0;i<24;i++){
const dx=P1.x-n.x,dy=P1.y-n.y;
if(Math.abs(dx)+Math.abs(dy)<=1)break;
const v=dy>0?0:1,h=dx>0?3:2,o=[];
if(Math.abs(dy)>=Math.abs(dx)){if(dy!==0)o.push(v);if(dx!==0)o.push(h)}else{if(dx!==0)o.push(h);if(dy!==0)o.push(v)}
let mv=-1;
for(let k=0;k<o.length;k++){const nx=n.x+DX[o[k]],ny=n.y+DY[o[k]];if(!(nx===P1.x&&ny===P1.y)&&free(nx,ny)){mv=o[k];break}}
if(mv<0)break;
yield* stepNpc(n,mv)}
const ex=P1.x-n.x,ey=P1.y-n.y;
n.d=Math.abs(ex)>Math.abs(ey)?(ex>0?3:2):(ey>0?0:1);
P1.d=OP[n.d]}
function* trainerSeen(n){
yield* notice(n);
yield* approach(n);
yield* talkTrainer(n)}
function* talkTrainer(n){
const t=n.tr;
if(G.flags['d_'+n.id]){yield* say(t.post);return}
yield* say(t.pre);
const foes=[];for(let i=0;i<t.party.length;i++)foes.push(mkM(t.party[i]));
const r=yield* fight(foes,{name:t.name,ch:n.ch,rw:t.rw,lose:t.lose});
if(r==='win')G.flags['d_'+n.id]=true}
function* talk(n){
if(!n.fixed)n.d=OP[P1.d];
if(n.tr){yield* talkTrainer(n);return}
if(!n.fixed||n.fn)sfx('talk');
if(n.fn){yield* n.fn(n);return}
if(n.msg)for(let i=0;i<n.msg.length;i++)yield* say(n.msg[i])}
function* signScript(s){yield* say(s)}
function interact(){
const fx=P1.x+DX[P1.d],fy=P1.y+DY[P1.d],n=npcAt(fx,fy);
if(n){if(n.mv>0)return;script=talk(n);return}
const its=cur.items;if(its)for(let i=0;i<its.length;i++){const it=its[i];if(!G.flags[it.k]&&((it.x===fx&&it.y===fy)||(it.x===P1.x&&it.y===P1.y))){script=pickItem(it);return}}
if(fx>=0&&fy>=0&&fx<cur.w&&fy<cur.h){
const t=cur.t[fy*cur.w+fx];
if(t===SGN){const s=cur.signs[fx+','+fy];if(s)script=signScript(s)}
else if(t===CTR)script=fieldMove(33,fx,fy,'나무가 길을 막고 있다.\n베어낼 수 있을 것 같다...','베어낼까요?','나무를 베어 냈다!');
else if(t===BLD)script=fieldMove(35,fx,fy,'커다란 바위가 길을 막고 있다.\n힘이 센 기술이 필요해 보인다...','바위를 밀어 부술까요?','바위를 부수었다!');
else if(t===WAT||t===WAT2){
const cf=cur.fish&&G.flags.rod,cs=!G.surf&&knows(34);
if(cf&&cs)script=waterMenu();else if(cs)script=startSurf();else if(cf)script=fishing()}}}
function* fieldMove(mid,x,y,no,q,ok){
if(!knows(mid)){yield* say(no);return}
if(!(yield* yn(q)))return;
const rp0=cur.rp||GRS;
cur.t[y*cur.w+x]=rp0;G.flags['o_'+cur.k+'|'+x+'|'+y]=rp0+1;
sfx('ok');yield* say(ok)}
function* startSurf(){
if(!(yield* yn('물살가르기로\n물 위를 건널까요?')))return;
G.surf=true;sfx('ok');yield* stepMove(P1,P1.d)}
function* waterMenu(){
const i=yield* menu(['물살가르기','낚시','취소'],84,6,60,1,true,0);
if(i===0)yield* startSurf();else if(i===1)yield* fishing()}
function* fishing(){
yield* say('낚싯대를 던졌다...',20);
yield* wait(40+((Math.random()*50)|0));
if(Math.random()<.65){
sfx('excl');
yield* say('앗! 입질이다!',20);
const f=cur.fish,sp=f.sp[(Math.random()*f.sp.length)|0],lv=f.lo+((Math.random()*(f.hi-f.lo+1))|0);
yield* fight([mkMon(sp,lv)],null)
}else yield* say('아무것도 걸리지 않았다...',24)}
function* roamFight(){
const r=yield* fight([mkMon(31,36)],null,{flee:1});
if(r==='caught'){G.flags.lgR=true;G.roam=null}
else if(r!=='lose')G.roam.m=ROAMS[(Math.random()*ROAMS.length)|0]}
function* wild(){
if(G.roam&&G.roam.m===cur.k&&!G.flags.lgR&&Math.random()<.3){yield* roamFight();return}
const r=Math.random();
let lo,sp;
if(G.surf&&cur.sw){lo=cur.wb||20;sp=cur.sw[(r*cur.sw.length)|0]}
else if(cur.wb>0){lo=cur.wb+((P1.x/14)|0);sp=cur.wl?cur.wl[(r*cur.wl.length)|0]:(r<.3?8:r<.55?6:r<.8?4:9)}
else{lo=2+(((55-P1.y)/20)|0);sp=r<.4?6:r<.7?9:8}
const hi=lo+1,lv=lo+((Math.random()*(hi-lo+1))|0);
yield* fight([mkMon(sp,lv)],null)}
function afterStep(){
const m=cur;
const tt=m.t[P1.y*m.w+P1.x];
if(G.surf&&tt!==WAT&&tt!==WAT2)G.surf=false;
for(let i=0;i<m.warps.length;i++){const w=m.warps[i];if(w.x===P1.x&&w.y===P1.y){script=doWarp(w);return}}
for(let i=0;i<m.trig.length;i++){const z=m.trig[i];if(!G.flags[z.f]&&(!z.need||G.flags[z.need])&&P1.x>=z.x&&P1.x<z.x+z.w&&P1.y>=z.y&&P1.y<z.y+z.h){script=z.fn();return}}
for(let i=0;i<m.npcs.length;i++){const n=m.npcs[i];if(n.tr&&n.vis&&G.flags.starter&&!G.flags['d_'+n.id]&&sees(n)){script=trainerSeen(n);return}}
const t0=m.t[P1.y*m.w+P1.x];
if(ENC[t0]){grassBurst();sfx('grass')}
if((m.enc&&ENC[t0])||(m.encAny&&t0===CVF)||(G.surf&&m.sea&&(t0===WAT||t0===WAT2))){
if(G.cd>0)G.cd--;
else if(Math.random()<(G.surf?.1:.12))script=wild()}}
function updNpcs(){
const ns=cur.npcs;
for(let i=0;i<ns.length;i++){
const n=ns[i];
if(!n.vis)continue;
if(n.mv>0){
n.ox+=DX[n.sd]*n.sp;n.oy+=DY[n.sd]*n.sp;n.mv--;
if(n.mv===0){n.x+=DX[n.sd];n.y+=DY[n.sd];n.ox=0;n.oy=0;n.alt^=1}
continue}
if(!n.wander||n.tr||n.fixed)continue;
if(--n.wt>0)continue;
n.wt=50+((Math.random()*120)|0);
const d=(Math.random()*4)|0,nx=n.x+DX[d],ny=n.y+DY[d];
n.d=d;
if(Math.abs(nx-n.hx)>n.wander||Math.abs(ny-n.hy)>n.wander)continue;
if(nx<0||ny<0||nx>=cur.w||ny>=cur.h)continue;
const t=cur.t[ny*cur.w+nx];
if(SOL[t]||t===DOR||t===MAT||t===STA||t===STD||t===GRT)continue;
if(npcAt(nx,ny))continue;
if((nx===P1.x&&ny===P1.y)||(P1.mv>0&&nx===P1.x+DX[P1.d]&&ny===P1.y+DY[P1.d]))continue;
n.sd=d;n.mv=MVF[S.spd]+4;n.sp=16/n.mv}}
function updWorld(){
updNpcs();
let chain=false;
if(P1.mv>0){
P1.ox+=DX[P1.d]*P1.sp;P1.oy+=DY[P1.d]*P1.sp;P1.mv--;
if(P1.mv>0)return;
P1.x+=DX[P1.d];P1.y+=DY[P1.d];P1.ox=0;P1.oy=0;P1.alt^=1;
afterStep();
if(script)return;
chain=true}
if(P.b||P.m){script=pauseMenu();return}
if(P.a){interact();return}
const d=heldDir();
if(d<0){P1.turn=0;return}
if(d!==P1.d){P1.d=d;if(!chain){P1.turn=3;return}}
if(P1.turn>0){P1.turn--;return}
if(free(P1.x+DX[d],P1.y+DY[d])){P1.mv=MVF[S.spd];P1.sp=16/P1.mv}}
function* bagField(){
for(;;){
const it=yield* bagPick(false);
if(it<0)return;
const idx=yield* partyScreen('item','누구에게 쓸까요?');
if(idx<0)continue;
const m=G.party[idx];
const ik=ITEMS[it].k;if(ik==='tm'||ik==='hm'){if((yield* teachTM(m,it))&&ik==='tm')G.bag[it]--;continue}
if(!itemOk(m,it)){yield* say('효과가 없다!',24);continue}
G.bag[it]--;const imsg=itemApply(m,it);sfx('heal');
yield* say(eunn(nm(m))+' '+imsg,28)}}
