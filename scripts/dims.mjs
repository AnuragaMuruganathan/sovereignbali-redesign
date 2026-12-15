import sharp from 'sharp'; import fs from 'fs'; import path from 'path';
const d=process.argv[2];
for (const f of fs.readdirSync(d).sort()){ const p=path.join(d,f);
 try{ const m=await sharp(p).metadata(); const st=await sharp(p).stats(); const c=st.dominant; console.log(f.padEnd(56), `${m.width}x${m.height}`.padEnd(11), (fs.statSync(p).size/1024|0)+'KB', m.format, `dom rgb(${c.r},${c.g},${c.b})`);}catch(e){console.log(f,'ERR',fs.statSync(p).size)} }
