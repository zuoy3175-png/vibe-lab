const fs=require('fs'),path=require('path'),os=require('os'),{spawn,execFileSync}=require('child_process'),{once}=require('events')
const asset=n=>path.join(__dirname,'../assets',n)
const [mode,folder,version='v1']=process.argv.slice(2)
if(!folder||!['init','preview','render'].includes(mode)||!/^[a-zA-Z0-9_-]+$/.test(version))throw Error('node render.cjs init|preview|render <folder> [version]')
const root=path.resolve(folder)
if(mode==='init'){
 fs.mkdirSync(root)
 for(let n of ['episode.json','scenes.js'])fs.copyFileSync(asset(n),path.join(root,n))
 process.exit()
}
process.chdir(root)
const e=JSON.parse(fs.readFileSync('episode.json'))
if(!(e.duration>=5&&e.duration<=120&&e.weights.length===6&&e.weights.every(w=>Number.isFinite(w)&&w>0)&&e.chapters.length===6&&e.chapters.every(c=>c.length===4)))throw Error('Check duration, weights and chapters')
const pw=require(require.resolve('playwright',{paths:[root,__dirname,path.join(os.homedir(),'.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules')]}))
let fps=30,N=Math.round(e.duration*fps),sum=e.weights.reduce((a,b)=>a+b),edges=[0]
for(let w of e.weights)edges.push(edges.at(-1)+w/sum*e.duration)
function foley(){
 const sr=48000,len=N*1600,arr=new Float32Array(len),buf=Buffer.alloc(len*2)
 for(let [j,u,type] of e.cues){
 let start=Math.round(sr*(edges[j]+u*(edges[j+1]-edges[j])))
 let [hz,l]=({click:[1120,.045],lock:[874,.35],sweep:[335,.43]})[type]
 for(let i=0;i<sr*l&&start+i<len;i++){
 let t=i/sr,p=t/l,s=type==='sweep'?Math.sin(Math.PI*p)**3*.055*Math.sin(6.283*(t*hz+450*t*t)):.18*Math.exp(-7*p)*Math.min(1,i/80)*Math.sin(6.283*t*hz)
 arr[start+i]+=s
 }}
 arr.forEach((x,i)=>buf.writeInt16LE(Math.round(32766*Math.tanh(x)),i*2))
 fs.writeFileSync('cues.pcm',buf)
}
;(async()=>{
 const b=await pw.chromium.launch(process.env.LAB_CHROMIUM?{executablePath:process.env.LAB_CHROMIUM}:{channel:'chrome'})
 let enc
 try{
 const p=await b.newPage()
 await p.setContent('<meta charset="utf-8">')
 for(let file of [asset('core.js'),'scenes.js'])await p.addScriptTag({path:file})
 await p.evaluate(async e=>{if(typeof prepare==='function')await prepare(e)},e)
 fs.mkdirSync(mode+'-'+version);process.chdir(mode+'-'+version)
 async function jpg(i,u){
 let time=edges[i]+u*(edges[i+1]-edges[i])
 return Buffer.from(await p.evaluate(args=>draw(...args).toDataURL('image/jpeg',.97).split(',')[1],[i,u,e,time]),'base64')
 }
 if(mode==='preview'){
 for(let i=0;i<6;i++)fs.writeFileSync((i+1)+'.jpg',await jpg(i,.77))
 fs.writeFileSync('index.html','<!doctype html><meta charset=utf-8><style>body{background:#101621;display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px}img{width:100%}</style>'+Array.from({length:6},(_,i)=>'<a href="'+(i+1)+'.jpg"><img src="'+(i+1)+'.jpg"></a>').join(''))
 }else{
 foley()
 enc=spawn('ffmpeg',['-v','error','-n','-framerate','30','-f','image2pipe','-vcodec','mjpeg','-i','-','-f','s16le','-ar','48000','-ac','1','-i','cues.pcm','-pix_fmt','yuv420p','-c:v','libx264','-crf','16','-preset','fast','-c:a','aac','-movflags','+faststart','film.mp4'],{stdio:['pipe','inherit','inherit']})
 const done=once(enc,'close')
 let i=0
 for(let j=0;j<N;j++){
 let sec=j/fps;while(i<5&&sec>=edges[i+1])i++
 if(!enc.stdin.write(await jpg(i,(sec-edges[i])/(edges[i+1]-edges[i]))))await once(enc.stdin,'drain')
 }
 enc.stdin.end();if((await done)[0])throw Error('encode failed')
 execFileSync('ffmpeg',['-v','error','-xerror','-i','film.mp4','-f','null','-'])
 }
 console.log(process.cwd())
 }finally{if(enc&&!enc.stdin.writableEnded)enc.kill();await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
