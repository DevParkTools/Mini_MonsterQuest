'use strict';
function* partyScreen(md,title,list){
const L=list||G.party,sc={t:'party',sel:0,top:0,title:title||'생물체',md,list:L};
ui.scr=sc;
for(;;){
yield;
const d=P.dir;
if(d===0&&sc.sel<L.length-1){sc.sel++;sfx('sel')}
if(d===1&&sc.sel>0){sc.sel--;sfx('sel')}
if(sc.sel<sc.top)sc.top=sc.sel;
if(sc.sel>=sc.top+6)sc.top=sc.sel-5;
if(P.a){
sfx('ok');
if(md==='view'){sc.sel=yield* summary(sc.sel);ui.scr=sc}
else{ui.scr=null;return sc.sel}}
if(P.b){ui.scr=null;return -1}}}
function* summary(i){
const sc={t:'sum',i};ui.scr=sc;
for(;;){
yield;
if(P.dir===2&&sc.i>0){sc.i--;sfx('sel')}
if(P.dir===3&&sc.i<G.party.length-1){sc.i++;sfx('sel')}
if(P.a||P.b)return sc.i}}
function* pickStarter(){
const sc={t:'starter',sel:0};ui.scr=sc;
for(;;){
yield;
const d=P.dir;
if(d===2&&sc.sel>0){sc.sel--;sfx('sel')}
if(d===3&&sc.sel<2){sc.sel++;sfx('sel')}
if(P.a){sfx('ok');ui.scr=null;return sc.sel}}}
function* shopScreen(stock){
const sc={t:'shop',sel:0,top:0,list:stock.concat([-1]),msg:'',mt:0,mc:'#d02020'};
ui.scr=sc;
for(;;){
yield;
if(sc.mt>0)sc.mt--;
const d=P.dir,n=sc.list.length;
if(d===0&&sc.sel<n-1){sc.sel++;sfx('sel')}
if(d===1&&sc.sel>0){sc.sel--;sfx('sel')}
if(sc.sel<sc.top)sc.top=sc.sel;else if(sc.sel>sc.top+3)sc.top=sc.sel-3;
if(P.b){ui.scr=null;return}
if(P.a){
const id=sc.list[sc.sel];
if(id<0){ui.scr=null;return}
const it=ITEMS[id];
if(G.money<it.price){sc.msg='돈이 부족해요!';sc.mc='#d02020';sc.mt=70}
else{G.money-=it.price;G.bag[id]++;sfx('ok');sc.msg='구입했다! (보유 '+G.bag[id]+'개)';sc.mc='#2060c0';sc.mt=70}}}}
function* bagPick(inB){
const L=[];
for(let i=0;i<ITEMS.length;i++){const k=ITEMS[i].k;if(G.bag[i]>0&&(inB?(k==='heal'||k==='cure'||k==='ball'||k==='pp'):k!=='ball'))L.push(i)}
L.push(-1);
const sc={t:'bag',sel:0,top:0,list:L,msg:'',mt:0};
ui.scr=sc;
for(;;){
yield;
if(sc.mt>0)sc.mt--;
const d=P.dir,n=L.length;
if(d===0&&sc.sel<n-1){sc.sel++;sfx('sel')}
if(d===1&&sc.sel>0){sc.sel--;sfx('sel')}
if(sc.sel<sc.top)sc.top=sc.sel;else if(sc.sel>sc.top+3)sc.top=sc.sel-3;
if(P.b){ui.scr=null;return -1}
if(P.a){
const id=L[sc.sel];
if(id<0){ui.scr=null;return -1}
sfx('ok');ui.scr=null;return id}}}
function learnList(m){return SP[m.s].ls}
function* learnNew(m){
const ls=learnList(m);
for(let i=0;i<ls.length;i++){
if(ls[i][0]===m.l&&m.mv.indexOf(ls[i][1])<0){
const id=ls[i][1];
if(m.mv.length<4){m.mv.push(id);m.pp.push(MV[id][4])}
else{let w=-1;for(let j=0;j<4;j++)if(MV[m.mv[j]][2]>0&&(w<0||MV[m.mv[j]][2]<MV[m.mv[w]][2]))w=j;if(w<0)w=0;m.mv[w]=id;m.pp[w]=MV[id][4]}
yield* say(eunn(nm(m))+' '+eul(MV[id][0])+' 배웠다!',30)}}}
function* teachTM(m,id){
const mid=ITEMS[id].mv,mv=MV[mid];
if(m.mv.indexOf(mid)>=0){yield* say(eunn(nm(m))+' 이미 알고 있는 기술이다!',26);return false}
if(ITEMS[id].k==='tm'&&mv[1]!==0&&mv[1]!==SP[m.s].t){yield* say('타입이 맞지 않아 배울 수 없다!',26);return false}
if(m.mv.length<4){m.mv.push(mid);m.pp.push(mv[4])}
else{
yield* say(eunn(nm(m))+' '+eul(mv[0])+' 배우려 한다. 잊을 기술을 고르세요.',0,true);
const nms=[];for(let i=0;i<4;i++)nms.push(MV[m.mv[i]][0]);
nms.push('그만두기');
const i=yield* menu(nms,70,6,86,1,true,0);
ui.dlg=null;
if(i<0||i>=4)return false;
m.mv[i]=mid;m.pp[i]=mv[4]}
sfx('lv');
yield* say(eunn(nm(m))+' '+eul(mv[0])+' 배웠다!',30);
return true}
function applyScreen(){
const el=document.documentElement;
try{
if(S.lock){
if(!document.fullscreenElement&&el.requestFullscreen)el.requestFullscreen().catch(()=>{});
if(screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(()=>{})
}else if(screen.orientation&&screen.orientation.unlock)screen.orientation.unlock()
}catch(e){}}
function toggleFull(){
try{
if(document.fullscreenElement){if(document.exitFullscreen)document.exitFullscreen()}
else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>{})
}catch(e){}}
function* settings(){
let sel=0;
for(;;){
const items=['효과음  '+(S.snd?'켜짐':'꺼짐'),'음악  '+(S.bgm?'켜짐':'꺼짐'),'음량  '+['작게','보통','크게'][S.vol],'이동 속도  '+['느림','보통','빠름'][S.spd],'글자 속도  '+(S.fast?'빠름':'보통'),'조이스틱  '+['자동','항상 표시','숨김'][S.joy],'전체 화면  '+(document.fullscreenElement?'켜짐':'꺼짐'),'가로 모드 고정  '+(S.lock?'켜짐':'꺼짐'),'처음부터 다시 시작','닫기'];
const i=yield* menu(items,6,2,148,1,true,sel,13);
if(i<0||i===9)return '';
sel=i;
if(i===0){S.snd=!S.snd;saveS();if(S.snd){ac();sfx('ok')}}
else if(i===1){S.bgm=!S.bgm;saveS()}
else if(i===2){S.vol=(S.vol+1)%3;saveS();ac();if(mg)mg.gain.value=.5*VOLM[S.vol];sfx('ok')}
else if(i===3){S.spd=(S.spd+1)%3;saveS()}
else if(i===4){S.fast=!S.fast;saveS()}
else if(i===5){S.joy=(S.joy+1)%3;saveS();resize()}
else if(i===6){toggleFull();yield* wait(20)}
else if(i===7){S.lock=!S.lock;saveS();applyScreen()}
else{
if(yield* yn('정말 처음부터 다시 시작할까요?\n모든 진행이 사라집니다.')){yield* fade(1,14);resetGame();return 'restart'}}}}
function* settingsOnly(){yield* settings()}
function* bagOnly(){yield* bagField()}
function* monOnly(){if(G.party.length)yield* partyScreen('view','생물체 상태');else yield* say('아직 생물체가 없다.',24)}
function* dexScreen(){
const sc={t:'dex',sel:0,det:false,top:0};ui.scr=sc;
for(;;){
yield;
const d=P.dir,n=SP.length;
if(!sc.det&&d>=0){let q=sc.sel;if(d===0)q+=2;else if(d===1)q-=2;else if(d===2)q-=1;else if(d===3)q+=1;if(q>=0&&q<n&&q!==sc.sel){sc.sel=q;sfx('sel');const r=q>>1;if(r<sc.top)sc.top=r;else if(r>sc.top+4)sc.top=r-4}}
if(P.a){if(sc.det)sc.det=false;else if(G.dex.s[sc.sel]){sfx('ok');sc.det=true}}
if(P.b){if(sc.det)sc.det=false;else{ui.scr=null;return}}}}
function* pauseMenu(){
ui.money=true;
let sel=0;
for(;;){
const i=yield* menu(['생물체 상태','도감','가방','특기','저장','설정','닫기'],80,4,78,1,true,sel);
if(i<0||i===6)break;
sel=i;
if(i===0){if(G.party.length)yield* partyScreen('view','생물체');else yield* say('아직 생물체가 없다.',24)}
else if(i===1)yield* dexScreen();
else if(i===2)yield* bagField();
else if(i===3){if((yield* hmMenu())==='fly')break}
else if(i===4){
if(yield* yn(readSave()?'기존 저장을 덮어쓰고\n저장할까요?':'지금까지의 모험을\n저장할까요?'))yield* say(saveGame()?'저장했다!':'저장에 실패했다...',24)}
else{const r=yield* settings();if(r==='restart')return}}
ui.money=false}
function* hmMenu(){
const L=[];for(let i=33;i<=37;i++)if(knows(i))L.push(i);
if(!L.length){yield* say('배운 특기가 없다.',24);return}
const nms=[];for(let i=0;i<L.length;i++)nms.push(MV[L[i]][0]);
nms.push('닫기');
const c=yield* menu(nms,80,4,78,1,true,0);
if(c<0||c>=L.length)return;
const id=L[c];
if(id===33||id===35){yield* say('눈앞의 대상을 향해\nA버튼을 눌러 사용한다.',24);return}
if(id===34){yield* say('물가를 바라보고\nA버튼을 눌러 사용한다.',24);return}
if(id===36){if(!cur.dark){yield* say('여기서는 쓸 필요가 없다.',24);return}G.lit=cur.k;sfx('heal');yield* say('주변이 환하게 밝아졌다!',24);return}
if(!cur.ttl||cur.dark||cur.nofly){yield* say('여기서는 날 수 없다!',24);return}
const ks=[],nn=[];
for(const k in G.fly)if(FLY[k]&&k!==cur.k){ks.push(k);nn.push(FLY[k].n)}
if(!ks.length){yield* say('날아갈 수 있는 곳이 없다.',24);return}
nn.push('취소');
const j=yield* menu(nn,70,4,86,1,true,0);
if(j<0||j>=ks.length)return;
yield* fade(1,10);
G.surf=false;
enterMap(ks[j],FLY[ks[j]].x,FLY[ks[j]].y,0);
yield* fade(0,10);
return 'fly'}
