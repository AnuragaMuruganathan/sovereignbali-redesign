import sharp from 'sharp'; import fs from 'fs'; import path from 'path';
const [d,out]=process.argv.slice(2); const files=fs.readdirSync(d).sort();
const W=300,H=200,cols=6; const rows=Math.ceil(files.length/cols);
const comps=[];
for (let i=0;i<files.length;i++){ const f=files[i];
  const img=await sharp(path.join(d,f)).resize(W,H-24,{fit:'contain',background:'#ddd'}).png().toBuffer();
  const label=Buffer.from(`<svg width="${W}" height="24"><rect width="100%" height="100%" fill="#111"/><text x="4" y="16" font-size="11" fill="#fff" font-family="Arial">${i}: ${f.slice(8,52).replace(/&/g,'&amp;')}</text></svg>`);
  comps.push({input:img,left:(i%cols)*W,top:Math.floor(i/cols)*H},{input:label,left:(i%cols)*W,top:Math.floor(i/cols)*H+H-24});
}
await sharp({create:{width:W*cols,height:H*rows,channels:3,background:'#fff'}}).composite(comps).jpeg({quality:80}).toFile(out);
