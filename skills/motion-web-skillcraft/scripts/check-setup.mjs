// node check-setup.mjs     what the checking and video tools need, what is here, and how to get the rest
import {spawnSync} from 'child_process';import {launch} from './lib.mjs';
const win=process.platform==='win32',mac=process.platform==='darwin',how=(w,m,l)=>win?w:mac?m:l;
const runs=(...tries)=>tries.some(([c,...a])=>spawnSync(c,a,{stdio:'ignore'}).status===0),line=(ok,what,need,fix)=>console.log(`${ok?'ok      ':'missing '} ${what}, for ${need}${ok?'':`\n         ${fix}`}`);
line(+process.versions.node.split('.')[0]>=18,`Node.js ${process.versions.node}`,'every tool','Version 18 or newer is needed: https://nodejs.org');
try{const b=await launch();const v=b.version();await b.close();line(true,`browser ${v}`,'checking pages and rendering videos')}catch(e){line(false,'browser','checking pages and rendering videos',e.message)}
line(runs(['ffmpeg','-version']),'ffmpeg','videos and scroll films',how('winget install Gyan.FFmpeg   (then open a new terminal)','brew install ffmpeg','sudo apt install ffmpeg'));
line(runs(['python3','-c','import numpy'],['python','-c','import numpy'],['py','-c','import numpy']),'Python with numpy','making a soundtrack, only if you have no music',how('winget install Python.Python.3.13   then: py -m pip install numpy','brew install python   then: python3 -m pip install numpy','sudo apt install python3-numpy'));
