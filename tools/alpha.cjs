const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:800,height:360}});
await p.goto('http://localhost:8123/index.html');await p.waitForSelector('#splash');
const r=await p.evaluate(async()=>{const out=[];const g=__KR.gfx;const s0=__KR.S;
 for(let i=0;i<5;i++){await new Promise(r=>setTimeout(r,500));const M=__KR.S.M;out.push({t:M.tick,ph:M.phase,inv:M.f.map(f=>f.invuln),st:M.f.map(f=>f.state),ga:g.x.globalAlpha,gco:g.x.globalCompositeOperation,sb:g.x.shadowBlur})}
 return out});console.log(JSON.stringify(r));await b.close()})();
