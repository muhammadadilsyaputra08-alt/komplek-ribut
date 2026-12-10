const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:820,height:360},deviceScaleFactor:1.5,hasTouch:true});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForSelector('#splash');await p.waitForTimeout(500);
await p.evaluate(()=>__KR.launch({mode:'versus',p1:'satpam',p2:'anak_kos',ai:[null,1],skipVS:true}));await p.waitForFunction(()=>__KR.S&&!__KR.S.demo);
await p.evaluate(()=>{const S=__KR.S;for(let i=0;i<260;i++){S.M.step([{},{}]);S.M.drain()}const M=S.M;M.f[1].x=M.f[0].x+2.2;M.f[1].st.mode='tanggal_tua';M.f[1].st.modeF=400;M.f[0].meter=60;M.f[0].hp=800;});
await p.waitForTimeout(1800);await p.screenshot({path:'ui_game.png'});
await p.click('.pausebtn');await p.waitForTimeout(700);await p.screenshot({path:'ui_pause.png'});
console.log(errs);await b.close()})();
