DPQuality.onChange(resize);
DPSettings.setup({
theme:{bg:'#17143a',text:'#f4f2ff',accent:'#8cf070',accentText:'#17143a',line:'#0b0b1a',off:'#4c4888'},
onChange:saveS,
rows:[
DPFx.row,
{tab:'sound',type:'toggle',label:'배경음',get:()=>S.bgm,set:v=>{S.bgm=v}},
{tab:'sound',type:'toggle',label:'효과음',get:()=>S.snd,set:v=>{S.snd=v;ac();sfx('ok')}},
{tab:'sound',type:'choice',label:'소리 크기',options:[[0,'작게'],[1,'보통'],[2,'크게']],get:()=>S.vol,set:v=>{S.vol=v;ac();if(mg)mg.gain.value=.5*VOLM[v];sfx('ok')}},
{tab:'control',type:'choice',label:'조이스틱과 버튼',options:[[0,'자동'],[1,'항상 표시'],[2,'숨김']],get:()=>S.joy,set:v=>{S.joy=v;resize();DPSettings.refresh()}},
{tab:'control',type:'range',label:'버튼 크기',when:showCtl,min:.8,max:1.15,step:.05,get:()=>S.ps,set:v=>{S.ps=v;resize()}},
{tab:'control',type:'range',label:'버튼 진하기',when:showCtl,min:.3,max:1,step:.05,get:()=>S.po,set:v=>{S.po=v;resize()}},
{tab:'control',type:'toggle',label:'왼손 모드',when:showCtl,get:()=>S.lefty,set:v=>{S.lefty=v;resize()}},
{tab:'game',type:'choice',label:'이동 속도',options:[[0,'느림'],[1,'보통'],[2,'빠름']],get:()=>S.spd,set:v=>{S.spd=v}},
{tab:'game',type:'choice',label:'글자 속도',options:[[false,'보통'],[true,'빠름']],get:()=>S.fast,set:v=>{S.fast=v}},
{tab:'game',type:'button',label:'처음부터 다시 시작',hint:'지금까지의 진행이 사라집니다',text:'다시',danger:true,close:true,when:()=>!Duel.on,run:()=>{wantReset=true}}
]
});
