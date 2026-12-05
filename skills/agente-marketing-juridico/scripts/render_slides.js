const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{const dir=process.argv[2];const w=+process.argv[3]||1080,h=+process.argv[4]||1350;
const b=await chromium.launch();const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.html')).sort()){await p.goto('file://'+path.join(dir,f));await p.screenshot({path:path.join(dir,f.replace('.html','.png'))});}
await b.close();})();
