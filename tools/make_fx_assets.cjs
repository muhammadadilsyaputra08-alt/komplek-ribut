// KOMPLEK RIBUT — Aset FX skill keluarga (digital-pixel-fx-architect: Procedural FX → sprite strip PNG + manifest).
// Gaya: kartun outline hitam 5px selaras UCS. Setiap strip = N frame horizontal, dirender deterministik (tanpa random tak-seed).
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:800}});
await p.setContent('<body style="margin:0"><canvas id=c></canvas></body>');
const out=await p.evaluate(()=>{
const INK='#0d0b0b';let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646};
const R={},M={};
function strip(name,fw,fh,n,fps,fn,extra){const c=document.createElement('canvas');c.width=fw*n;c.height=fh;const x=c.getContext('2d');x.lineJoin='round';x.lineCap='round';x.lineWidth=5;x.strokeStyle=INK;
 for(let i=0;i<n;i++){x.save();x.translate(i*fw,0);x.beginPath();x.rect(0,0,fw,fh);x.clip();seed=1000+i*13+name.length;fn(x,i,n,fw,fh);x.restore()}
 R[name]=c.toDataURL('image/png');M[name]=Object.assign({fw,fh,n,fps},extra||{})}
const fillStroke=(x,f)=>{x.fillStyle=f;x.fill();x.stroke()};
const star=(x,cx,cy,r1,r2,k,rot)=>{x.beginPath();for(let i=0;i<k*2;i++){const a=rot+i*Math.PI/k,r=i%2?r2:r1;x.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r)}x.closePath()};
// 1. kelereng (6 warna)
const MC=['#ef5350','#42a5f5','#66bb6a','#ffca28','#ab47bc','#26c6da'];
strip('kelereng',64,64,6,0,(x,i,n,w,h)=>{const g=x.createRadialGradient(24,22,3,32,32,28);g.addColorStop(0,'#fff');g.addColorStop(.25,MC[i]);g.addColorStop(1,'#222');x.beginPath();x.arc(32,32,24,0,7);fillStroke(x,g);x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=4;x.beginPath();x.arc(32,32,15,3.6,4.6);x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(23,22,4,0,7);x.fill()});
// 2. telur (spin 6) + splat (6)
strip('telur',64,76,6,14,(x,i)=>{x.translate(32,40);x.rotate(i*Math.PI/3);x.beginPath();x.ellipse(0,0,20,27,0,0,7);fillStroke(x,'#fff4d6');x.fillStyle='#d9b98a';for(const [a,b,r] of [[-6,-8,3],[8,5,2.5],[-3,12,2],[9,-14,2]]){x.beginPath();x.arc(a,b,r,0,7);x.fill()}x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=4;x.beginPath();x.arc(0,0,14,3.7,4.5);x.stroke()});
strip('telur_splat',160,128,6,16,(x,i,n)=>{const k=Math.min(1,(i+1)/3),fade=i>=4?1-(i-3)*.3:1;x.globalAlpha=Math.max(.2,fade);x.translate(80,70);const blob=(r,col)=>{x.beginPath();for(let a=0;a<14;a++){const an=a/14*6.283,rr=r*(a%2?.62:1)*(.9+((a*37)%7)/35);x.lineTo(Math.cos(an)*rr,Math.sin(an)*rr*.8)}x.closePath();fillStroke(x,col)};blob(52*k,'#fffdf2');x.beginPath();x.arc(0,0,20*k,0,7);fillStroke(x,'#ffb300');x.fillStyle='rgba(255,255,255,.8)';x.beginPath();x.arc(-6*k,-7*k,5*k,0,7);x.fill();if(i>=2){x.fillStyle='#fffdf2';for(const dx of [-30,5,34]){x.beginPath();x.roundRect(dx-5,30*k,10,(14+i*7)*(dx===5?1.4:1),5);fillStroke(x,'#fffdf2')}}});
// 3. sandal emak (4 frame flip)
strip('sandal_emak',96,64,4,16,(x,i)=>{const sy=Math.cos(i*Math.PI/2*1+.0);x.translate(48,32);x.scale(1,Math.max(.25,Math.abs(Math.cos(i*Math.PI/4))));x.rotate(-.25);x.beginPath();x.ellipse(0,0,36,17,0,0,7);fillStroke(x,'#f08bb4');x.beginPath();x.ellipse(0,2,28,10,0,0,7);x.fillStyle='rgba(255,255,255,.35)';x.fill();x.lineWidth=7;x.beginPath();x.moveTo(-6,-14);x.lineTo(10,0);x.lineTo(-6,14);x.stroke();x.strokeStyle='#d9578a';x.lineWidth=3.5;x.stroke()});
// 4. ayam (run 8 + fall 2)
const chicken=(x,i,mode)=>{const ph=i/8*Math.PI*2,bob=mode==='run'?Math.abs(Math.sin(ph))*-7:0;x.translate(80,70+bob);
 const leg=(off,col)=>{const sw=mode==='run'?Math.sin(ph+off)*18:6;x.strokeStyle=INK;x.lineWidth=11;x.beginPath();x.moveTo(-6,26);x.lineTo(-6+sw,52);x.stroke();x.strokeStyle='#ffb300';x.lineWidth=5;x.stroke();x.strokeStyle=INK;x.lineWidth=5;x.beginPath();x.moveTo(-6+sw,52);x.lineTo(6+sw,54);x.stroke()};
 if(mode==='run'){leg(0);leg(Math.PI)}else{leg(1);leg(2)}
 x.lineWidth=5;x.strokeStyle=INK;x.beginPath();x.moveTo(-34,-4);x.lineTo(-58,-22+bob*.3);x.lineTo(-46,6);x.closePath();fillStroke(x,'#f2e4c4');
 x.beginPath();x.ellipse(0,6,40,32,-.05,0,7);fillStroke(x,'#fff8e6');
 const wy=mode==='fall'?(i%2?-30:-4):Math.sin(ph*2)*10;x.save();x.translate(-4,2);x.rotate(mode==='fall'?(i%2?-.9:-.3):wy*.02);x.beginPath();x.ellipse(0,wy,26,15,-.4,0,7);fillStroke(x,'#f2dfb0');x.restore();
 x.beginPath();x.arc(34,-20,19,0,7);fillStroke(x,'#fff8e6');x.beginPath();x.moveTo(26,-38);x.quadraticCurveTo(30,-54,38,-40);x.quadraticCurveTo(44,-56,48,-38);x.closePath();fillStroke(x,'#e53935');
 x.beginPath();x.moveTo(50,-24);x.lineTo(70,-18);x.lineTo(50,-12);x.closePath();fillStroke(x,'#ffb300');x.beginPath();x.moveTo(46,-8);x.quadraticCurveTo(50,6,42,6);x.quadraticCurveTo(38,0,40,-6);fillStroke(x,'#e53935');
 x.fillStyle=INK;x.beginPath();x.arc(38,-24,3.2,0,7);x.fill();x.lineWidth=3.5;x.beginPath();x.moveTo(30,-32);x.lineTo(44,-30);x.stroke()};
strip('ayam',160,140,10,14,(x,i)=>chicken(x,i%8,i<8?'run':'fall'),{run:[0,7],fall:[8,9]});
strip('bulu',64,64,5,14,(x,i)=>{x.translate(32,32);const k=i/4;x.globalAlpha=1-k*.6;for(const [a,d,rot] of [[-.8,14,.6],[.2,20,-.4],[1.2,12,1.1]]){x.save();x.translate(Math.cos(a)*d*(.3+k),Math.sin(a)*d*(.3+k)+k*10);x.rotate(rot+k*2);x.beginPath();x.ellipse(0,0,6,15,0,0,7);fillStroke(x,'#fffdf2');x.restore()}});
// 5. motor (4 frame; roda berputar) — pengendara digambar oleh UCS
strip('motor',300,190,4,20,(x,i)=>{const wheel=(cx,cy)=>{x.beginPath();x.arc(cx,cy,40,0,7);fillStroke(x,'#2b2b2b');x.beginPath();x.arc(cx,cy,24,0,7);fillStroke(x,'#d9d9d9');x.lineWidth=4;for(let k=0;k<5;k++){const a=i*.45+k*Math.PI*2/5;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a)*24,cy+Math.sin(a)*24);x.stroke()}x.beginPath();x.arc(cx,cy,6,0,7);fillStroke(x,'#555')};
 wheel(66,140);wheel(236,140);x.lineWidth=5;x.beginPath();x.moveTo(66,140);x.lineTo(112,94);x.lineTo(210,94);x.lineTo(236,140);x.stroke();
 x.beginPath();x.moveTo(98,96);x.quadraticCurveTo(110,52,150,60);x.lineTo(196,68);x.quadraticCurveTo(214,84,206,102);x.lineTo(110,108);x.closePath();fillStroke(x,'#d32f2f');
 x.beginPath();x.roundRect(106,62,70,16,8);fillStroke(x,'#37474f');x.beginPath();x.moveTo(206,76);x.lineTo(228,40);x.lineWidth=7;x.stroke();x.lineWidth=5;x.beginPath();x.moveTo(222,40);x.lineTo(246,40);x.stroke();
 x.beginPath();x.arc(238,66,10,0,7);fillStroke(x,'#fff59d');x.beginPath();x.rect(122,104,46,22);fillStroke(x,'#90a4ae');
 const puff=(cx,cy,r,a)=>{x.globalAlpha=a;x.beginPath();x.arc(cx,cy,r,0,7);fillStroke(x,'#eceff1');x.globalAlpha=1};puff(18-i*3,128,10+i*2,.9-i*.15);puff(4,120-i*2,6+i,.6)},{seat:[.43,.36],ground:[.0,.92]});
// 6. uang (6 frame melambai)
strip('uang',96,60,6,14,(x,i)=>{x.translate(48,30);x.rotate(Math.sin(i*1.05)*.5);x.scale(1,.55+Math.abs(Math.cos(i*.52))*.45);x.beginPath();x.roundRect(-38,-20,76,40,6);fillStroke(x,i%2?'#80cbc4':'#a5d6a7');x.lineWidth=3;x.beginPath();x.roundRect(-31,-14,62,28,4);x.stroke();x.beginPath();x.arc(0,0,9,0,7);x.fillStyle='#fff';x.fill();x.stroke();x.fillStyle=INK;x.font='900 11px Poppins,sans-serif';x.textAlign='center';x.fillText('Rp',-21,4);x.fillText('50K',22,4)});
// 7. gibah (5 balon kata)
const WORDS=['EH, KAMU\nTAHU GAK?!','KATANYA\nDIA...','ASTAGA!','MASA SIH?!','WADUH!'],BC=['#fff4d6','#ffe0f0','#e0f2ff','#fff9c4','#ffd9d0'];
strip('gibah',220,120,5,0,(x,i)=>{x.translate(0,0);x.beginPath();x.roundRect(10,8,200,80,26);x.moveTo(60,86);x.lineTo(40,112);x.lineTo(92,88);fillStroke(x,BC[i]);x.beginPath();x.roundRect(10,8,200,80,26);x.fillStyle=BC[i];x.fill();x.beginPath();x.moveTo(60,84);x.lineTo(40,112);x.lineTo(92,84);x.fill();x.beginPath();x.roundRect(10,8,200,80,26);x.moveTo(60,88);x.lineTo(40,112);x.lineTo(94,88);x.stroke();x.fillStyle=INK;x.textAlign='center';x.textBaseline='middle';const L=WORDS[i].split('\n');let fs=L.length>1?26:34;x.font=`900 ${fs}px Poppins,Montserrat,sans-serif`;L.forEach((t,k)=>x.fillText(t,110,48+(k-(L.length-1)/2)*30))});
// 8. tampar (impact PLAK)
strip('tampar',160,140,5,18,(x,i)=>{const k=(i+1)/5;x.translate(80,70);x.globalAlpha=i>3?.6:1;star(x,0,0,62*(.6+k*.4),30*(.6+k*.4),9,i*.2);fillStroke(x,i%2?'#fff176':'#ffffff');x.fillStyle=INK;x.font='900 26px Poppins,sans-serif';x.textAlign='center';x.textBaseline='middle';x.save();x.rotate(-.2);x.lineWidth=7;x.strokeStyle='#fff';x.strokeText('PLAK!',0,2);x.fillText('PLAK!',0,2);x.restore()});
// 9. sapu (swoosh + remah)
strip('sapu_fx',256,128,5,18,(x,i)=>{const k=(i+1)/5;x.globalAlpha=i>3?.5:1;x.translate(30,64);x.lineWidth=5;for(let j=0;j<3;j++){x.beginPath();x.moveTo(0,(j-1)*20);x.quadraticCurveTo(110*k,(j-1)*34*k,210*k,(j-1)*8);x.strokeStyle='#fff';x.lineWidth=9-j*2;x.stroke()}x.strokeStyle=INK;x.lineWidth=5;x.beginPath();x.moveTo(190*k,-24);x.lineTo(220*k,0);x.lineTo(190*k,24);x.stroke();for(let j=0;j<6;j++){x.save();x.translate(150*k+j*8,(j%3-1)*24);x.rotate(j);x.lineWidth=2.5;x.beginPath();x.rect(-8,-2,16,4);fillStroke(x,'#d9b36a');x.restore()}});
// 10. sarung (cambuk 7 frame, origin kiri-tengah)
strip('sarung',384,112,7,22,(x,i,n)=>{const k=Math.min(1,(i+1)/5),len=360*k,fade=i>=5?1-(i-4)*.35:1;x.globalAlpha=Math.max(.2,fade);const wv=(t)=>Math.sin(t*5+i*1.3)*14*(1-k*.4);const top=[],bot=[];for(let s=0;s<=20;s++){const t=s/20,px=10+len*t,py=56+wv(t),th=22-12*t;top.push([px,py-th]);bot.push([px,py+th])}
 x.beginPath();top.forEach(([a,c],j)=>j?x.lineTo(a,c):x.moveTo(a,c));bot.reverse().forEach(([a,c])=>x.lineTo(a,c));x.closePath();fillStroke(x,'#3d5a80');x.save();x.clip();x.strokeStyle='rgba(255,255,255,.65)';x.lineWidth=4;for(let s=1;s<20;s+=3){const t=s/20;x.beginPath();x.moveTo(10+len*t,0);x.lineTo(10+len*t,112);x.stroke()}x.lineWidth=3;for(const dy of [-8,8]){x.beginPath();top.slice().reverse();for(let s=0;s<=20;s++){const t=s/20;const px=10+len*t,py=56+wv(t)+dy*(1-t*.5);s?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()}x.restore();x.beginPath();x.moveTo(10+len,56+wv(1));x.arc(10+len,56+wv(1),0,0,7);if(k>.8){x.strokeStyle='#fff';x.lineWidth=8;x.beginPath();x.arc(10+len+6,56+wv(1),20,-1,1);x.stroke()}});
// 11. pakan (butir)
strip('pakan',96,64,4,10,(x,i)=>{for(let j=0;j<9;j++){const a=j*2.4+i*.3,d=10+j*3+i*6;x.beginPath();x.lineWidth=2.5;x.ellipse(48+Math.cos(a)*d,32+Math.sin(a)*d*.7,5,3,a,0,7);fillStroke(x,j%2?'#f4c95d':'#e0a93c')}});
// 12. shock (perut)
strip('shock',192,160,6,18,(x,i)=>{const k=(i+1)/6;x.globalAlpha=1-k*.55;x.translate(96,110);x.lineWidth=12*(1-k*.5)+3;x.beginPath();x.ellipse(0,0,24+k*70,10+k*26,0,Math.PI,0);x.strokeStyle='#fff';x.stroke();x.lineWidth=5;x.strokeStyle=INK;x.stroke();for(let j=0;j<5;j++){const a=Math.PI+(j+.5)*Math.PI/5;x.beginPath();x.arc(Math.cos(a)*(28+k*74),Math.sin(a)*(12+k*30)-4,8+k*6,0,7);fillStroke(x,'rgba(236,225,205,.95)')}});
// 13. slide_trail (kecepatan)
strip('slide_trail',192,96,4,16,(x,i)=>{x.globalAlpha=1-i*.2;for(let j=0;j<4;j++){const y=24+j*16,l=120+((j*37+i*20)%60);x.strokeStyle='#fff';x.lineWidth=7-j;x.beginPath();x.moveTo(190-l,y);x.lineTo(190,y);x.stroke()}x.globalAlpha=.8-i*.18;for(let j=0;j<3;j++){x.beginPath();x.arc(150-j*42-i*8,76-j*3,16+j*5+i*3,0,7);fillStroke(x,'rgba(225,212,190,.9)')}});
// 14. haha (bocil tertawa)
strip('haha',180,80,3,8,(x,i)=>{x.translate(90,40+(i%2?-2:2));x.rotate((i-1)*.08);x.fillStyle=INK;x.font='900 30px Poppins,sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=7;x.strokeStyle=INK;x.strokeText('HAHAHA',0,0);x.fillStyle='#ffd54f';x.fillText('HAHAHA',0,0)});
return {R,M}});
fs.mkdirSync('web/assets/fx',{recursive:true});for(const k in out.R)fs.writeFileSync('web/assets/fx/'+k+'.png',Buffer.from(out.R[k].split(',')[1],'base64'));
fs.writeFileSync('web/assets/fx/fx_manifest.json',JSON.stringify(out.M,null,1));
// contact sheet
const pg=await b.newPage({viewport:{width:1500,height:1250}});const names=Object.keys(out.R);
await pg.setContent('<body style="margin:0;background:#b9c4b1;font:12px sans-serif">'+names.map(n=>`<div style="padding:4px"><b>${n}</b> ${JSON.stringify(out.M[n])}<br><img src="${out.R[n]}" style="max-width:1450px"></div>`).join('')+'</body>');await pg.waitForTimeout(500);await pg.screenshot({path:'fx_sheet.png',fullPage:true});
await b.close();console.log('fx assets',names.length)})();
