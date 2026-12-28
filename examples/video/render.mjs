// Deterministic capture: node render.mjs page.html out.mp4 W H FPS SECONDS [audio]   (out may be a folder: writes JPEG frames)
import {chromium} from 'playwright-core'; import http from 'http'; import fs from 'fs'; import path from 'path'; import {spawn} from 'child_process'; import {once} from 'events';
const [page_, out, W, H, FPS, SEC, audio] = process.argv.slice(2);
const w=+W, h=+H, fps=+FPS, frames=Math.round(fps*+SEC), root=process.cwd();
const mime={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.woff2':'font/woff2','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));
  if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
  r.writeHead(200,{'content-type':mime[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
srv.listen(0,'127.0.0.1'); await once(srv,'listening');
const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});
const errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('requestfailed',r=>errs.push('failed '+r.url()));
await p.goto(`http://127.0.0.1:${srv.address().port}/${page_}`);
await p.evaluate(()=>document.fonts.ready); await p.waitForFunction(()=>window.READY===true,null,{timeout:30000}).catch(()=>{throw Error('window.READY was never set. '+errs.join(' | '))});
const mp4=out.endsWith('.mp4'); let ff,done;
if(mp4){ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r',''+fps,'-i','-',...(audio?['-i',audio]:[]),
  '-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-crf','17','-preset','medium','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',
  ...(audio?['-c:a','aac','-b:a','192k','-shortest']:[]),'-movflags','+faststart',out],{stdio:['pipe','inherit','inherit']});done=once(ff,'close')} else fs.mkdirSync(out,{recursive:true});
for(let i=0;i<frames;i++){ await p.evaluate(t=>window.seek(t),i/fps);
  const j=await p.screenshot({type:'jpeg',quality:95});
  if(mp4){if(!ff.stdin.write(j))await once(ff.stdin,'drain')} else fs.writeFileSync(path.join(out,String(i).padStart(4,'0')+'.jpg'),j)}
if(mp4){ff.stdin.end();const [c]=await done;if(c)throw Error('ffmpeg exit '+c)}
await b.close(); srv.close(); if(errs.length){console.error(errs.join('\n'));process.exitCode=1} console.log(frames+' frames -> '+out);
