'use strict';
function* wait(n){for(let i=0;i<n;i++)yield}
function* fade(to,n){const a0=fadeA;for(let i=1;i<=n;i++){fadeA=a0+(to-a0)*i/n;yield}}
function* say(s,auto,hold,lock){
const L=wrapText(s,132),pages=[];
for(let i=0;i<L.length;i+=2)pages.push([L[i],L[i+1]||'']);
if(!pages.length)pages.push(['','']);
const d={pages,pi:0,c:0,n:-1,s0:'',s1:'',ready:false,auto:auto||0};
ui.dlg=d;
for(let p=0;p<pages.length;p++){
const pg=pages[p],total=pg[0].length+pg[1].length,last=p===pages.length-1;
d.pi=p;d.c=0;d.n=-1;d.s0='';d.s1='';d.ready=false;let w=0;
for(;;){
yield;
if(d.c<total){d.c=Math.min(total,d.c+(!lock&&Hd.a?2:(S.fast?1:.5)));if(!lock&&(P.a||P.b))d.c=total}
const n=d.c|0;
if(n!==d.n){d.n=n;d.s0=pg[0].slice(0,n);d.s1=n>pg[0].length?pg[1].slice(0,n-pg[0].length):''}
if(d.c>=total){
d.ready=true;
if(hold&&last)break;
w++;
if((!lock&&(P.a||P.b))||(d.auto&&w>=d.auto))break}
}}
if(!hold)ui.dlg=null}
function* menu(items,x,y,w,cols,cancel,sel0,rhp){
const rh=rhp||14,rows=Math.ceil(items.length/cols);
const m={x,y,w,h:rows*rh+10,items,sel:sel0|0,cols,rh,cw:(w-14)/cols};
ui.menu=m;
for(;;){
yield;
const d=P.dir,n=items.length;
if(d>=0){
let s=m.sel;
if(d===0)s+=cols;else if(d===1)s-=cols;else if(d===2&&cols>1)s-=1;else if(d===3&&cols>1)s+=1;
if(s>=0&&s<n&&s!==m.sel){m.sel=s;sfx('sel')}}
if(P.a){sfx('ok');ui.menu=null;return m.sel}
if(P.b&&cancel){ui.menu=null;return -1}}}
function* yn(q){yield* say(q,0,true);const i=yield* menu(['예','아니오'],100,BOXY-40,58,1,false,0);ui.dlg=null;return i===0}
function box(x,y,w,h){ctx.fillStyle='#202028';ctx.fillRect(x,y,w,h);ctx.fillStyle='#f8f8f8';ctx.fillRect(x+1,y+1,w-2,h-2);ctx.fillStyle='#b0b0c0';ctx.fillRect(x+2,y+2,w-4,1);ctx.fillRect(x+2,y+h-3,w-4,1);ctx.fillRect(x+2,y+2,1,h-4);ctx.fillRect(x+w-3,y+2,1,h-4)}
function curs(x,y){ctx.fillStyle='#181818';ctx.fillRect(x,y,1,7);ctx.fillRect(x+1,y+1,1,5);ctx.fillRect(x+2,y+2,1,3);ctx.fillRect(x+3,y+3,1,1)}
function bar(x,y,w,c,mx){const r=mx>0?c/mx:0;ctx.fillStyle='#303038';ctx.fillRect(x,y,w,5);ctx.fillStyle='#d0d0d0';ctx.fillRect(x+1,y+1,w-2,3);ctx.fillStyle=r>.5?'#40c040':r>.2?'#e8c020':'#e03030';ctx.fillRect(x+1,y+1,Math.round((w-2)*r),3)}
function txt(s,x,y,f,c){
ctx.font=f||F9;
if(c&&(c[1]==='f'||c[1]==='e')){ctx.lineJoin='round';ctx.lineWidth=1.1;ctx.strokeStyle='#1c1c2c';ctx.strokeText(s,x,y)}
ctx.fillStyle=c||'#181818';ctx.fillText(s,x,y)}
function ctxt(s,x,y,f,c){ctx.textAlign='center';txt(s,x,y,f,c);ctx.textAlign='left'}
