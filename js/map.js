'use strict';
let areaT='';const ban={t:'',f:0};
function enterMap(k,x,y,d){
const pk=cur?cur.k:'';cur=world[k];
if(G&&G.flags&&k!=='home'&&k!=='home2')G.flags.ctlOff=true;
if(cur.ttl&&cur.ttl!==areaT){areaT=cur.ttl;ban.t=cur.ttl+(cur.wx?' · '+WXN[cur.wx]:'');ban.f=150}
P1.x=x;P1.y=y;P1.d=d;P1.ox=0;P1.oy=0;P1.mv=0;P1.turn=0;
if(G&&G.flags&&pk!==k){
if(!cur.sea)G.surf=false;
if(cur.fz)G.fly[k]=1;
if(G.flags.leader3&&!G.flags.lgR){if(!G.roam)G.roam={m:ROAMS[(Math.random()*ROAMS.length)|0]};else if(Math.random()<.25)G.roam.m=ROAMS[(Math.random()*ROAMS.length)|0]}}}
function healAll(){for(let i=0;i<G.party.length;i++){const m=G.party[i];m.hp=m.mhp;m.st=0;for(let j=0;j<m.mv.length;j++)m.pp[j]=MV[m.mv[j]][4]}
for(let i=0;i<G.box.length;i++){const m=G.box[i];m.hp=m.mhp;m.st=0;for(let j=0;j<m.mv.length;j++)m.pp[j]=MV[m.mv[j]][4]}}
function mapNew(w,h,t,k){return{w,h,t:new Uint8Array(w*h).fill(t),warps:[],npcs:[],signs:{},trig:[],enc:false,k}}
function R(m,x,y,w,h,t){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(i>=0&&j>=0&&i<m.w&&j<m.h)m.t[j*m.w+i]=t}
function S1(m,x,y,t){m.t[y*m.w+x]=t}
function bld(m,x,y,w,roof,dx){R(m,x,y,w,2,roof);for(let i=0;i<w;i++){S1(m,x+i,y+2,i%2?WIN:WAL);S1(m,x+i,y+3,WAL)}S1(m,x+dx,y+3,DOR)}
function sprinkle(m){for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++)if(m.t[y*m.w+x]===GRS&&(x*7+y*13)%9===0)m.t[y*m.w+x]=FLW}
function room(m){R(m,0,0,m.w,1,IWL);R(m,0,1,1,m.h-1,IWL);R(m,m.w-1,1,1,m.h-1,IWL);R(m,0,m.h-1,m.w,1,IWL)}
function npc(id,x,y,d,ch,o){const n={id,x,y,d,ch,vis:true,ox:0,oy:0,alt:0,msg:null,fn:null,tr:null,fixed:false,mv:0,sd:0,sp:1,wander:0,hx:x,hy:y,wt:60+((x*37+y*17)%90)};if(o)Object.assign(n,o);return n}
function mkIn(k,kind,to,rx,ry){
const m=mapNew(7,6,FLR,k);room(m);
if(kind==='center'){S1(m,1,1,PLT);S1(m,5,1,PLT);S1(m,3,1,HEA);R(m,2,2,3,1,CNT);m.npcs.push(npc('nurse',3,2,0,'nurse',{fn:talkNurse,fixed:true}))}
else{R(m,1,1,5,1,SHF);S1(m,1,3,SHF);S1(m,5,3,SHF);R(m,2,2,3,1,CNT);m.npcs.push(npc('clerk',3,2,0,'clerk',{fn:talkClerk,fixed:true}))}
S1(m,3,5,MAT);
m.warps.push({x:3,y:5,to,tx:rx,ty:ry,d:0});
return m}
