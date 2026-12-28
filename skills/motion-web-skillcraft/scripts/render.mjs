// node render.mjs page.html out.mp4 1920 1080 30 SECONDS [audio.wav]   (if "out" has no .mp4 it is a folder of JPEG stills)
import fs from 'fs';import path from 'path';import {spawn} from 'child_process';import {once} from 'events';import {launch,serve} from './lib.mjs';
const [page,out,W,H,FPS,SEC,audio]=process.argv.slice(2),w=+W,h=+H,fps=+FPS,frames=Math.round(fps*+SEC);
const srv=await serve(process.cwd()),b=await launch();
const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1}),errs=[];
p.on('pageerror',e=>errs.push(e.message));p.on('requestfailed',r=>errs.push('failed '+r.url()));
await p.goto(`${srv.url}${page.replaceAll('\\','/')}`);
await p.waitForFunction(()=>window.READY===true,null,{timeout:30000}).catch(()=>{throw Error('window.READY was never set. '+errs.join(' | '))});
const mp4=out.endsWith('.mp4');let ff,done;
if(mp4){ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r',''+fps,'-i','-',...(audio?['-i',audio]:[]),
  '-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-crf','17','-preset','medium','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',
  ...(audio?['-c:a','aac','-b:a','192k','-shortest']:[]),'-movflags','+faststart',out],{stdio:['pipe','inherit','inherit']});done=once(ff,'close').catch(e=>{console.error(e.code==='ENOENT'?'ffmpeg is missing. Run check-setup.mjs to see how to get it.':e.message);process.exit(1)})}
else fs.mkdirSync(out,{recursive:true});
for(let i=0;i<frames;i++){await p.evaluate(t=>window.seek(t),i/fps);const j=await p.screenshot({type:'jpeg',quality:95});
  if(mp4){if(!ff.stdin.write(j))await once(ff.stdin,'drain')}else fs.writeFileSync(path.join(out,String(i).padStart(4,'0')+'.jpg'),j)}
if(mp4){ff.stdin.end();const [code]=await done;if(code)throw Error('ffmpeg exit '+code)}
await b.close();srv.close();if(errs.length){console.error(errs.join('\n'));process.exitCode=1}console.log(frames+' frames -> '+out);
