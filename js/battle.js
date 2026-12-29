'use strict';
function foeChoose(f,t){
const a=[];for(let i=0;i<f.mv.length;i++)if(f.pp[i]>0)a.push(i);
if(!a.length)return -1;
if(Math.random()<.4||(B&&B.tr&&B.tr.safe))return a[(Math.random()*a.length)|0];
let b=a[0],bs=-1;
for(let k=0;k<a.length;k++){const mv=MV[f.mv[a[k]]],sc=mv[2]*EF[mv[1]][SP[t.s].t]*(SP[f.s].t===mv[1]?1.5:1);if(sc>bs){bs=sc;b=a[k]}}
return b}
const stM=v=>v>=0?(2+v)/2:2/(2-v);
const WXN=['','비','바람','흙먼지','눈'],WXM=['','비가 내려 불꽃 기술과\n움직임이 둔해졌다!','강한 바람 때문에\n기술이 잘 빗나간다!','흙먼지 때문에\n앞이 잘 보이지 않는다!','눈보라가 몰아쳐\n공격이 약해졌다!'];
let WX=0;
const WXP=48,wpx=new Float32Array(WXP),wpy=new Float32Array(WXP),wps=new Float32Array(WXP);let wxInit=false;
function drawWx(wx){
const v=VW;
if(!wxInit){wxInit=true;for(let i=0;i<WXP;i++){wpx[i]=Math.random()*v;wpy[i]=Math.random()*H;wps[i]=Math.random()}}
if(wx===1){
ctx.fillStyle='rgba(30,50,90,.22)';ctx.fillRect(0,0,v,H);ctx.fillStyle='#a8c8f0';
for(let i=0;i<WXP;i++){wpx[i]-=1.2;wpy[i]+=5.5+wps[i]*2;if(wpy[i]>H){wpy[i]=-6;wpx[i]=Math.random()*(v+30)}ctx.fillRect(wpx[i]|0,wpy[i]|0,1,5)}}
else if(wx===2){
ctx.fillStyle='rgba(240,250,255,.6)';
for(let i=0;i<WXP;i++){wpx[i]-=4+wps[i]*3;if(wpx[i]<-12){wpx[i]=v+Math.random()*20;wpy[i]=Math.random()*H}
if(i&3){ctx.fillRect(wpx[i]|0,wpy[i]|0,10,1)}else{ctx.fillStyle='#58a040';ctx.fillRect(wpx[i]|0,(wpy[i]+Math.sin(wpx[i]*.2)*3)|0,2,2);ctx.fillStyle='rgba(240,250,255,.6)'}}}
else if(wx===3){
ctx.fillStyle='rgba(160,110,50,.26)';ctx.fillRect(0,0,v,H);ctx.fillStyle='#d8b078';
for(let i=0;i<WXP;i++){wpx[i]-=2.5+wps[i]*2;if(wpx[i]<-4){wpx[i]=v+Math.random()*10;wpy[i]=Math.random()*H}ctx.fillRect(wpx[i]|0,(wpy[i]+Math.sin(wpx[i]*.1)*2)|0,2,1)}}
else{
ctx.fillStyle='rgba(200,220,255,.12)';ctx.fillRect(0,0,v,H);ctx.fillStyle='#f8f8ff';
for(let i=0;i<WXP;i++){wpy[i]+=.8+wps[i]*.6;wpx[i]+=Math.sin(wpy[i]*.08+i)*.4-.2;if(wpy[i]>H){wpy[i]=-3;wpx[i]=Math.random()*v}ctx.fillRect(wpx[i]|0,wpy[i]|0,2,2)}}}
function wxAcc(m){if(!WX||!B||m!==B.pm)return 1;const t=SP[m.s].t;return WX===2?(t===5?1:.85):WX===3?(t===6?1:.8):1}
const atkV=m=>m.at*stM(m.ga)*(m.st===4?.5:1),defV=m=>m.df*stM(m.gd),spdV=m=>m.sd*(m.st===2?.5:1)*(WX===1&&B&&m===B.pm?.8:1);
function dexS(m){G.dex.s[m.s]=1}
function dexC(m){G.dex.s[m.s]=1;G.dex.c[m.s]=1}
function wxDm(a,mv){if(!WX||!B||a!==B.pm)return 1;if(WX===1&&mv[1]===1)return .5;if(WX===4&&SP[a.s].t!==7)return .85;return 1}
function calcDmg(a,d,mv){
const e=EF[mv[1]][SP[d.s].t],stab=SP[a.s].t===mv[1]?1.5:1,crit=Math.random()<.0625;
let dm=Math.floor((((2*a.l/5+2)*mv[2]*atkV(a)/defV(d))/50+2)*stab*e*(crit?1.5:1)*(.85+Math.random()*.15)*wxDm(a,mv));
if(e>0&&dm<1)dm=1;
return{dm,e,crit}}
function firstAlive(){for(let i=0;i<G.party.length;i++)if(G.party[i].hp>0)return i;return -1}
function* syncHp(){
for(;;){
let ch=false;const p=B.pm,f=B.fm;
let st=Math.max(1,Math.ceil(p.mhp/50));
if(B.dp!==p.hp){B.dp=B.dp>p.hp?Math.max(p.hp,B.dp-st):Math.min(p.hp,B.dp+st);ch=true}
st=Math.max(1,Math.ceil(f.mhp/50));
if(B.df!==f.hp){B.df=B.df>f.hp?Math.max(f.hp,B.df-st):Math.min(f.hp,B.df+st);ch=true}
if(!ch)return;
yield}}
function* canAct(a,pl){
const n=(pl?'':'상대 ')+nm(a);
if(a.st===3){
if(a.sc>0){a.sc--;yield* say(eunn(n)+' 쿨쿨 잠들어 있다!',26);return false}
a.st=0;yield* say(eunn(n)+' 눈을 떴다!',24)}
else if(a.st===2&&Math.random()<.25){yield* say(eunn(n)+' 몸이 저려서 움직일 수 없다!',26);return false}
return true}
function* inflict(d,k,pl,show){
const n=(pl?'상대 ':'')+nm(d),t=SP[d.s].t;
if(d.st!==0){if(show)yield* say('하지만 아무 일도 일어나지 않았다!',26);return}
if((k===4&&t===1)||(k===2&&t===4)){if(show)yield* say(eunn(n)+' 영향을 받지 않는다!',26);return}
d.st=k;if(k===3)d.sc=1+((Math.random()*3)|0);
sfx('ball');
yield* say(eunn(n)+' '+['','독에 걸렸다!','몸이 저려 움직이기 힘들어졌다!','깊이 잠들었다!','화상을 입었다!'][k],28)}
function* statusMove(a,d,mv,pl){
const ef=mv[5];
if(!ef)return;
if(ef[0]==='s'){yield* inflict(d,ef[1],pl,true);return}
const self=ef[0]==='ud'||ef[0]==='ua',t=self?a:d,tn=self?((pl?'':'상대 ')+nm(a)):((pl?'상대 ':'')+nm(d));
const key=(ef[0]==='fa'||ef[0]==='ua')?'ga':'gd',lab=key==='ga'?'공격':'방어',v=t[key]+ef[1];
if(v>3||v<-3){yield* say('더 이상 '+(ef[1]>0?'올라가지':'내려가지')+' 않는다!',26);return}
t[key]=v;sfx(ef[1]>0?'heal':'hit');
yield* say(tn+'의 '+iga(lab)+(ef[1]>0?' 올라갔다!':' 떨어졌다!'),28)}
function* residual(){
const L=[B.pm,B.fm];
for(let i=0;i<2;i++){
const m=L[i],isP=i===0;
if(m.hp<=0||(m.st!==1&&m.st!==4))continue;
let dm=Math.max(1,m.st===1?m.mhp>>3:m.mhp>>4);
if(!isP&&B.tr&&B.tr.safe)dm=Math.min(dm,m.hp-1);
yield* say(eunn((isP?'':'상대 ')+nm(m))+(m.st===1?' 독 때문에 괴로워한다!':' 화상 때문에 괴로워한다!'),24);
m.hp=Math.max(0,m.hp-dm);sfx('hit');
if(isP)B.bp=12;else B.bf=12;
yield* syncHp()}}
function* doAtk(a,d,mi,pl){
if(!(yield* canAct(a,pl)))return false;
const mv=mi<0?STG:MV[a.mv[mi]];
if(mi>=0)a.pp[mi]--;
yield* say((pl?'':'상대 ')+nm(a)+'의 '+mv[0]+'!',22);
if(pl)B.lp=8;else B.lf=8;
yield* wait(10);
if(Math.random()*100>=mv[3]*(pl?wxAcc(a):1)){yield* say('하지만 빗나갔다!',22);return false}
if(mv[2]===0){yield* statusMove(a,d,mv,pl);return false}
const r=calcDmg(a,d,mv);
if(!pl)r.dm=Math.max(1,Math.floor(r.dm*.7));
d.hp=Math.max(0,d.hp-r.dm);
if(!pl&&B.tr&&B.tr.safe&&d.hp<=0){d.hp=1;B.saved=true}
if(pl)B.bf=18;else B.bp=18;
sfx('hit');
yield* syncHp();
yield* wait(6);
if(B.saved){B.saved=false;yield* say(eunn(nm(d))+' 간신히 버텼다!',26)}
if(r.crit)yield* say('급소에 맞았다!',20);
if(r.e>1)yield* say('효과가 굉장했다!',22);else if(r.e<1&&r.e>0)yield* say('효과가 별로인 듯하다...',22);
const ef=mv[5];
if(ef&&ef[0]==='s'&&d.hp>0&&Math.random()*100<ef[2])yield* inflict(d,ef[1],pl,false);
return d.hp<=0}
function* sendOut(i){B.pi=i;B.pm=G.party[i];B.xs.l=B.pm.l;B.xs.x=B.pm.x;B.dp=B.pm.hp;B.fp=0;B.showP=true;yield* say('가라! '+nm(B.pm)+'!',26)}
function* gainXp(m,xp){
const lead=B&&m===B.pm;
let left=xp;
while(left>0){
const nd=need(m.l),add=Math.min(left,nd-m.x);
if(lead){
const x0=m.x,n=Math.max(10,Math.min(70,Math.round(add/nd*90)));
for(let i=1;i<=n;i++){B.xs.x=x0+add*i/n;if((i&3)===0)sfx('exp');yield}}
m.x+=add;left-=add;
if(m.x>=nd){
m.x=0;
const o={hp:m.mhp,at:m.at,df:m.df,sd:m.sd};
m.l++;calc(m);m.hp+=m.mhp-o.hp;
if(lead){B.dp=m.hp;B.xs.l=m.l;B.xs.x=0}
sfx('lv');
yield* say(eunn(nm(m))+' 레벨 '+m.l+'로 올랐다!',46,false,true);
ui.lvup={m,o,t:0};
yield* wait(50);
ui.lvup.t=1;
for(;;){yield;if(P.a||P.b)break}
ui.lvup=null;
yield* learnNew(m);
const sp=SP[m.s];if(sp.evL&&m.l>=sp.evL)m.evo=true}}
if(lead){B.xs.l=m.l;B.xs.x=m.x}}
function* award(f){
const base=Math.floor(f.l*10*(B.tr?1.5:1)),lead=B.pm;
B.hideF=true;
if(lead.hp>0){yield* say(eunn(nm(lead))+' 경험치 '+base+'를 얻었다!',50,false,true);yield* gainXp(lead,base)}
const half=Math.max(1,base>>1);let shared=false;
for(let i=0;i<G.party.length;i++){
const m=G.party[i];
if(m===lead||m.hp<=0)continue;
if(!shared){shared=true;yield* say('나머지 생물체도 경험치를 '+half+'씩 나눠 받았다!',50,false,true)}
yield* gainXp(m,half)}}
function* foeFaint(){
const f=B.fm;
sfx('faint');
for(let i=1;i<=20;i++){B.ff=i/20;yield}
yield* say('상대 '+eunn(nm(f))+' 쓰러졌다!',26);
yield* award(f);
if(B.fi+1<B.foes.length){
B.fi++;B.fm=B.foes[B.fi];B.df=B.fm.hp;B.ff=0;B.hideF=false;dexS(B.fm);
yield* say(eunn(B.tr.name)+' '+eul(nm(B.fm))+' 내보냈다!',30);
return true}
return false}
function* playerFaint(){
const m=B.pm;
sfx('faint');
for(let i=1;i<=20;i++){B.fp=i/20;yield}
B.showP=false;
yield* say(eunn(nm(m))+' 쓰러졌다!',30);
if(firstAlive()<0){yield* say(eunn(PN)+' 눈앞이 캄캄해졌다...',50);return 'lose'}
for(;;){
const idx=yield* partyScreen('swap','내보낼 생물체');
if(idx>=0&&G.party[idx].hp>0){yield* sendOut(idx);return 'ok'}
if(idx>=0)yield* say('기절한 생물체는 싸울 수 없다!',30)}}
function* throwBall(id){
G.bag[id]--;
yield* say(eunn(PN)+' '+eul(ITEMS[id].n)+' 던졌다!',14);
sfx('ball');
const bl={x:28,y:76,a:0};B.ball=bl;
for(let i=1;i<=22;i++){bl.x=28+94*i/22;bl.y=76-46*i/22-Math.sin(i/22*Math.PI)*24;yield}
B.showF=false;
for(let i=0;i<10;i++){bl.y+=1.5;yield}
const f=B.fm,bi=ITEMS[id];
let bm=bi.bm;
if(bi.bt&&bi.bt.indexOf(SP[f.s].t)>=0)bm*=bi.bx;
if(bi.fl&&B.opt&&B.opt.flee)bm*=bi.bx;
const p=bm>=90?1:Math.min(.95,(.4+.5*(1-f.hp/f.mhp)+(f.st?.15:0))*bm*(SP[f.s].cr||1)),ok=Math.random()<p,sh=ok?3:(Math.random()*3)|0;
for(let i=0;i<sh;i++){yield* wait(18);bl.a=1;yield* wait(5);bl.a=-1;yield* wait(5);bl.a=0;sfx('sel')}
yield* wait(14);
if(ok){
sfx('lv');
yield* say('신난다! '+eul(nm(f))+' 잡았다!',30);
f.st=0;f.sc=0;f.ga=0;f.gd=0;dexC(f);
if(G.party.length<6)G.party.push(f);else{G.box.push(f);yield* say('손이 가득 차서 '+eunn(nm(f))+' 보관함으로 보냈다!',30)}
return true}
B.ball=null;B.showF=true;
yield* say('앗! 채집통에서 빠져나왔다!',26);
return false}
function* pickMove(){
const pm=B.pm;B.mode='moves';B.msel=0;
for(;;){
yield;
const d=P.dir,n=pm.mv.length;let s=B.msel;
if(d===0)s+=2;else if(d===1)s-=2;else if(d===2)s-=1;else if(d===3)s+=1;
if(d>=0&&s>=0&&s<n&&s!==B.msel){B.msel=s;sfx('sel')}
if(P.a){
if(pm.pp[B.msel]<=0){B.mode='text';yield* say('남은 횟수가 없다!',24);B.mode='moves';continue}
sfx('ok');return B.msel}
if(P.b)return -1}}
function* pickAct(){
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
if(!any){B.mode='text';return{k:'fight',i:-1}}
const r=yield* pickMove();
if(r>=0){B.mode='text';return{k:'fight',i:r}}
B.mode='menu'
}else if(B.sel===1){
const it=yield* bagPick(true);
if(it>=0&&ITEMS[it].k==='ball'){
if(B.tr){B.mode='text';yield* say('조사원의 생물체는 잡을 수 없다!',30);B.mode='menu';continue}
B.mode='text';return{k:'ball',id:it}}
if(it>=0){
const idx=yield* partyScreen('item','누구에게 쓸까요?');
if(idx>=0){
const m=G.party[idx];
if(!itemOk(m,it)){B.mode='text';yield* say('효과가 없다!',24);B.mode='menu';continue}
B.mode='text';return{k:'potion',id:it,i:idx}}}
B.mode='menu'
}else if(B.sel===2){
const idx=yield* partyScreen('swap','교체할 생물체');
if(idx>=0){
if(idx===B.pi||G.party[idx].hp<=0){B.mode='text';yield* say(idx===B.pi?'이미 싸우고 있다!':'기절해서 나갈 수 없다!',26);B.mode='menu';continue}
B.mode='text';return{k:'swap',i:idx}}
B.mode='menu'
}else{B.mode='text';return{k:'run'}}}}
function* battle(foes,tr,opt){
const b={foes,fi:0,tr,opt,pm:null,xs:null,hideF:false,fm:foes[0],pi:firstAlive(),dp:0,df:foes[0].hp,bp:0,bf:0,lp:0,lf:0,fp:0,ff:0,showP:false,showF:false,trShow:false,mode:'text',sel:0,msel:0,ball:null,slide:0,result:''};
b.pm=G.party[b.pi];b.dp=b.pm.hp;b.xs={l:b.pm.l,x:b.pm.x};B=b;dexS(b.fm);
mode='battle';
yield* fade(0,10);
if(tr){
b.trShow=true;
yield* say(eunn(tr.name)+' 승부를 걸어왔다!',34);
b.trShow=false;b.showF=true;
yield* say(eunn(tr.name)+' '+eul(nm(b.fm))+' 내보냈다!',30)
}else{
b.showF=true;
yield* say('앗! 떠돌이 '+iga(nm(b.fm))+' 나타났다!',34)}
WX=cur.wx||0;
if(WX)yield* say(WXM[WX],34);
yield* sendOut(b.pi);
for(;;){
const act=yield* pickAct();
if(act.k==='run'){
if(b.tr){yield* say('조사원와의 승부에서는 도망칠 수 없다!',30);continue}
if(Math.random()<Math.min(.95,Math.max(.3,.55+(b.pm.sd-b.fm.sd)/60))){yield* say('무사히 도망쳤다!',30);b.result='run';break}
yield* say('도망칠 수 없었다!',30)
}else if(act.k==='potion'){
const m=G.party[act.i];
G.bag[act.id]--;const imsg=itemApply(m,act.id);sfx('heal');
yield* syncHp();
yield* say(eunn(nm(m))+' '+imsg,26)
}else if(act.k==='swap'){
yield* say('돌아와, '+nm(b.pm)+'!',22);
b.showP=false;yield* wait(6);
yield* sendOut(act.i)
}else if(act.k==='ball'){
if(yield* throwBall(act.id)){b.result='caught';break}}
if(act.k==='fight'){
const pm=b.pm,fm=b.fm,fi=foeChoose(fm,pm);
const pf=spdV(pm)>spdV(fm)||(spdV(pm)===spdV(fm)&&Math.random()<.5);
for(let k=0;k<2;k++){
const pl=k===0?pf:!pf;
if(b.pm.hp<=0||b.fm.hp<=0)break;
if(pl){if(yield* doAtk(b.pm,b.fm,act.i,true))break}
else{if(yield* doAtk(b.fm,b.pm,fi,false))break}}
}else if(b.fm.hp>0&&b.pm.hp>0){
yield* doAtk(b.fm,b.pm,foeChoose(b.fm,b.pm),false)}
yield* residual();
if(b.fm.hp<=0){
const more=yield* foeFaint();
if(!more){b.result='win';break}}
if(b.pm.hp<=0){
const r=yield* playerFaint();
if(r==='lose'){b.result='lose';break}}
if(b.opt&&b.opt.flee&&b.fm.hp>0&&b.pm.hp>0&&Math.random()<.4){yield* say(eunn(nm(b.fm))+' 도망쳐 버렸다!',30);b.result='fled';break}}
if(b.result==='win'&&b.tr){
if(b.tr.lose)yield* say(b.tr.lose);
G.money+=b.tr.rw;
yield* say(eunn(PN)+' 상금 '+b.tr.rw+'원을 받았다!',34)}
yield* fade(1,12);
for(let i=0;i<G.party.length;i++){const m=G.party[i];m.st=0;m.sc=0;m.ga=0;m.gd=0}
const res=b.result;B=null;
return res}
function* transition(){
for(let i=0;i<3;i++){flash=1;yield* wait(4);flash=0;yield* wait(4)}
yield* fade(1,14)}
function* evolve(m){
const sp=SP[m.s],to=sp.evT;
yield* fade(1,10);
ui.evo={a:MS[m.s],b:MS[to],t:0,end:100};mode='evo';
yield* fade(0,10);
yield* say('어라? '+nm(m)+'의 모습이...!',30);
const e=ui.evo;
for(let i=0;i<100;i++){e.t=i;if(i===30)sfx('lv');yield}
e.t=100;
const o=m.mhp,old=nm(m);
m.s=to;calc(m);m.hp+=m.mhp-o;m.evo=false;dexC(m);
sfx('lv');
yield* say('축하합니다! '+eunn(old)+' '+eul(nm(m))+'로 진화했다!',0);
yield* fade(1,10);
ui.evo=null;mode='world';
yield* fade(0,10)}
function* fight(foes,tr,opt){
yield* transition();
const r=yield* battle(foes,tr,opt);
mode='world';
if(r==='lose'){
healAll();
const rs=G.respawn;enterMap(rs.m,rs.x,rs.y,rs.d);
yield* fade(0,16);
yield* say('정신을 차려보니 생물체들이 모두 회복되어 있다!',0);
return r}
yield* fade(0,12);
for(let i=0;i<G.party.length;i++)if(G.party[i].evo)yield* evolve(G.party[i]);
G.cd=3;
return r}
