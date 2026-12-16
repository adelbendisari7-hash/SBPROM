import sharp from 'sharp';
import fs from 'node:fs';
const [,, dir, out] = process.argv;
const files = await Promise.all(fs.readdirSync(dir).filter(f=>f.endsWith('.jpg')).sort().map(async name=>{const m=await sharp(dir+'/'+name).metadata(); return {name,w:m.width,h:m.height};}));
const W=240,H=180,cols=9; const rows=Math.ceil(files.length/cols);
const comps=[];
for (let k=0;k<files.length;k++){
  const f=files[k]; const x=(k%cols)*W, y=Math.floor(k/cols)*(H+18);
  const buf=await sharp(dir+'/'+f.name).resize(W-4,H-4,{fit:'cover'}).toBuffer();
  comps.push({input:buf,left:x+2,top:y+18});
  const svg=Buffer.from(`<svg width="${W}" height="18"><rect width="100%" height="100%" fill="#ff0"/><text x="3" y="13" font-size="12" font-family="Arial">${f.name} ${f.w}x${f.h}</text></svg>`);
  comps.push({input:svg,left:x,top:y});
}
await sharp({create:{width:cols*W,height:rows*(H+18),channels:3,background:'#fff'}}).composite(comps).jpeg({quality:70}).toFile(out);
