const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:640,height:288}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,160))});
await p.goto('http://localhost:8123/index.html');await p.waitForSelector('#splash');
const ff=(n)=>p.evaluate((n)=>{const S=__KR.S;for(let i=0;i<n;i++){S.M.step([{},{}]);S.M.drain()}},n);
const win=async()=>{await p.waitForFunction(()=>__KR.S&&!__KR.S.demo,null,{timeout:60000});await ff(200);for(let r=0;r<2;r++){await p.evaluate(()=>{__KR.S.M.f[1].hp=0});await ff(500);}};
// story
await p.evaluate(()=>__KR.showSelect('story',false));await p.click('.cell:nth-child(2)');await p.click('#go');await p.waitForSelector('#story');await p.waitForTimeout(900);await p.screenshot({path:'f_story.png'});
await p.click('[data-act=story-fight]');await p.waitForSelector('#vs');await p.waitForTimeout(900);await p.screenshot({path:'f_vs.png'});await win();await p.waitForSelector('#res',{timeout:25000}).catch(async()=>{console.log('NORES',errs,await p.evaluate(()=>[__KR.S.M.phase,__KR.S.M.winner,__KR.S.finished,__KR.S.demo,__KR.S.M.f.map(f=>f.wins)]))});await p.waitForTimeout(900);await p.screenshot({path:'f_res.png'});console.log('story ok');
// tournament
await p.evaluate(()=>__KR.showMenu());await p.evaluate(()=>__KR.showSelect('tournament',false));await p.click('.cell:nth-child(5)');await p.click('#go');await p.waitForSelector('#tour');await p.waitForTimeout(900);await p.screenshot({path:'f_tour.png'});
// training + pause
await p.evaluate(()=>__KR.showSelect('training',false));await p.click('.cell:nth-child(9)');await p.click('#go');await p.waitForFunction(()=>__KR.S&&__KR.S.M.phase==='fight',null,{timeout:90000});await p.evaluate(()=>__KR.togglePause());await p.waitForTimeout(900);await p.screenshot({path:'f_pause.png'});
// settings & moves
await p.evaluate(()=>{__KR.S.paused=false;__KR.showMenu()});await p.click('[data-act=settings]');await p.waitForTimeout(900);await p.screenshot({path:'f_set.png'});await p.click('[data-act=menu],[data-act=back]');await p.click('[data-act=moves]');await p.waitForTimeout(900);await p.screenshot({path:'f_moves.png'});
// 2P
await p.evaluate(()=>{__KR.showSelect('versus',true)});await p.click('.cell:nth-child(1)');await p.click('.cell:nth-child(6)');await p.click('#go');await p.waitForFunction(()=>__KR.S&&__KR.S.M.phase==='fight',null,{timeout:90000});await p.waitForTimeout(900);await p.screenshot({path:'f_2p.png'});
console.log('errs',errs);await b.close()})().catch(e=>console.log('FAIL',e.message.slice(0,300)));
