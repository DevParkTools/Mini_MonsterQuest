'use strict';
const W=160,H=144,TS=16,BOXY=100,BOXH=44;
let VW=160,OX=0;
const FB="'Malgun Gothic','Apple SD Gothic Neo','Noto Sans KR',sans-serif";
const FONT11="'Galmuri11',"+FB,FONT9="'Galmuri9','Galmuri11',"+FB;
const F7='8px '+FONT9,F8='9px '+FONT9,F9='11px '+FONT11,F20='bold 20px '+FONT11;
const DX=[0,0,-1,1],DY=[1,-1,0,0],OP=[1,0,3,2];
const $=id=>document.getElementById(id);
const cv=$('c'),ctx=cv.getContext('2d'),wrap=$('wrap'),joyEl=$('joy'),knob=$('knob'),leftEl=$('left');
const PN='뿌루',RN='삐요';
const S={snd:true,bgm:true,joy:0,fast:false,spd:1,vol:1,lock:false,ps:1,po:1,lefty:false};
const MVF=[16,12,9],VOLM=[.5,1,1.6];
try{const raw=localStorage.getItem('mmg');if(raw){const o=JSON.parse(raw);if(typeof o.snd==='boolean')S.snd=o.snd;if(o.joy===0||o.joy===1||o.joy===2)S.joy=o.joy;if(typeof o.fast==='boolean')S.fast=o.fast;if(typeof o.bgm==='boolean')S.bgm=o.bgm;if(o.spd===0||o.spd===1||o.spd===2)S.spd=o.spd;if(o.vol===0||o.vol===1||o.vol===2)S.vol=o.vol;if(typeof o.lock==='boolean')S.lock=o.lock;if(o.ps>=.7&&o.ps<=1.3)S.ps=o.ps;if(o.po>=.3&&o.po<=1)S.po=o.po;S.lefty=!!o.lefty}}catch(e){}
function saveS(){try{localStorage.setItem('mmg',JSON.stringify(S))}catch(e){}}
if(document.fonts&&document.fonts.load){document.fonts.load('9px Galmuri9');document.fonts.load('11px Galmuri11')}
