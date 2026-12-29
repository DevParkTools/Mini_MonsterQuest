'use strict';
function npcById(m,id){for(let i=0;i<m.npcs.length;i++)if(m.npcs[i].id===id)return m.npcs[i];return null}
function dirTo(a,b){const dx=b.x-a.x,dy=b.y-a.y;return dx>0?3:dx<0?2:dy>0?0:1}
function* stepPair(a,da,b,db){
const n=MVF[S.spd],sp=16/n;
a.d=da;b.d=db;a.sd=da;a.sp=sp;a.mv=n;b.sd=db;b.sp=sp;b.mv=n;
for(let i=0;i<n;i++){a.ox+=DX[da]*sp;a.oy+=DY[da]*sp;b.ox+=DX[db]*sp;b.oy+=DY[db]*sp;a.mv--;b.mv--;yield}
a.x+=DX[da];a.y+=DY[da];b.x+=DX[db];b.y+=DY[db];
a.ox=0;a.oy=0;b.ox=0;b.oy=0;a.mv=0;b.mv=0;a.alt^=1;b.alt^=1}
function* momScene(){
if(G.flags.momIntro)return;
G.flags.momIntro=true;
const mom=npcById(cur,'mom');
yield* notice(mom);
yield* approach(mom);
yield* say('엄마: '+PN+', 이제 일어났니? 대장님이 아까부터 너를 찾으셨단다.');
yield* say('엄마: 연구소는 마을 오른쪽 아래에 있어. 용돈도 챙겨 가렴!');
G.money=300;sfx('ok');
yield* say(eunn(PN)+' 용돈 300원을 받았다!');
yield* say('엄마: 다녀오렴. 마을 밖으로 나가기 전에 대장님께 꼭 들르고!')}
function* townMeet(){
if(G.flags.guided)return;
G.flags.guided=true;
const rv=npcById(cur,'rivalT');
rv.d=1;
yield* notice(rv);
yield* say(RN+': 야! 왜 이렇게 늦게 나와!');
yield* say(RN+': 대장님이 우리 둘을 부르셨어. 연구소로 가자! 따라와!');
const path=[];
for(let i=0;i<14;i++)path.push(3);
path.push(1,1);
for(let i=0;i<path.length;i++)yield* stepPair(rv,path[i],P1,dirTo(P1,rv));
rv.vis=false;
yield* fade(1,8);
enterMap('lab',4,6,1);
yield* fade(0,8);
yield* say(RN+': 대장님! '+PN+' 데려왔어요!');
yield* say('대장: 오, 왔구나! 이리 와 보게.')}
function npcAt(x,y){for(let i=0;i<cur.npcs.length;i++){const n=cur.npcs[i];if(!n.vis)continue;if(n.x===x&&n.y===y)return n;if(n.mv>0&&n.x+DX[n.sd]===x&&n.y+DY[n.sd]===y)return n}return null}
function free(x,y){if(x<0||y<0||x>=cur.w||y>=cur.h)return false;const t=cur.t[y*cur.w+x];if(SOL[t]&&!(G.surf&&(t===WAT||t===WAT2)))return false;return !npcAt(x,y)}
function sees(n){const v=n.tr.view,dx=P1.x-n.x,dy=P1.y-n.y;switch(n.d){case 0:return dx===0&&dy>0&&dy<=v;case 1:return dx===0&&dy<0&&-dy<=v;case 2:return dy===0&&dx<0&&-dx<=v;default:return dy===0&&dx>0&&dx<=v}}
const dirs=[];
