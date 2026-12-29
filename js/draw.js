'use strict';
let alpha=0;
const rp=v=>Math.round(v*K)/K;
function exo(e){return e.mv>0?DX[e===P1?e.d:e.sd]*e.sp*alpha:0}
function eyo(e){return e.mv>0?DY[e===P1?e.d:e.sd]*e.sp*alpha:0}
const TLC=[],TL1=document.createElement('canvas'),tl1=TL1.getContext('2d');let TLK=0;TL1.width=TL1.height=128;
function tileC(id){
if(TLK!==K){TLC.length=0;TLK=K}
let c=TLC[id];
if(c)return c;
const n=TS*K,g=(c=document.createElement('canvas')).getContext('2d');c.width=c.height=n;
tl1.clearRect(0,0,128,128);tl1.drawImage(TILES,id*128+4,0,120,128,0,0,128,128);
g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(TL1,0,0,n,n);
if(TILES.complete&&TILES.naturalWidth)TLC[id]=c;
return c}
function drawSpr(k,f,x,y,z){ctx.drawImage(SPR[k],f*128,0,128,128,x,y,z,z)}
const GFR={[GRT]:46,[SNT]:47,[SDT]:48};
function drawEnt(e,cx,cy){
if(!e.vis)return;
const mvg=e.ox!==0||e.oy!==0,pr=Math.max(Math.abs(e.ox),Math.abs(e.oy));
const f=e.d*3+(mvg?(pr<8?(e.alt?1:2):(e.alt?2:1)):0);
const x=rp(e.x*TS+e.ox+exo(e)-cx),y=rp(e.y*TS+e.oy+eyo(e)-cy-2);
if(e.mon!==undefined){const bob=((fr>>4)&1);ctx.drawImage(MS[e.mon],x-4,y-6-bob,24,24);return}
drawSpr(e.ch,f,x,y,16);
if(excl===e){ctx.fillStyle='#e02020';ctx.fillRect(x+7,y-9,2,5);ctx.fillRect(x+7,y-3,2,2)}}
const flowW=new DPFx.Water('#ffffff',.6,.5);
function drawFlow(m,cx,cy,x0,x1,y0,y1){
let n=0;
ctx.save();ctx.translate(-cx,-cy);ctx.beginPath();
for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
if(m.t[y*m.w+x]!==WAT)continue;
let e=x;while(e<x1&&m.t[y*m.w+e+1]===WAT)e++;
ctx.rect(x*TS,y*TS,(e-x+1)*TS,TS);x=e;n++}
if(n){ctx.fillStyle=flowW.pattern(ctx,fr/60);ctx.fill()}
ctx.restore()}
let zoomFx=0;
function drawWorld(){
const m=cur,mw=m.w*TS,mh=m.h*TS;
let cx=P1.x*TS+P1.ox+exo(P1)+8-(VW>>1),cy=P1.y*TS+P1.oy+eyo(P1)+8-72;
cx=mw<=VW?-((VW-mw)>>1):Math.max(0,Math.min(mw-VW,cx));
cy=mh<=H?-((H-mh)>>1):Math.max(0,Math.min(mh-H,cy));
cx=rp(cx);cy=rp(cy);
const x0=Math.max(0,Math.floor(cx/TS)),x1=Math.min(m.w-1,Math.floor((cx+VW-1)/TS)),y0=Math.max(0,Math.floor(cy/TS)),y1=Math.min(m.h-1,Math.floor((cy+H-1)/TS));
const wf=(fr>>5)&1;
for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
let id=m.t[y*m.w+x];if(id===WAT)id+=wf;
ctx.drawImage(tileC(id),rp(x*TS-cx),rp(y*TS-cy),TS,TS)}
if(DPFx.ok)drawFlow(m,cx,cy,x0,x1,y0,y1);
if(m.k==='lab'&&!G.flags.starter){
for(let i=0;i<3;i++)ctx.drawImage(ORB,rp((3+i)*TS+3-cx),rp(2*TS+2-cy),10,10)}
if(m.lbl)drawLbl(m,cx,cy);
if(m.items)for(let i=0;i<m.items.length;i++){const it=m.items[i];if(G.flags[it.k])continue;
const bx=rp(it.x*TS+4-cx),by=rp(it.y*TS+5-cy);
if(bx<-8||bx>VW||by<-8||by>H)continue;
ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(bx,by+8,8,2);
ctx.drawImage(ORB,bx-1,by-1,10,10);
if(((fr>>4)&3)===0){ctx.fillStyle='#fff8a0';ctx.fillRect(bx+6,by-1,2,2)}}
for(let i=0;i<m.npcs.length;i++)if(m.npcs[i].y<=P1.y)drawEnt(m.npcs[i],cx,cy);
if(G.surf){const rx=rp(P1.x*TS+P1.ox+exo(P1)-cx),ry=rp(P1.y*TS+P1.oy+eyo(P1)-cy);ctx.drawImage(RAFT,rx-2,ry+2,20,20)}
drawEnt(P1,cx,cy);
const gtx=((P1.x*TS+P1.ox+exo(P1)+8)/TS)|0,gty=((P1.y*TS+P1.oy+eyo(P1)+8)/TS)|0;
const gti=(gtx>=0&&gty>=0&&gtx<m.w&&gty<m.h)?m.t[gty*m.w+gtx]:0;
if(ENC[gti]){
const sx=rp(P1.x*TS+P1.ox+exo(P1)-cx),sy=rp(P1.y*TS+P1.oy+eyo(P1)-cy);
ctx.drawImage(tileC(GFR[gti]),sx,sy,TS,TS)}
for(let i=0;i<m.npcs.length;i++)if(m.npcs[i].y>P1.y)drawEnt(m.npcs[i],cx,cy);
for(let i=0;i<GPN;i++)if(gpl[i]>0){ctx.fillStyle=gpl[i]&4?'#58c040':'#2f8a2c';ctx.fillRect(rp(gpx[i]-cx),rp(gpy[i]-cy),2,2)}
if(m.night)drawNight(cx,cy,x0,x1,y0,y1);
if(m.dark)drawDark(cx,cy);if(m.wx)drawWx(m.wx)}
const DKM=[null,null];
function dkMask(l){
if(DKM[l])return DKM[l];
const r=l?118:52,c=document.createElement('canvas');c.width=c.height=r*2;
const g=c.getContext('2d'),gr=g.createRadialGradient(r,r,r*.4,r,r,r);
gr.addColorStop(0,'rgba(8,6,16,0)');gr.addColorStop(1,'rgba(8,6,16,.94)');
g.fillStyle=gr;g.fillRect(0,0,r*2,r*2);DKM[l]=c;return c}
function drawDark(cx,cy){
const l=G.lit===cur.k?1:0,r=l?118:52,mk=dkMask(l);
const px=Math.round(P1.x*TS+P1.ox+exo(P1)+8-cx),py=Math.round(P1.y*TS+P1.oy+eyo(P1)+8-cy);
const x0=px-r,y0=py-r,x1=px+r,y1=py+r;
ctx.fillStyle='rgba(8,6,16,.94)';
if(y0>0)ctx.fillRect(0,0,VW,Math.min(H,y0));
if(y1<H)ctx.fillRect(0,Math.max(0,y1),VW,H-Math.max(0,y1));
const ya=Math.max(0,y0),yb=Math.min(H,y1);
if(yb>ya){if(x0>0)ctx.fillRect(0,ya,Math.min(VW,x0),yb-ya);if(x1<VW)ctx.fillRect(Math.max(0,x1),ya,VW-Math.max(0,x1),yb-ya)}
ctx.drawImage(mk,x0,y0)}
function drawNight(cx,cy,x0,x1,y0,y1){
ctx.fillStyle='rgba(14,22,70,.26)';ctx.fillRect(0,0,VW,H);
const t=fr>>5;
for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
const id=cur.t[y*cur.w+x];
if(id!==WAT&&id!==WAT2)continue;
if((x*7+y*13+t)%9!==0)continue;
const sx=rp(x*TS-cx)+((x*5+y*3)%10)+2,sy=rp(y*TS-cy)+((x*3+y*7)%10)+2;
ctx.fillStyle='#fff8c8';ctx.fillRect(sx,sy-1,1,3);ctx.fillRect(sx-1,sy,3,1)}}
function dMon(spr,x,y,ff,flip){
if(ff>=1)return;
ctx.drawImage(spr,0,0,384,384*(1-ff),x,y+48*ff,48,48*(1-ff))}
function stag(x,y,k){ctx.font=F7;const w=(ctx.measureText(STN[k]).width|0)+6;ctx.fillStyle=STC[k];ctx.fillRect(x,y,w,9);txt(STN[k],x+3,y,F7,'#fff')}
function mball(x,y,dead){ctx.drawImage(dead?ORBX:ORB,x-1,y-1,9,9)}
function bgKey(){
if(Duel.on)return 'grass';
if(G.surf)return 'water';
const r=cur.rp;
if(r===SND)return 'sand';
if(r===SNW)return 'snow';
if(r===ASH)return 'ash';
if(r===CVF||r===RUF||cur.dark)return 'cave';
if(cur.t[0]===IWL)return 'indoor';
return 'grass'}
function drawBattle(){
const bk=bgKey();
ctx.fillStyle='#dfeedd';ctx.fillRect(-OX,0,VW,100);ctx.drawImage(BBG[bk],(288-VW)*4,0,VW*8,800,-OX,0,VW,100);ctx.fillStyle='#f4f4ea';ctx.fillRect(-OX,100,VW,44);
ctx.drawImage(PLT2[bk],84,41,80,24);ctx.drawImage(PLT2[bk],-2,83,80,24);ctx.fillStyle='#f4f4ea';ctx.fillRect(-OX,100,VW,44);
const b=B;
if(b.trShow){drawSpr(b.tr.ch,0,100,6,48)}
else if(b.showF&&!b.ball){const vis=!(b.bf>0&&((b.bf>>2)&1));if(vis)dMon(MS[b.fm.s],100+b.slide+(b.lf>0?-5:0),6,b.ff)}
if(b.showP){const vis=!(b.bp>0&&((b.bp>>2)&1));if(vis)dMon(MSB[b.pm.s],14+(b.lp>0?5:0),52,b.fp)}
if(b.ball){const bl=b.ball,bx=Math.round(bl.x)+(bl.a||0),by=Math.round(bl.y);ctx.drawImage(ORB,bx-6,by-6,12,12)}
const fm=b.fm,pm=b.pm;
if(!b.hideF){
box(4,6,92,38);txt(nm(fm),10,8,F9);ctx.textAlign='right';txt('Lv'+fm.l,90,10,F8);ctx.textAlign='left';
txt('HP',10,23,F7);bar(23,24,66,b.df,fm.mhp);
const fn=b.tr?b.foes.length:1;
for(let i=0;i<fn;i++)mball(10+i*8,33,b.tr?((!Duel.on&&i<b.fi)||b.foes[i].hp<=0):b.fm.hp<=0);
if(fm.st)stag(62,33,fm.st)}
box(68,50,90,48);
const pn=G.party.length;
for(let i=0;i<pn;i++)mball(74+i*8,54,G.party[i].hp<=0);
txt(nm(pm),74,62,F9);txt('HP',74,76,F7);bar(88,77,65,b.dp,pm.mhp);
ctx.textAlign='right';txt('Lv'+b.xs.l,153,64,F8);txt(((b.dp+.5)|0)+'/'+pm.mhp,153,83,F7);ctx.textAlign='left';
if(pm.st)stag(128,53,pm.st);txt('EXP',74,90,F7);ctx.fillStyle='#303038';ctx.fillRect(94,91,59,3);ctx.fillStyle='#40a0f0';ctx.fillRect(94,91,Math.round(59*Math.min(1,b.xs.x/need(b.xs.l))),3);
if(b.mode==='menu'&&!ui.dlg){
box(0,BOXY,80,BOXH);txt('무엇을',10,BOXY+8);txt('할까?',10,BOXY+23);
box(80,BOXY,80,BOXH);
const it=['싸운다','가방','생물체','도망'];
for(let i=0;i<4;i++){const x=90+(i%2)*44,y=BOXY+7+((i/2)|0)*18;txt(it[i],x,y);if(i===b.sel)curs(x-8,y+2)}
}else if(b.mode==='moves'&&!ui.dlg){
box(0,BOXY,W,BOXH);
for(let i=0;i<pm.mv.length;i++){const x=16+(i%2)*72,y=BOXY+5+((i/2)|0)*15;txt(MV[pm.mv[i]][0],x,y);if(i===b.msel)curs(x-9,y+2)}
const mv=MV[pm.mv[b.msel]];
txt(TN[mv[1]]+'  횟수 '+pm.pp[b.msel]+'/'+mv[4]+'  '+(mv[2]?'위력 '+mv[2]:'변화기'),14,BOXY+33,F7)}}
function hdr(t,r){ctx.fillStyle='#a05030';ctx.fillRect(-OX,0,VW,15);txt(t,6,2,F9,'#fff');if(r){ctx.textAlign='right';txt(r,154,3,F8,'#ffe9a8');ctx.textAlign='left'}}
function arL(x,y){ctx.fillStyle='#a05030';ctx.fillRect(x+3,y,1,1);ctx.fillRect(x+2,y+1,2,1);ctx.fillRect(x+1,y+2,3,1);ctx.fillRect(x,y+3,4,1);ctx.fillRect(x+1,y+4,3,1);ctx.fillRect(x+2,y+5,2,1);ctx.fillRect(x+3,y+6,1,1)}
function arR(x,y){ctx.fillStyle='#a05030';ctx.fillRect(x,y,1,1);ctx.fillRect(x,y+1,2,1);ctx.fillRect(x,y+2,3,1);ctx.fillRect(x,y+3,4,1);ctx.fillRect(x,y+4,3,1);ctx.fillRect(x,y+5,2,1);ctx.fillRect(x,y+6,1,1)}
function listRows(s,shop){
const L=s.list,n=L.length;
for(let i=0;i<4;i++){
const k=s.top+i,y=19+i*17;
if(k>=n)break;
if(k===s.sel){ctx.fillStyle='#f8e8a0';ctx.fillRect(3,y-2,154,16);ctx.fillStyle='#d8a020';ctx.fillRect(3,y-2,154,1);ctx.fillRect(3,y+13,154,1);curs(6,y+2)}
const id=L[k];
if(id<0)txt(shop?'나가기':'닫기',16,y,F9);
else{
txt(ITEMS[id].n,16,y,F9);
ctx.textAlign='right';
if(shop){txt('보유 '+G.bag[id],104,y+2,F8,'#686868');txt(ITEMS[id].price+'원',152,y,F9)}
else txt('×'+G.bag[id],152,y,F9);
ctx.textAlign='left'}}
ctx.fillStyle='#a05030';
if(s.top>0){ctx.fillRect(152,15,1,1);ctx.fillRect(151,16,3,1);ctx.fillRect(150,17,5,1)}
if(s.top+4<n){ctx.fillRect(150,84,5,1);ctx.fillRect(151,85,3,1);ctx.fillRect(152,86,1,1)}
const id=L[s.sel],d=id<0?[shop?'물품점을 나간다.':'가방을 닫는다.','']:ITEMS[id].d;
box(3,90,154,50);txt(d[0],10,96,F8);txt(d[1],10,108,F8);
if(s.mt>0)txt(s.msg,10,124,F9,s.mc||'#d02020')}
function drawScr(){
const s=ui.scr;
ctx.fillStyle='#f0ecd8';ctx.fillRect(-OX,0,VW,H);
if(s.t==='party'){
ctx.fillStyle='#e8f0e0';ctx.fillRect(-OX,0,VW,H);
hdr(s.title,s.md==='view'?'A:상태  B:뒤로':'A:선택  B:뒤로');
const L=s.list;
for(let i=s.top;i<L.length&&i<s.top+6;i++){
const m=L[i],y=19+(i-s.top)*20;
if(i===s.sel){ctx.fillStyle='#f8e8a0';ctx.fillRect(2,y-1,156,19);ctx.fillStyle='#d8a020';ctx.fillRect(2,y-1,156,1);ctx.fillRect(2,y+17,156,1)}
ctx.drawImage(MS[m.s],7,y-1,18,18);
txt(nm(m),28,y,F9);txt('Lv'+m.l,28,y+11,F7,'#505050');
bar(66,y+11,86,m.hp,m.mhp);
ctx.textAlign='right';
if(m.hp>0)txt(m.hp+'/'+m.mhp,152,y+1,F8);else txt('기절',152,y+1,F8,'#d02020');
ctx.textAlign='left';
if(i===s.sel)curs(0,y+5)}
}else if(s.t==='sum'){
const m=G.party[s.i],sp=SP[m.s];
hdr(nm(m)+'  Lv'+m.l,(s.i+1)+' / '+G.party.length);
ctx.drawImage(MS[m.s],8,20,48,48);
if(s.i>0)arL(1,41);
if(s.i<G.party.length-1)arR(59,41);
ctx.fillStyle=TC[sp.t];ctx.fillRect(68,19,34,12);txt(TN[sp.t],71,20,F8,'#fff');
txt('HP',68,35,F8);bar(84,36,70,m.hp,m.mhp);
txt(m.hp+' / '+m.mhp,84,43,F8);
txt('공격 '+m.at,68,55,F8);txt('방어 '+m.df,112,55,F8);txt('속도 '+m.sd,68,66,F8);
txt('EXP',6,74,F8);ctx.fillStyle='#303038';ctx.fillRect(28,75,126,5);ctx.fillStyle='#d0d0d0';ctx.fillRect(29,76,124,3);ctx.fillStyle='#40a0f0';ctx.fillRect(29,76,Math.round(124*Math.min(1,m.x/need(m.l))),3);
txt('다음 레벨까지 '+(need(m.l)-m.x),28,81,F8,'#686868');
box(4,93,152,47);
for(let i=0;i<m.mv.length;i++){const mv=MV[m.mv[i]],x=10+(i%2)*74,y=97+((i/2)|0)*21;txt(mv[0],x,y,F9,TC[mv[1]]);txt((mv[2]?'위력 '+mv[2]:'변화')+' 횟수 '+m.pp[i]+'/'+mv[4],x,y+12,F7,'#505050')}
}else if(s.t==='starter'){
hdr('첫 조사 대상을 고르세요');
for(let i=0;i<3;i++){
const x=4+i*52,sp=SP[STR[i]];
if(i===s.sel){ctx.fillStyle='#f8e8a0';ctx.fillRect(x,22,50,84);ctx.fillStyle='#e04030';ctx.fillRect(x,22,50,2);ctx.fillRect(x,104,50,2);ctx.fillRect(x,22,2,84);ctx.fillRect(x+48,22,2,84)}
ctx.drawImage(MS[STR[i]],x+1,28,48,48);
ctxt(sp.n,x+25,79,F9);ctxt(TN[sp.t]+' 타입',x+25,93,F8,TC[sp.t])}
const sp=SP[STR[s.sel]];
box(4,110,152,30);txt('HP '+sp.hp+'  공격 '+sp.at+'  방어 '+sp.df+'  속도 '+sp.sd,10,116,F8);txt('좌우로 선택 / A 결정',10,128,F8,'#686868')
}else if(s.t==='dex'){
let ns=0,nc=0;
for(let i=0;i<SP.length;i++){ns+=G.dex.s[i];nc+=G.dex.c[i]}
ctx.fillStyle='#e8f0e0';ctx.fillRect(-OX,0,VW,H);
if(!s.det){
hdr('도감','발견 '+ns+'  채집 '+nc);
for(let i=0;i<SP.length;i++){
const r=(i>>1)-s.top;if(r<0||r>4)continue;
const x=3+(i&1)*78,y=18+r*25,sn=G.dex.s[i],cg=G.dex.c[i];
if(i===s.sel){ctx.fillStyle='#f8e8a0';ctx.fillRect(x,y,76,23);ctx.fillStyle='#d8a020';ctx.fillRect(x,y,76,1);ctx.fillRect(x,y+22,76,1)}
if(sn)ctx.drawImage(MS[i],x+2,y+1,21,21);else{ctx.fillStyle='#b8c0b0';ctx.fillRect(x+4,y+3,16,16)}
txt('No.'+String(i+1).padStart(2,'0'),x+25,y+2,F7,'#686868');
txt(sn?SP[i].n:'???',x+25,y+11,F8);
if(cg)mball(x+66,y+3,false)}
}else{
const i=s.sel,sp=SP[i],cg=G.dex.c[i];
hdr('No.'+String(i+1).padStart(2,'0')+'  '+sp.n,cg?'채집함':'만난 적 있음');
box(4,19,60,58);ctx.drawImage(MS[i],10,24,48,48);
ctx.fillStyle=TC[sp.t];ctx.fillRect(70,21,36,12);txt(TN[sp.t],73,22,F8,'#fff');
if(cg){
txt('HP '+sp.hp,70,38,F8);txt('공격 '+sp.at,114,38,F8);txt('방어 '+sp.df,70,50,F8);txt('속도 '+sp.sd,114,50,F8);
let ev='진화하지 않는 생물체';
if(sp.evL)ev='Lv'+sp.evL+'에 '+SP[sp.evT].n+'로 진화';
else for(let j=0;j<SP.length;j++)if(SP[j].evT===i&&SP[j].evL)ev='진화 전: '+SP[j].n;
txt(ev,70,63,F7,'#686868');
box(4,80,152,60);
for(let j=0;j<3;j++)txt(DEXD[i][j],10,86+j*16,F8)
}else{box(4,80,152,60);txt('채집하면 자세한 정보를',10,92,F8);txt('볼 수 있다.',10,106,F8)}}
}else if(s.t==='shop'){
hdr('물품점',G.money+'원');listRows(s,true)
}else if(s.t==='bag'){
hdr('가방',G.money+'원');listRows(s,false)}}
function drawMenu(){
const m=ui.menu;box(m.x,m.y,m.w,m.h);
for(let i=0;i<m.items.length;i++){const x=m.x+12+(i%m.cols)*m.cw,y=m.y+5+((i/m.cols)|0)*m.rh;txt(m.items[i],x,y);if(i===m.sel)curs(x-8,y+2)}}
function drawDlg(){
const d=ui.dlg;box(0,BOXY,W,BOXH);
txt(d.s0,8,BOXY+7);txt(d.s1,8,BOXY+23);
if(d.ready&&!d.auto&&((fr>>4)&1)){ctx.fillStyle='#181818';ctx.fillRect(146,BOXY+34,7,1);ctx.fillRect(147,BOXY+35,5,1);ctx.fillRect(148,BOXY+36,3,1);ctx.fillRect(149,BOXY+37,1,1)}}
function drawLvup(){
const u=ui.lvup,m=u.m;
box(4,3,152,45);
txt(nm(m)+'  Lv'+m.l+' 상승!',10,6,F9);
const L=['체력','공격','방어','속도'],o=[u.o.hp,u.o.at,u.o.df,u.o.sd],n=[m.mhp,m.at,m.df,m.sd];
for(let i=0;i<4;i++){
const x=10+(i&1)*76,y=21+(i>>1)*12;
txt(L[i],x,y,F8);
ctx.textAlign='right';
txt(String(n[i]),x+42,y,F8);
txt('+'+(n[i]-o[i]),x+66,y,F8,'#2070d0');
ctx.textAlign='left'}
if(u.t&&((fr>>4)&1)){ctx.fillStyle='#181818';ctx.fillRect(146,40,7,1);ctx.fillRect(147,41,5,1);ctx.fillRect(148,42,3,1);ctx.fillRect(149,43,1,1)}}
function drawBan(){
ctx.font=F9;
const w=(ctx.measureText(ban.t).width|0)+28;
let y=22;
if(ban.f>138)y=22-(ban.f-138)*3;else if(ban.f<12)y=22-(12-ban.f)*3;
const x=(W-w)>>1;
box(x,y,w,17);
ctx.fillStyle='#e04040';ctx.fillRect(x+7,y+4,2,9);ctx.fillRect(x+9,y+4,5,4);
txt(ban.t,x+19,y+3,F9)}
function drawHeal(){
const h=ui.heal,n=h.n;
ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(-OX,0,VW,H);
box(18,34,124,52);
ctxt(h.t>=h.end?'치료 완료!':'치료 중...',80,39,F9);
const x0=80-n*7+1;
for(let i=0;i<n;i++){
const lit=h.t>=20+i*16,x=x0+i*14,y=60;
ctx.fillStyle=lit?'#fff4a0':'#c8c8d0';
if(lit&&((h.t>>2)&1)){ctx.fillRect(x-3,y+5,16,2);ctx.fillRect(x+4,y-2,2,16)}
ctx.fillStyle='#202028';ctx.fillRect(x,y,10,10);
ctx.fillStyle=lit?'#ff6050':'#a05048';ctx.fillRect(x+1,y+1,8,4);
ctx.fillStyle=lit?'#ffffff':'#d8d8e0';ctx.fillRect(x+1,y+5,8,4);
ctx.fillStyle='#202028';ctx.fillRect(x+4,y+4,2,2)}}
function drawLbl(m,cx,cy){
const L=m.lbl;
for(let i=0;i<L.length;i++){
const l=L[i];
if(!l.w){ctx.font=F8;l.w=(ctx.measureText(l.t).width|0)+(l.k?12:6)}
const px=rp(l.x*TS+8-l.w/2-cx),py=rp((l.y-2)*TS+2-cy);
if(px>VW||px+l.w<0||py>H||py<-16)continue;
ctx.fillStyle='#202028';ctx.fillRect(px,py,l.w,12);
ctx.fillStyle=l.k===1?'#fff0f4':l.k===2?'#e8f4ff':'#fff8e0';ctx.fillRect(px+1,py+1,l.w-2,10);
let tx=px+3;
if(l.k===1){ctx.fillStyle='#e03050';ctx.fillRect(px+5,py+2,2,8);ctx.fillRect(px+3,py+4,6,4);tx=px+11}
else if(l.k===2){ctx.fillStyle='#e0a000';ctx.fillRect(px+4,py+3,6,6);ctx.fillStyle='#ffe060';ctx.fillRect(px+5,py+4,4,4);tx=px+12}
txt(l.t,tx,py+1,F8)}}
function* healScene(){
const n=G.party.length,h={n,t:0,end:20+n*16+24};
ui.heal=h;
for(let t=0;t<h.end+34;t++){
h.t=t;
for(let i=0;i<n;i++)if(t===20+i*16)sfx('heal');
if(t===h.end){healAll();sfx('lv')}
yield}
ui.heal=null;
flash=1;yield* wait(4);flash=0}
const CTLK=[['방향키','이동',28,3],['Z','확인',10,56],['X','취소',10,92],['P','설정',10,128]];
const CTLT=[['조이스틱','이동',34,3],['A','확인',10,62],['B','취소',10,96],['설정','',20,130]];
function drawCtl(){
const rows=TOUCH?CTLT:CTLK;
ctx.fillStyle='#202028';ctx.fillRect(0,129,W,15);
for(let i=0;i<4;i++){
const r=rows[i],x=r[3],cw=r[2];
ctx.fillStyle='#a0a0b4';ctx.fillRect(x,131,cw,11);
ctx.fillStyle='#f0f0f8';ctx.fillRect(x,131,cw,9);
ctx.textAlign='center';txt(r[0],x+(cw>>1),132,F7,'#181818');ctx.textAlign='left';
if(r[1])txt(r[1],x+cw+3,132,F7,'#f0f0f8')}}
function drawMoney(){
const t=G.money+'원';ctx.font=F8;
const w=(ctx.measureText(t).width|0)+22;
box(2,2,w,16);
ctx.fillStyle='#a06800';ctx.fillRect(7,6,8,8);
ctx.fillStyle='#ffd830';ctx.fillRect(8,7,6,6);
ctx.fillStyle='#a06800';ctx.fillRect(10,8,2,4);
txt(t,18,5,F8)}
const TTB=['#2a4a9a','#3a5eae','#4a72c2','#5a86d6','#6a9ae6','#7aaef0','#8ac0f8','#9ad0fc','#aae0fc','#c4ecfc'];
const TCX=[10,70,130],TCY=[20,34,14],TCW=[26,34,22];
function otxt(t,x,y,f,c,o){
ctx.font=f;ctx.lineJoin='round';
ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=2.6;ctx.strokeText(t,x,y+1);
ctx.strokeStyle=o;ctx.lineWidth=2.2;ctx.strokeText(t,x,y);
ctx.fillStyle=c;ctx.fillText(t,x,y)}
const TSK=['#0a0820','#120c30','#1c1040','#2a1450','#3c1858','#52205e','#6e2a60','#8c3860','#ac4c58','#cc6c50','#e8905a','#f8b872'];
const TT={go:0,m:0},TSX=new Float32Array(46),TSY=new Float32Array(46);
for(let i=0;i<46;i++){TSX[i]=(i*53%190)-15;TSY[i]=(i*29%78)+2}
function legAura(x,y,r,c){ctx.fillStyle=c;for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(x,y,r*(1-i*.25),0,6.2832);ctx.fill()}}
function drawTitle(){
const g=TT.go,u=g>0?Math.min(1,g/100):0,z=1+Math.pow(u,2.2)*3.6;
ctx.save();
if(g>0){const sh=g<50?(1-g/50)*2.2:0;ctx.translate(80+(Math.random()-.5)*sh,66+(Math.random()-.5)*sh);ctx.scale(z,z);ctx.translate(-80,-66)}
ctx.fillStyle=TSK[0];ctx.fillRect(-120,-20,400,200);ctx.drawImage(TBG,-64,0,288,144);
ctx.fillStyle='#fff8d0';
for(let i=0;i<46;i++){if(((fr+i*7)&31)<24)ctx.fillRect(TSX[i],TSY[i],1,1)}
const b1=Math.sin(fr/20)*2,b2=Math.sin(fr/17+1)*2,b3=Math.sin(fr/23+2)*2;
ctx.drawImage(MS[8],-2,92+b1,40,40);
ctx.drawImage(MS[26],122,96+b2,38,38);
ctx.drawImage(MS[13],-34,78+b3,50,50);
ctx.drawImage(MS[31],146,68+b1,52,52);
ctx.drawImage(MS[9],66,62+Math.sin(fr/15)*3-(g>0?g*.3:0),28,28);
ctx.textAlign='center';
otxt('외계인의',80,2,F9,'#b9ffcf','#20233a');
otxt('지구 생물 도감',80,13,F20,'#ffe14d','#20233a');
ctx.textAlign='left';
ctx.restore();
if(u>.78){ctx.fillStyle='rgba(255,255,255,'+Math.min(1,(u-.78)/.2)+')';ctx.fillRect(-OX,0,VW,H)}
}
function drawEvo(){
const e=ui.evo;ctx.fillStyle='#000';ctx.fillRect(-OX,0,VW,H);
const s=e.t<30?e.a:(e.t>=e.end?e.b:(((e.t>>2)&1)?e.b:e.a));
const k=e.t<30?1:1+Math.sin(e.t/3)*.08;
const z=48*k;ctx.drawImage(s,80-z/2,60-z/2,z,z);
if(e.t>=30&&e.t<e.end&&((e.t>>2)&1)){ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(-OX,0,VW,H)}}
function fmtT(t){const s=(t/60)|0;return String((s/60)|0).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
function drawProlog(){
const p=ui.pro;if(!p)return;
const c=['#171a45','#1c2052','#22265f','#292c6c','#dfe6ff','#cfd8f6','#bfcaee','#b0bce4','#a2afda'];
for(let i=0;i<9;i++){ctx.fillStyle=c[i];ctx.fillRect(-OX,i*16,VW,16)}
p.t++;
const px=p.pl?22:56;
ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(px+8,78,32,4);
drawSpr('prof',0,px,30,48);
if(p.m>=0){
const bob=(Math.sin(p.t/7)*2)|0;
ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(98,82,36,4);
ctx.drawImage(MS[PROM[p.m]],96,44+bob,40,40)}
if(p.pl){
const sz=16*p.sc,cx=110;
ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(cx-sz*.4,78,sz*.8,3);
drawSpr('pl',0,cx-sz/2,78-sz,sz);
if(p.sp>0){
const r=4+p.sp*.5;
ctx.fillStyle='#fff';
for(let k=0;k<8;k++){const a=k*.785+p.sp*.25;ctx.fillRect((cx+Math.cos(a)*r)|0,(78-sz/2+Math.sin(a)*r)|0,2,2)}}}}
function drawEnding(){
for(let i=0;i<9;i++){ctx.fillStyle=['#14204a','#1c2c5c','#24386e','#2c4480','#345092','#3c5ca4','#4468b6','#4c74c8','#5480da'][i];ctx.fillRect(-OX,i*16,VW,16)}
ctx.textAlign='center';
txt('축하합니다!',80,8,F20,'#ffe060');
txt(G.flags.leader2?'두 지부를 모두 클리어했습니다':'아파트시 지부를 클리어했습니다',80,34,F8,'#fff');
txt('플레이 시간 '+fmtT(G.t),80,46,F8,'#fff');
const n=G.party.length;
for(let i=0;i<n;i++){const x=80-n*20+i*40;ctx.drawImage(MS[G.party[i].s],x,62,36,36);txt('Lv'+G.party[i].l,x+18,100,F7,'#fff')}
ctx.textAlign='left'}
let topbarEl=null,tbVis=true;
function render(){
if(!topbarEl)topbarEl=$('topbar');
const tv=(mode==='world'||mode==='title')&&!ui.scr&&!ui.menu;
if(tv!==tbVis){tbVis=tv;topbarEl.style.visibility=tv?'visible':'hidden'}
ctx.setTransform(K,0,0,K,0,0);ctx.imageSmoothingEnabled=true;ctx.textBaseline='top';ctx.textAlign='left';
ctx.fillStyle='#000';ctx.fillRect(0,0,VW,H);
if(mode==='world')drawWorld();
ctx.translate(OX,0);
document.body.classList.toggle('ontitle',mode==='title');if(mode==='battle')drawBattle();else if(mode==='title')drawTitle();else if(mode==='evo')drawEvo();else if(mode==='ending')drawEnding();else if(mode==='prolog')drawProlog();
if(ui.money||(mode==='world'&&G&&!ui.scr))drawMoney();
if(mode==='world'&&G&&!G.flags.ctlOff&&!ui.scr&&!ui.menu&&(cur.k==='home2'||cur.k==='home'))drawCtl();
if(mode==='world'&&ban.f>0&&!ui.scr)drawBan();
if(ui.lvup)drawLvup();
if(ui.heal)drawHeal();
if(ui.scr)drawScr();
if(ui.menu)drawMenu();
if(ui.dlg)drawDlg();
ctx.setTransform(K,0,0,K,0,0);
if(zoomFx>0&&mode==='world')DPFx.blur(ctx,cv.width/2,cv.height*.47,zoomFx);
if(flash){ctx.fillStyle='rgba(255,255,255,.85)';ctx.fillRect(0,0,VW,H)}
if(fadeA>0){ctx.fillStyle='rgba(0,0,0,'+fadeA+')';ctx.fillRect(0,0,VW,H)}}
