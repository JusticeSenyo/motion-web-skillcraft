// Finds typefaces by character, from Google's own public ratings of its library (0 to 100 per trait).
// node find-fonts.mjs "rugged vintage -cute" [--kind serif,slab,sans,script,mono] [--weight bold|regular] [--not "Used Before, Another"] [--n 12] [--all]
// Traits: active artistic awkward business calm childlike competent cute excited fancy futuristic happy innovative loud playful rugged sincere sophisticated stiff vintage
// The list is a set of candidates to look at in type-sheet.html, never the answer.
const [ask='',...rest]=process.argv.slice(2),opt=k=>{const i=rest.indexOf('--'+k);return i<0?'':rest[i+1]||'yes'};
const list=s=>s.split(',').map(x=>x.trim().toLowerCase()).filter(Boolean),want=ask.toLowerCase().split(/[\s,]+/).filter(Boolean).map(t=>({t:t.replace(/^-/,''),no:t[0]==='-'}));
if(!want.length){console.log('Give one to four traits, for example: node find-fonts.mjs "sincere calm -stiff" --kind serif');process.exit(1)}
// Seen on so many generated or template pages that they say nothing. Allowed only for a reason you can put into words, with --all.
const worn=list('Inter,Inter Tight,Roboto,Open Sans,Lato,Montserrat,Poppins,Raleway,Nunito,Nunito Sans,Work Sans,DM Sans,DM Serif Display,Manrope,Plus Jakarta Sans,Outfit,Sora,Urbanist,Figtree,Space Grotesk,Space Mono,Syne,Geist,Geist Mono,Onest,Instrument Serif,Instrument Sans,Playfair Display,Playfair,Cormorant,Cormorant Garamond,Fraunces,Bebas Neue,Oswald,Anton,JetBrains Mono,IBM Plex Mono,Lobster,Pacifico');
const skip=new Set([...list(opt('not')),...(opt('all')?[]:worn)]),kinds=list(opt('kind')),n=+opt('n')||12,bold=opt('weight')!=='regular';
const csv=await (await fetch('https://raw.githubusercontent.com/google/fonts/main/tags/all/families.csv')).text(),fam={};
for(const row of csv.split('\n')){const m=row.match(/^([^,]+),(.*),(\/[^,]+),([\d.]+)\s*$/);if(!m)continue;
  const [,name,at,tag,v]=m,[,group,leaf]=tag.toLowerCase().split('/'),f=fam[name]??={name,x:{},q:[],kind:{}};
  if(group==='quality')f.q.push(+v);else if(group==='expressive'){const axes=at.replace(/"/g,'').split('@'),w=axes[1]?+axes[1].split(',')[axes[0].split(',').indexOf('wght')]||0:0;(f.x[leaf]??=[]).push([w,+v])}
  else if(+v>=40&&!['purpose','seasonal','special use'].includes(group))f.kind[group==='theme'?leaf:group+' '+leaf]=+v}
const known=new Set(Object.values(fam).flatMap(f=>Object.keys(f.x)));for(const w of want)if(!known.has(w.t)){console.log(`"${w.t}" is not a trait. Use: ${[...known].sort().join(' ')}`);process.exit(1)}
const near=a=>{if(!a)return 0;const to=bold?800:400,d=Math.min(...a.map(([w])=>w?Math.abs(w-to):0)),k=a.filter(([w])=>(w?Math.abs(w-to):0)===d);return k.reduce((s,[,v])=>s+v,0)/k.length};
const other=/^(noto (sans|serif|naskh|nastaliq|rashi|kufi|music|znamenny|traditional)|bpmf|baloo [a-z]+ \d|playpen sans .)|math$| (arabic|hebrew|thai|deva|devanagari|gurmukhi|gujarati|tamil|telugu|kannada|bengali|bangla|jp|kr|sc|tc|hk)$/i;   // versions for one other script
const out=Object.values(fam).filter(f=>!other.test(f.name)&&!skip.has(f.name.toLowerCase())&&f.q.length&&f.q.reduce((a,b)=>a+b)/f.q.length>=70&&(!kinds.length||kinds.some(k=>Object.keys(f.kind).some(x=>x.startsWith(k)))))
  .map(f=>({...f,score:want.reduce((s,{t,no})=>s+(no?100-near(f.x[t]):near(f.x[t])),0)/want.length})).sort((a,b)=>b.score-a.score).slice(0,n);
for(const f of out)console.log(`${String(Math.round(f.score)).padStart(3)}  ${f.name.padEnd(28)} ${want.map(({t})=>t+' '+(f.x[t]?Math.round(near(f.x[t])):'-')).join(', ').padEnd(44)} ${Object.keys(f.kind).join(', ')}`);
console.log('\nSee them set in the real words: type-sheet.html?fonts='+out.slice(0,6).map(f=>encodeURIComponent(f.name)).join('|'));
