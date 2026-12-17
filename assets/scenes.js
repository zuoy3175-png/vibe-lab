// Replace this file in the episode directory. Inputs are normalized shot time and a shared 1080x1920 canvas.
function wave(x,y,width,amp,progress,color){
 const shape=u=>[.31,.46,.56].reduce((s,p,i)=>s+[.65,1,.49][i]*Math.exp(-((u-p)**2)*680),.028)
 for(let i=0;i<=180*progress;i++){
  let u=i/180,h=amp*shape(u)*(.61+.38*Math.cos(i*2.9))
  rr(x+u*width,y-h,3,2*h,2,color)
 }
}
function scene(i,u,e){
 let a=e.accent
 if(i===0){
  fit(e.model,540,510,90,870,white)
  for(let j=0;j<800;j++){
   let x=rand()*1080,y=703+(rand()-.5)*40+65*sin(x/155+u*3)
   rr(x,y,2,2,1,a)
  }
  spark(70+920*u,703+65*sin((70+920*u)/155+u*3),1.8)
  for(let j=0;j<135;j++)shrapnel(rand()*1080,670+rand()*550,rand()*30,rand()*pi+u, .6*(1-u))
  d.globalAlpha=.28+.72*ease(u*3)
  fit(e.title,529,1112,312,930,white)
  d.globalAlpha=1;fit(e.chapters[0][1],520,1460,54,910,white);return
 }
 if(i===2){panel(u,e);return}
 glow(510,980,600,720,'#09557977')
 for(let j=0;j<15;j++)rr(86+j*62,604,1,761,0,'#93bfff23')
 for(let j=0;j<13;j++)rr(86,604+j*63,869,1,0,'#93bfff23')
 if(i===1||i===3){
  wave(91,961,810,301,i===1?ease(u*2):1,white)
  if(i===3){
   let x=88+820*ease(u*1.28)
   glow(x,963,65,433,'#35ebff77');rr(x,610,3,730,0,a);spark(x,964)
   for(let p of [.31,.46,.56])if(x>91+p*810)corners(91+p*810-34,681,68,560,16)
  }
 }else{
  const offset=i===4?224*(1-ease(u*1.7)):0
  wave(91,816,810,211,1,white);wave(91+offset,1170,810,114,1,a)
  if(!offset){
   for(let p of [.31,.46,.56]){let x=91+p*810;rr(x,686,1,609,0,a);spark(x,998,.7)}
  }
  if(i===5){t('原声',117,709,41);t('回声',117,1082,41,500,a)}
 }
}
