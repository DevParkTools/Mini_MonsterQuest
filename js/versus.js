'use strict';
const VPOOL=[1,3,5,7,11,13,15,17,19,21,23,25,27],VLV=30,VHAND=5,VTEAM=3,VTIME=2400;
let vRng=Math.random,vActs={},vNexts={},vFoeTeam=null,vTurn=0,vLeft=0,vAi=null;
const bRnd=()=>vRng();
function vMk(s){return mkMon(s,VLV)}
function vAlive(l){let n=0;for(let i=0;i<l.length;i++)if(l[i].hp>0)n++;return n}
function vBar(){
if(!B){Duel.set('나',Duel.ai?'AI':'상대',Math.ceil(vLeft/60)+'초');return}
Duel.set('나 '+vAlive(G.party)+'마리',(Duel.ai?'AI ':'상대 ')+vAlive(B.foes)+'마리',vLeft>0?Math.ceil(vLeft/60)+'초':vTurn+'턴')}
function* vTimed(g,limit,auto){
vLeft=limit;
for(;;){
const r=g.next();
if(r.done){vLeft=0;return r.value}
if(--vLeft<=0){ui.scr=null;ui.menu=null;ui.dlg=null;if(B)B.mode='text';sfx('ok');return auto()}
if(vLeft%60===0)vBar();
yield}}
function* vAwait(get,txt){
let n=0;
const s=say(txt,0,true);
let done=false;
for(;;){
const v=get();
if(v!==undefined&&v!==null){ui.dlg=null;return v}
if(!done)done=s.next().done;
if(++n>3600){Duel.decide(true);for(;;)yield}
yield}}
function* vDraft(hand){
const list=hand.map(vMk),team=[];
while(team.length<VTEAM){
const i=yield* partyScreen('duel',['선봉','두 번째','마지막'][team.length]+' 생물체',list);
if(i>=0){team.push(list[i].s);list.splice(i,1)}}
return team}
function* vPickAct(){
B.mode='menu';B.sel=0;
for(;;){
yield;
const d=P.dir;let s=B.sel;
if(d===0)s+=2;else if(d===1)s-=2;else if(d===2)s-=1;else if(d===3)s+=1;
if(d>=0&&s>=0&&s<4&&s!==B.sel){B.sel=s;sfx('sel')}
if(!P.a)continue;
sfx('ok');
if(B.sel===0){
let any=false;for(let i=0;i<B.pm.pp.length;i++)if(B.pm.pp[i]>0)any=true;
if(!any){B.mode='text';return{k:0,i:-1}}
const r=yield* pickMove();
if(r>=0){B.mode='text';return{k:0,i:r}}
B.mode='menu'
}else if(B.sel===2){
const i=yield* partyScreen('swap','교체할 생물체');
if(i>=0){
if(i===B.pi||G.party[i].hp<=0){B.mode='text';yield* say(i===B.pi?'이미 싸우고 있다!':'기절해서 나갈 수 없다!',26);B.mode='menu';continue}
B.mode='text';return{k:1,i}}
B.mode='menu'
}else{B.mode='text';yield* say(B.sel===1?'대전에서는 가방을 쓸 수 없다!':'지구 생물의 자존심이 있어 도망칠 수 없다!',26);B.mode='menu'}}}
function vAutoAct(m){for(let i=0;i<m.mv.length;i++)if(m.pp[i]>0&&MV[m.mv[i]][2]>0)return{k:0,i};return{k:0,i:-1}}
function vAiAct(){
const f=B.fm,t=B.pm,lv=Duel.m.level;
let b=-1,bs=-1;
for(let i=0;i<f.mv.length;i++){
if(f.pp[i]<=0)continue;
const mv=MV[f.mv[i]],sc=mv[2]*EF[mv[1]][SP[t.s].t]*(SP[f.s].t===mv[1]?1.5:1)*(mv[3]/100)+vAi()*[140,50,8][lv];
if(sc>bs){bs=sc;b=i}}
return{k:0,i:b}}
function vAiNext(){
let b=-1,bs=-9;
for(let i=0;i<B.foes.length;i++){
if(B.foes[i].hp<=0)continue;
const sc=(Duel.m.level?EF[SP[B.foes[i].s].t][SP[B.pm.s].t]-EF[SP[B.pm.s].t][SP[B.foes[i].s].t]:0)+vAi()*.5;
if(sc>bs){bs=sc;b=i}}
return b}
function vOkAct(a,m,team,cur){
if(!a||typeof a!=='object')return vAutoAct(m);
if(a.k===1&&Number.isInteger(a.i)&&team[a.i]&&team[a.i].hp>0&&team[a.i]!==cur)return{k:1,i:a.i};
if(a.k===0&&(a.i===-1||(Number.isInteger(a.i)&&m.pp[a.i]>0)))return{k:0,i:a.i};
return vAutoAct(m)}
function* vFoeOut(i){
B.fi=i;B.fm=B.foes[i];B.df=B.fm.hp;B.ff=0;B.hideF=false;B.showF=true;
yield* say('상대가 '+eul(nm(B.fm))+' 내보냈다!',26)}
function* vSwap(pl,i){
if(pl){yield* say('돌아와, '+nm(B.pm)+'!',18);B.showP=false;yield* wait(6);yield* sendOut(i)}
else{B.showF=false;yield* wait(8);yield* vFoeOut(i)}}
function* vFaints(){
const p=B.pm.hp<=0,f=B.fm.hp<=0;
if(!p&&!f)return false;
sfx('faint');
for(let i=1;i<=20;i++){if(f)B.ff=i/20;if(p)B.fp=i/20;yield}
if(f){B.hideF=true;yield* say('상대 '+eunn(nm(B.fm))+' 쓰러졌다!',26)}
if(p){B.showP=false;yield* say(eunn(nm(B.pm))+' 쓰러졌다!',26)}
vBar();
const a=vAlive(G.party),b=vAlive(B.foes);
if(!a||!b){
if(Duel.m.host)Duel.decide(a===b?null:a>0);
for(;;)yield}
const t=vTurn;
let mine=-1;
if(p){
mine=yield* vTimed((function*(){for(;;){const i=yield* partyScreen('swap','내보낼 생물체');if(i>=0&&G.party[i].hp>0)return i;if(i>=0)yield* say('기절한 생물체는 싸울 수 없다!',26)}})(),1500,firstAlive);
Duel.send({n:mine,t})}
if(f){
let i=Duel.ai?vAiNext():yield* vAwait(()=>vNexts[t],'상대가 다음 생물체를 고르는 중...');
if(!B.foes[i]||B.foes[i].hp<=0)i=B.foes.findIndex(m=>m.hp>0);
yield* vFoeOut(i)}
if(p)yield* sendOut(mine);
return true}
function* duelScript(){
const m=Duel.m,r=m.rand,hands=[[],[]];
for(const h of hands){const l=VPOOL.slice();for(let i=0;i<VHAND;i++)h.push(l.splice((r()*l.length)|0,1)[0])}
while(!Duel.live)yield;
yield* say('지구 생물 '+VTEAM+'마리를 골라 내보내세요!',30);
const mine=yield* vTimed(vDraft(hands[m.me]),2700,()=>hands[m.me].slice(0,VTEAM));
Duel.send({s:mine});
if(Duel.ai){const l=hands[1].slice();for(let i=l.length-1;i>0;i--){const j=(vAi()*(i+1))|0,q=l[i];l[i]=l[j];l[j]=q}vFoeTeam=l.slice(0,VTEAM)}
const foe=yield* vAwait(()=>vFoeTeam,'상대가 생물체를 고르는 중...');
G.party=mine.map(vMk);
const foes=foe.map(vMk);
WX=0;
B={foes,fi:0,tr:{name:'상대',ch:'pl'},opt:null,pm:G.party[0],xs:{l:VLV,x:0},hideF:false,fm:foes[0],pi:0,dp:G.party[0].hp,df:foes[0].hp,bp:0,bf:0,lp:0,lf:0,fp:0,ff:0,showP:false,showF:false,trShow:false,mode:'text',sel:0,msel:0,ball:null,slide:0,result:''};
mode='battle';
vBar();
yield* vFoeOut(0);
yield* sendOut(0);
for(;;){
vTurn++;
const t=vTurn,a=yield* vTimed(vPickAct(),VTIME,()=>vAutoAct(B.pm));
vBar();
Duel.send({a,t});
let f=Duel.ai?vAiAct():yield* vAwait(()=>vActs[t],'상대가 고민하는 중...');
f=vOkAct(f,B.fm,B.foes,B.fm);
vRng=DPMulti.makeRand((m.seed+t*7919)|0);
const hostFirst=bRnd()<.5,meFirst=m.host?hostFirst:!hostFirst;
for(let k=0;k<2;k++){
const pl=k===0?meFirst:!meFirst,q=pl?a:f;
if(q.k===1)yield* vSwap(pl,q.i)}
const sp=spdV(B.pm),sf=spdV(B.fm),pf=sp===sf?meFirst:sp>sf;
for(let k=0;k<2;k++){
const pl=k===0?pf:!pf;
if(B.pm.hp<=0||B.fm.hp<=0)break;
if(pl){if(a.k===0)yield* doAtk(B.pm,B.fm,a.i,true)}
else if(f.k===0)yield* doAtk(B.fm,B.pm,f.i,false)}
if(B.pm.hp>0&&B.fm.hp>0)yield* residual();
yield* vFaints();
vBar()}}
Duel.setup({
game:'Mini_MonsterQuest',title:'지구 생물 대표 선발전',desc:'다섯 마리 중 세 마리를 골라 겨룹니다. 셋이 모두 쓰러지면 집니다.',top:6,topTall:'calc(90vw + 10px)',side:true,
theme:{accent:'#8ff07a',accentInk:'#14301c',bg:'#182040',ink:'#f0fff0',line:'#8ff07a'},
launcher:{text:'대전하기',css:'left:calc(env(safe-area-inset-left,0px) + 12px + clamp(0px,(100vh - 100vw) * 1000,50vw - 63px));top:calc(env(safe-area-inset-top,0px) + 12px + clamp(0px,(100vh - 100vw) * 1000,90vw + 8px))',when:()=>!DPSettings.isOpen&&mode==='title'&&!TT.go},
prepare(m){
G=newG();B=null;WX=0;
ui.dlg=null;ui.menu=null;ui.scr=null;ui.lvup=null;ui.evo=null;ui.end=null;ui.heal=null;
flash=0;fadeA=0;mode='duel';
vActs={};vNexts={};vFoeTeam=null;vTurn=0;vLeft=0;
vAi=DPMulti.makeRand(m.seed^0x2f1d);
script=duelScript();
vBar()},
data(d){
if(Array.isArray(d.s)&&d.s.length===VTEAM&&d.s.every(x=>VPOOL.includes(x)))vFoeTeam=d.s;
else if(Number.isInteger(d.t)&&d.a)vActs[d.t]=d.a;
else if(Number.isInteger(d.t)&&Number.isInteger(d.n))vNexts[d.t]=d.n},
end(r){sfx(r.win===false?'faint':'lv')},
exit(){
vRng=Math.random;B=null;G=null;
ui.dlg=null;ui.menu=null;ui.scr=null;
fadeA=0;flash=0;
script=titleScript()}
});
DPRotate.button({css:'left:calc(17px + clamp(0px,(100vh - 100vw) * 1000,50vw - 63px));top:calc(70px + clamp(0px,(100vh - 100vw) * 1000,90vw + 8px))',when:()=>!DPSettings.isOpen&&mode==='title'&&!TT.go&&!Duel.on&&!Duel.menu});
