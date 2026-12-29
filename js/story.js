'use strict';
function* talkMom(){
yield* say('엄마: '+PN+', 몸조심하고 다녀오렴!');
if(G.flags.starter){healAll();sfx('heal');yield* say('엄마: 푹 쉬었다 가렴. 생물체들도 모두 건강해졌단다!')}}
function* talkRivalIdle(){
if(!G.flags.starter)yield* say(RN+': 대장님이 한 마리 고르라고 하셨는데... 너 먼저 골라!');
else yield* say(RN+': 흥, 두고 보자!')}
function* talkProf(){
if(G.flags.leader){yield* say('대장: 깃털도장을 얻었다고? 대단하구나!');yield* say('대장: 동쪽 가로등마을 너머에는 아직 가 보지 못한 땅이 있다네. 언젠가 함께 탐험하세!');return}
if(G.flags.starter){yield* say('대장: 모험은 잘 되어 가나? 아파트시 지부의 지부장 하람에게 도전해 보게!');return}
yield* say('대장: 오오, '+PN+'! 기다리고 있었다.');
yield* say('대장: 지구에는 인간을 부리는 생물체가 아주 많다네.');
yield* say('대장: 여기 세 마리 중에서 한 마리를 파트너로 골라 보거라.');
let pick=0;
for(;;){
pick=yield* pickStarter();
const s=SP[STR[pick]];
if(yield* yn(eul(s.n)+' 고르겠나?\n('+TN[s.t]+' 타입)'))break}
const sid=STR[pick];
G.party.push(mkMon(sid,5));dexC(G.party[0]);G.rs=RIV[sid];G.bag[0]=5;G.bag[1]=0;G.bag[2]=8;
sfx('lv');
yield* say(eunn(PN)+' '+eul(SP[sid].n)+' 손에 넣었다!');
yield* say('대장: 에너지바 5개와 채집통 8개도 가져가게.');
yield* say('대장: 떠돌이 생물체는 약하게 만든 뒤 채집통으로 잡을 수 있다네!');
G.flags.starter=true;
const rv=cur.npcs[1];
rv.d=3;
yield* say(RN+': 흥, 그럼 나는 '+eul(SP[G.rs].n)+' 고르겠어!');
yield* notice(rv);
yield* approach(rv);
yield* say(RN+': '+PN+', 한 판 붙자!');
const r=yield* fight([mkMon(G.rs,3)],{name:RN,ch:'rival',rw:100,safe:true,lose:RN+': 으윽... 다음엔 지지 않겠어!'});
G.flags.rival1=true;rv.vis=false;
if(r==='lose')return;
yield* say('대장: 좋은 승부였네! 생물체들이 지쳤을 테니 치료해 주겠네.');
yield* healScene();
yield* say('대장: 마을 북쪽 길을 따라가면 아파트시가 나온다네.');
yield* say('대장: 분리수거장에서 생물체를 더 잡아 키워 보게!')}
function* rival3(){
G.flags.rival3=true;
const rv=npcById(cur,'rival3');
rv.vis=true;
yield* notice(rv);
yield* approach(rv);
yield* say(RN+': 여기까지 왔네, '+PN+'! 하람을 이겼다는 소문이 여기까지 들렸어.');
yield* say(RN+': 나도 그동안 엄청 훈련했다고! 마지막으로 한 판 붙자!');
const r=yield* fight([mkMon(G.rs,10),mkMon(8,9)],{name:RN,ch:'rival',rw:400,lose:RN+': 으윽... 역시 너는 강해!'});
rv.vis=false;
if(r==='lose')return;
yield* say(RN+': 좋아, 인정할게. 네가 나보다 한 수 위야.');
yield* say(RN+': 하지만 다음엔 내가 이길 거야. 호수 건너편에서 기다릴게!')}
function* rival2(){
G.flags.rival2=true;
const rv=cur.npcs[cur.npcs.length-1];
yield* notice(rv);
yield* approach(rv);
yield* say(RN+': 어이, '+PN+'! 또 만났네!');
yield* say(RN+': 내 생물체도 한층 강해졌다고!');
const r=yield* fight([mkMon(G.rs,6)],{name:RN,ch:'rival',rw:300,lose:RN+': 큭... 지부장 하람은 만만치 않을 거야. 조심해!'});
rv.vis=false;
if(r==='lose')return}
function qitm(m,x,y,q,msg){(m.items||(m.items=[])).push({x,y,i:-1,n:0,k:'it_'+m.k+x+'_'+y,q,msg})}
function itm(m,x,y,i,n){(m.items||(m.items=[])).push({x,y,i,n,k:'it_'+m.k+x+'_'+y})}
function* pickItem(it){
if(it.i<0){G.flags[it.k]=true;G.flags[it.q]=true;sfx('ok');yield* say(it.msg,40);return}
G.flags[it.k]=true;G.bag[it.i]+=it.n;sfx('ok');
yield* say(eunn(PN)+' '+ITEMS[it.i].n+' '+it.n+'개를 주웠다!',40)}
function lbl(m,x,y,t,k){(m.lbl||(m.lbl=[])).push({x,y,t,k,w:0})}
function* boxScreen(){
for(;;){
yield* say('어떻게 하시겠어요?',0,true);
const i=yield* menu(['꺼내기','맡기기','닫기'],86,BOXY-54,72,1,true,0);
ui.dlg=null;
if(i<0||i===2)return;
if(i===0){
if(!G.box.length){yield* say('보관함이 비어 있어요.');continue}
if(G.party.length>=6){yield* say('손이 가득 찼어요. 먼저 맡겨 주세요.');continue}
const k=yield* partyScreen('swap','꺼낼 생물체 ('+G.box.length+')',G.box);
if(k>=0){const m=G.box.splice(k,1)[0];G.party.push(m);sfx('ok');yield* say(eunn(nm(m))+' 파티에 합류했다!',26)}
}else{
if(G.party.length<=1){yield* say('마지막 한 마리는 맡길 수 없어요.');continue}
const k=yield* partyScreen('swap','맡길 생물체',G.party);
if(k>=0){
let alive=0;for(let j=0;j<G.party.length;j++)if(j!==k&&G.party[j].hp>0)alive++;
if(!alive){yield* say('싸울 수 있는 생물체가 없어지면 안 돼요!');continue}
const m=G.party.splice(k,1)[0];G.box.push(m);sfx('ok');yield* say(eunn(nm(m))+' 보관함으로 갔다.',26)}}}}
function* talkNurse(){
yield* say('충전소에 어서 오세요!');
for(;;){
yield* say('무엇을 도와 드릴까요?',0,true);
const i=yield* menu(['생물체 회복','보관함','나가기'],86,BOXY-54,72,1,true,0);
ui.dlg=null;
if(i===0){
yield* say('그럼 생물체를 맡아 둘게요!',20);
yield* healScene();
yield* say('기다리셨습니다! 생물체가 모두 건강해졌어요!');
if(saveGame())yield* say('(진행 상황이 자동으로 저장되었어요)',34)}
else if(i===1)yield* boxScreen();
else break}
yield* say('또 오세요!')}
function* talkClerk(){
yield* say('어서 오세요! 필요한 물건을 골라 보세요.');
yield* shopScreen(cur.stock||[0,1,2]);
yield* say('또 오세요!')}
function* talkCityMom(){
if(G.flags.cityGift){yield* say('아주머니: 모험 잘하고 있니? 몸조심하렴!');return}
G.flags.cityGift=true;
yield* say('아주머니: 어머, 모험가구나! 이거 가져가렴.');
G.bag[0]+=3;sfx('ok');
yield* say(eunn(PN)+' 에너지바 3개를 받았다!')}
function* talkAngler(){
if(G.flags.rod){yield* say('낚시꾼: 호수는 오늘도 평화롭구나. 물가를 향해 A를 눌러 낚싯대를 던져 보렴!');return}
if(!G.flags.angGift){
G.flags.angGift=true;
yield* say('낚시꾼: 오오, 먼 길을 왔구나! 이걸 받아라.');
G.bag[1]+=2;G.bag[2]+=3;sfx('ok');
yield* say(eunn(PN)+' 고급에너지바 2개와 채집통 3개를 받았다!')}
G.flags.rod=true;
yield* say('낚시꾼: 그리고 이 낚싯대도 주마. 물가를 바라보고 A를 누르면 던질 수 있단다.');
sfx('lv');
yield* say(eunn(PN)+' 낚싯대를 받았다!')}
function* talkRibbon(){
if(G.flags.q1done){yield* say('소녀: 리본 덕분에 기분이 좋아! 고마워!');return}
if(G.flags.q_ribbon){
yield* say('소녀: 어머, 내 리본이야! 찾아 줬구나!');
G.bag[4]+=1;G.flags.q1done=true;sfx('ok');
yield* say(eunn(PN)+' 새 부품 1개를 받았다!');return}
yield* say('소녀: 엉엉... 가로수길 어딘가에서 빨간 리본을 잃어버렸어.');
yield* say('소녀: 혹시 발견하면 가져다줄래?')}
function* talkQ2(){
if(G.flags.q2done){yield* say('청년: 에너지바 덕에 살았어! 고마워!');return}
yield* say('청년: 크윽... 모험 중에 약이 다 떨어졌어. 에너지바 하나만 나눠 줄 수 있을까?');
if(G.bag[0]<=0){yield* say('(에너지바가 없다...)');return}
if(yield* yn('에너지바 1개를 줄까?')){
G.bag[0]--;G.flags.q2done=true;G.bag[3]+=3;sfx('ok');
yield* say('청년: 고마워! 보답으로 이걸 줄게!');
yield* say(eunn(PN)+' 상태에너지바 3개를 받았다!')
}else yield* say('청년: 그렇군... 어쩔 수 없지.')}
function* talkQ3(){
if(G.flags.q3done){yield* say('청년: 멀티탭 덕에 좋은 연구를 했어. 고마워!');return}
if(G.dex.c[8]){
yield* say('청년: 오오! 멀티탭을 도감에 등록했구나! 대단해!');
G.bag[8]+=1;G.flags.q3done=true;sfx('ok');
yield* say(eunn(PN)+' 설명서 찌릿불꽃을 받았다!');return}
yield* say('청년: 나는 생물체 연구가야. 멀티탭을 잡은 조사원을 찾고 있어.');
yield* say('청년: 멀티탭은 분리수거장에서 만날 수 있어. 잡으면 다시 와 줘!')}
function* talkCaptain(){
yield* say('선장: 바다 너머에는 아직 지도에 없는 땅이 있다네.');
yield* say('선장: 이 마을 지부의 지부장 세라는 파도를 다루는 달인이지.');
yield* say('선장: 물 타입에는 풀이나 전기 타입으로 맞서면 좋다네.')}
function* talkDexGirl(){
let c=0;for(let i=0;i<SP.length;i++)c+=G.dex.c[i];
yield* say('연구원: 나는 대장님의 조수야. 도감을 얼마나 채웠는지 봐 줄게!');
yield* say('연구원: 지금까지 '+c+'마리를 잡았구나!');
let got=false;
if(c>=4&&!G.flags.dx4){G.flags.dx4=true;G.bag[1]+=3;got=true;sfx('ok');yield* say('4마리 달성! 고급에너지바 3개를 받았다!')}
if(c>=8&&!G.flags.dx8){G.flags.dx8=true;G.bag[2]+=10;G.bag[3]+=3;got=true;sfx('ok');yield* say('8마리 달성! 채집통 10개와 상태에너지바 3개를 받았다!')}
if(c>=12&&!G.flags.dx12){G.flags.dx12=true;G.bag[4]+=3;G.bag[7]+=1;got=true;sfx('ok');yield* say('12마리 달성! 새 부품 3개와 설명서 나뭇잎휘기를 받았다!')}
if(c>=SP.length&&!G.flags.dxall){G.flags.dxall=true;G.bag[4]+=5;G.bag[2]+=20;got=true;sfx('lv');yield* say('도감 완성! 새 부품 5개와 채집통 20개를 받았다! 축하해!')}
if(!got){
const nx=c<4?4:c<8?8:c<12?12:SP.length;
if(c>=SP.length)yield* say('연구원: 도감을 완성했구나! 정말 대단해!');
else yield* say('연구원: 다음 목표는 '+nx+'마리야! 힘내!')}}
function* talkMaster(){
yield* say('명인: 두 지부를 모두 깬 조사원로군.');
if(!(yield* yn('나와 승부해 보겠나?\n(몇 번이든 도전할 수 있다)'))){yield* say('명인: 언제든 다시 오게.');return}
let lv=0;for(let i=0;i<G.party.length;i++)lv=Math.max(lv,G.party[i].l);
lv=Math.min(45,lv+2);
const r=yield* fight([mkMon(11,lv),mkMon(13,lv),mkMon(15,lv)],{name:'명인 철강',ch:'master',rw:800,lose:'명인 철강: 아직 멀었군!'});
if(r==='win')yield* say('명인 철강: 훌륭하네! 또 도전하게나.')}
function* rival4(){
G.flags.rival4=true;
const rv=npcById(cur,'rival4');
rv.vis=true;
yield* notice(rv);
yield* approach(rv);
yield* say(RN+': 드디어 왔구나, '+PN+'! 여기서 기다리고 있었어.');
yield* say(RN+': 그런데 말이야, 항구 창고에 검은 옷을 입은 무리가 드나들더라. 리모컨단이라고 했지?');
yield* say(RN+': 아무튼 호수를 건너 여기까지 온 걸 보면 실력이 대단하네. 먼저 제대로 붙어 보자!');
const r=yield* fight([mkMon(SP[G.rs].evT,13),mkMon(8,12),mkMon(7,13)],{name:RN,ch:'rival',rw:600,lose:RN+': 으윽... 아직 부족한가!'});
rv.vis=false;
if(r==='lose')return;
yield* say(RN+': ...졌다. 정말 강해졌구나.');
yield* say(RN+': 지부 문이 잠겨 있던데, 창고 쪽 소동 때문인가 봐. 네가 먼저 가 봐. 나는 더 강해져서 돌아올게!')}
function* rk1(){
const a=npcById(cur,'rk1a'),b=npcById(cur,'rk1b');
yield* notice(a);
yield* approach(a);
yield* say('검은 옷의 남자: 어이, 꼬마. 이 길은 지금부터 우리 리모컨단이 접수했다!');
yield* say('단원: 곧 이 숲의 생물체들을 전부 모을 거야. 방해하려면 승부로 해라!');
const r=yield* fight([mkMon(9,7),mkMon(10,7)],{name:'리모컨단 단원',ch:'grunt',rw:300,lose:'단원: 흥, 오늘은 운이 좋았군!'});
if(r!=='win')return;
G.flags.rk1=true;
yield* say('단원: 으윽... 이 정도 실력이라니. 보스께 보고해야겠어.');
yield* say('다른 단원: 가로등마을 호수의 만능 리모컨만 손에 넣으면 우리 계획은 완성이다! 가자!');
a.vis=false;b.vis=false;
yield* say(PN+': 리모컨단... 가로등마을이 위험하다!');
G.bag[0]+=2;sfx('ok');
yield* say('단원이 떨어뜨린 에너지바 2개를 주웠다!')}
function* rk2(){
const a=npcById(cur,'rk2a'),b=npcById(cur,'rk2b');
yield* notice(a);
yield* approach(a);
yield* say('단원: 으헤헤, 호수에 빠진 만능 리모컨은 거의 다 건졌군.');
yield* say('단원: 앗! 숲에서 소동을 피운 꼬마가 여기까지 쫓아왔냐!');
const r=yield* fight([mkMon(9,8),mkMon(14,8),mkMon(6,8)],{name:'리모컨단 단원',ch:'grunt',rw:400,lose:'단원: 크하하, 만능 리모컨은 우리 거다!'});
if(r!=='win')return;
G.flags.rk2=true;
yield* say('단원: 쳇... 리모컨 건전지는 이미 넣었다고!');
yield* say('다른 단원: 나머지는 분리수거포구 창고로 옮겨 놨어. 보스께서 기다리신다. 철수!');
a.vis=false;b.vis=false;
yield* say(PN+': 분리수거포구 창고...! 서둘러 가 봐야겠어.');
if(!G.flags.leader)yield* say(PN+': 먼저 아파트시 지부를 클리어해야 길이 열린대. 실력을 쌓자!')}
function* rk3(){
const a=npcById(cur,'rk3a');
yield* notice(a);
yield* approach(a);
yield* say('서린: 어머, 여기까지 오다니. 단원들이 자꾸 당하는 이유가 있었네.');
yield* say('서린: 나는 리모컨단 간부 서린. 보스 묵운 님의 계획을 방해하게 둘 순 없어.');
const r=yield* fight([mkMon(10,12),mkMon(14,12),mkMon(9,13)],{name:'간부 서린',ch:'admin',rw:700,lose:'서린: 호호, 아직 멀었네.'});
if(r!=='win')return;
G.flags.rk3=true;
yield* say('서린: ...강하네. 하지만 늦었어. 만능 리모컨은 이미 분리수거포구 창고에 있으니까.');
yield* say('서린: 보스는 항구 창고 안쪽에 있어. 올 수 있다면 와 보렴.');
a.vis=false}
function* talkBoss(n){
if(G.flags.rk4){yield* say('...');return}
yield* say('묵운: 여기까지 쫓아오다니, 꽤 끈질기구나.');
yield* say('묵운: 만능 리모컨 하나면 어떤 생물체도 내 명령을 따르게 된다.');
yield* say('묵운: 모든 생물체는 채널을 돌리듯 다스려야 해. 방해하지 마라!');
const r=yield* fight([mkMon(9,15),mkMon(11,15),mkMon(15,15)],{name:'보스 묵운',ch:'boss',rw:1000,lose:'묵운: 후후, 리모컨은 사라지지 않는다.'});
if(r!=='win')return;
G.flags.rk4=true;
yield* say('묵운: 이럴 수가... 내 리모컨이...!');
yield* say('묵운: 하지만 이걸로 끝이 아니다. 리모컨은 또 모일 것이다!');
n.vis=false;
sfx('lv');
yield* say(eunn(PN)+' 만능 리모컨을 되찾았다!');
yield* say(PN+': 리모컨은 소파 틈에 숨겨야겠어. 거기라면 아무도 못 찾을 거야.');
G.bag[2]+=5;G.bag[4]+=2;
yield* say('창고 구석에서 채집통 5개와 새 부품 2개를 발견했다!');
yield* say('멀리서 지부 문이 열리는 소리가 들렸다. 이제 세라에게 도전할 수 있다!')}
function* talkLeader2(n){
if(!G.flags.leader2&&!(G.flags.d_g2t1&&G.flags.d_g2t2&&G.flags.d_g2t3)){yield* say('세라: 도전자 세 명을 먼저 쓰러뜨리고 오세요!');return}
if(G.flags.leader2){yield* say('세라: 정말 멋진 승부였어요. 또 만나요!');return}
if(G.flags.rk4)yield* say('세라: 창고 소식 들었어요. 리모컨단을 막아 주셔서 고마워요!');
yield* say('세라: 잘 왔어요! 저는 분리수거포구 지부의 지부장 세라!');
yield* say('세라: 바다와 얼음의 힘을 보여 드리죠!');
const r=yield* fight([mkMon(3,14),mkMon(15,15),mkMon(13,16)],{name:'지부장 세라',ch:'leader2',rw:1200,lose:'세라: 제가 졌네요... 훌륭한 승부였어요!'});
if(r!=='win')return;
G.flags.leader2=true;
npcById(world.town3,'master').vis=true;
sfx('lv');
yield* say('세라: 승리의 증표로 물결도장을 드릴게요. 받아 주세요!');
yield* say(eunn(PN)+' 물결도장을 손에 넣었다!');
yield* say('세라: 마을 남쪽 바닷가에는 은퇴한 명인이 계세요. 도전해 보세요!');
G.bag[16]++;sfx('ok');
yield* say(eunn(PN)+' 특기 나무치기를 받았다!');
yield* say('세라: 특기는 가방에서 생물체에게 가르칠 수 있어요. 길을 막은 나무 앞에서 A버튼을 눌러 보세요.');
yield* say('세라: 마을 북쪽 길이 열렸어요. 숲을 지나면 화단시가 나와요.');
yield* say('세라: 리모컨단의 남은 무리가 어딘가에 숨어 있을지도 몰라요. 조심하세요!');
syncNpcs()}
function* talkLeader(n){
if(!G.flags.leader&&!(G.flags.d_gt1&&G.flags.d_gt2&&G.flags.d_gt3)){yield* say('하람: 도전자 세 명을 먼저 쓰러뜨리고 오렴!');return}
if(G.flags.leader){yield* say('하람: 훌륭한 조사원아! 앞으로도 멋진 모험을 이어 가렴!');return}
yield* say('하람: 잘 왔다! 나는 아파트시 지부 지부장 하람!');
yield* say('하람: 종이비행기와 드론의 힘을 보여 주마!');
const r=yield* fight([mkMon(6,7),mkMon(7,9)],{name:'지부장 하람',ch:'leader',rw:500,lose:'하람: 내가 졌다... 훌륭한 승부였다!'});
if(r!=='win')return;
G.flags.leader=true;
sfx('lv');
yield* say('하람: 승리의 증표로 깃털도장을 주마. 받아라!');
yield* say(eunn(PN)+' 깃털도장을 손에 넣었다!');
yield* say('하람: 도시 동쪽 가로수길을 지나 가로등마을, 그리고 산책로 너머 분리수거포구에도 지부가 있단다.');
yield* say('하람: 이제 막 시작이다. 더 넓은 세상을 보고 오렴!')}
function* ending(){
yield* fade(1,20);
mode='ending';
yield* fade(0,20);
yield* say('여덟 지부를 돌고 지구 박사가 되었다!',0);
if(G.flags.lgA||G.flags.lgB||G.flags.lgC||G.flags.lgR||G.flags.lgS)yield* say('전설의 생물체들과도 인연을 맺은 모험가가 되었다!',0);
if(G.flags.rk4)yield* say('리모컨단의 야망까지 막아 낸 영웅이 되었다!',0);
yield* say('도감의 내용은 전부 틀렸지만 본부는 크게 만족했다!',0);
const i=yield* menu(['계속 탐험하기','처음부터 다시 시작'],24,100,112,1,false,0);
yield* fade(1,16);
if(i===1){resetGame();return}
mode='world';
yield* fade(0,16)}
const PROM=[0,2,4,6,8,9];
function* intro(){
const p={m:-1,pl:0,sc:3,sp:0,t:0};
ui.pro=p;mode='prolog';fadeA=1;yield* fade(0,30);
yield* say('대장: 정신이 드나, 조사원! 지구 궤도에 도착했네.');
yield* say('대장: 나는 지구 생물 조사대의 대장일세. 지구 경력은 어제부터지.');
p.m=0;yield* say('대장: 인간의 집집마다 신비한 생물체가 살고 있다네. 보게, 머리에 불이 붙었어.');
p.m=1;yield* say('대장: 이 녀석은 목을 조르면 침을 뱉지. 아주 사나운 종이야.');
p.m=2;yield* say('대장: 말을 걸어도 대답하지 않는 과묵한 녀석도 있고,');
p.m=3;yield* say('대장: 수업 시간에만 하늘을 나는 녀석도 있다네.');
p.m=4;yield* say('대장: 인간은 이 생물의 콧구멍에 줄을 꽂고 하루 종일 곁을 떠나지 못하지.');
p.m=5;yield* say('대장: 이 하얀 녀석은 매일 몸을 뜯기는데도 화를 안 내. 도무지 이해할 수가 없네.');
p.m=-1;p.pl=1;sfx('ok');
yield* say('대장: 그래서 자네, '+PN+' 조사원을 보내기로 했네. 인간 변장은 완벽하군. 더듬이만 빼면.');
yield* say('대장: 임무는 하나. 지구 생물을 모두 모아 도감을 완성하게.');
yield* say('대장: 틀린 내용이 있어도 괜찮네. 어차피 본부에는 확인할 사람이 없어!');
sfx('lv');
for(let i=0;i<48;i++){p.sc=3-2*(i/47);p.sp=i+1;yield}
for(let i=0;i<14;i++)yield
yield* fade(1,24);
ui.pro=null;mode='world';
yield* fade(0,24);
yield* say(PN+': 여기가 인간의 집이구나. 대장님 연구소에 가려면 1층으로 내려가야 해!')}
