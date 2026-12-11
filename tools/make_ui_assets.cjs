// Aset UI tambahan: logo, potret karakter (dari UCS), poster roster, ikon aplikasi. Jalankan setelah tools/build.sh
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1600,height:900}});
await p.setContent(`<body style="margin:0;background:transparent"><canvas id=c></canvas></body>`);
await p.addScriptTag({content:fs.readFileSync('web/lib/ucs.js','utf8')});
const out=await p.evaluate(()=>{
 const R=['pak_rt','satpam','mak_ipeh','bang_bogar','kang_cukur','anak_kos','wibu_akut','purnomo','kang_bengkel','emak_marpuah','bocil','emak','bapak'];
 const COL={pak_rt:'#c8a14b',satpam:'#2c4f8a',mak_ipeh:'#e1749c',bang_bogar:'#4a5568',kang_cukur:'#c9302c',anak_kos:'#6c7a89',wibu_akut:'#d63a8c',purnomo:'#6aa84f',kang_bengkel:'#2e6fb0',emak_marpuah:'#2aa198',bocil:'#4a90d9',emak:'#d9578a',bapak:'#3d5a80'};
 const res={};
 function headFit(id,S){const cfg=UG.CAST[id],size=cfg.size||1,ry=cfg.proportions.headRy||108,c=document.createElement('canvas');c.width=600;c.height=1100;const x=c.getContext('2d');const a=UG.create(id,{x:300,groundY:1000,scale:1,secondary:false});a.autoIdle=false;a.update(.3);a.draw(x);const d=x.getImageData(0,0,600,1100).data;let top=1100;for(let i=3;i<d.length;i+=4)if(d[i]>20){top=(i>>2)/600|0;break}const k=S*.56/(2*ry*size);return{scale:k,groundY:S*.06+(1000-top)*k}}
 function portrait(id,S){const c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d');
  const g=x.createRadialGradient(S*.5,S*.35,10,S*.5,S*.5,S*.8);g.addColorStop(0,'#fff4d6');g.addColorStop(.35,COL[id]);g.addColorStop(1,'#1a100c');x.fillStyle=g;x.fillRect(0,0,S,S);
  x.strokeStyle='rgba(255,255,255,.18)';x.lineWidth=S/42;for(let i=0;i<14;i++){const a=i/14*6.28;x.beginPath();x.moveTo(S/2,S*.42);x.lineTo(S/2+Math.cos(a)*S,S*.42+Math.sin(a)*S);x.stroke()}
  const fit=headFit(id,S),a=UG.create(id,{x:S/2,groundY:fit.groundY,scale:fit.scale,secondary:false});a.autoIdle=false;a.update(.3);a.setEmotion('santai');a.update(.3);a.draw(x);
  x.lineWidth=S/32;x.strokeStyle='#0d0b0b';x.strokeRect(0,0,S,S);return c}
 for(const id of R)res['portrait_'+id]=portrait(id,256).toDataURL();
 // logo
 const L=document.createElement('canvas');L.width=1200;L.height=520;const x=L.getContext('2d');x.lineJoin='round';x.textAlign='center';
 // starburst
 x.save();x.translate(600,270);x.beginPath();for(let i=0;i<48;i++){const a=i*Math.PI/24,r=i%2?250:300;x.lineTo(Math.cos(a)*r*1.9,Math.sin(a)*r*.82)}x.closePath();x.fillStyle='#ffcf33';x.fill();x.lineWidth=14;x.strokeStyle='#0d0b0b';x.stroke();x.restore();
 // karakter di belakang
 const sub=[['bang_bogar',130,490,.5],['emak_marpuah',1070,490,.5],['pak_rt',300,500,.44],['wibu_akut',900,500,.44]];
 for(const [id,px,py,sc] of sub){const a=UG.create(id,{x:px,groundY:py,scale:sc*.62,secondary:false});a.setPose('angry_stance',{duration:0});a.update(.5);a.draw(x)}
 const fs=(t,y,size,fill,stroke)=>{x.font=`900 ${size}px Poppins,Montserrat,Impact,"DejaVu Sans",sans-serif`;x.lineWidth=size*.2;x.strokeStyle=stroke;x.strokeText(t,600,y);x.fillStyle=fill;x.fillText(t,600,y)};
 x.save();x.translate(0,0);x.transform(1,0,-.1,1,60,0);
 fs('KOMPLEK',230,200,'#e8453c','#0d0b0b');x.save();x.translate(0,0);fs('RIBUT',420,230,'#fff4d6','#0d0b0b');x.restore();x.restore();
 x.fillStyle='#1f9d8b';x.strokeStyle='#0d0b0b';x.lineWidth=8;x.beginPath();x.roundRect(250,450,700,56,14);x.fill();x.stroke();x.fillStyle='#fff';x.font='700 32px Poppins,"DejaVu Sans",sans-serif';x.fillText('Warga Boleh Ribut, Kompleks Tetap Rukun.',600,490);
 res.logo=L.toDataURL();
 // ikon 512
 const I=document.createElement('canvas');I.width=I.height=512;const ix=I.getContext('2d');const gg=ix.createRadialGradient(256,200,20,256,256,360);gg.addColorStop(0,'#ffcf33');gg.addColorStop(.55,'#e8453c');gg.addColorStop(1,'#5a1510');ix.fillStyle=gg;ix.fillRect(0,0,512,512);
 const a=UG.create('emak_marpuah',{x:256,groundY:256+.74*880,scale:880/790,secondary:false});a.autoIdle=false;a.setPose('angry_stance',{duration:0});a.update(.5);a.setEmotion('marah');a.update(.3);a.draw(ix);
 res.icon=I.toDataURL();
 // fg icon (transparan untuk adaptive icon)
 const F=document.createElement('canvas');F.width=F.height=432;const fx=F.getContext('2d');const b2=UG.create('emak_marpuah',{x:216,groundY:216+.74*500,scale:500/790,secondary:false});b2.autoIdle=false;b2.setPose('angry_stance',{duration:0});b2.update(.5);b2.setEmotion('marah');b2.update(.3);b2.draw(fx);res.icon_fg=F.toDataURL();
 // poster roster
 const P=document.createElement('canvas');P.width=2000;P.height=700;const px=P.getContext('2d');const pg=px.createLinearGradient(0,0,0,700);pg.addColorStop(0,'#f6c98a');pg.addColorStop(1,'#b88a5c');px.fillStyle=pg;px.fillRect(0,0,2000,700);px.fillStyle='#8a8378';px.fillRect(0,610,2000,90);
 R.forEach((id,i)=>{const a=UG.create(id,{x:90+i*150,groundY:640,scale:.5,secondary:false});a.autoIdle=false;a.update(.3);a.draw(px)});res.roster=P.toDataURL();
 return res});
for(const k in out){const buf=Buffer.from(out[k].split(',')[1],'base64');
 if(k.startsWith('portrait_'))fs.writeFileSync('web/assets/ui/'+k+'.png',buf);else if(k==='logo')fs.writeFileSync('web/assets/ui/logo.png',buf);else if(k==='roster')fs.writeFileSync('web/assets/ui/roster_poster.png',buf);else fs.writeFileSync('tools/'+k+'.png',buf)}
await b.close();console.log('ok',Object.keys(out).length)})();
