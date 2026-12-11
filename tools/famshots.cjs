const {chromium}=require('playwright');
const T=[['bapak','pak_rt','S',0,17,'sarung'],['emak','pak_rt','S',1,15,'sapu'],['emak','pak_rt','S',2,22,'uang'],['bapak','pak_rt','U',0,46+36,'touring']];
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:960,height:432}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,160))});
await p.goto('http://localhost:8123/index.html');await p.waitForSelector('#splash');
for(const [a,o,k,i,n,name] of T){
 await p.evaluate(([a,o])=>__KR.launch({mode:'versus',p1:a,p2:o,ai:[null,1],skipVS:true,training:true}),[a,o]);
 await p.waitForFunction(()=>__KR.S&&!__KR.S.demo);
 await p.evaluate(([k,i,n])=>{const S=__KR.S,M=S.M;S.paused=true;const ff=c=>{for(let j=0;j<c;j++){M.step([{},{}]);M.drain()}};ff(200);
  const f=M.f[0],d=M.f[1];f.meter=100;d.x=f.x+2.6;S.ais[1].dummy='stand';
  if(k==='S')M.startSpecial(f,i,f.def.specials[i]);else M.startUlt(f,d);
  for(let j=0;j<n;j++){M.step([{},{}]);M.events.forEach(e=>{if(!['banner','dmg','hit'].includes(e.type))__KR.gfx.onEvent(e,M)});M.events.length=0}},[k,i,n]);
 await p.evaluate(()=>{__KR.gfx.cut=null;__KR.gfx.swings.forEach(w=>w.age=5);__KR.gfx.texts=[];document.querySelector('#touch').style.display='none';document.querySelector('#hud').style.display='none'});await p.waitForTimeout(450);await p.screenshot({path:'/tmp/fs_'+name.replace(' ','_')+'.png'});
 await p.evaluate(()=>{__KR.S.paused=false;});await p.evaluate(()=>{__KR.S.paused=false});await p.evaluate(()=>__KR.togglePause&&0);
}
console.log('errs',errs.slice(0,6));await b.close()})().catch(e=>console.log('FAIL',e.message.slice(0,300)));
