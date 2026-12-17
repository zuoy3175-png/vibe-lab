"""Mix an approved continuous excerpt and existing effects without re-encoding video."""
import argparse,subprocess,re
p=argparse.ArgumentParser()
for name in ('video','music','output'):p.add_argument(name)
p.add_argument('--offset',type=float,default=0)
p.add_argument('--music-db',type=float,default=-9)
p.add_argument('--fx-db',type=float,default=-2)
a=p.parse_args()
def duration(file):
 s=subprocess.run(['ffmpeg','-hide_banner','-i',file],capture_output=True,text=True).stderr
 h,m,x=re.search(r'Duration: (\d+):(\d+):([\d.]+)',s).groups()
 return int(h)*3600+int(m)*60+float(x)
n=duration(a.video)
if a.offset<0 or duration(a.music)-a.offset<n-.01:p.error('Select a continuous excerpt covering the video')
g=f'[1:a]aresample=48000,atrim=duration={n},asetpts=PTS-STARTPTS,afade=t=in:d=0.22,afade=t=out:st={max(0,n-2.5)}:d=2.45,volume={a.music_db}dB[m];[0:a]volume={a.fx_db}dB[s];[m][s]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.85:level=false:latency=true[out]'
subprocess.run(['ffmpeg','-v','error','-n','-i',a.video,'-ss',str(a.offset),'-i',a.music,'-filter_complex',g,'-map','0:v','-map','[out]','-c:v','copy','-c:a','aac','-b:a','256k','-t',str(n),'-movflags','+faststart',a.output],check=True)
