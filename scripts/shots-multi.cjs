const { chromium } = require('playwright');
(async()=>{const out=process.argv[2]; const urls=process.argv.slice(3); const b=await chromium.launch();
await Promise.all(urls.map(async u=>{const p=await b.newPage({viewport:{width:1440,height:900}});
 try{await p.goto(u,{waitUntil:'networkidle',timeout:60000});}catch(e){}
 await p.waitForTimeout(2500); const n=new URL(u).hostname.split('.')[0];
 await p.screenshot({path:`${out}/${n}-1.jpg`,quality:60});
 const H=await p.evaluate(()=>document.body.scrollHeight);
 for(let y=0;y<H;y+=600){await p.mouse.wheel(0,600);await p.waitForTimeout(250);} await p.evaluate(()=>window.scrollTo(0,0)); await p.waitForTimeout(800);
 await p.screenshot({path:`${out}/${n}-full.jpg`,quality:45,fullPage:true}); await p.close();}));
await b.close();})();
