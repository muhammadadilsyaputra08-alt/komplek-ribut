const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:820,height:360},deviceScaleFactor:1.5,hasTouch:true});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForSelector('#splash');
await p.evaluate(()=>__KR.launch({mode:'versus',p1:'satpam',p2:'pak_rt',ai:[null,1],skipVS:true}));await p.waitForFunction(()=>__KR.S&&!__KR.S.demo);
await p.evaluate(()=>{const S=__KR.S,M=S.M;S.paused=true;for(let i=0;i<220;i++){M.step([{},{}]);M.drain()}M.f[0].x=-1;M.f[1].x=1.4;M.f[1].silence=200;M.f[1].blind=200;M.f[1].marked=200;M.f[0].noJump=100;S.paused=false});
await p.waitForTimeout(900);await p.screenshot({path:'touch_ui.png'});console.log(errs);await b.close()})();
