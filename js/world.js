'use strict';
function buildWorld(){
const w={};let m;
m=mapNew(8,7,FLR,'home2');room(m);
S1(m,1,1,BED);S1(m,3,1,BKS);S1(m,4,1,BKS);S1(m,5,1,PLT);S1(m,6,1,STD);R(m,2,4,2,1,TBL);S1(m,1,5,PLT);
m.warps.push({x:6,y:1,to:'home',tx:6,ty:2,d:0,after:momScene});
w.home2=m;

m=mapNew(8,7,FLR,'home');room(m);
S1(m,1,1,BKS);S1(m,2,1,BKS);S1(m,5,1,PLT);S1(m,6,1,STA);R(m,2,3,2,1,TBL);S1(m,3,6,MAT);S1(m,4,6,MAT);
m.warps.push({x:6,y:1,to:'home2',tx:6,ty:2,d:0},{x:3,y:6,to:'town',tx:6,ty:16,d:0,after:townMeet},{x:4,y:6,to:'town',tx:6,ty:16,d:0,after:townMeet});
m.npcs.push(npc('mom',4,4,0,'mom',{fn:talkMom}));
w.home=m;

m=mapNew(28,22,GRS,'town');m.ttl='불시착마을';
R(m,0,0,28,2,TRE);R(m,0,0,2,22,TRE);R(m,26,0,2,22,TRE);R(m,0,20,28,2,TRE);
bld(m,3,3,5,ROR,2);bld(m,18,3,5,ROG,2);bld(m,4,12,5,ROB,2);bld(m,17,12,7,ROR,3);
R(m,13,0,2,19,GRD);R(m,5,9,17,2,GRD);R(m,5,7,1,2,GRD);R(m,20,7,1,2,GRD);R(m,6,17,16,2,GRD);R(m,6,16,1,1,GRD);R(m,20,16,1,1,GRD);
R(m,23,17,3,3,WAT);R(m,10,12,2,2,TRE);R(m,9,4,2,2,TRE);R(m,24,10,2,3,TRE);R(m,16,5,1,2,TRE);
sprinkle(m);
S1(m,7,8,SGN);m.signs['7,8']='불시착마을\n착륙하려던 곳은 여기가 아니었다';
S1(m,3,7,SGN);m.signs['3,7']='충전소\n생물체를 무료로 쉬게 해 드립니다';
S1(m,23,7,SGN);m.signs['23,7']='불시착마을 물품점\n에너지바·채집통 판매';
S1(m,23,16,SGN);m.signs['23,16']='대장 생물체 연구소';
S1(m,3,16,SGN);m.signs['3,16']='내 집';
m.warps.push({x:5,y:6,to:'tcenter',tx:3,ty:4,d:1,rs:{m:'town',x:5,y:7,d:0}},{x:20,y:6,to:'tmart',tx:3,ty:4,d:1},
{x:6,y:15,to:'home',tx:4,ty:5,d:1},{x:20,y:15,to:'lab',tx:4,ty:6,d:1},
{x:13,y:0,to:'route',tx:9,ty:54,d:1,need:'starter',msg:'앗, 잠깐! 대장님께 먼저 생물체를 받아야 해!'},
{x:14,y:0,to:'route',tx:10,ty:54,d:1,need:'starter',msg:'앗, 잠깐! 대장님께 먼저 생물체를 받아야 해!'});
lbl(m,5,6,'충전소',1);lbl(m,20,6,'물품점',2);lbl(m,6,15,'내 집',0);lbl(m,20,15,'연구소',0);
m.npcs.push(npc('rivalT',6,17,1,'rival',{fixed:true,fn:talkRivalIdle}));
m.npcs.push(npc('t_girl',9,13,0,'girl',{wander:2,msg:['분리수거장에는 떠돌이 생물체가 숨어 있어!','생물체가 다치면 에너지바를 쓰거나 충전소에서 쉬게 하자.']}));
m.npcs.push(npc('t_boy',16,12,2,'boy',{wander:1,msg:['대장님은 정말 대단해! 지구 온 지 하루 만에 전문가래.','나도 커서 아는 척을 잘할 거야!']}));
m.npcs.push(npc('t_old',9,19,0,'old',{wander:2,msg:['마을 동쪽 물품점에서 에너지바와 채집통을 팔아.','채집통은 떠돌이 생물체의 체력이 줄었을 때 던지면 잘 잡힌단다.']}));
m.npcs.push(npc('t_girl2',22,10,2,'girl',{wander:2,msg:['북쪽 길로 가면 아파트시가 나와.','가기 전에 생물체를 조금 키워 두는 게 좋아!']}));
w.town=m;

m=mapNew(9,8,FLR,'lab');room(m);
R(m,1,1,7,1,BKS);R(m,3,2,3,1,TBL);S1(m,1,2,PLT);S1(m,7,2,PLT);S1(m,4,7,MAT);
m.warps.push({x:4,y:7,to:'town',tx:20,ty:16,d:0,need:'starter',msg:'대장: 기다리게! 먼저 생물체를 골라야지!'});
m.npcs.push(npc('prof',4,4,0,'prof',{fn:talkProf}));
m.npcs.push(npc('rival1',6,3,0,'rival',{fn:talkRivalIdle}));
m.npcs.push(npc('dexgirl',2,5,3,'girl',{fn:talkDexGirl,fixed:true}));
w.lab=m;

m=mapNew(20,56,GRS,'route');m.enc=true;m.ttl='전단지길';
R(m,0,0,3,56,TRE);R(m,17,0,3,56,TRE);R(m,3,0,14,2,TRE);R(m,3,54,14,2,TRE);
R(m,3,43,14,3,TRE);R(m,3,27,14,3,TRE);R(m,3,14,14,3,TRE);
R(m,3,47,5,7,GRT);R(m,12,47,5,7,GRT);R(m,3,38,5,4,GRT);R(m,12,38,5,5,GRT);R(m,8,31,8,5,GRT);R(m,3,31,2,5,GRT);
R(m,3,18,9,4,GRT);R(m,7,24,9,3,GRT);R(m,15,17,2,5,GRT);R(m,3,10,9,4,GRT);R(m,3,2,5,7,GRT);R(m,12,2,4,5,GRT);
R(m,9,44,2,12,GRD);R(m,8,43,3,3,GRS);R(m,9,43,2,3,GRD);
R(m,9,36,2,8,GRD);R(m,5,36,6,2,GRD);R(m,5,30,2,7,GRD);R(m,5,27,3,3,GRD);
R(m,5,23,2,4,GRD);R(m,5,22,10,2,GRD);R(m,13,14,2,9,GRD);R(m,12,14,1,3,GRS);
R(m,13,8,2,6,GRD);R(m,9,8,6,2,GRD);R(m,9,2,2,8,GRD);R(m,9,0,2,2,GRD);
sprinkle(m);
S1(m,11,52,SGN);m.signs['11,52']='← 불시착마을\n아파트시 →\n(분리수거장에서 생물체를 만나요)';
S1(m,11,41,SGN);m.signs['11,41']='이 앞에 조사원이 있어요.\n준비는 되셨나요?';
S1(m,11,12,SGN);m.signs['11,12']='아파트시까지 조금만 더!';
itm(m,4,50,0,1);itm(m,15,49,2,2);itm(m,14,40,0,2);itm(m,4,33,1,1);itm(m,13,33,2,2);itm(m,8,20,0,1);itm(m,15,25,2,2);itm(m,5,12,1,1);itm(m,14,3,0,2);
m.warps.push({x:9,y:55,to:'town',tx:13,ty:1,d:0},{x:10,y:55,to:'town',tx:14,ty:1,d:0},{x:9,y:0,to:'city',tx:10,ty:18,d:1},{x:10,y:0,to:'city',tx:11,ty:18,d:1});
m.npcs.push(npc('tr1',8,44,3,'boy',{tr:{view:3,name:'소년 민호',party:[[9,3]],rw:150,pre:'소년 민호: 눈이 마주쳤으니 승부다!',lose:'소년 민호: 으아~ 내 생물체가 지다니!',post:'소년 민호: 너 강하구나! 아파트시까지 힘내!'}}));
m.npcs.push(npc('tr2',7,28,2,'girl',{tr:{view:3,name:'소녀 하나',party:[[8,4]],rw:180,pre:'소녀 하나: 내 귀여운 생물체를 보여 줄게! 배꼽을 누르면 켜져!',lose:'소녀 하나: 어머, 내가 졌네...',post:'소녀 하나: 이 앞이 아파트시 가는 길이야. 힘내!'}}));
m.npcs.push(npc('tr3',12,15,3,'boy',{tr:{view:3,name:'소년 철수',party:[[6,3],[9,4]],rw:220,pre:'소년 철수: 여기서부터는 나를 이겨야 지나갈 수 있어!',lose:'소년 철수: 와, 진짜 세다!',post:'소년 철수: 아파트시 지부에 도전해 봐!'}}));
m.npcs.push(npc('rival2',9,3,0,'rival',{fn:talkRivalIdle}));
m.trig.push({x:3,y:6,w:14,h:1,f:'rival2',need:'starter',fn:rival2});
w.route=m;

m=mapNew(24,20,GRS,'city');m.ttl='아파트시';
R(m,0,0,24,2,TRE);R(m,0,0,2,20,TRE);R(m,22,0,2,20,TRE);R(m,0,18,24,2,TRE);
bld(m,2,3,5,ROR,2);bld(m,8,3,5,ROB,2);bld(m,13,3,7,ROG,2);
bld(m,2,12,5,ROR,2);S1(m,4,15,WAL);bld(m,14,12,4,ROB,1);S1(m,15,15,WAL);
R(m,4,7,1,3,GRD);R(m,10,7,1,3,GRD);R(m,15,7,1,3,GRD);R(m,3,9,18,2,GRD);R(m,10,9,2,9,GRD);R(m,10,18,2,2,GRD);
R(m,19,13,3,4,WAT);R(m,7,13,2,2,TRE);R(m,20,6,2,3,TRE);R(m,21,9,3,2,GRD);
sprinkle(m);
S1(m,21,11,SGN);m.signs['21,11']='동쪽 가로수길 →\n가로등마을 가는 길';
S1(m,13,7,SGN);m.signs['13,7']='아파트시 지부\n지부장: 하람\n(날아다니는 생물체의 달인)';
S1(m,2,7,SGN);m.signs['2,7']='충전소';
S1(m,8,7,SGN);m.signs['8,7']='아파트시 물품점';
S1(m,12,17,SGN);m.signs['12,17']='아파트시\n인간을 층층이 쌓아 보관하는 도시';
lbl(m,4,6,'충전소',1);lbl(m,10,6,'물품점',2);lbl(m,15,6,'지부',0);
m.warps.push({x:4,y:6,to:'center',tx:3,ty:4,d:1,rs:{m:'city',x:4,y:7,d:0}},{x:10,y:6,to:'mart',tx:3,ty:4,d:1},{x:15,y:6,to:'gym',tx:5,ty:14,d:1},
{x:10,y:19,to:'route',tx:9,ty:1,d:0},{x:11,y:19,to:'route',tx:10,ty:1,d:0},
{x:23,y:9,to:'route2',tx:1,ty:8,d:3},{x:23,y:10,to:'route2',tx:1,ty:9,d:3});
m.npcs.push(npc('c_old',8,12,0,'old',{wander:2,msg:['지부장 하람은 날아다니는 생물체를 쓴대.','비행 타입은 풀 타입에 강하지만 전기 타입에는 약하지!','분리수거장에서 전기 생물체를 찾아보는 게 어때?']}));
m.npcs.push(npc('c_girl',13,13,2,'girl',{wander:2,msg:['충전소에서는 생물체를 무료로 쉬게 해 줘!','물품점에서는 에너지바와 채집통을 팔아.']}));
m.npcs.push(npc('c_boy1',8,16,0,'boy',{wander:2,msg:['지부에는 도전자가 3명 있어.','그 3명을 다 이겨야 지부장 하람과 싸울 수 있대!']}));
m.npcs.push(npc('c_girl2',17,16,2,'girl',{wander:2,msg:['저 호수에는 물 생물체가 산대.','나도 언젠가 잡아 볼 거야!']}));
m.npcs.push(npc('c_old2',13,16,0,'old',{wander:1,msg:['지부 안에도 충전소 직원이 있단다.','지치면 쉬었다가 도전하렴.']}));
m.npcs.push(npc('c_mom',17,10,0,'mom',{fixed:true,fn:talkCityMom}));
m.npcs.push(npc('c_boy2',19,8,2,'boy',{wander:1,msg:['지부 앞이야! 심호흡하고 들어가 봐.','처음엔 도전자들부터 차례로 이겨야 해!']}));
m.npcs.push(npc('cq',5,17,3,'boy',{fn:talkQ2,fixed:true}));
w.city=m;

w.center=mkIn('center','center','city',4,7);
w.mart=mkIn('mart','mart','city',10,7);
w.tcenter=mkIn('tcenter','center','town',5,7);
w.tmart=mkIn('tmart','mart','town',20,7);

m=mapNew(40,18,GRS,'route2');m.enc=true;m.ttl='가로수길';m.wb=6;
R(m,0,0,40,2,TRE);R(m,0,16,40,2,TRE);R(m,0,0,1,18,TRE);R(m,39,0,1,18,TRE);
for(const wx of [10,21,32]){R(m,wx,2,3,14,TRE);R(m,wx,7,3,3,GRS)}
R(m,2,3,7,4,GRT);R(m,2,11,7,4,GRT);R(m,13,3,7,4,GRT);R(m,13,11,7,4,GRT);R(m,24,3,7,4,GRT);R(m,24,11,7,4,GRT);R(m,35,3,4,4,GRT);R(m,35,11,4,4,GRT);
R(m,0,8,40,2,GRD);
R(m,3,7,4,1,GRT);R(m,14,10,5,1,GRT);R(m,25,7,5,1,GRT);R(m,36,10,3,1,GRT);
R(m,16,4,2,2,TRE);R(m,27,12,2,2,TRE);R(m,26,4,3,2,WAT);R(m,5,12,2,2,TRE);
sprinkle(m);
S1(m,2,7,SGN);m.signs['2,7']='← 아파트시\n가로등마을 →\n(숲에서 생물체를 만나요)';
S1(m,8,7,SGN);m.signs['8,7']='이 앞에 조사원이 있어요.\n준비는 되셨나요?';
S1(m,19,10,SGN);m.signs['19,10']='호수 마을까지 절반쯤 왔어요!';
S1(m,30,10,SGN);m.signs['30,10']='가로등마을까지 조금만 더!';
itm(m,2,3,0,2);itm(m,8,14,2,2);itm(m,19,3,1,1);itm(m,14,14,0,2);itm(m,30,14,2,2);itm(m,30,3,1,1);itm(m,37,14,0,2);itm(m,37,3,2,1);qitm(m,36,5,'q_ribbon','빨간 리본을 주웠다!');
m.warps.push({x:0,y:8,to:'city',tx:22,ty:9,d:2},{x:0,y:9,to:'city',tx:22,ty:10,d:2},{x:39,y:8,to:'town2',tx:1,ty:9,d:3},{x:39,y:9,to:'town2',tx:1,ty:10,d:3});
m.npcs.push(npc('tr4',11,7,0,'boy',{tr:{view:3,name:'소년 현우',party:[[4,6],[9,6]],rw:240,pre:'소년 현우: 숲에 들어왔으면 나랑 승부해야지!',lose:'소년 현우: 와, 내 생물체들이 졌어!',post:'소년 현우: 숲은 점점 깊어져. 조심해서 가!'}}));
m.npcs.push(npc('tr5',22,9,1,'girl',{tr:{view:3,name:'소녀 미나',party:[[6,7],[8,7]],rw:260,pre:'소녀 미나: 여기는 내가 지키는 길이야!',lose:'소녀 미나: 아앙, 졌다...',post:'소녀 미나: 저 앞에 한 명 더 있어. 힘내!'}}));
m.npcs.push(npc('rk1a',35,8,2,'grunt',{fixed:true,msg:['...']}));
m.npcs.push(npc('rk1b',36,9,2,'grunt',{fixed:true,msg:['...']}));
m.trig.push({x:32,y:7,w:1,h:3,f:'rk1',need:'starter',fn:rk1});
m.npcs.push(npc('tr6',33,7,0,'old',{tr:{view:3,name:'낚시꾼 철봉',party:[[8,8],[4,7]],rw:300,pre:'낚시꾼 철봉: 허허, 월척이 걸렸구나! 한판 붙자!',lose:'낚시꾼 철봉: 놓쳤다... 대단한 녀석이구먼!',post:'낚시꾼 철봉: 호수 마을은 바로 저 앞이야.'}}));
w.route2=m;

m=mapNew(26,20,GRS,'town2');m.ttl='가로등마을';
R(m,0,0,26,2,TRE);R(m,0,0,2,20,TRE);R(m,24,0,2,20,TRE);R(m,0,18,26,2,TRE);
bld(m,4,3,5,ROR,2);bld(m,11,3,5,ROB,2);bld(m,18,3,4,ROG,1);
bld(m,3,13,5,ROR,2);S1(m,5,16,WAL);
R(m,0,9,23,2,GRD);R(m,6,7,1,2,GRD);R(m,13,7,1,2,GRD);R(m,19,7,1,2,GRD);R(m,23,9,3,2,GRD);
R(m,13,13,10,4,WAT);R(m,10,13,2,2,TRE);R(m,22,5,2,3,TRE);
sprinkle(m);
S1(m,3,11,SGN);m.signs['3,11']='가로등마을\n밤마다 기둥이 빛나는 마을';
S1(m,4,7,SGN);m.signs['4,7']='충전소';
S1(m,11,7,SGN);m.signs['11,7']='가로등마을 물품점';
S1(m,21,7,SGN);m.signs['21,7']='낚시꾼의 오두막';
S1(m,12,15,SGN);m.signs['12,15']='가로등 호수\n물 생물체가 살고 있어요';
lbl(m,6,6,'충전소',1);lbl(m,13,6,'물품점',2);lbl(m,19,6,'오두막',0);
S1(m,22,11,SGN);m.signs['22,11']='동쪽 산책로 →\n분리수거포구 가는 길';m.fish={lo:5,hi:8,sp:[14,14,2,14]};m.night=1;
m.warps.push({x:6,y:6,to:'tcenter2',tx:3,ty:4,d:1,rs:{m:'town2',x:6,y:7,d:0}},{x:13,y:6,to:'tmart2',tx:3,ty:4,d:1},{x:19,y:6,to:'hut',tx:3,ty:4,d:1},
{x:0,y:9,to:'route2',tx:38,ty:8,d:2},{x:0,y:10,to:'route2',tx:38,ty:9,d:2},
{x:25,y:9,to:'route3',tx:1,ty:8,d:3,need:'leader',msg:'이 앞은 위험하다고 한다.\n아파트시 지부를 먼저 클리어하자!'},{x:25,y:10,to:'route3',tx:1,ty:9,d:3,need:'leader',msg:'이 앞은 위험하다고 한다.\n아파트시 지부를 먼저 클리어하자!'});
m.npcs.push(npc('s_girl',8,12,0,'girl',{wander:2,msg:['가로등마을은 호수가 아름다운 마을이야.','밤이 되면 호수에 별이 비친대!']}));
m.npcs.push(npc('s_boy',16,11,2,'boy',{wander:2,msg:['호수 건너편은 아직 아무도 가 본 적이 없대.','낚시꾼 할아버지가 오두막에서 선물을 준다더라!']}));
m.npcs.push(npc('s_old',10,16,0,'old',{wander:1,msg:['가로수길의 낚시꾼 철봉이 내 친구야.','그 친구, 지고 나면 항상 억울해하지.']}));
m.npcs.push(npc('s_girl2',21,12,2,'girl',{wander:1,fn:talkRibbon}));
m.npcs.push(npc('s_boy2',16,8,0,'boy',{wander:1,msg:['숲에서 종이비행기와 멀티탭을 잡았어!','너도 도감을 가득 채워 봐!']}));
m.npcs.push(npc('rk2a',17,11,2,'grunt',{fixed:true,msg:['...']}));
m.npcs.push(npc('rk2b',18,11,2,'grunt',{fixed:true,msg:['...']}));
m.trig.push({x:14,y:2,w:1,h:16,f:'rk2',need:'rk1',fn:rk2});
m.npcs.push(npc('rival3',4,9,2,'rival',{vis:false,fixed:true,fn:talkRivalIdle}));
m.trig.push({x:1,y:9,w:3,h:2,f:'rival3',need:'leader',fn:rival3});
w.town2=m;

w.tcenter2=mkIn('tcenter2','center','town2',6,7);
w.tmart2=mkIn('tmart2','mart','town2',13,7);

m=mapNew(7,6,FLR,'hut');room(m);
R(m,1,1,2,1,BKS);S1(m,5,1,PLT);S1(m,1,3,BED);R(m,4,3,2,1,TBL);S1(m,3,5,MAT);
m.warps.push({x:3,y:5,to:'town2',tx:19,ty:7,d:0});
m.npcs.push(npc('angler',3,3,0,'old',{fn:talkAngler,fixed:true}));
w.hut=m;

m=mapNew(11,16,GYF,'gym');room(m);
R(m,3,1,5,3,CAR);R(m,4,4,3,11,CAR);
for(const yy of [5,8,11]){R(m,1,yy,9,1,STT);R(m,4,yy,3,1,CAR)}
S1(m,2,2,STT);S1(m,8,2,STT);S1(m,1,1,PLT);S1(m,9,1,PLT);S1(m,1,6,PLT);S1(m,9,7,PLT);S1(m,1,9,PLT);S1(m,9,10,PLT);S1(m,1,13,PLT);S1(m,9,13,PLT);S1(m,2,14,STT);S1(m,8,14,STT);
S1(m,5,15,MAT);
m.warps.push({x:5,y:15,to:'city',tx:15,ty:7,d:0});
m.npcs.push(npc('leader',5,2,0,'leader',{fn:talkLeader,fixed:true}));
m.npcs.push(npc('gt1',4,11,3,'boy',{tr:{view:3,name:'수습 태식',party:[[6,5]],rw:200,pre:'수습 태식: 지부장님께 가려면 우리 셋을 먼저 쓰러뜨려야 한다!',lose:'수습 태식: 크윽... 다음 도전자를 만나 보세요!',post:'수습 태식: 위쪽에 두 명이 더 있어요. 조심하세요!'}}));
m.npcs.push(npc('gt2',6,8,2,'girl',{tr:{view:3,name:'수습 나리',party:[[9,5]],rw:220,pre:'수습 나리: 여기부터는 내가 상대할게!',lose:'수습 나리: 훌륭해요! 다음으로 가세요.',post:'수습 나리: 이제 한 명 남았어요!'}}));
m.npcs.push(npc('gt3',4,5,3,'boy',{tr:{view:3,name:'수습 도현',party:[[8,6]],rw:250,pre:'수습 도현: 마지막 관문은 나다! 덤벼라!',lose:'수습 도현: 졌다... 지부장님께 가 보세요!',post:'수습 도현: 이제 지부장님이 기다리고 계세요!'}}));
m.npcs.push(npc('gnurse',8,13,2,'nurse',{fn:talkNurse,fixed:true}));
w.gym=m;

m=mapNew(40,18,GRS,'route3');m.enc=true;m.ttl='산책로';m.wb=10;m.wl=[10,10,12,12,6,8,4];m.fish={lo:9,hi:11,sp:[14,14,2]};
R(m,0,0,40,2,TRE);R(m,0,16,40,2,TRE);R(m,0,0,1,18,TRE);R(m,39,0,1,18,TRE);
for(const wx of [10,21,32]){R(m,wx,2,3,14,TRE);R(m,wx,7,3,3,GRS)}
R(m,2,3,7,4,GRT);R(m,2,11,7,4,GRT);R(m,13,3,7,4,GRT);R(m,13,11,7,4,GRT);R(m,24,3,7,4,GRT);R(m,24,11,7,4,GRT);R(m,35,3,4,4,GRT);R(m,35,11,4,4,GRT);
R(m,0,8,40,2,GRD);
R(m,3,7,4,1,GRT);R(m,14,10,5,1,GRT);R(m,25,7,5,1,GRT);R(m,36,10,3,1,GRT);
R(m,5,12,3,2,WAT);R(m,16,12,2,2,TRE);R(m,26,4,3,2,WAT);R(m,27,12,2,2,TRE);R(m,36,12,2,2,WAT);
sprinkle(m);
S1(m,2,7,SGN);m.signs['2,7']='← 가로등마을\n분리수거포구 →\n(물가에서 낚시도 할 수 있어요)';
S1(m,8,7,SGN);m.signs['8,7']='이 앞에 조사원이 있어요.\n준비는 되셨나요?';
S1(m,19,10,SGN);m.signs['19,10']='항구 마을까지 절반쯤 왔어요!';
S1(m,30,10,SGN);m.signs['30,10']='분리수거포구까지 조금만 더!';
itm(m,2,3,3,2);itm(m,8,14,1,1);itm(m,19,3,2,3);itm(m,14,14,4,1);itm(m,30,14,10,1);itm(m,30,3,9,1);itm(m,37,14,0,3);itm(m,37,3,3,1);
m.warps.push({x:0,y:8,to:'town2',tx:24,ty:9,d:2},{x:0,y:9,to:'town2',tx:24,ty:10,d:2},{x:39,y:8,to:'town3',tx:1,ty:9,d:3},{x:39,y:9,to:'town3',tx:1,ty:10,d:3});
m.npcs.push(npc('rk3a',25,8,2,'admin',{fixed:true,msg:['...']}));
m.trig.push({x:21,y:7,w:1,h:3,f:'rk3',need:'rk2',fn:rk3});
m.npcs.push(npc('tr7',11,7,0,'boy',{tr:{view:3,name:'소년 건우',party:[[10,10],[4,10]],rw:360,pre:'소년 건우: 이 숲길은 내가 지키고 있어!',lose:'소년 건우: 으악, 내 삽이!',post:'소년 건우: 호수 옆길은 시원해서 좋지. 조심해서 가!'}}));
m.npcs.push(npc('tr8',22,9,1,'girl',{tr:{view:3,name:'소녀 다은',party:[[12,11],[8,10]],rw:380,pre:'소녀 다은: 내 얼음틀과 함께 상대해 줄게!',lose:'소녀 다은: 얼음틀이 녹아 버렸어...',post:'소녀 다은: 저 앞에도 낚시꾼이 있어. 힘내!'}}));
m.npcs.push(npc('tr9',33,7,0,'old',{tr:{view:3,name:'낚시꾼 해강',party:[[14,11],[2,12]],rw:420,pre:'낚시꾼 해강: 허허, 이번엔 큰 놈이 걸렸군!',lose:'낚시꾼 해강: 놓쳤다... 대단하구먼!',post:'낚시꾼 해강: 분리수거포구의 지부장은 파도의 달인이지.'}}));
w.route3=m;

m=mapNew(28,20,GRS,'town3');m.ttl='분리수거포구';m.fish={lo:10,hi:13,sp:[14,14,2,14,2]};
R(m,0,0,28,2,TRE);R(m,0,0,2,20,TRE);R(m,26,0,2,20,TRE);R(m,0,18,28,2,TRE);
bld(m,2,3,5,ROR,2);bld(m,8,3,5,ROB,2);bld(m,14,3,4,ROG,1);bld(m,19,3,7,ROB,3);
R(m,0,9,26,2,GRD);R(m,4,7,1,2,GRD);R(m,10,7,1,2,GRD);R(m,15,7,1,2,GRD);R(m,22,7,1,2,GRD);
R(m,3,13,14,4,WAT);bld(m,19,13,6,ROB,3);
sprinkle(m);
S1(m,19,12,SGN);m.signs['19,12']='항구 창고\n(관계자 외 출입금지)';lbl(m,22,16,'창고',0);
S1(m,2,7,SGN);m.signs['2,7']='충전소';
S1(m,8,7,SGN);m.signs['8,7']='분리수거포구 물품점';
S1(m,17,7,SGN);m.signs['17,7']='선장의 집';
S1(m,19,7,SGN);m.signs['19,7']='분리수거포구 지부\n지부장: 세라\n(파도를 다루는 달인)';
S1(m,2,11,SGN);m.signs['2,11']='분리수거포구\n화요일에만 붐비는 항구';
lbl(m,4,6,'충전소',1);lbl(m,10,6,'물품점',2);lbl(m,15,6,'선장집',0);lbl(m,22,6,'지부',0);
m.warps.push({x:4,y:6,to:'tcenter3',tx:3,ty:4,d:1,rs:{m:'town3',x:4,y:7,d:0}},{x:10,y:6,to:'tmart3',tx:3,ty:4,d:1},{x:15,y:6,to:'house3',tx:3,ty:4,d:1},{x:22,y:6,to:'gym2',tx:5,ty:14,d:1,need:'rk4',msg:'지부 문이 굳게 닫혀 있다.\n"소동 때문에 잠시 쉽니다"\n항구 창고 쪽이 수상하다...'},{x:22,y:16,to:'depot',tx:5,ty:14,d:1},
{x:0,y:9,to:'route3',tx:38,ty:8,d:2},{x:0,y:10,to:'route3',tx:38,ty:9,d:2});
m.npcs.push(npc('p_girl',7,11,0,'girl',{wander:2,msg:['바다 냄새가 좋지?','이 마을 지부는 물 생물체가 주력이야.']}));
m.npcs.push(npc('p_boy',17,11,2,'boy',{wander:2,msg:['물 타입에는 풀이나 전기 타입이 강해!','멀티탭을 데려오면 든든할걸.']}));
m.npcs.push(npc('p_old',11,12,0,'old',{wander:1,msg:['항구에서 낚싯대를 던져 보렴.','샤워기가 곧잘 걸린단다.']}));
m.npcs.push(npc('p_q3',24,11,2,'boy',{fn:talkQ3,fixed:true}));
m.npcs.push(npc('master',21,12,2,'master',{vis:false,fn:talkMaster,fixed:true}));
m.npcs.push(npc('rival4',4,9,2,'rival',{vis:false,fixed:true,fn:talkRivalIdle}));
m.trig.push({x:1,y:9,w:3,h:2,f:'rival4',need:'leader',fn:rival4});
w.town3=m;

w.tcenter3=mkIn('tcenter3','center','town3',4,7);
w.tmart3=mkIn('tmart3','mart','town3',10,7);

m=mapNew(7,6,FLR,'house3');room(m);
R(m,1,1,2,1,BKS);S1(m,5,1,PLT);S1(m,1,3,BED);R(m,4,3,2,1,TBL);S1(m,3,5,MAT);
m.warps.push({x:3,y:5,to:'town3',tx:15,ty:7,d:0});
m.npcs.push(npc('captain',3,3,0,'old',{fn:talkCaptain,fixed:true}));
w.house3=m;

m=mapNew(11,16,GYF,'gym2');room(m);
R(m,3,1,5,3,CAR);R(m,4,4,3,11,CAR);
for(const yy of [5,8,11]){R(m,1,yy,9,1,STT);R(m,4,yy,3,1,CAR)}
R(m,1,6,2,2,WAT);R(m,8,6,2,2,WAT);R(m,1,9,2,2,WAT);R(m,8,9,2,2,WAT);
S1(m,2,2,STT);S1(m,8,2,STT);S1(m,1,1,PLT);S1(m,9,1,PLT);S1(m,2,14,STT);S1(m,8,14,STT);
S1(m,5,15,MAT);
m.warps.push({x:5,y:15,to:'town3',tx:22,ty:7,d:0});
m.npcs.push(npc('leader2',5,2,0,'leader2',{fn:talkLeader2,fixed:true}));
m.npcs.push(npc('g2t1',4,11,3,'boy',{tr:{view:3,name:'수습 파랑',party:[[14,11],[2,11]],rw:400,pre:'수습 파랑: 세라 님께 가려면 우리를 이겨야 해!',lose:'수습 파랑: 방울튀기처럼 사라졌네...',post:'수습 파랑: 위쪽에 두 명이 더 있어요!'}}));
m.npcs.push(npc('g2t2',6,8,2,'girl',{tr:{view:3,name:'수습 은하',party:[[12,12],[14,12]],rw:420,pre:'수습 은하: 파도처럼 몰아쳐 줄게!',lose:'수습 은하: 대단해요! 다음 분께 가세요.',post:'수습 은하: 이제 한 명 남았어요.'}}));
m.npcs.push(npc('g2t3',4,5,3,'boy',{tr:{view:3,name:'수습 바다',party:[[3,13]],rw:450,pre:'수습 바다: 마지막 관문은 나다!',lose:'수습 바다: 세라 님께 가 보세요!',post:'수습 바다: 세라 님이 기다리고 계세요.'}}));
m.npcs.push(npc('gnurse2',8,13,2,'nurse',{fn:talkNurse,fixed:true}));
w.gym2=m;

m=mapNew(11,16,GYF,'depot');room(m);
R(m,3,1,5,3,CAR);R(m,4,4,3,11,CAR);
for(const yy of [5,8,11]){R(m,1,yy,9,1,BKS);R(m,4,yy,3,1,CAR)}
S1(m,2,2,BKS);S1(m,8,2,BKS);S1(m,2,14,BKS);S1(m,8,14,BKS);S1(m,1,1,BKS);S1(m,9,1,BKS);
S1(m,5,15,MAT);
m.warps.push({x:5,y:15,to:'town3',tx:22,ty:17,d:0});
m.npcs.push(npc('boss',5,2,0,'boss',{fn:talkBoss,fixed:true}));
m.npcs.push(npc('dt1',4,11,3,'grunt',{tr:{view:3,name:'단원 먹물',party:[[9,13]],rw:330,pre:'단원 먹물: 창고에는 아무도 못 들어와! 돌아가!',lose:'단원 먹물: 으악! 들켰다!',post:'단원 먹물: 보스님께 보고해야 하는데...'}}));
m.npcs.push(npc('dt2',6,8,2,'grunt',{tr:{view:3,name:'단원 구름',party:[[14,13],[10,13]],rw:350,pre:'단원 구름: 여기서부터는 우리 구역이다!',lose:'단원 구름: 구름처럼 흩어지는군...',post:'단원 구름: 위에 한 명 더 있어. 난 모른다!'}}));
m.npcs.push(npc('dt3',4,5,3,'grunt',{tr:{view:3,name:'단원 안개',party:[[6,13],[12,13]],rw:380,pre:'단원 안개: 보스님은 방해받는 걸 싫어하신다!',lose:'단원 안개: 보스님, 죄송합니다...',post:'단원 안개: 보스님은 바로 저 위에 계셔.'}}));
w.depot=m;
w.mart.stock=[0,1,2,3];w.tmart2.stock=[0,1,2,3];w.tmart3.stock=[0,1,2,3,4];
buildNew(w);
decorate(w);
return w}
const TH={f:{g:GRS,e:GRT,t:TRE},s:{g:SND,e:SDT,t:RCK},a:{g:ASH,e:SDT,t:RCK},n:{g:SNW,e:SNT,t:STW}};
function syncNpcs(){
const f=G.flags;
for(const wk in world){const ns=world[wk].npcs;for(let i=0;i<ns.length;i++){const n=ns[i];if(n.hf||n.sf)n.vis=(!n.sf||!!f[n.sf])&&(!n.hf||!f[n.hf])}}}
function fz(m,n,x,y){m.fz=1;FLY[m.k]={n,x,y}}
function T(n,ch,p,rw,pre,lose,post){return{n,ch,p,rw,pre,lose,post}}
function trNpc(id,x,y,d,t){return npc(id,x,y,d,t.ch,{tr:{view:3,name:t.n,party:t.p,rw:t.rw,pre:t.n+': '+t.pre,lose:t.n+': '+t.lose,post:t.n+': '+t.post}})}
function mkRoute(k,ttl,thk,o){
const th=TH[thk],m=mapNew(40,18,th.g,k);m.enc=true;m.ttl=ttl;m.wb=o.wb;m.wl=o.wl;m.rp=th.g;
R(m,0,0,40,2,th.t);R(m,0,16,40,2,th.t);R(m,0,0,1,18,th.t);R(m,39,0,1,18,th.t);
for(const wx of [10,21,32]){R(m,wx,2,3,14,th.t);R(m,wx,7,3,3,th.g)}
R(m,2,3,7,4,th.e);R(m,2,11,7,4,th.e);R(m,13,3,7,4,th.e);R(m,13,11,7,4,th.e);R(m,24,3,7,4,th.e);R(m,24,11,7,4,th.e);R(m,35,3,4,4,th.e);R(m,35,11,4,4,th.e);
R(m,0,8,40,2,GRD);
R(m,3,7,4,1,th.e);R(m,14,10,5,1,th.e);R(m,25,7,5,1,th.e);R(m,36,10,3,1,th.e);
if(o.fish){m.fish=o.fish;R(m,26,4,3,2,WAT);R(m,5,12,3,2,WAT)}
if(o.cut){S1(m,10,7,CTR);S1(m,10,8,CTR);S1(m,10,9,CTR)}
if(o.top){R(m,o.top,0,2,2,th.g);m.warps.push({x:o.top,y:0,to:o.tk,tx:9,ty:11,d:1},{x:o.top+1,y:0,to:o.tk,tx:10,ty:11,d:1})}
sprinkle(m);
S1(m,2,7,SGN);m.signs['2,7']=o.s1;
S1(m,8,7,SGN);m.signs['8,7']='이 앞에 조사원이 있어요.\n준비는 되셨나요?';
S1(m,19,10,SGN);m.signs['19,10']=o.s2;
S1(m,30,10,SGN);m.signs['30,10']=o.s3;
for(let i=0;i<o.it.length;i++){const q=o.it[i];itm(m,q[0],q[1],q[2],q[3])}
m.warps.push({x:0,y:8,to:o.w[0],tx:o.w[1],ty:o.w[2],d:o.w[3]},{x:0,y:9,to:o.w[0],tx:o.w[1]+(o.w[3]===2?0:1),ty:o.w[2]+(o.w[3]===2?1:0),d:o.w[3]},
{x:39,y:8,to:o.e[0],tx:o.e[1],ty:o.e[2],d:3},{x:39,y:9,to:o.e[0],tx:o.e[1],ty:o.e[2]+1,d:3});
const tp=[[11,7,0],[22,9,1],[33,7,0]];
for(let i=0;i<3;i++)m.npcs.push(trNpc(k+'t'+i,tp[i][0],tp[i][1],tp[i][2],o.tr[i]));
return m}
function gymTalk(g){return function*(){
if(G.flags[g.flag]){yield* say(g.nm+': '+g.post);return}
if(!(G.flags['d_'+g.id+'1']&&G.flags['d_'+g.id+'2']&&G.flags['d_'+g.id+'3'])){yield* say(g.nm+': 도전자 세 명을 먼저 쓰러뜨리고 오세요!');return}
for(let i=0;i<g.pre.length;i++)yield* say(g.nm+': '+g.pre[i]);
const r=yield* fight(g.party.map(mkM),{name:'지부장 '+g.nm,ch:g.ch,rw:g.rw,lose:g.nm+': '+g.lose});
if(r!=='win')return;
G.flags[g.flag]=true;sfx('lv');
yield* say(g.nm+': '+g.win);
yield* say(eunn(PN)+' '+eul(g.badge)+' 손에 넣었다!');
if(g.item){G.bag[g.item[0]]+=g.item[1];sfx('ok');yield* say(eunn(PN)+' '+eul(ITEMS[g.item[0]].n)+(g.item[1]>1?' '+g.item[1]+'개':'')+' 받았다!')}
for(let i=0;i<g.after.length;i++)yield* say(g.nm+': '+g.after[i]);
syncNpcs()}}
function mkGym(k,g){
const m=mapNew(11,16,GYF,k+'g');room(m);
R(m,3,1,5,3,CAR);R(m,4,4,3,11,CAR);
for(const yy of [5,8,11]){R(m,1,yy,9,1,STT);R(m,4,yy,3,1,CAR)}
S1(m,2,2,STT);S1(m,8,2,STT);S1(m,1,1,PLT);S1(m,9,1,PLT);S1(m,1,6,PLT);S1(m,9,7,PLT);S1(m,1,9,PLT);S1(m,9,10,PLT);S1(m,1,13,PLT);S1(m,9,13,PLT);S1(m,2,14,STT);S1(m,8,14,STT);
S1(m,5,15,MAT);
m.warps.push({x:5,y:15,to:k,tx:22,ty:7,d:0});
m.npcs.push(npc(g.id+'L',5,2,0,g.ch,{fn:gymTalk(g),fixed:true}));
m.npcs.push(trNpc(g.id+'1',4,11,3,g.t[0]));
m.npcs.push(trNpc(g.id+'2',6,8,2,g.t[1]));
m.npcs.push(trNpc(g.id+'3',4,5,3,g.t[2]));
m.npcs.push(npc(g.id+'N',8,13,2,'nurse',{fn:talkNurse,fixed:true}));
return m}
function mkCity(w,k,ttl,thk,o){
const th=TH[thk],m=mapNew(28,20,th.g,k);m.ttl=ttl;m.rp=th.g;fz(m,ttl,4,7);
R(m,0,0,28,2,th.t);R(m,0,0,2,20,th.t);R(m,26,0,2,20,th.t);R(m,0,18,28,2,th.t);
bld(m,2,3,5,ROR,2);bld(m,8,3,5,ROB,2);bld(m,14,3,4,ROP,1);
if(o.g)bld(m,19,3,7,ROY,3);else{bld(m,19,3,7,ROP,3);S1(m,22,6,WAL)}
R(m,0,9,28,2,GRD);R(m,4,7,1,2,GRD);R(m,10,7,1,2,GRD);if(o.g)R(m,22,7,1,2,GRD);
if(o.pond)R(m,4,13,6,4,WAT);
R(m,20,13,3,2,th.t);
sprinkle(m);
S1(m,2,7,SGN);m.signs['2,7']='충전소';
S1(m,8,7,SGN);m.signs['8,7']=ttl+' 물품점';
S1(m,17,7,SGN);m.signs['17,7']=o.hs;
S1(m,19,7,SGN);m.signs['19,7']=o.g?ttl+' 지부\n지부장: '+o.g.nm+'\n('+o.g.ty+')':o.ds;
S1(m,2,11,SGN);m.signs['2,11']=ttl+'\n'+o.sg;
lbl(m,4,6,'충전소',1);lbl(m,10,6,'물품점',2);if(o.g)lbl(m,22,6,'지부',0);
m.warps.push({x:4,y:6,to:k+'c',tx:3,ty:4,d:1,rs:{m:k,x:4,y:7,d:0}},{x:10,y:6,to:k+'m',tx:3,ty:4,d:1});
if(o.g)m.warps.push({x:22,y:6,to:k+'g',tx:5,ty:14,d:1});
m.warps.push({x:15,y:6,to:k+'h',tx:4,ty:5,d:1});
if(o.g){R(m,24,18,1,2,GRD);S1(m,25,17,SGN);m.signs['25,17']='골목길\n(뭔가 숨겨져 있을지도?)';m.warps.push({x:24,y:19,to:k+'a',tx:11,ty:12,d:1})}
m.warps.push({x:0,y:9,to:o.w[0],tx:o.w[1],ty:o.w[2],d:2},{x:0,y:10,to:o.w[0],tx:o.w[1],ty:o.w[2]+1,d:2});
m.warps.push({x:27,y:9,to:o.e[0],tx:o.e[1],ty:o.e[2],d:3,need:o.en,msg:o.em},{x:27,y:10,to:o.e[0],tx:o.e[1],ty:o.e[2]+1,d:3,need:o.en,msg:o.em});
const np=[[13,13],[18,16],[24,11]];
for(let i=0;i<3;i++)m.npcs.push(npc(k+'n'+i,np[i][0],np[i][1],i,i===1?'old':i===2?'boy':'girl',{wander:1,msg:o.n[i]}));
w[k]=m;
w[k+'c']=mkIn(k+'c','center',k,4,7);
w[k+'m']=mkIn(k+'m','mart',k,10,7);w[k+'m'].stock=o.stock;
if(o.g)w[k+'g']=mkGym(k,o.g);
w[k+'h']=mkHouse(k);w[k+'h2']=mkHouse2(k);if(o.g)w[k+'a']=mkAlley(k,Object.assign({ttl},o));
return m}
function mkHouse(k){
const m=mapNew(9,7,FLR,k+'h');room(m);
S1(m,1,1,BKS);S1(m,2,1,BKS);S1(m,5,1,PLT);S1(m,7,1,STA);R(m,3,3,2,1,TBL);S1(m,4,6,MAT);
m.warps.push({x:4,y:6,to:k,tx:15,ty:7,d:0},{x:7,y:1,to:k+'h2',tx:7,ty:2,d:0});
m.npcs.push(npc(k+'hn',2,4,0,'old',{wander:1,msg:['어서 오렴. 2층에 올라가 보렴.','창밖 경치가 아주 좋단다.']}));
return m}
function mkHouse2(k){
const n=parseInt(k.slice(1))||5,m=mapNew(9,7,FLR,k+'h2');room(m);
S1(m,1,1,BED);S1(m,3,1,BKS);S1(m,4,1,BKS);S1(m,5,1,PLT);S1(m,7,1,STD);R(m,3,4,3,1,TBL);S1(m,1,5,PLT);
m.warps.push({x:7,y:1,to:k+'h',tx:7,ty:2,d:0});
itm(m,2,3,n<5?1:22,1);itm(m,7,5,n<5?11:12,2);itm(m,6,3,n<5?21:3,1);
m.npcs.push(npc(k+'hb',5,5,0,'girl',{wander:1,msg:['2층 창문으로 도시가 다 보여!','골목길에도 숨은 아이템이 있대.']}));
return m}
function mkAlley(k,o){
const m=mapNew(22,14,GRD,k+'a');m.ttl=o.ttl+' 골목길';m.wx=1;m.rp=GRD;
R(m,0,0,22,1,WAL);R(m,0,13,22,1,WAL);R(m,0,0,1,14,WAL);R(m,21,0,1,14,WAL);
const bl=[[1,1,7],[10,1,4],[16,1,5],[1,7,4],[7,7,6],[15,7,6]];
for(let i=0;i<bl.length;i++){const b=bl[i];R(m,b[0],b[1],b[2],2,i%2?ROB:ROR);for(let x=0;x<b[2];x++)S1(m,b[0]+x,b[1]+2,x%2?WIN:WAL)}
S1(m,8,4,PLT);S1(m,13,6,PLT);S1(m,5,10,PLT);S1(m,16,10,PLT);
R(m,1,12,2,1,BLK);R(m,19,12,2,1,BLK);S1(m,19,4,BLK);
S1(m,11,13,MAT);m.warps.push({x:11,y:13,to:k,tx:24,ty:18,d:1});
const L=Math.max(10,(o.g?o.g.party[0][1]:20)-4);
m.npcs.push(trNpc(k+'a1',5,8,3,T('골목 건달 도윤','grunt',[[4,L],[6,L]],L*40,'여긴 우리 구역이야!','크윽... 졌다.','골목 안쪽에 좋은 게 있다던데.')));
m.npcs.push(trNpc(k+'a2',13,8,3,T('골목 건달 하준','grunt',[[8,L],[9,L+1]],L*42,'어딜 지나가려고?','이럴 수가...','우산 챙겨 다녀. 여긴 자주 비 와.')));
m.npcs.push(npc(k+'a3',3,5,0,'old',{wander:1,msg:['골목길엔 비가 자주 와.','비 오는 날엔 불꽃 기술이 약해지니 조심하게.']}));
m.npcs.push(npc(k+'a4',18,5,0,'boy',{wander:1,msg:['막다른 골목 끝에 뭔가 숨겨져 있대!']}));
itm(m,8,1,1,2);itm(m,9,2,22,1);itm(m,14,1,12,1);itm(m,15,2,21,1);itm(m,2,5,0,2);itm(m,19,10,11,2);itm(m,1,10,3,1);
return m}
function rng(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return()=>{h^=h<<13;h^=h>>>17;h^=h<<5;return((h>>>0)%100000)/100000}}
function openAt(m,x,y){for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const a=x+i,b=y+j;if(a<0||b<0||a>=m.w||b>=m.h||SOL[m.t[b*m.w+a]])return false}return true}
function spotOk(m,x,y,open){
const t=m.t[y*m.w+x];if(SOL[t]||t===SGN||t===DOR||t===MAT||t===STA||t===STD||t===WAT||t===WAT2)return false;
for(let i=0;i<m.warps.length;i++){const w=m.warps[i];if(Math.abs(w.x-x)<=2&&Math.abs(w.y-y)<=2)return false}
for(let i=0;i<m.npcs.length;i++){const n=m.npcs[i];if(Math.abs(n.x-x)<=1&&Math.abs(n.y-y)<=1)return false}
if(m.items)for(let i=0;i<m.items.length;i++)if(m.items[i].x===x&&m.items[i].y===y)return false;
return !open||openAt(m,x,y)}
const WXK={route2:2,route3:1,route4:2,route5:1,route6:3,route7:3,route8:3,route9:4,route10:1};
const WXL={0:['오늘은 날씨가 좋아서 산책 중이야.'],1:['비 오는 날엔 불꽃 기술이 약해져.','물 타입은 비 오는 날 신나지!'],2:['바람이 세면 기술이 잘 빗나가.','비행 타입은 바람 속에서도 끄떡없대.'],3:['흙먼지 때문에 앞이 안 보여.','땅 타입은 먼지 속에서도 잘 맞춘대.'],4:['눈보라 속에선 힘이 안 나.','얼음 타입만 신나 보이네.']};
const NPCC=['girl','boy','old'];
function decorate(w){
for(const k in w){
const m=w[k];
if(WXK[k])m.wx=WXK[k];
if(!(m.enc||m.encAny)||m.sea||m.w<30)continue;
const r=rng(k),n=parseInt(k.replace(/\D/g,''))||1,cave=!!m.encAny&&!m.enc;
const pool=[[0,1],[0,2],[3,1],[2,2],[1,1],[21,1],[11,1],[2,1]];
if(n>=6)pool.push([12,1],[22,1],[11,2],[13,1],[14,1]);
const want=cave?4:6;let got=0,tr=0;
while(got<want&&tr++<400){
const x=1+((r()*(m.w-2))|0),y=1+((r()*(m.h-2))|0);
if(!spotOk(m,x,y,false))continue;
if(!cave&&!ENC[m.t[y*m.w+x]])continue;
const q=pool[(r()*pool.length)|0];itm(m,x,y,q[0],q[1]);got++}
if(cave)continue;
const lines=WXL[m.wx||0],cnt=3;let nn=0;tr=0;
while(nn<cnt&&tr++<400){
const x=2+((r()*(m.w-4))|0),y=2+((r()*(m.h-4))|0);
if(!spotOk(m,x,y,true))continue;
const ms=[lines[(r()*lines.length)|0],'이 길은 '+(m.ttl||'')+'이야.\n조사원들이 길목을 지키고 있어.'];
const o={wander:1,msg:ms};
if(nn===0){const gk='gv_'+k,gi=n>=6?22:1;o.msg=null;o.fn=function*(){if(G.flags[gk]){yield* say('아까 준 건 잘 쓰고 있지?');return}G.flags[gk]=true;G.bag[gi]++;sfx('ok');yield* say('길 가는 사람끼리 돕고 살아야지.\n이거 받아!');yield* say(eunn(PN)+' '+eul(ITEMS[gi].n)+' 받았다!')}}
m.npcs.push(npc(k+'x'+nn,x,y,(r()*4)|0,NPCC[nn%3],o));nn++}}}
function mkMaze(k,seed,o){
const CW=10,CH=6,W=31,H=19,m=mapNew(W,H,o.wt||CVW,k);
let sd=seed;const rnd=()=>{sd=(Math.imul(sd,1664525)+1013904223)>>>0;return sd/4294967296};
const vis=new Uint8Array(CW*CH),adj=[];for(let i=0;i<CW*CH;i++)adj.push([]);
const st=[o.ey*CW];vis[o.ey*CW]=1;
while(st.length){
const c=st[st.length-1],cx=c%CW,cy=(c/CW)|0,nb=[];
if(cx>0&&!vis[c-1])nb.push(c-1);if(cx<CW-1&&!vis[c+1])nb.push(c+1);if(cy>0&&!vis[c-CW])nb.push(c-CW);if(cy<CH-1&&!vis[c+CW])nb.push(c+CW);
if(!nb.length){st.pop();continue}
const n=nb[(rnd()*nb.length)|0];vis[n]=1;adj[c].push(n);adj[n].push(c);st.push(n)}
const fl=o.ft||CVF;
for(let c=0;c<CW*CH;c++){const cx=c%CW,cy=(c/CW)|0;R(m,1+3*cx,1+3*cy,2,2,fl)}
const gap=(a,b)=>{const lo=Math.min(a,b),cx=lo%CW,cy=(lo/CW)|0;return Math.abs(a-b)===1?[[3+3*cx,1+3*cy],[3+3*cx,2+3*cy],0]:[[1+3*cx,3+3*cy],[2+3*cx,3+3*cy],1]};
for(let a=0;a<CW*CH;a++)for(let j=0;j<adj[a].length;j++){const b=adj[a][j];if(b>a){const g=gap(a,b);S1(m,g[0][0],g[0][1],fl);S1(m,g[1][0],g[1][1],fl)}}
const ec=o.ey*CW,xc=o.xy*CW+CW-1;
R(m,0,1+3*o.ey,1,2,fl);R(m,W-1,1+3*o.xy,1,2,fl);
const par=new Int16Array(CW*CH).fill(-2),dist=new Int16Array(CW*CH),q=[ec];par[ec]=-1;
for(let h=0;h<q.length;h++){const c=q[h];for(let j=0;j<adj[c].length;j++){const n=adj[c][j];if(par[n]===-2){par[n]=c;dist[n]=dist[c]+1;q.push(n)}}}
const P=[];for(let c=xc;c!==-1;c=par[c])P.push(c);P.reverse();
const onP=new Uint8Array(CW*CH);for(let i=0;i<P.length;i++)onP[P[i]]=1;
for(let i=0;i<o.tr.length;i++){
const ix=o.tr[i][0],a=P[ix],b=P[ix+1],g=gap(a,b),t=o.tr[i][1];
m.npcs.push(trNpc(k+'t'+i,g[0][0],g[0][1],g[2]?3:0,t))}
const de=[];for(let c=0;c<CW*CH;c++)if(adj[c].length===1&&c!==ec&&c!==xc)de.push(c);
de.sort((a,b)=>dist[b]-dist[a]);
let di=0;
if(o.plug){
const c=de[di++],g=gap(c,adj[c][0]),cx=c%CW,cy=(c/CW)|0;
S1(m,g[0][0],g[0][1],BLD);S1(m,g[1][0],g[1][1],BLD);
S1(m,1+3*cx,1+3*cy,STA);
m.warps.push({x:1+3*cx,y:1+3*cy,to:o.plug[0],tx:o.plug[1],ty:o.plug[2],d:o.plug[3]})}
for(let i=0;i<o.it.length&&di<de.length;i++){const c=de[di++];itm(m,1+3*(c%CW),1+3*((c/CW)|0),o.it[i][0],o.it[i][1])}
m.rp=fl;m.encAny=true;m.dark=!!o.dark;m.ttl=o.ttl;m.wb=o.wb;m.wl=o.wl;
const ey=1+3*o.ey,xy=1+3*o.xy;
m.warps.push({x:0,y:ey,to:o.wA[0],tx:o.wA[1],ty:o.wA[2],d:o.wA[3]},{x:0,y:ey+1,to:o.wA[0],tx:o.wA[1],ty:o.wA[2]+1,d:o.wA[3]},
{x:W-1,y:xy,to:o.wB[0],tx:o.wB[1],ty:o.wB[2],d:o.wB[3]},{x:W-1,y:xy+1,to:o.wB[0],tx:o.wB[1],ty:o.wB[2]+1,d:o.wB[3]});
return m}
function legendTalk(s){return function*(n){
yield* say(s.a);
if(!(yield* yn('맞서 볼까요?')))return;
const r=yield* fight([mkMon(s.s,s.lv)],null);
if(r==='caught'){G.flags[s.f]=true;syncNpcs();yield* say(s.b)}}}
function* ruinSerin(){
const n=npcById(cur,'serin');
yield* notice(n);yield* approach(n);
yield* say('서린: 또 만났네. 이번엔 도망치지 않을 거야.');
yield* say('서린: 만능 리모컨은 놓쳤지만, 이 유적의 마을버스가 있으면 묵운 님의 뜻을 이을 수 있어.');
const r=yield* fight([mkMon(20,33),mkMon(11,34),mkMon(19,35),mkMon(21,35)],{name:'간부 서린',ch:'admin',rw:2400,lose:'서린: 후후, 아직 지킬 수 있어.'});
if(r!=='win')return;
G.flags.ruinS=true;syncNpcs();
yield* say('서린: ...졌네. 마을버스는 안쪽 성소에서 잠들어 있어.');
yield* say('서린: 하지만 어둠 속이라 보이지 않을걸. 빛을 밝힐 방법이 있다면 가 보렴.')}
function* isleBoss(){
const n=npcById(cur,'boss2');
yield* notice(n);yield* approach(n);
yield* say('묵운: 또 네놈이로군. 하지만 늦었다!');
yield* say('묵운: 만능 리모컨으로 전설의 오리배를 깨웠다. 이제 호수는 우리 것이다!');
const r=yield* fight([mkMon(15,38),mkMon(11,38),mkMon(7,39),mkMon(9,40)],{name:'보스 묵운',ch:'boss',rw:3600,lose:'묵운: 크하하, 오리배는 이미 출항했다!'});
if(r!=='win')return;
G.flags.s3=true;syncNpcs();
yield* say('묵운: 으윽... 오리배가 발로 저어야만 움직여!');
yield* say('묵운: 생물체는 다스리는 게 아니었나... 이럴 수가...');
yield* say('묵운은 쓸쓸히 섬을 떠났다.');
yield* say('바다 위로 거대한 오리배가 모습을 드러냈다!')}
function* hallScene(){
if(G.flags.hof)return;
G.flags.hof=true;G.money+=5000;G.bag[15]+=2;G.bag[22]+=5;syncNpcs();
sfx('lv');
yield* say('지구 전당에 '+PN+'와(과) 파트너들의 이름이 새겨졌다!');
yield* say('상금 5000원과 신화채집통 2개, 완전에너지바 5개를 받았다!');
yield* say('가로등마을 호수에서 새로운 빛이 일렁인다고 한다...');
yield* ending()}
function eliteTalk(c){return function*(){
if(G.flags[c.flag]){yield* say(c.nm+': '+c.post);return}
for(let i=0;i<c.pre.length;i++)yield* say(c.nm+': '+c.pre[i]);
const r=yield* fight(c.party.map(mkM),{name:c.t+' '+c.nm,ch:c.ch,rw:c.rw,lose:c.nm+': '+c.lose});
if(r!=='win')return;
G.flags[c.flag]=true;sfx('lv');
yield* say(c.nm+': '+c.win);
if(c.fin){G.flags.champ=true;syncNpcs()}
yield* say(c.fin?'안쪽에 지구 전당으로 가는 문이 열렸다!':'다음 방으로 가는 문이 열렸다!')}}
function mkElite(w,k,prev,px,py,next,c,big){
const m=mapNew(11,10,FLR,k);room(m);m.ttl='지구 시험';
R(m,4,1,3,7,CAR);S1(m,1,1,PLT);S1(m,9,1,PLT);S1(m,1,7,STT);S1(m,9,7,STT);
S1(m,5,9,MAT);S1(m,5,0,DOR);
m.warps.push({x:5,y:0,to:next[0],tx:next[1],ty:next[2],d:1,need:c.flag,msg:'문이 굳게 닫혀 있다.\n'+c.t+'를 쓰러뜨려야 한다.'},{x:5,y:9,to:prev,tx:px,ty:py,d:0});
const e=npc(k+'E',5,3,0,c.ch,{fn:eliteTalk(c),fixed:true});
m.npcs.push(e);
m.npcs.push(npc(k+'N',9,8,2,'nurse',{fn:talkNurse,fixed:true}));
m.trig.push({x:1,y:6,w:9,h:1,f:c.flag,fn:()=>eliteTalk(c)()});
w[k]=m}
function asc(k,rows,leg){
const h=rows.length,wd=rows[0].length,m=mapNew(wd,h,leg['.'],k);
for(let y=0;y<h;y++)for(let x=0;x<wd;x++){const v=leg[rows[y][x]];if(v!==undefined)m.t[y*wd+x]=v}
return m}
function* talkSpring(){
yield* say('온천 주민: 인간은 돈을 내고 뜨거운 방에 갇히더라고요.');
healAll();sfx('heal');
yield* say('생물체들이 모두 건강해졌다!')}
function* rival5(){
G.flags.rival5=true;
const rv=npcById(cur,'rival5');
rv.vis=true;
yield* notice(rv);yield* approach(rv);
yield* say(RN+': 여기까지 올라왔구나, '+PN+'. 시험길의 끝에서 기다렸어.');
yield* say(RN+': 지구 시험은 이 앞이야. 마지막으로 제대로 붙어 보자!');
const r=yield* fight([mkMon(SP[G.rs].evT,46),mkMon(7,44),mkMon(21,45),mkMon(23,45),mkMon(13,44)],{name:RN,ch:'rival',rw:3000,lose:RN+': 으윽... 이게 네 실력이구나!'});
rv.vis=false;
if(r!=='win')return;
yield* say(RN+': ...졌다. 하지만 후련하네.');
yield* say(RN+': 시험에서 꼭 지구 박사가 되어 줘!')}
function buildNew(w){
let m;
fz(w.town,'불시착마을',5,7);fz(w.city,'아파트시',4,7);fz(w.town2,'가로등마을',6,7);fz(w.town3,'분리수거포구',4,7);
m=w.town3;R(m,13,0,2,2,GRD);
const nm0='북쪽 길은 지부장 세라에게\n인정받은 조사원만 갈 수 있다.';
m.warps.push({x:13,y:0,to:'route4',tx:1,ty:8,d:3,need:'leader2',msg:nm0},{x:14,y:0,to:'route4',tx:1,ty:9,d:3,need:'leader2',msg:nm0});
w.town2.npcs.push(npc('lgS',12,14,0,'old',{mon:32,vis:false,fixed:true,sf:'champ',hf:'lgS',fn:legendTalk({s:32,lv:55,f:'lgS',a:'호수 위에서 노래방 반주가 울린다. 반짝이는 공이 이쪽을 바라본다...',b:'미러볼이 동료가 되었다!'})}));

mkCity(w,'c3','화단시','f',{pond:1,hs:'민가',sg:'아무도 물을 안 주는 도시',w:['route4',38,8],e:['route5',1,8],en:'leader3',em:'동쪽 길로 가려면\n화단시 지부를 먼저 클리어하자!',
stock:[0,1,2,3,11,13],
n:[['도시 한가운데 숲이 있다니 신기하지?','풀 타입은 불꽃과 얼음, 비행에 약해!'],['특기 물살가르기가 있으면 물 위를 건널 수 있대.','가르치려면 가방에서 특기를 골라 봐.'],['소나 님은 숲의 수호자 같은 분이야.','지부 안의 수습들이 만만치 않아!']],
g:{id:'g3',nm:'소나',ty:'풀 타입',ch:'ldr3',flag:'leader3',badge:'새싹도장',rw:2100,
party:[[16,19],[5,21],[17,23]],
pre:['잘 왔어요! 저는 화단시 지부의 지부장 소나!','숲의 힘이 얼마나 강한지 보여 드릴게요!'],
lose:'제가 졌네요... 멋진 승부였어요!',win:'승리의 증표로 새싹도장을 드릴게요!',
item:[17,1],after:['이건 특기 물살가르기예요. 물 위를 건널 수 있답니다.','가방에서 생물체에게 가르친 뒤, 물가에서 A버튼을 눌러 보세요.','동쪽 길로 가면 콘센트시가 나와요. 힘내세요!'],
post:'정말 좋은 승부였어요. 모험 잘 이어 가세요!',
t:[T('수습 새잎','girl',[[16,17],[4,17]],420,'소나 님께 가려면 우리를 먼저 이겨야 해!','잎사귀가 다 떨어졌네...','위쪽에 두 명이 더 있어요!'),
T('수습 이슬','boy',[[17,18],[4,18]],440,'숲의 힘을 느껴 봐!','으앗, 졌다!','이제 한 명 남았어요.'),
T('수습 숲','girl',[[5,19],[16,19]],460,'마지막 관문은 나야!','소나 님께 가 보세요!','소나 님이 기다리고 계세요.')]}});

w.route4=mkRoute('route4','화단길','f',{wb:16,wl:[16,16,4,6,8,26],cut:1,
s1:'← 분리수거포구\n화단시 →\n(길을 막은 나무는 나무치기로 벨 수 있어요)',s2:'화단시까지 절반쯤 왔어요!',s3:'화단시까지 조금만 더!',
it:[[2,3,1,2],[8,14,2,3],[19,3,11,1],[14,14,0,3],[30,14,3,2],[37,3,1,2]],
w:['town3',13,1,1],e:['c3',1,9,3],
tr:[T('소년 지훈','boy',[[16,16],[4,16]],480,'이 숲길은 내가 지킨다!','내 잔디인형이...','나무치기로 길을 열었구나. 대단해!'),
T('소녀 보라','girl',[[26,17],[16,17]],500,'나랑 승부하자!','앗, 졌어...','화단시는 바로 저 앞이야.'),
T('곤충채집가 두식','old',[[6,17],[17,18]],520,'허허, 숲의 길손이구먼!','이런, 놓쳤네...','숲은 언제 와도 좋지.')]});

w.route5=mkRoute('route5','잔디길','f',{wb:20,wl:[20,20,8,6,16,26],
s1:'← 화단시\n콘센트시 →\n(전기 생물체가 많은 길)',s2:'콘센트시까지 절반쯤 왔어요!',s3:'콘센트시까지 조금만 더!',
it:[[2,3,1,2],[8,14,12,1],[19,3,3,2],[14,14,0,3],[30,14,2,3],[37,3,21,1]],
w:['c3',26,9,2],e:['c4',1,9,3],
tr:[T('소년 번개','boy',[[20,21],[8,21]],560,'전기의 맛을 보여 주지!','찌릿하게 졌다...','콘센트시는 바로 앞이야.'),
T('소녀 하늘','girl',[[7,22],[26,22]],580,'바람처럼 상대해 줄게!','앗, 날아가 버렸네...','힘내서 가!'),
T('캠핑족 도식','old',[[16,22],[4,22],[8,22]],600,'캠핑하다 만났으니 한판 하자!','텐트가 무너졌네...','전기 타입은 땅 타입에 약해.')]});

mkCity(w,'c4','콘센트시','f',{hs:'민가',sg:'콧구멍이 두 개씩 뚫린 도시',w:['route5',38,8],e:['route6',1,8],en:'leader4',em:'동쪽 길로 가려면\n콘센트시 지부를 먼저 클리어하자!',
stock:[1,2,3,11,13,21],
n:[['이 도시는 번개를 모아 전기를 만들어.','전기 타입은 땅 타입 앞에서는 힘을 못 써!'],['유적 이야기 들었어? 동쪽 사막 너머에 있대.','바위를 부술 역발산이 필요하다던데...'],['수호자 생물체는 유적, 동굴, 바다 끝 섬에 잠들어 있대.','그리고 춤추는풍선은 길을 떠돌아다닌다더라.']],
g:{id:'g4',nm:'하준',ty:'전기 타입',ch:'ldr4',flag:'leader4',badge:'번개도장',rw:2500,
party:[[8,24],[21,26],[21,27]],
pre:['오! 도전자인가? 나는 콘센트시 지부의 지부장 하준!','번개처럼 빠른 승부를 보여 주마!'],
lose:'크윽, 번개가 꺼졌군... 대단하다!',win:'승리의 증표로 번개도장을 주마!',
item:[18,1],after:['이건 특기 역발산이다. 커다란 바위를 부술 수 있지.','동쪽 사막 쪽에는 바위로 막힌 버려진 차고지가 있다던데, 가 보는 것도 좋겠군.'],
post:'좋은 승부였다! 번개처럼 달려 보게!',
t:[T('수습 불꽃','boy',[[8,21],[20,21]],620,'번쩍! 먼저 나를 이겨야 해!','찌릿... 졌다!','위쪽에 두 명이 더 있어!'),
T('수습 전율','girl',[[21,22],[8,22]],640,'짜릿한 승부를 보여 줄게!','감전된 건 나였네...','이제 한 명 남았어.'),
T('수습 번개','boy',[[20,23],[21,22],[8,23]],660,'마지막 관문은 나다!','지부장님께 가 봐!','지부장님이 기다리고 계셔.')]}});

w.route6=mkRoute('route6','공사장길','s',{wb:23,wl:[10,10,18,22,26,12],
s1:'← 콘센트시\n찜질방마을 →\n(모래바람이 부는 길)',s2:'찜질방마을까지 절반쯤 왔어요!',s3:'찜질방마을까지 조금만 더!',
it:[[2,3,1,2],[8,14,2,3],[19,3,12,1],[14,14,0,3],[30,14,3,2],[37,3,21,1]],
w:['c4',26,9,2],e:['vs6',1,9,3],
tr:[T('소년 모래','boy',[[10,24],[22,24]],700,'사막길은 내가 지킨다!','모래성이 무너졌네...','찜질방마을은 바로 앞이야.'),
T('소녀 선인','girl',[[18,25],[26,24]],720,'가시 조심해!','앗, 졌어...','힘내서 가!'),
T('등산가 암벽','old',[[22,25],[11,25],[10,26]],740,'산사람의 체력을 보여 주마!','허허, 졌구먼...','온천에서 푹 쉬고 가게나.')]});

mkCity(w,'vs6','찜질방마을','f',{pond:1,hs:'온천 여관',ds:'온천 여관\n(관계자 외 출입금지)',sg:'계란과 식혜의 마을',w:['route6',38,8],e:['route7',1,8],
stock:[1,3,12,21,22],
n:[['이 마을에는 지부가 없어. 대신 온천이 있지!','온천 주민에게 말을 걸면 생물체가 회복돼.'],['동쪽 길 끝에 버려진 차고지 입구가 있대.','역발산이 있어야 안쪽으로 들어갈 수 있다던데...'],['여기 온천은 생물체에게도 좋아.','푹 쉬고 가렴!']]});
w.vs6.npcs.push(npc('spr',17,12,2,'old',{fn:talkSpring,fixed:true}));

w.route7=mkRoute('route7','지하도길','s',{wb:26,wl:[10,11,18,22,26,12],top:16,tk:'ruin1',
s1:'← 찜질방마을\n공사장시 →\n(북쪽 갈라진 틈에 버려진 차고지가 있다)',s2:'공사장시까지 절반쯤 왔어요!',s3:'공사장시까지 조금만 더!',
it:[[2,3,1,3],[8,14,12,1],[19,3,3,2],[14,14,0,3],[30,14,22,1],[37,3,21,1]],
w:['vs6',26,9,2],e:['c5',1,9,3],
tr:[T('소년 유물','boy',[[10,27],[22,27]],780,'유적에 관심이 있나?','내 유물이 깨졌어...','유적 안은 어둡고 위험해!'),
T('소녀 화석','girl',[[11,28],[23,27]],800,'땅 타입은 내가 최고야!','흙이 무너졌네...','공사장시는 바로 저 앞이야.'),
T('발굴가 곡괭','old',[[23,29],[11,28],[22,28]],820,'이 땅 밑에 뭐가 있을까?','허허, 졌군...','유적의 어둠은 밝히기로 밝힐 수 있다네.')]});

mkCity(w,'c5','공사장시','s',{hs:'민가',sg:'아침 여섯 시부터 시끄러운 도시',w:['route7',38,8],e:['route8',1,8],en:'leader5',em:'동쪽 길로 가려면\n공사장시 지부를 먼저 클리어하자!',
stock:[1,2,3,12,14,21,22],
n:[['공사장시는 흙으로 지은 집이 많아.','땅 타입은 물, 풀, 얼음 타입에 약해!'],['유적 안쪽 성소는 너무 어두워서 못 들어가겠더라.','밝히기를 쓰면 밝아진다던데...'],['우리 지부장 다온 님은 동굴 탐험가야.','밝히기는 동굴에서도 쓸모가 많지.']],
g:{id:'g5',nm:'다온',ty:'땅 타입',ch:'ldr5',flag:'leader5',badge:'대지도장',rw:2900,
party:[[11,30],[23,31],[23,32]],
pre:['어서 와라! 나는 공사장시 지부의 지부장 다온!','대지의 단단함을 보여 주마!'],
lose:'으하하, 대지가 흔들렸군! 훌륭하다!',win:'승리의 증표로 대지도장을 주마!',
item:[19,1],after:['이건 특기 밝히기다. 어두운 동굴이나 유적을 밝힐 수 있지.','가르친 뒤 메뉴의 특기에서 사용하면 된다.','동쪽 굴뚝길 너머에는 보일러시가 있다. 조심하게!'],
post:'땅은 언제나 든든하지. 좋은 모험 하게!',
t:[T('수습 자갈','boy',[[10,26],[22,26]],740,'땅의 힘을 보여 주마!','돌이 부서졌다...','위쪽에 두 명이 더 있어!'),
T('수습 바위','girl',[[23,27],[11,27]],760,'꿈쩍도 안 할 거야!','으아, 졌다...','이제 한 명 남았어.'),
T('수습 모래','boy',[[22,28],[10,28],[11,28]],780,'마지막은 나야!','지부장님께 가 봐!','지부장님이 기다리고 계셔.')]}});

w.route8=mkRoute('route8','굴뚝길','a',{wb:29,wl:[18,18,22,10,11,20],
s1:'← 공사장시\n보일러시 →\n(화산재가 날리는 길)',s2:'보일러시까지 절반쯤 왔어요!',s3:'보일러시까지 조금만 더!',
it:[[2,3,1,3],[8,14,12,1],[19,3,22,1],[14,14,0,3],[30,14,3,2],[37,3,21,1]],
w:['c5',26,9,2],e:['c6',1,9,3],
tr:[T('소년 불꽃','boy',[[18,30],[1,30]],900,'뜨거운 승부를 해 보자!','앗 뜨거... 졌다!','보일러시는 바로 앞이야.'),
T('소녀 잿불','girl',[[19,31],[10,31]],920,'화산재 속에서 단련했어!','재가 되어 버렸네...','힘내서 가!'),
T('화산학자 용암','old',[[1,32],[18,32],[22,31]],940,'화산을 연구하다 만났군!','허허, 식어 버렸군...','보일러시의 지부장은 불꽃의 달인이지.')]});

mkCity(w,'c6','보일러시','a',{hs:'민가',sg:'바닥이 뜨거운 도시',w:['route8',38,8],e:['cave1',1,16],en:'leader6',em:'동쪽 동굴로 가려면\n보일러시 지부를 먼저 클리어하자!',
stock:[1,3,12,14,21,22],
n:[['동쪽 동굴은 거대한 미로야.','밝히기가 없으면 앞이 거의 안 보여!'],['불꽃 타입은 물, 땅, 바위 타입에 약해.','물 타입을 데려가 봐!'],['동굴 깊은 곳에 얼음의 수호신이 잠들어 있대.','입구는 커다란 바위로 막혀 있다던데...']],
g:{id:'g6',nm:'이강',ty:'불꽃 타입',ch:'ldr6',flag:'leader6',badge:'화염도장',rw:3300,
party:[[1,35],[19,36],[1,37],[19,38]],
pre:['잘 왔다! 나는 보일러시 지부의 지부장 이강!','내 불꽃을 견딜 수 있겠나?'],
lose:'크하하, 불꽃이 꺼졌군! 훌륭하다!',win:'승리의 증표로 화염도장을 주마!',
item:[20,1],after:['이건 특기 구름타기다. 가 본 마을로 단숨에 날아갈 수 있지.','메뉴의 특기에서 사용해 보게.','동쪽 동굴을 지나면 냉동고시다. 추위 조심하게!'],
post:'뜨거운 승부였다! 또 오게!',
t:[T('수습 불똥','boy',[[18,31],[1,31]],860,'불꽃에 데지 않게 조심해!','앗 뜨거... 졌다!','위쪽에 두 명이 더 있어!'),
T('수습 화덕','girl',[[19,32],[1,32]],880,'활활 타오르겠어!','불이 꺼졌네...','이제 한 명 남았어.'),
T('수습 잿불','boy',[[1,33],[18,33],[19,33]],900,'마지막 관문은 나다!','지부장님께 가 봐!','지부장님이 기다리고 계셔.')]}});

w.cave1=mkMaze('cave1',7311,{ttl:'지하 주차장',dark:1,wb:30,wl:[10,10,11,12,14,2],ey:5,xy:0,wA:['c6',26,9,2],wB:['cave2',1,16,3],
tr:[[4,T('등산가 암굴','old',[[10,31],[11,31]],900,'어두운 동굴에서 만났군!','불빛이 꺼졌네...','길을 잃지 않게 조심해.')],
[9,T('소년 박쥐','boy',[[12,31],[10,32]],920,'동굴은 내 놀이터야!','아야, 졌다...','출구는 반대쪽 위야!')]],
it:[[3,2],[12,1],[1,2],[11,1]]});
w.cave2=mkMaze('cave2',90517,{ttl:'지하 주차장',dark:1,wb:33,wl:[11,12,13,22,24,10],ey:5,xy:0,wA:['cave1',29,1,2],wB:['c7',1,9,3],plug:['cave3',5,8,1],
tr:[[3,T('등산가 종유','old',[[11,33],[22,33]],960,'이 앞은 위험하다!','허허, 졌군...','그래도 가 보려나.')],
[7,T('연구원 해무','grunt',[[20,34],[12,34],[13,34]],1100,'얼음 수호신의 힘은 우리 리모컨단의 것이다!','안 돼... 수호신이...','수호신은 바위로 막힌 안쪽에 있어. 역발산이 필요할걸.')],
[12,T('소녀 석순','girl',[[24,34],[13,34]],1000,'동굴 끝까지 왔구나!','석순이 부러졌어...','출구는 바로 앞이야.')]],
it:[[12,1],[21,1],[3,2]]});
{const pm=w.cave2.warps.find(q=>w.cave2.t[q.y*31+q.x]===STA);w.cave3=asc('cave3',['############','#..........#','#..........#','#..........#','#..........#','#..........#','#..........#','#..........#','#..........#','#####..#####'],{'.':CVF,'#':CVW});
w.cave3.ttl='냉동 창고';w.cave3.dark=true;w.cave3.rp=CVF;
w.cave3.warps.push({x:5,y:9,to:'cave2',tx:pm.x+1,ty:pm.y,d:3},{x:6,y:9,to:'cave2',tx:pm.x+1,ty:pm.y+1,d:3});
w.cave3.npcs.push(npc('lgB',5,3,0,'old',{mon:29,vis:true,fixed:true,hf:'lgB',fn:legendTalk({s:29,lv:42,f:'lgB',a:'딸랑딸랑 종소리가 들린다. 거대한 빙수트럭이 전조등을 켜고 이쪽을 바라본다...',b:'빙수트럭이 동료가 되었다!'})}))}

mkCity(w,'c7','냉동고시','n',{pond:0,hs:'민가',sg:'문을 닫으면 불이 꺼지는 도시',w:['cave2',29,1],e:['route9',1,8],en:'leader7',em:'동쪽 길로 가려면\n냉동고시 지부를 먼저 클리어하자!',
stock:[1,3,12,14,21,22],
n:[['냉동고시는 일 년 내내 눈이 와.','얼음 타입은 불꽃과 바위, 강철에 약해!'],['동쪽 눈길 끝에는 어촌마을이 있어.','그 앞바다 어딘가에 섬이 있다던데...'],['눈 속에서는 눈사람이 숨어 있지.','에어컨으로 자라면 정말 빨라!']],
g:{id:'g7',nm:'하늘',ty:'얼음 타입',ch:'ldr7',flag:'leader7',badge:'설원도장',rw:3700,
party:[[13,39],[25,40],[25,41],[13,42]],
pre:['어서 와요. 저는 냉동고시 지부의 지부장 하늘.','얼음처럼 차갑게 상대해 드릴게요.'],
lose:'저도 모르게 녹아 버렸네요... 훌륭해요.',win:'승리의 증표로 설원도장을 드릴게요.',
item:[15,3],after:['신화채집통 세 개도 드릴게요. 어떤 생물체든 반드시 잡을 수 있는 특별한 채집통이에요.','수호자 생물체를 만나면 써 보세요.','동쪽 눈길을 지나면 어촌마을이 나와요.'],
post:'차가운 승부, 즐거웠어요. 또 만나요.',
t:[T('수습 서리','girl',[[12,35],[24,35]],960,'얼음처럼 차갑게 상대해 줄게!','얼음이 녹았네...','위쪽에 두 명이 더 있어요.'),
T('수습 눈꽃','boy',[[13,36],[25,36]],980,'빙설파도를 맞아 봐!','졌다... 춥다!','이제 한 명 남았어요.'),
T('수습 고드름','girl',[[25,37],[12,37],[13,37]],1000,'마지막 관문은 나야!','지부장님께 가 보세요.','지부장님이 기다리고 계세요.')]}});

w.route9=mkRoute('route9','빙판길','n',{wb:34,wl:[24,24,12,13,6,7],
s1:'← 냉동고시\n오리배마을 →\n(눈길이 미끄러워요)',s2:'오리배마을까지 절반쯤 왔어요!',s3:'오리배마을까지 조금만 더!',
it:[[2,3,1,3],[8,14,12,1],[19,3,22,1],[14,14,0,3],[30,14,14,1],[37,3,21,1]],
w:['c7',26,9,2],e:['vf',1,9,3],
tr:[T('스키어 설풍','boy',[[24,36],[12,36]],1100,'눈길은 내 구역이야!','미끄러졌네...','어촌마을이 바로 앞이야.'),
T('소녀 눈사람','girl',[[25,37],[13,37]],1120,'눈싸움이라면 자신 있어!','눈이 다 녹았어...','힘내서 가!'),
T('썰매꾼 얼음','old',[[13,38],[24,37],[12,37]],1140,'썰매보다 빠른 승부를 보여 주마!','허허, 졌군...','어촌마을에서 바다를 건널 수 있다네.')]});

mkCity(w,'vf','오리배마을','s',{pond:1,hs:'어부의 집',ds:'선착장\n(앞바다는 물살가르기로 건널 수 있어요)',sg:'커플이 싸우고 돌아오는 어촌',w:['route9',38,8],e:['route10',1,8],en:'s3',em:'동쪽 길은 아직 막혀 있다.\n앞바다의 섬에서 소동이 있다고 한다...',
stock:[1,3,12,14,21,22],
n:[['요즘 앞바다의 섬에서 이상한 빛이 보여.','리모컨단이라는 무리가 드나든대.'],['선착장 끝에서 물살가르기로 바다를 건널 수 있어.','섬에 가려면 특기 물살가르기가 꼭 필요해.'],['앞바다의 섬에는 전설의 오리배가 산다던데...','옛날부터 전해 오는 이야기야.']]});
{const m2=w.vf;R(m2,12,18,2,2,SND);S1(m2,11,17,SGN);m2.signs['11,17']='선착장\n(물살가르기로 바다를 건널 수 있어요)';
m2.warps.push({x:12,y:19,to:'sea',tx:1,ty:7,d:3},{x:13,y:19,to:'sea',tx:1,ty:8,d:3})}

m=mapNew(36,16,WAT,'sea');m.ttl='한강';m.sea=true;m.nofly=true;m.wb=32;m.sw=[14,14,2,15,3,13];m.rp=SND;
R(m,0,0,36,2,RCK);R(m,0,14,36,2,RCK);R(m,0,2,3,12,SND);R(m,33,2,3,12,SND);
for(const wx of [11,22]){R(m,wx,2,2,12,RCK);R(m,wx,7,2,2,WAT)}
R(m,6,4,2,2,RCK);R(m,16,10,2,2,RCK);R(m,28,4,2,2,RCK);R(m,17,3,2,1,RCK);R(m,28,11,2,2,RCK);
m.warps.push({x:0,y:7,to:'vf',tx:12,ty:18,d:1},{x:0,y:8,to:'vf',tx:13,ty:18,d:1},{x:35,y:7,to:'isle',tx:1,ty:7,d:3},{x:35,y:8,to:'isle',tx:1,ty:8,d:3});
m.npcs.push(trNpc('sw1',11,7,0,T('수영가 파랑','boy',[[14,32],[2,33]],1200,'바다 한가운데서 만났군!','풍덩! 졌다...','저 앞에도 수영가가 있어.')));
m.npcs.push(trNpc('sw2',22,8,1,T('수영가 물결','girl',[[3,34],[15,34]],1250,'파도를 가르며 승부하자!','방울튀기가 되었네...','섬이 바로 저 앞이야.')));
w.sea=m;

m=mapNew(24,16,RCK,'isle');m.ttl='오리배 섬';m.rp=RUF;
R(m,0,4,7,8,SND);R(m,7,7,2,2,SND);R(m,9,3,13,10,RUF);
R(m,14,5,1,1,BLK);R(m,14,10,1,1,BLK);R(m,16,5,1,1,BLK);R(m,16,10,1,1,BLK);R(m,15,6,1,4,BLK);
m.warps.push({x:0,y:7,to:'sea',tx:34,ty:7,d:2},{x:0,y:8,to:'sea',tx:34,ty:8,d:2});
m.npcs.push(npc('boss2',11,7,2,'boss',{fixed:true,hf:'s3',msg:['...']}));
m.trig.push({x:8,y:7,w:1,h:2,f:'s3',fn:isleBoss});
m.npcs.push(npc('lgC',19,7,2,'old',{mon:30,vis:false,fixed:true,sf:'s3',hf:'lgC',fn:legendTalk({s:30,lv:45,f:'lgC',a:'거대한 오리배가 이쪽을 내려다본다. 30분에 2만 원이라고 쓰여 있다...',b:'오리배가 동료가 되었다!'})}));
w.isle=m;

w.route10=mkRoute('route10','옥탑길','f',{wb:38,wl:[26,26,24,22,18,20],
s1:'← 오리배마을\n옥탑시 →\n(시험길이 가까워요)',s2:'옥탑시까지 절반쯤 왔어요!',s3:'옥탑시까지 조금만 더!',
it:[[2,3,12,1],[8,14,12,1],[19,3,22,1],[14,14,1,3],[30,14,21,1],[37,3,13,1]],
w:['vf',26,9,2],e:['c8',1,9,3],
tr:[T('에이스 조사원 진','boy',[[26,39],[24,39]],1500,'정점을 향하는 길이군!','역시 강하네...','옥탑시는 바로 앞이야.'),
T('에이스 조사원 서아','girl',[[27,40],[22,40]],1550,'나도 시험에 도전할 거야!','졌네... 힘내!','시험길은 쉽지 않아.'),
T('베테랑 철수','old',[[26,41],[18,40],[9,40]],1600,'젊은이, 한판 하세!','허허, 졌구먼...','옥탑시 지부장은 방심할 수 없지.')]});

mkCity(w,'c8','옥탑시','f',{hs:'민가',sg:'월세가 제일 비싼 도시',w:['route10',38,8],e:['vr1',1,16],en:'leader8',em:'시험길로 가려면\n옥탑시 지부를 먼저 클리어하자!',
stock:[1,2,3,12,14,21,22],
n:[['옥탑시는 지구 시험으로 가는 관문이야.','지부 여덟 개를 모두 깬 사람만 시험에 도전할 수 있어.'],['시험길은 거대한 동굴이야.','떠돌이 생물체도, 조사원도 강하니까 준비 단단히 해!'],['시험의 시험관은 물, 풀, 비행, 땅 타입의 달인들이래.','마지막 지구 박사는 정말 무섭다더라.']],
g:{id:'g8',nm:'무진',ty:'일반 타입',ch:'ldr8',flag:'leader8',badge:'정점도장',rw:4500,
party:[[27,45],[9,45],[27,47],[1,46]],
pre:['어서 오게. 나는 옥탑시 지부의 지부장 무진.','일반 타입이라고 얕보면 큰코다칠 걸세.'],
lose:'허허... 내가 졌군. 훌륭하네!',win:'정점도장을 받게. 이것으로 여덟 개의 도장이 모두 모였군.',
item:[23,1],after:['이제 시험길을 지나 지구 시험에 도전할 수 있네.','시험관과 지구 박사는 만만치 않으니 준비를 단단히 하게.','신화채집통 하나를 더 줌세. 행운을 비네!'],
post:'시험에서 좋은 소식을 기다리겠네.',
t:[T('수습 평범','boy',[[26,40],[9,40]],1300,'평범하다고 얕보지 마!','졌다... 평범하지 않았네.','위쪽에 두 명이 더 있어요!'),
T('수습 보통','girl',[[27,42],[9,41]],1320,'기본기가 제일 중요하지!','앗, 졌어...','이제 한 명 남았어요.'),
T('수습 으뜸','boy',[[26,42],[9,42],[0,42]],1340,'마지막은 내가 맡는다!','지부장님께 가 보세요.','지부장님이 기다리고 계세요.')]}});
w.c8g.npcs[0].fn=(function(f){return function*(n){const had=G.flags.leader8;yield* f(n);if(!had&&G.flags.leader8){G.bag[15]++;sfx('ok');yield* say(eunn(PN)+' 신화채집통을 받았다!')}}})(w.c8g.npcs[0].fn);

w.vr1=mkMaze('vr1',4417,{ttl:'시험길',dark:0,wb:41,wl:[11,13,23,25,21,27],ey:5,xy:0,wA:['c8',26,9,2],wB:['vr2',1,16,3],
tr:[[3,T('에이스 조사원 도훈','boy',[[27,43],[21,43]],1700,'시험길에 어서 와!','강하구나...','이 앞은 더 강한 상대가 많아.')],
[8,T('에이스 조사원 소라','girl',[[25,43],[13,43],[23,44]],1750,'여기서부터가 진짜야!','졌다... 대단해!','시험이 얼마 남지 않았어.')],
[12,T('베테랑 거산','old',[[23,44],[11,44],[27,44]],1800,'젊은이, 시험길은 처음인가?','허허, 졌군...','끝까지 힘내게.')]],
it:[[12,1],[22,1],[21,1],[15,1]]});
w.vr2=mkMaze('vr2',68093,{ttl:'시험길',dark:0,wb:43,wl:[11,13,23,25,21,27],ey:5,xy:0,wA:['vr1',29,1,2],wB:['lg0',6,8,1],
tr:[[3,T('에이스 조사원 하윤','girl',[[27,45],[21,45]],1850,'시험이 코앞이야!','졌다... 힘내!','이 앞에서 누군가 기다리고 있어.')],
[7,T('에이스 조사원 태산','boy',[[23,45],[11,45],[25,46]],1900,'마지막 시험이다!','졌구나...','출구가 가까워졌어.')],
[11,T('베테랑 무쇠','old',[[23,46],[27,46],[13,46]],1950,'젊은이, 여기까지 오다니!','허허, 졌군...','이제 곧 출구다.')]],
it:[[12,1],[22,1],[15,1],[13,1]]});
{const v=w.vr2;v.warps[2]={x:30,y:1,to:'lg0',tx:6,ty:8,d:1};v.warps[3]={x:30,y:2,to:'lg0',tx:7,ty:8,d:1};
v.npcs.push(npc('rival5',29,1,2,'rival',{vis:false,fixed:true,msg:['...']}));
v.trig.push({x:28,y:1,w:2,h:2,f:'rival5',fn:rival5})}

w.ruin1=asc('ruin1',['#########..#########','#########..#########','#.......#..#.......#','#.......B..B.......#','#.......#BB#.......#','#.......#..#.......#','#.......B..B.......#','#########..#########','#########..#########','#########..#########','#########..#########','#########..#########','#########..#########'],{'.':RUF,'#':RUW,'B':BLD});
m=w.ruin1;m.ttl='버려진 차고지';m.rp=RUF;
m.warps.push({x:9,y:12,to:'route7',tx:16,ty:1,d:0},{x:10,y:12,to:'route7',tx:17,ty:1,d:0},{x:9,y:0,to:'ruin2',tx:9,ty:10,d:1},{x:10,y:0,to:'ruin2',tx:10,ty:10,d:1});
itm(m,3,3,12,1);itm(m,5,5,22,1);itm(m,16,3,21,1);itm(m,14,5,3,2);
w.ruin2=asc('ruin2',['#########..#########','#..................#','#..................#','#..................#','#...#..........#...#','#..................#','#..................#','#..................#','#...#..........#...#','#..................#','#..................#','#########..#########'],{'.':RUF,'#':RUW});
m=w.ruin2;m.ttl='버려진 차고지';m.rp=RUF;
m.warps.push({x:9,y:11,to:'ruin1',tx:9,ty:1,d:0},{x:10,y:11,to:'ruin1',tx:10,ty:1,d:0},{x:9,y:0,to:'ruin3',tx:7,ty:10,d:1},{x:10,y:0,to:'ruin3',tx:8,ty:10,d:1});
itm(m,2,2,12,1);itm(m,17,9,1,2);
m.npcs.push(npc('serin',9,3,0,'admin',{fixed:true,hf:'ruinS',msg:['...']}));
m.trig.push({x:1,y:6,w:18,h:1,f:'ruinS',fn:ruinSerin});
w.ruin3=asc('ruin3',['################','#..............#','#..............#','#..............#','#....#....#....#','#..............#','#..............#','#....#....#....#','#..............#','#..............#','#..............#','#######..#######'],{'.':RUF,'#':RUW});
m=w.ruin3;m.ttl='버스 차고';m.dark=true;m.rp=RUF;
m.warps.push({x:7,y:11,to:'ruin2',tx:9,ty:1,d:0},{x:8,y:11,to:'ruin2',tx:10,ty:1,d:0});
itm(m,2,2,12,1);itm(m,13,2,22,1);itm(m,2,9,21,2);itm(m,13,9,15,1);
m.npcs.push(npc('lgA',7,2,0,'old',{mon:28,fixed:true,hf:'lgA',fn:legendTalk({s:28,lv:36,f:'lgA',a:'전설의 마을버스가 천천히 문을 열었다. 40분 만에 온 것 같다...',b:'마을버스가 동료가 되었다!'})}));

m=mapNew(13,10,FLR,'lg0');room(m);m.ttl='지구 시험';
R(m,5,1,3,7,CAR);R(m,1,2,3,1,CNT);R(m,9,2,3,1,CNT);S1(m,1,1,PLT);S1(m,11,1,PLT);S1(m,6,9,MAT);S1(m,6,0,DOR);S1(m,2,6,PLT);S1(m,10,6,PLT);
m.npcs.push(npc('lgN',2,2,0,'nurse',{fn:talkNurse,fixed:true}));
m.npcs.push(npc('lgK',10,2,0,'clerk',{fn:talkClerk,fixed:true}));
m.npcs.push(npc('lgG',3,5,0,'girl',{msg:['지구 시험에 어서 오세요!','시험관 네 명과 지구 박사를 차례로 쓰러뜨리면 지구 박사가 됩니다.','도중에는 이곳 접수처에서 회복할 수 있어요.']}));
m.stock=[1,12,21,22];
m.warps.push({x:6,y:0,to:'lg1',tx:5,ty:8,d:1},{x:6,y:9,to:'vr2',tx:29,ty:1,d:2});
w.lg0=m;
const E=(id,nm,t,ch,flag,party,rw,pre,lose,win,post,fin)=>({id,nm,t,ch,flag,party,rw,pre,lose,win,post,fin});
mkElite(w,'lg1','lg0',6,1,['lg2',5,8,1],E('e1','한울','시험관','el1','e1',[[3,48],[15,49],[3,50],[15,52]],4000,['어서 오게. 나는 시험관 한울.','깊은 바다의 힘을 보여 주마!'],'바다가 갈라졌군... 훌륭하네!','다음 방으로 가게. 시험관은 아직 셋이나 남았다.','바다는 언제나 넓지. 힘내게!'));
mkElite(w,'lg2','lg1',5,1,['lg3',5,8,1],E('e2','단풍','시험관','el2','e2',[[5,48],[17,50],[5,51],[17,52]],4200,['잘 왔어요. 저는 시험관 단풍.','숲의 힘으로 맞서 드리죠!'],'잎이 모두 떨어졌네요... 멋져요!','다음 방으로 가세요. 행운을 빌게요.','계절은 다시 돌아오지요. 힘내세요!'));
mkElite(w,'lg3','lg2',5,1,['lg4',5,8,1],E('e3','청운','시험관','el3','e3',[[7,49],[21,50],[8,50],[21,52]],4400,['하하, 드디어 왔군! 나는 시험관 청운!','하늘과 번개의 속도를 따라올 수 있겠나?'],'빠르군! 졌다!','다음 방으로 가라. 마지막 시험관이 기다린다!','하늘은 언제나 열려 있지!'));
mkElite(w,'lg4','lg3',5,1,['lgc',5,8,1],E('e4','흑요','시험관','el4','e4',[[11,49],[23,50],[13,51],[25,52]],4600,['...왔는가. 나는 시험관 흑요.','대지의 무게와 얼음의 고요를 느껴라.'],'...훌륭하다. 내가 졌다.','지구 박사가 기다리고 있다. 가라.','...강해졌군. 자랑스러워해도 좋다.'));
mkElite(w,'lgc','lg4',5,1,['lgh',4,7,1],E('e5','여명','지구 박사','champ','e5',[[7,53],[3,53],[5,54],[19,54],[13,55],[23,55]],8000,['기다렸어요. 저는 지구 시험의 지구 박사 여명.','당신의 여정이 얼마나 대단했는지, 지금 이 자리에서 보여 주세요!'],'...정말 대단해요. 제가 졌어요!','당신이 새로운 지구 박사예요! 지구 전당으로 가세요.','당신은 이제 지구 박사예요. 자랑스러워하세요!',1));
m=mapNew(9,9,FLR,'lgh');room(m);m.ttl='지구 전당';
R(m,3,1,3,7,CAR);S1(m,1,1,PLT);S1(m,7,1,PLT);S1(m,1,5,STT);S1(m,7,5,STT);S1(m,4,8,MAT);
m.warps.push({x:4,y:8,to:'lgc',tx:5,ty:1,d:0});
w.lgh=m;
w.lgc.warps[0].after=hallScene;
}
