const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:800,height:360}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForSelector('#splash');await p.evaluate(()=>__KR.launch({mode:'versus',p1:'pak_rt',p2:'satpam',ai:[null,1],skipVS:true}));
await p.waitForFunction(()=>__KR.S&&!__KR.S.demo);await p.waitForTimeout(600);
await p.click('.pausebtn');await p.waitForSelector('#pause');console.log('pause via click ok, paused=',await p.evaluate(()=>__KR.S.paused));
await p.click('[data-act=resume]');await p.waitForTimeout(300);console.log('resumed, paused=',await p.evaluate(()=>__KR.S.paused),'ui empty=',await p.evaluate(()=>document.querySelector('#ui').children.length===0));
await p.click('.pausebtn');await p.waitForSelector('#pause');await p.click('[data-act=restart]');await p.waitForTimeout(500);
console.log('after restart touch display=',await p.evaluate(()=>getComputedStyle(document.querySelector('#touch')).display),'pads=',await p.evaluate(()=>document.querySelectorAll('.tb').length));
await p.click('.pausebtn');await p.waitForSelector('#pause');await p.click('[data-act=quit]');await p.waitForSelector('#menu');console.log('quit ok');
console.log('errs',errs);await b.close()})().catch(e=>console.log('FAIL',e.message.slice(0,250)));
