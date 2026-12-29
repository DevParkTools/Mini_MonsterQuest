'use strict';
const SAVEK='mmgs';
function saveGame(){
try{
localStorage.setItem(SAVEK,JSON.stringify({G,m:cur.k,x:P1.x,y:P1.y,d:P1.d}));
return true}catch(e){return false}}
function readSave(){
try{const t=localStorage.getItem(SAVEK);return t?JSON.parse(t):null}catch(e){return null}}
function applyFlags(){
const f=G.flags;
for(const fk in f){if(fk.charCodeAt(0)===111&&fk.charCodeAt(1)===95&&fk.indexOf('|')>0){const q=fk.split('|'),mp=world[q[0].slice(2)];if(mp)mp.t[(+q[2])*mp.w+(+q[1])]=f[fk]-1}}
syncNpcs();
if(f.leader2)f.rk1=f.rk2=f.rk3=f.rk4=true;
npcById(world.town,'rivalT').vis=!f.guided;
npcById(world.lab,'rival1').vis=!f.rival1;
npcById(world.route,'rival2').vis=!f.rival2;
npcById(world.town2,'rival3').vis=false;
npcById(world.town3,'rival4').vis=false;
npcById(world.town3,'master').vis=!!f.leader2;
npcById(world.route2,'rk1a').vis=npcById(world.route2,'rk1b').vis=!f.rk1;
npcById(world.town2,'rk2a').vis=npcById(world.town2,'rk2b').vis=!f.rk2;
npcById(world.route3,'rk3a').vis=!f.rk3;
npcById(world.depot,'boss').vis=!f.rk4}
function* loadIn(){fadeA=1;yield* fade(0,16)}
function loadGame(sv){
const g=Object.assign(newG(),sv.G);
if(!Array.isArray(g.party)||!Array.isArray(g.box))return false;
G=g;
while(G.dex.s.length<SP.length)G.dex.s.push(0);
while(G.dex.c.length<SP.length)G.dex.c.push(0);
while(G.bag.length<ITEMS.length)G.bag.push(0);
for(let i=0;i<G.party.length;i++)dexC(G.party[i]);
for(let i=0;i<G.box.length;i++)dexC(G.box[i]);
P1=newP();world=buildWorld();applyFlags();
areaT='';ban.f=0;ui.heal=null;ui.lvup=null;
ui.dlg=null;ui.menu=null;ui.scr=null;ui.money=false;ui.evo=null;ui.end=null;
B=null;excl=null;flash=0;fadeA=1;mode='world';
enterMap(world[sv.m]?sv.m:'town',sv.x,sv.y,sv.d);
script=loadIn();
return true}
function* titleScript(){
mode='title';fadeA=0;TT.go=0;TT.m=0;
const sv=readSave(),its=sv?['이어하기','새로 시작','설정']:['조사 시작','설정'];
let pick=0;
for(;;){yield;pick=yield* menu(its,46,sv?88:98,68,1,false,pick);ac();if(pick<its.length-1)break;const r=yield* settings();if(r==='restart')return}
roar();TT.go=1;flash=1;
for(let i=0;i<70;i++){yield;TT.go++;if(i===3)flash=0}
if(sv){
if(pick===0){
yield* fade(1,14);
let ok=false;
try{ok=loadGame(sv)}catch(e){ok=false}
if(ok)return}
TT.go=1}
yield* fade(1,14);
TT.go=0;
resetGame()}
function resetGame(){
G=newG();P1=newP();world=buildWorld();
areaT='';ban.f=0;ui.heal=null;ui.lvup=null;
ui.dlg=null;ui.menu=null;ui.scr=null;ui.money=false;ui.evo=null;ui.end=null;
B=null;excl=null;flash=0;fadeA=1;mode='world';
enterMap('home2',3,2,0);
script=intro()}
