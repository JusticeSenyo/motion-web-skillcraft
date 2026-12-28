// Shared by the tools in this folder: find a browser, serve a folder. Works the same on Windows, macOS and Linux.
import http from 'http';import fs from 'fs';import path from 'path';import {createRequire} from 'module';import {pathToFileURL} from 'url';import {once} from 'events';

// playwright-core is installed in the project being worked on, not in the skill's own folder
const load=()=>{for(const from of [path.join(process.cwd(),'x.js'),import.meta.url])
  for(const name of ['playwright-core','playwright'])try{return createRequire(from===import.meta.url?from:pathToFileURL(from))(name).chromium}catch(e){if(e.code!=='MODULE_NOT_FOUND')throw e}
  throw Error('playwright-core is missing. In this folder run: npm i playwright-core')};

// CHROME if it is set, else the Chrome or Edge that is on the computer (every Windows has Edge), else a browser Playwright downloaded
export async function launch(){const chromium=load(),args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'];
  if(process.env.CHROME)return chromium.launch({executablePath:process.env.CHROME,args});
  for(const o of [{channel:'chrome'},{channel:'msedge'},{}])try{return await chromium.launch({...o,args})}catch{}
  throw Error('No Chrome or Edge found. Install Google Chrome, or run: npx playwright-core install chromium')}

const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.woff2':'font/woff2','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.avif':'image/avif','.mp4':'video/mp4','.wasm':'application/wasm'};
export async function serve(folder,port=0){const root=path.resolve(folder);
  const s=http.createServer((q,r)=>{let f;try{f=path.join(root,decodeURIComponent(q.url.split('?')[0]))}catch{r.writeHead(400);return r.end()}
    if(f!==root&&!f.startsWith(root.endsWith(path.sep)?root:root+path.sep)){r.writeHead(404);return r.end()}
    if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');
    if(!fs.existsSync(f)){r.writeHead(404);return r.end()}
    r.writeHead(200,{'content-type':mime[path.extname(f).toLowerCase()]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
  s.listen(port,'127.0.0.1');await once(s,'listening');return {url:`http://127.0.0.1:${s.address().port}/`,close:()=>{s.close();s.closeAllConnections?.()}}}
