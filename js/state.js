'use strict';
const jong=w=>{const c=w.charCodeAt(w.length-1)-0xAC00;return c>=0&&c<11172&&c%28!==0};
const eunn=w=>w+(jong(w)?'은':'는'),eul=w=>w+(jong(w)?'을':'를'),iga=w=>w+(jong(w)?'이':'가');
for(const it of ITEMS)if(it.k==='tm'){const mv=MV[it.mv];it.n='설명서 '+mv[0];it.d=[TN[mv[1]]+' 생물체에게 '+eul(mv[0]),'가르친다. (1회용)']}
const nm=m=>SP[m.s].n;
function calc(m){const s=SP[m.s],l=m.l;m.mhp=((s.hp*l/50)|0)+l+10;m.at=((s.at*l/50)|0)+5;m.df=((s.df*l/50)|0)+5;m.sd=((s.sd*l/50)|0)+5}
const need=l=>((l*l*.9)|0)+8;
function mkM(a){
const m=mkMon(a[0],a[1]);
if(a[2]){m.mv=a[2].slice();m.pp=[];for(let i=0;i<m.mv.length;i++)m.pp.push(MV[m.mv[i]][4])}
return m}
function knows(id){for(let i=0;i<G.party.length;i++)if(G.party[i].mv.indexOf(id)>=0)return true;return false}
const FLY={},ROAMS=['route4','route5','route6','route7','route8','route9','route10'];
function mkMon(s,l){
const m={s,l,x:0,hp:0,mhp:0,at:0,df:0,sd:0,mv:[],pp:[],evo:false,st:0,sc:0,ga:0,gd:0};
calc(m);m.hp=m.mhp;
const ls=SP[s].ls;
for(let i=0;i<ls.length;i++)if(ls[i][0]<=l&&m.mv.indexOf(ls[i][1])<0)m.mv.push(ls[i][1]);
while(m.mv.length>4)m.mv.shift();
for(let i=0;i<m.mv.length;i++)m.pp.push(MV[m.mv[i]][4]);
return m}
let mode='title',fadeA=0,flash=0,fr=0,script=null,B=null,cur=null,world=null,G=null,P1=null,excl=null;
const ui={dlg:null,menu:null,scr:null,money:false,evo:null,end:null};
const GPN=12,gpx=new Float32Array(GPN),gpy=new Float32Array(GPN),gvx=new Float32Array(GPN),gvy=new Float32Array(GPN),gpl=new Int16Array(GPN);
function grassBurst(){
let c=0;
for(let i=0;i<GPN&&c<6;i++)if(gpl[i]<=0){
gpx[i]=P1.x*TS+8+(Math.random()-.5)*8;gpy[i]=P1.y*TS+11;gvx[i]=(Math.random()-.5)*1.4;gvy[i]=-.6-Math.random()*.9;gpl[i]=18+((Math.random()*8)|0);c++}}
function grassUpd(){for(let i=0;i<GPN;i++)if(gpl[i]>0){gpl[i]--;gpx[i]+=gvx[i];gpy[i]+=gvy[i];gvy[i]+=.09}}
const P={a:false,b:false,m:false,s:false,i:false,k:false,dir:-1},Hd={a:false};
function newG(){return{party:[],box:[],dex:{s:new Array(SP.length).fill(0),c:new Array(SP.length).fill(0)},bag:new Array(ITEMS.length).fill(0),money:0,flags:{},t:0,rs:0,cd:0,respawn:{m:'town',x:5,y:7,d:0},fly:{},surf:false,roam:null,lit:''}}
function newP(){return{id:'pl',x:0,y:0,d:0,ch:'pl',ox:0,oy:0,alt:0,mv:0,sp:1,turn:0,vis:true}}
