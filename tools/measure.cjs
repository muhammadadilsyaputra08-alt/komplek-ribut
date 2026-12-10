const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:800}});
await p.setContent('<canvas id=c width=1000 height=800></canvas>');
for(const f of ['ucs_engine','ucs_poses_expanded','ucs_register','ucs_cast_komplek_ribut'])await p.addScriptTag({content:fs.readFileSync('src/'+f+'.js','utf8')});
const r=await p.evaluate(()=>{const out={};const c=document.getElementById('c'),x=c.getContext('2d');
for(const id of UG.KOMPLEK_ROSTER){const a=UG.create(id,{x:500,groundY:780,scale:.5,secondary:false});a.update(0.3);x.clearRect(0,0,1000,800);a.draw(x);
const d=x.getImageData(0,0,1000,800).data;let t=800,bt=0,l=1000,r=0;for(let i=0;i<d.length;i+=4){if(d[i+3]>20){const px=(i/4)%1000,py=(i/4/1000)|0;if(py<t)t=py;if(py>bt)bt=py;if(px<l)l=px;if(px>r)r=px}}out[id]={top:t,bot:bt,l,r,h:bt-t,size:a.cfg.size}}
out.gait=Object.keys(UG.POSES).length;out.clips=Object.keys(UG.CLIPS).join(',');return out});
console.log(JSON.stringify(r,null,0));
// screenshot a punch pose for roster
await p.evaluate(()=>{const x=document.getElementById('c').getContext('2d');x.clearRect(0,0,1000,800);const a=UG.create('emak_marpuah',{x:400,groundY:700,scale:.9});a.setPose('punch_R',{duration:0});a.update(.5);a.draw(x);const b=UG.create('bang_bogar',{x:750,groundY:700,scale:.9,facing:-1});b.setPose('kick_R',{duration:0});b.update(.5);b.draw(x)});
await p.screenshot({path:'/home/claude/game/m1.png'});await b.close()})();
