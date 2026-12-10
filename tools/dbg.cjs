const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.setContent('<canvas id=c width=600 height=800></canvas>');
for(const f of ['ucs_engine','ucs_poses_expanded','ucs_register','ucs_cast_komplek_ribut','ucs_fight_clips'])await p.addScriptTag({content:fs.readFileSync('src/'+f+'.js','utf8')});
console.log(await p.evaluate(()=>{const a=UG.create('emak_marpuah',{x:300,groundY:700,scale:.9,inPlace:true});return JSON.stringify([a.cfg.id,a.cfg.style,Object.keys(UG.CAST).join(',')])}));
await p.evaluate(()=>{const x=document.getElementById('c').getContext('2d');const a=UG.create('emak_marpuah',{x:300,groundY:700,scale:.9,inPlace:true});a.autoIdle=false;a.clip={name:'f_stance',t:.2,speed:0,loop:false};a.update(0);a.draw(x)});
await p.screenshot({path:'dbg.png'});await b.close()})();
