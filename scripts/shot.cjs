const { chromium } = require('playwright');
(async()=>{const [url,out,w='1440',h='900',full='0']=process.argv.slice(2);
const b=await chromium.launch(); const p=await b.newPage({viewport:{width:+w,height:+h}});
await p.goto(url,{waitUntil:'networkidle',timeout:90000}).catch(e=>console.log('goto',e.message)); await p.waitForTimeout(1500);
await p.screenshot({path:out,fullPage:full==='1'}); await b.close(); console.log('saved',out);})();
