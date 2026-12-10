const {chromium}=require('playwright');const [,,id='pak_rt',op='satpam']=process.argv;
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:960,height:432}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForSelector('#splash');
await p.evaluate(([a,c])=>__KR.launch({mode:'versus',p1:a,p2:c,ai:[null,1],skipVS:true}),[id,op]);
await p.waitForFunction(()=>__KR.S&&__KR.S.M.phase==='fight',null,{timeout:60000});
await p.evaluate(()=>{const M=__KR.S.M;M.f[1].x=M.f[0].x+1.6;M.startUlt(M.f[0],M.f[1])});await p.waitForFunction(()=>__KR.gfx.cut&&__KR.gfx.cut.t>22,null,{timeout:60000});await p.screenshot({path:'shot_cut.png'});
await p.waitForFunction(()=>__KR.S.M.f[0].state==='cine',null,{timeout:60000}).catch(()=>{});await p.waitForTimeout(300);await p.screenshot({path:'shot_cine.png'});
console.log(errs,await p.evaluate(()=>__KR.S.M.f.map(f=>f.hp+':'+f.state)));await b.close()})().catch(e=>console.log('FAIL',e.message.slice(0,300)));
