'use strict';
let joyDir=-1,hd=-1,hold=0,pdir=-1,swp=-1;
function heldDir(){return joyDir>=0?joyDir:(dirs.length?dirs[dirs.length-1]:-1)}
function readInput(){const d=heldDir();if(d===hd&&d>=0)hold++;else{hd=d;hold=d>=0?1:0}pdir=-1;if(hold===1||(hold>18&&(hold-18)%6===0))pdir=d;if(swp>=0){pdir=swp;swp=-1}P.dir=pdir}
function wrapText(s,maxW){
ctx.font=F9;const lines=[];let c='';
for(let i=0;i<s.length;i++){
const ch=s[i];
if(ch==='\n'){lines.push(c);c='';continue}
if(ctx.measureText(c+ch).width>maxW){
if(ch===' '){lines.push(c);c='';continue}
const sp=c.lastIndexOf(' ');
if(sp>0){lines.push(c.slice(0,sp));c=c.slice(sp+1)+ch}else{lines.push(c);c=ch}
}else c+=ch}
if(c)lines.push(c);
return lines}
