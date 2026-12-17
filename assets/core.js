function canvas(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
let seed=35
function rand(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
const W=1080,H=1920,white='#f6f9ff',ice='#86f3fb',muted='#a1bacc',mono='Menlo',sans='"Helvetica Neue", "PingFang SC",sans-serif',pi=Math.PI,{sin,cos}=Math
let c,d
function rr(x,y,w,h,r,fill,stroke,l=1){d.beginPath();d.roundRect(x,y,w,h,r);if(fill){d.fillStyle=fill;d.fill()}if(stroke){d.lineWidth=l;d.strokeStyle=stroke;d.stroke()}}
function path(p,col,w=1,fill){let a=new Path2D(p);if(fill){d.fillStyle=fill;d.fill(a)}if(col){d.lineWidth=w;d.strokeStyle=col;d.stroke(a)}}
function t(s,x,y,z,wt=500,col=white,align='left',font=sans,spacing=0){
 d.save();d.font=wt+' '+z+'px '+font;d.fillStyle=col;d.textAlign=align;d.letterSpacing=spacing+'px';d.fillText(s,x,y);d.restore()
}
function grad(x,y,a,b,...stops){let g=d.createLinearGradient(x,y,a,b);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g}
function glow(x,y,w,h,col){
 d.save();d.translate(x,y);d.scale(w,h)
 let g=d.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');d.fillStyle=g;d.fillRect(-1,-1,2,2);d.restore()
}
function spark(x,y,s=1){
 d.save();d.globalCompositeOperation='lighter';glow(x,y,55*s,55*s,'#399bea99');glow(x,y,112*s,2*s,'#7cdbffda');glow(x,y,2*s,43*s,'#7cdbffda');glow(x,y,9*s,9*s,'#eeeeffff');d.restore()
}
function begin(n){
 seed=n*493;c=canvas(W,H);d=c.getContext('2d',{willReadFrequently:true});d.lineJoin='round';d.lineCap='round'
 d.fillStyle=grad(0,0,0,H,'#020711','#07172c','#010610');d.fillRect(0,0,W,H)
 glow(545,939,800,832,'#0b355bc9');glow(0,480,660,650,'#064d672b')
 for(let i=0;i<780;i++)rr(rand()*W,rand()*H,.5+rand()*1.7,1.8,1,'rgba(154,206,255,'+rand()*.44+')')
}
function tag(no,title,note='过程模拟'){
 rr(76,168,13,13,1,ice);t(no,110,186,30,500,ice,'left',mono,2)
 rr(178,173,68,2,0,'#92cedd');t(title,273,186,30,500,white,'left',sans,6)
 t(note,975,186,26,500,'#aac0d4','right',sans,2)
}
function head(a,b){t(a,73,340,76,700,white,'left',sans,-1);t(b,73,443,76,700,ice,'left',sans,-1)}
function footer(frac,note=''){
 let y=1558,x=76+882*frac;rr(76,y,882,2,1,'#34516a');rr(76,y,882*frac,2,1,grad(76,y,x,y,'#2d7d9c',ice));spark(x,y+1,.85)
 if(note)t(note,518,1650,32,500,'#c2d4e1','center')
}
function shrapnel(x,y,l,a,alpha){
 d.save();d.translate(x,y);d.rotate(a);d.globalAlpha=alpha
 let h=l*(.10+rand()*.28);path('M0 0L'+l+' '+(-h*.33)+'l0 '+h+' L0 '+h+'Z',null,0,grad(0,0,l,0,'#6f96b9','#f9faff','#a1c7dc'));d.restore()
}
function corners(x,y,w,h,len=26,clr=ice){
 for(let i of [0,1])for(let j of [0,1]){
 let a=x+i*w,b=y+j*h
 path('M'+(a+len*(1-2*i))+' '+b+'H'+a+'V'+(b+len*(1-2*j)),clr,3)}
}
function ease(u){u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)}
function fit(s,x,y,size,width,color,align='center'){
 d.font='600 '+size+'px '+sans
 t(s,x,y,size*Math.min(1,width/Math.max(1,d.measureText(s).width)),600,color,align)
}
function panel(u,e){
 rr(73,590,893,615,50,'#22252e','#687080',2)
 fit(e.model,520,733,62,760,white)
 let line=Array.from(e.prompt).slice(0,Math.ceil(Array.from(e.prompt).length*ease(u*2.2))).join('')
 fit(line+'│',519,858,48,816,white)
 let k=ease((u-.36)*3.4)
 rr(155,1032,714,73,41,'#45464b')
 rr(155,1032,240+474*k,73,41,grad(155,0,865,0,'#2969f5','#9b71ff','#5710cd'))
 rr(323+474*k,1031,74,74,40,'white')
 path('M0 0','white')
 d.save();d.translate(360+474*k,1083);path('M0 0L10 66L26 46L42 78L56 71L38 40L64 39Z','white',4,'#08070b');d.restore()
 fit(e.strength,521,981,51,700,'#c39eff')
}
function draw(i,u,e,time){
 begin(19)
 if(i){
 let [label,a,b,note]=e.chapters[i]
 tag(String(i).padStart(2,'0'),label,e.status)
 fit(a,73,340,76,880,white,'left')
 fit(b,73,443,76,880,e.accent,'left')
 footer(time/e.duration)
 fit(note,520,1650,36,890,white)
 }
 scene(i,u,e)
 return c
}
