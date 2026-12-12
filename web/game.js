(()=>{var xt={fps:60,arenaHalf:7,camHalf:3.3,gravity:26,jumpV:9.2,bodyW:.55,bodyH:1.7,crouchH:1.05,hp:1e3,roundTime:60,roundsToWin:2,meterMax:100,bufferFrames:7,perfectGuardWin:7,chipRatio:.1,rageHpRatio:.3,rageDur:600,comboScale:.93,comboScaleMin:.4},ks={A:{id:"A",rank:1,anim:"f_jab",s:5,a:3,r:8,dmg:28,hs:15,bs:9,kb:1.6,box:[.3,1.15,.9,1.55],gain:5,sfx:"hit_l",whiff:"whoosh_l"},A2:{id:"A",rank:1,anim:"f_cross",s:5,a:3,r:9,dmg:30,hs:16,bs:9,kb:2,box:[.3,1.25,.9,1.55],gain:5,sfx:"hit_l",whiff:"whoosh_l"},A3:{id:"A",rank:1,anim:"f_kick_l",s:7,a:3,r:12,dmg:34,hs:18,bs:10,kb:3.2,box:[.3,1.45,.2,.9],gain:6,sfx:"hit_m",whiff:"whoosh_l",kd:!1},B:{id:"B",rank:2,anim:"f_heavy",s:12,a:4,r:18,dmg:62,hs:22,bs:13,kb:4.4,box:[.3,1.5,.8,1.7],gain:9,sfx:"hit_h",whiff:"whoosh_h"},BF:{id:"B",rank:2,anim:"f_kick_h",s:14,a:4,r:18,dmg:58,hs:22,bs:13,kb:4.2,box:[.3,1.6,1,1.95],gain:9,sfx:"hit_h",whiff:"whoosh_h",high:!0},BU:{id:"B",rank:2,anim:"f_upper",s:7,a:4,r:24,dmg:52,hs:30,bs:16,kb:1.4,ky:8.2,box:[.1,1,.5,2.2],gain:9,sfx:"hit_h",whiff:"whoosh_h",launch:!0},CA:{id:"A",rank:1,anim:"f_c_jab",s:5,a:3,r:9,dmg:22,hs:14,bs:8,kb:1.2,box:[.3,1.2,.3,.9],gain:4,sfx:"hit_l",whiff:"whoosh_l"},CB:{id:"B",rank:2,anim:"f_c_sweep",s:9,a:4,r:22,dmg:44,hs:24,bs:12,kb:3.4,box:[.3,1.7,0,.45],gain:8,sfx:"hit_m",whiff:"whoosh_h",low:!0,kd:!0},JA:{id:"A",rank:1,anim:"f_air_a",s:5,a:8,r:0,dmg:30,hs:16,bs:10,kb:2.4,box:[.2,1.2,0,.9],gain:5,sfx:"hit_m",whiff:"whoosh_l",air:!0},JB:{id:"B",rank:2,anim:"f_air_b",s:8,a:7,r:0,dmg:48,hs:22,bs:12,kb:2.6,ky:-5,box:[0,1.1,-.1,.9],gain:8,sfx:"hit_h",whiff:"whoosh_h",air:!0,kd:!0},D:{id:"D",rank:2,anim:"f_grab",s:6,a:2,r:22,dmg:0,box:[.1,1,.3,1.7],gain:8,grab:!0,throwDmg:105,sfx:"grab",whiff:"whoosh_l"}},jn=(i,t,e,n,s,r)=>{let a=[];for(let o=0;o<i;o++)a.push({t:(r||14)+o*e,dmg:Math.round(t/i),fx:n[o%n.length],sfx:s[o%s.length],shake:.15+(o===i-1?.6:0)});return a},oe=[{id:"pak_rt",name:"Pak RT",title:"The Authority",arch:"Control / Zoner",color:"#c8a14b",accent:"#2f5d3a",stats:{power:3,speed:2,range:4,defense:3,tech:4},hp:1e3,walk:2,back:1.7,mod:{A:{dmg:1,s:0,reach:1},B:{dmg:1.05,s:2,reach:1.05}},unique:"Kendalikan ruang & tempo: surat, kursi, jam malam.",rage:"RAPAT DARURAT",voice:{pitch:.86,rate:1},lines:{intro:"Warga harus tertib!",atk:["Sesuai aturan!","Tertib!","Ini teguran!"],guard:"Prosedur!",ult:"SIDANG WARGA DIMULAI!",win:"Rapat ditutup. Saya yang menang.",lose:"Besok kita musyawarah..."},specials:[{id:"surat",name:"SURAT TEGURAN!",kind:"proj",anim:"f_throw",s:14,a:0,r:16,cd:50,spawns:[{f:14,ox:.7,oy:1.25,vx:8.5,vy:0,g:0,w:.5,h:.4,life:70,dmg:46,hs:18,bs:12,kb:3,sprite:"surat",sfx:"throw",silence:150}]},{id:"kursi",name:"RAPAT MENDADAK!",kind:"barrier",anim:"f_slam",s:12,a:0,r:16,cd:150,barrier:{f:14,ox:1.7,w:.7,h:.95,hp:2,life:260,sprite:"kursi"}},{id:"jam",name:"JAM MALAM!",kind:"zone",anim:"f_cast",s:16,a:0,r:16,cd:240,zone:{f:16,ox:2.3,w:3.2,life:170,effect:"slow",sprite:"jam",mag:.45,noJump:!0}}],ult:{name:"SIDANG WARGA",kind:"cine",anim:"f_cast",reach:7,s:30,r:44,cut:"#3a2f12",total:300,steps:jn(7,300,9,["stamp","surat"],["stamp","stamp","hit_h"],18),launch:{kb:6,ky:7},after:{silence:300,meterDrain:100}}},{id:"satpam",name:"Satpam",title:"The Gatekeeper",arch:"Defender / Counter",color:"#2c4f8a",accent:"#d94b3a",stats:{power:3,speed:3,range:3,defense:5,tech:3},hp:1050,walk:2.3,back:2.1,pgWin:11,mod:{A:{dmg:1,s:0,reach:1},B:{dmg:1.1,s:1,reach:1.05}},unique:"Perfect Guard lebih longgar & counter kuat. Pertahanan kokoh.",rage:"SIAGA SATU",voice:{pitch:.78,rate:1.05},lines:{intro:"Ada keperluan apa, Pak?!",atk:["Berhenti!","Dilarang masuk!","Tertib!"],guard:"Tidak lolos!",ult:"PEMERIKSAAN IDENTITAS!",win:"Aman terkendali. Siap!",lose:"Laporan... gagal jaga..."},specials:[{id:"peluit",name:"PELUIT DARURAT!",kind:"proj",anim:"f_shout",s:16,a:0,r:16,cd:70,spawns:[{f:16,ox:.8,oy:.95,vx:6.2,vy:0,g:0,w:.8,h:1.6,life:42,dmg:38,hs:16,bs:10,kb:5.2,sprite:"wave",sfx:"whistle",pierce:!0,erase:!0}]},{id:"portal",name:"PORTAL TURUN!",kind:"barrier",anim:"f_slam",s:12,a:0,r:16,cd:200,barrier:{f:14,ox:1.9,w:.45,h:1.55,hp:3,life:280,sprite:"portal",recoil:!0}},{id:"patroli",name:"PATROLI KILAT!",kind:"dash",anim:"f_dash_atk",s:8,a:14,r:16,cd:110,vx:9.5,box:[.2,1,.5,1.7],dmg:56,hs:20,bs:11,kb:4,sfx:"dash",sprite:"flash",blind:220}],ult:{name:"PEMERIKSAAN IDENTITAS",kind:"cine",anim:"f_grab",reach:2.4,s:28,r:46,cut:"#0f2448",total:290,steps:jn(6,290,12,["flash","stamp"],["hit_m","stamp","hit_h"],16),launch:{kb:8,ky:6},after:{marked:540}}},{id:"mak_ipeh",name:"Mak Ipeh",title:"The Resource Dealer",arch:"Trapper / Setup",color:"#e1749c",accent:"#f0b83a",stats:{power:2,speed:4,range:3,defense:2,tech:5},hp:1e3,walk:2.4,back:2.2,mod:{A:{dmg:1.15,s:0,reach:.95},B:{dmg:1.2,s:0,reach:.95}},unique:"Warung Inventory: 3 barang, masing-masing cooldown sendiri.",rage:"WARUNG CHAOS",voice:{pitch:1.32,rate:1.25},lines:{intro:"Utang dulu, berantem belakangan!",atk:["Beli dong!","Cepat cepat!","Hih!"],guard:"Eits!",ult:"WARUNG TUTUP!!",win:"Hadiahnya buat warung!",lose:"Rugi bandar..."},specials:[{id:"sachet",name:"LEMPAR SACHET!",kind:"proj",anim:"f_throw",s:12,a:0,r:18,cd:85,spawns:[14,20,26].map((i,t)=>({f:i,ox:.6,oy:1.15+t*.12,vx:7-t*.3,vy:1.6+t*.5,g:6,w:.35,h:.35,life:60,dmg:20,hs:12,bs:8,kb:1.5,sprite:"sachet",sfx:"throw",stealMeter:7}))},{id:"utang",name:"UTANG DULU!",kind:"zone",anim:"f_throw",s:12,a:0,r:14,cd:180,zone:{f:12,ox:2.4,w:1,life:480,effect:"trap",sprite:"utang",dmg:40,stun:55,once:!0,steal:28}},{id:"rak",name:"RAK WARUNG!",kind:"barrier",anim:"f_slam",s:14,a:0,r:18,cd:210,barrier:{f:16,ox:1.9,w:.95,h:1.55,hp:3,life:210,sprite:"rak",spawnHit:{dmg:50,hs:26,kb:3,w:1.2,launch:!0,ky:5}}}],ult:{name:"WARUNG TUTUP",kind:"rain",anim:"f_pose_up",s:36,r:34,cut:"#5a1f38",count:20,spread:4.2,gap:4,dmg:16,fall:22,item:"barang",hs:18,stealMeter:5}},{id:"bang_bogar",name:"Bang Bogar",title:"The Intimidator",arch:"Heavy / Grappler",color:"#4a5568",accent:"#f4c95d",stats:{power:5,speed:1,range:2,defense:3,tech:2},hp:1150,walk:1.9,back:1.6,mod:{A:{dmg:1.2,s:2,reach:1.1},B:{dmg:1.35,s:3,reach:1.1}},unique:"Damage besar & super-armor, tapi mudah dibaca.",rage:"SOK JAGO",voice:{pitch:.62,rate:.92},lines:{intro:"Maju sini kalau berani!",atk:["HEAAH!","Rasain!","Sini lu!"],guard:"Ah! Santai!",ult:"PENGUASA GANG!",win:"Gang ini punya gue!",lose:"Gue... cuma ngantuk..."},specials:[{id:"preman",name:"GAYA PREMAN!",kind:"melee",anim:"f_heavy",s:16,a:4,r:24,cd:80,box:[.3,1.8,.8,1.9],dmg:92,hs:26,bs:16,kb:6.5,armor:[4,16],sfx:"hit_h"},{id:"maju",name:"MAJU SINI!",kind:"dash",anim:"f_dash_atk",s:10,a:18,r:26,cd:140,vx:7.5,box:[.2,1.3,.3,1.9],dmg:76,hs:26,bs:14,kb:5,kd:!0,sfx:"dash",sprite:"dust"},{id:"tatapan",name:"TATAPAN BOGAR!",kind:"taunt",anim:"f_flex",s:10,a:0,r:24,cd:300,range:5,push:1.2,debuff:170,meter:15}],ult:{name:"PENGUASA GANG",kind:"cine",anim:"f_flex",reach:2.4,s:34,r:50,cut:"#242a33",total:330,steps:jn(5,330,14,["boom","stamp"],["hit_h","hit_h","boom"],20),launch:{kb:9,ky:6},after:{self:{rage:!0}}}},{id:"kang_cukur",name:"Kang Cukur",title:"The Precision Fighter",arch:"Technical / Rushdown",color:"#c9302c",accent:"#2b2f3a",stats:{power:2,speed:5,range:1,defense:2,tech:5},hp:1e3,walk:3.2,back:2.8,mod:{A:{dmg:1.05,s:-1,reach:.95},B:{dmg:1.05,s:-1,reach:.95}},unique:"Style Switch: Rapih (cepat) \xB7 Cepak (jarak dekat) \xB7 Gondrong (jangkauan).",rage:"BARBER PROFESIONAL",voice:{pitch:1.02,rate:1.1},lines:{intro:"Tenang, Bang. Cuma dirapihin.",atk:["Cekrek!","Sret sret!","Tipis aja!"],guard:"Santai!",ult:"POTONG CEPAT!",win:"Rambut rapi, hati tenang.",lose:"Gunting... tumpul..."},styles:[{name:"RAPIH",a:{dmg:.95,s:-1,reach:1},b:{dmg:.95,s:-2,reach:1},color:"#4fc3f7"},{name:"CEPAK",a:{dmg:1.3,s:1,reach:.8},b:{dmg:1.25,s:0,reach:.8},color:"#ef5350"},{name:"GONDRONG",a:{dmg:1,s:2,reach:1.4},b:{dmg:1.05,s:2,reach:1.4},color:"#ab47bc"}],specials:[{id:"tipis",name:"CUKUR TIPIS!",kind:"melee",anim:"f_scissor",s:7,a:18,r:18,cd:70,box:[.2,1.35,.7,1.8],dmg:22,hs:14,bs:8,kb:.8,rehit:[0,6,12],sfx:"slash",sprite:"slash",cdAdd:50},{id:"semprot",name:"SEMPROT AIR!",kind:"proj",anim:"f_cast",s:12,a:0,r:18,cd:100,spawns:[12,15,18,21,24].map((i,t)=>({f:i,ox:.8,oy:1.1+t%2*.1,vx:9,vy:0,g:0,w:.5,h:.35,life:36,dmg:12,hs:9,bs:6,kb:1.2,sprite:"air",sfx:t===0?"spray":null,wet:200}))},{id:"model",name:"MODEL BARU!",kind:"style",anim:"f_flex",s:8,a:0,r:12,cd:0,meter:10}],ult:{name:"POTONG CEPAT",kind:"cine",anim:"f_scissor",reach:2,s:24,r:42,cut:"#4a1210",total:270,steps:jn(10,270,5,["slash","slash","hair"],["slash","slash","hit_l"],14),launch:{kb:5,ky:8},after:{debuff:480}}},{id:"anak_kos",name:"Anak Kos",title:"The Improviser",arch:"Adaptive / Combo",color:"#6c7a89",accent:"#f2a33a",stats:{power:3,speed:3,range:3,defense:2,tech:4},hp:1e3,walk:2.8,back:2.4,mod:{A:{dmg:1.2,s:0,reach:1.05},B:{dmg:1.25,s:0,reach:1.05}},unique:"Tanggal Tua: mode nekat (serang & lari naik, tahan banting turun).",rage:"TANGGAL TUA",voice:{pitch:1,rate:.88},lines:{intro:"Ntar ya... lagi nunggu kiriman.",atk:["Yaelah...","Hup!","Nekat nih!"],guard:"Ogah ah!",ult:"KIRIMAN BELUM DATANG!",win:"Hadiahnya buat bayar kos...",lose:"Tanggal tua sih..."},specials:[{id:"indomie",name:"INDOMIE EXPRESS!",kind:"proj",anim:"f_throw",s:12,a:0,r:16,cd:45,spawns:[{f:13,ox:.6,oy:1.4,vx:6.5,vy:3.8,g:10,w:.5,h:.4,life:80,dmg:40,hs:17,bs:10,kb:2.4,sprite:"indomie",sfx:"throw",heal:35}]},{id:"tanggal",name:"TANGGAL TUA!",kind:"buff",anim:"f_pose_up",s:10,a:0,r:14,cd:900,mode:"tanggal_tua",dur:480,mods:{dmg:1.3,speed:1.25,taken:1.25}},{id:"kipas",name:"KIPAS ANGIN KOS!",kind:"zone",anim:"f_cast",s:14,a:0,r:16,cd:200,zone:{f:14,ox:2,w:3.8,life:130,effect:"wind",sprite:"kipas",mag:3.2,dmgTick:3}}],ult:{name:"KIRIMAN BELUM DATANG",kind:"rain",anim:"f_pose_up",s:34,r:34,cut:"#2a3340",count:18,spread:3.2,gap:4,dmg:17,fall:24,item:"kiriman",hs:18,noJump:150}},{id:"wibu_akut",name:"Wibu Akut",title:"The Reality Bender",arch:"Trickster / Mix-up",color:"#d63a8c",accent:"#6a4cc4",stats:{power:3,speed:4,range:4,defense:1,tech:5},hp:950,walk:2.9,back:2.5,mod:{A:{dmg:1,s:0,reach:1.05},B:{dmg:.95,s:0,reach:1.1}},unique:"Nani?! teleport, gelombang energi, mode anime.",rage:"ANIME AWAKENING",voice:{pitch:1.18,rate:1.15},lines:{intro:"Ini plot twist, Bang!",atk:["Nani?!","Hiyaaa!","Ore wa!"],guard:"Sugoi!",ult:"POWER OF FRIENDSHIP!!",win:"Protagonis selalu menang!",lose:"Ini... bukan canon..."},specials:[{id:"nani",name:"NANI?!",kind:"teleport",anim:"f_flex",s:10,a:0,r:14,cd:100,behind:!0,invuln:14},{id:"pose",name:"POSE ANIME!",kind:"proj",anim:"f_anime",s:20,a:0,r:16,cd:120,spawns:[{f:22,ox:.9,oy:1.1,vx:7.5,vy:0,g:0,w:1.2,h:1.4,life:60,dmg:72,hs:24,bs:14,kb:5,sprite:"energi",sfx:"energy",chip:.35}]},{id:"opening",name:"OPENING POWER!",kind:"fxzone",anim:"f_cast",s:12,a:0,r:20,cd:240,dur:160,meter:10,confuse:200}],ult:{name:"POWER OF FRIENDSHIP",kind:"beam",anim:"f_anime",s:44,a:42,r:40,cut:"#3b1f6e",box:[.5,13,.1,2.1],tick:5,dmg:28,hs:16,kb:2,finish:70,finishConfuse:240}},{id:"purnomo",name:"Purnomo",title:"The Lizard Master",arch:"Stance / Counter",color:"#6aa84f",accent:"#e8e6e3",stats:{power:3,speed:3,range:4,defense:4,tech:5},hp:900,walk:2,back:1.9,mod:{A:{dmg:1,s:0,reach:1},B:{dmg:1.05,s:1,reach:1.1}},unique:"Lizard Stance: mode merayap rendah dengan serangan lain. Tidur Ayam = counter.",rage:"KADAL SAKTI",voice:{pitch:.9,rate:.78},lines:{intro:"Pelan-pelan... kadal juga sampai.",atk:["Hmm.","Cep!","Sret."],guard:"Nah.",ult:"SILAT KADAL SAKTI!",win:"Anak muda... sabar ya.",lose:"Kadalnya... kabur..."},crawl:{walk:1.5,A:{anim:"f_crawl_atk",s:6,a:4,r:12,dmg:34,hs:16,bs:9,kb:2.2,box:[.3,1.9,0,.9],low:!0},B:{anim:"f_c_sweep",s:10,a:5,r:20,dmg:56,hs:24,bs:12,kb:3.8,box:[.3,2.3,0,.55],low:!0,kd:!0}},specials:[{id:"lidah",name:"LIDAH KADAL!",kind:"melee",anim:"f_c_jab",s:14,a:4,r:22,cd:60,box:[.4,3.5,1,1.5],dmg:54,hs:20,bs:12,kb:1.2,sfx:"tongue",sprite:"tongue",pull:2.4},{id:"kadal",name:"JURUS KADAL!",kind:"stance",anim:"f_flex",s:8,a:0,r:10,cd:0},{id:"tidur",name:"TIDUR AYAM...",kind:"counter",anim:"f_sleep",s:4,a:52,r:26,cd:150,counter:{dmg:84,hs:30,kb:5,kd:!0,anim:"f_scissor"}}],ult:{name:"SILAT KADAL SAKTI",kind:"cine",anim:"f_crawl_atk",reach:2.7,s:26,r:46,cut:"#1f3a14",total:280,steps:jn(9,280,8,["slash","tongue","dust"],["hit_m","slash","hit_l"],14),launch:{kb:5,ky:8},after:{self:{stance:"crawl",meter:25}}}},{id:"kang_bengkel",name:"Kang Bengkel",title:"The Engineer",arch:"Gadget / Setup",color:"#2e6fb0",accent:"#f2a33a",stats:{power:4,speed:2,range:3,defense:3,tech:4},hp:1e3,walk:2.4,back:2.1,mod:{A:{dmg:1.05,s:0,reach:1},B:{dmg:1.1,s:1,reach:1.05}},unique:"Gadget Assembly: oli, asap & mesin menguasai lantai.",rage:"OVERHAUL",voice:{pitch:.96,rate:1},lines:{intro:"Brebet dikit, Bang. Tinggal diservis.",atk:["Kencengin!","Klik!","Sini diservis!"],guard:"Aman!",ult:"TURUN MESIN!",win:"Beres. Tinggal bayar.",lose:"Businya mati..."},specials:[{id:"kunci",name:"KUNCI INGGRIS!",kind:"melee",anim:"f_wrench",s:13,a:4,r:20,cd:30,box:[.3,1.95,.5,1.95],dmg:74,hs:22,bs:14,kb:4.5,sfx:"clang",guardBreak:!0},{id:"oli",name:"OLI TUMPAH!",kind:"zone",anim:"f_throw",s:12,a:0,r:14,cd:220,zone:{f:14,ox:2,w:2.7,life:220,effect:"slick",sprite:"oli",dmg:30}},{id:"brebet",name:"MESIN BREBET!",kind:"zone",anim:"f_slam",s:14,a:0,r:18,cd:280,zone:{f:16,ox:1.5,w:2.4,life:250,effect:"smoke",sprite:"mesin_kecil",dmgTick:4,tickEvery:10,noGuard:!0}}],ult:{name:"TURUN MESIN",kind:"machine",anim:"f_slam",s:34,r:28,cut:"#12304f",spawn:{ox:-2.2,oy:0,vx:6.5,w:2.2,h:1.7,life:160,dmg:22,hs:14,bs:10,kb:1.5,sprite:"mesin",every:6,noGuard:50}}},{id:"emak_marpuah",name:"Emak Marpuah",title:"The Final Authority",arch:"All-Rounder / Pressure",color:"#2aa198",accent:"#f08bb4",stats:{power:3,speed:3,range:3,defense:3,tech:3},hp:1e3,walk:2.5,back:2.2,mod:{A:{dmg:.95,s:0,reach:1},B:{dmg:1,s:0,reach:1}},unique:"Serba bisa: sandal melengkung, wajan penangkis-pantul, teriakan sonic.",rage:"EMAK MENGAMUK",voice:{pitch:1.12,rate:1.1},lines:{intro:"Siapa yang berani lawan emak?!",atk:["RASAKAN!","Nih sendal!","Dasar anak zaman now!"],guard:"Heh! Gak mempan!",ult:"INI JURUS TURUN-TEMURUN!",win:"Makanya jangan macam-macam sama emak!",lose:"Emak... cuma capek..."},specials:[{id:"sendal",name:"LEMPAR SENDAL!",kind:"proj",anim:"f_throw",s:12,a:0,r:16,cd:40,spawns:[{f:13,ox:.6,oy:1.4,vx:8,vy:2.8,g:8.5,w:.45,h:.35,life:70,dmg:46,hs:18,bs:11,kb:2.4,sprite:"sendal",sfx:"throw",spin:!0}]},{id:"wajan",name:"PERTAHANAN WAJAN!",kind:"counter",anim:"f_counter",s:3,a:30,r:22,cd:120,reflect:!0,counter:{dmg:56,hs:24,kb:5,kd:!1,anim:"f_heavy"}},{id:"sonic",name:"TERIAKAN SONIC!",kind:"proj",anim:"f_shout",s:16,a:0,r:18,cd:90,spawns:[{f:17,ox:.8,oy:1,vx:5.6,vy:0,g:0,w:1,h:1.9,life:46,dmg:32,hs:17,bs:12,kb:7,sprite:"sonic",sfx:"scream",pierce:!0,wallBonus:45}]}],ult:{name:"MARPUAH MODE",kind:"cine",anim:"f_shout",reach:4.2,s:30,r:46,cut:"#0f4a45",total:290,steps:jn(8,290,9,["sendal","stamp","sonic","boom"],["hit_m","clang","scream","hit_h"],16),launch:{kb:7,ky:7},after:{self:{heal:140}}}}],Ve=Object.fromEntries(oe.map(i=>[i.id,i])),Te={"pak_rt|bang_bogar":["Bogar! Ketertiban kompleks bukan mainan!","Ah, Pak RT bisanya ngatur doang!"],"satpam|anak_kos":["Tamu nginep lewat jam malam! Lagi!","Pak, itu temen, bukan tamu..."],"mak_ipeh|anak_kos":["Utang mie kemarin belum lunas!","Tanggal tua, Mak. Sabar ya!"],"kang_cukur|wibu_akut":["Model rambut kamu itu... dosa!","Gaya anime! Kamu nggak ngerti seni!"],"purnomo|bang_bogar":["Anak muda, silat itu bukan urusan otot.","Kakek jangan sok! Sini!"],"emak_marpuah|pak_rt":["Pak RT! Selokan depan rumah mampet!","Bu... itu urusan Dinas..."],"emak_marpuah|bang_bogar":["Bogar! Motor kamu ngalangin jemuran emak!","Ampun, Mak..."],"emak_marpuah|satpam":["Pak Satpam! Sendal emak ilang!","Siap, Bu! Eh... lawan?!"],"kang_bengkel|anak_kos":["Motor kamu belum dibayar servisnya!","Bang, bulan depan, janji."],"mak_ipeh|pak_rt":["Pak RT, iuran warung belum dibayar!","Hari ini saya lagi dinas!"],"satpam|bang_bogar":["Bang, parkir sembarangan lagi?","Satpam bawel!"],"wibu_akut|anak_kos":["Kamu karakter NPC kos-kosan!","Dibayar berapa sih jadi MC?"]},ss={premise:"Turnamen Warga menjelang ulang tahun kompleks. Piala Warga Teladan jadi rebutan!",reason:{pak_rt:"Pak RT ingin mempertahankan wibawa.",satpam:"Satpam ingin membuktikan kedisiplinannya.",bang_bogar:"Bang Bogar merasa dirinya penguasa gang.",mak_ipeh:"Mak Ipeh mengincar hadiah utama.",anak_kos:"Anak Kos ingin hadiah uang tunai.",emak_marpuah:"Emak Marpuah memastikan tidak ada yang macam-macam.",kang_cukur:"Kang Cukur mau membuktikan gaya rambut terbaik.",wibu_akut:"Wibu Akut yakin ini episode finalnya.",purnomo:"Purnomo ingin silat tua dihormati lagi.",kang_bengkel:"Kang Bengkel butuh dana buka cabang."},ending:"Piala Warga Teladan diangkat. Kompleks tetap rukun... sampai tahun depan."},Yr={surat:"Bisukan jurus lawan 2,5 dtk",kursi:"Penghalang pemblokir proyektil",jam:"Lambat + tak bisa lompat",peluit:"Menghapus proyektil lawan",portal:"Lawan yang memukulnya mental",patroli:"Lawan silau: jangkauan -30%",sachet:"Curi Rage Meter lawan",utang:"Kunci + curi 28 meter",rak:"Menimpa & melempar lawan",preman:"Super-armor",maju:"Tabrak & banting",tatapan:"Lawan ciut: damage -35%, lambat",tipis:"Cooldown jurus lawan bertambah",semprot:"Lawan basah: meter terkunci & lambat",model:"Ganti gaya (+10 meter)",indomie:"Pulihkan HP saat kena",tanggal:"Mode nekat",kipas:"Menerbangkan balik proyektil + dorong",nani:"Teleport ke belakang",pose:"Tembus guard (chip 35%)",opening:"Kontrol arah lawan terbalik",lidah:"Menarik lawan mendekat",kadal:"Ganti stance merayap",tidur:"Counter",kunci:"Menembus guard",oli:"Lawan terpeleset",brebet:"Asap: lawan tak bisa menjaga",sendal:"Mengenai pergi & pulang",wajan:"Tangkis & pantulkan",sonic:"Hajar ke tembok: +45 damage",kelereng:"Jebakan: lawan yang BERGERAK terjungkal",telur:"Stun lama",slide:"Slide jauh, lawan terpental",sapu:"Sapu bersih penghalang, zona & proyektil",uang:"Tiap hit potong cooldown Emak",sarung:"Lawan terlilit (kunci 0,5 dtk)",perut:"Mendarat: gelombang kejut area",ayam:"Serbuan ayam dari atas"},bl=[{id:"versus",name:"VERSUS",sub:"Lawan AI / teman satu layar"},{id:"story",name:"STORY",sub:"Konflik Komplek"},{id:"survival",name:"SURVIVAL",sub:"Menang beruntun"},{id:"training",name:"LATIHAN",sub:"Asah gerak & kombo"},{id:"tournament",name:"TURNAMEN",sub:"Bracket warga"}];oe.push({id:"bocil",name:"Bocil Komplek",title:"The Little Menace",arch:"Rushdown / Trapper",color:"#4a90d9",accent:"#e05759",stats:{power:2,speed:5,range:3,defense:1,tech:3},hp:950,walk:3.6,back:3.2,mod:{A:{dmg:1.15,s:-1,reach:1.35},B:{dmg:1.2,s:-1,reach:1.35}},unique:"Cepat & menyebalkan: kelereng, ketapel telur, slide kick, dan bantuan Emak.",rage:"TANTRUM",voice:{pitch:1.55,rate:1.25},idleClip:"f_stance_bocil",introClip:"f_intro_bocil",winClip:"f_win_bocil",lines:{intro:"Aku paling jago di kompleks!",atk:["Hehehe!","Cupu!","Kena deh!"],guard:"Eh eh eh!",ult:"EMAAAAK!!",win:"Wleee! Aku menang!",lose:"Huhuhu... aku panggil Emak..."},specials:[{id:"kelereng",name:"SERBUAN KELERENG!",kind:"zone",anim:"f_marbles",s:12,a:0,r:16,cd:170,zone:{f:14,ox:3,w:3.4,life:300,effect:"marbles",sprite:"kelereng",dmg:42}},{id:"telur",name:"KETAPEL TELUR!",kind:"proj",anim:"f_sling",s:16,a:0,r:16,cd:70,spawns:[{f:17,ox:1.5,oy:1.55,vx:8.5,vy:1.4,g:2.2,w:.5,h:.5,life:70,dmg:30,hs:40,bs:10,kb:.6,sprite:"telur",sfx:"sling",fx:"splat",hitSfx:"splat"}]},{id:"slide",name:"TENDANGAN BOCIL!",kind:"dash",anim:"f_slide_kick",s:8,a:16,r:22,cd:95,vx:10.5,box:[.4,2.9,0,1.3],dmg:50,hs:22,bs:12,kb:5.5,launch:!0,ky:3.6,sfx:"dash",sprite:"dust",trail:"slide_trail"}],ult:{name:"EMAK IS COMING!",kind:"cine",anim:"f_call",assist:"emak",reach:14,s:40,r:40,cut:"#1b3f7a",total:270,steps:jn(9,270,8,["broom","stamp"],["broom","hit_m","broom"],26),launch:{kb:6,ky:6},after:{self:{meter:35}}}},{id:"emak",name:"Emak",title:"The Neighborhood Commander",arch:"Zoner / Controller",color:"#d9578a",accent:"#f4c95d",stats:{power:3,speed:2,range:5,defense:3,tech:4},hp:1e3,walk:2.3,back:2,mod:{A:{dmg:.95,s:1,reach:1.15},B:{dmg:1,s:2,reach:1.25}},unique:"Kuasai jarak & area: sandal bumerang, sapu, uang arisan, dan gibah beruntun.",rage:"EMAK MURKA",voice:{pitch:1.2,rate:1.2},idleClip:"f_stance_emak",introClip:"f_intro_emak",winClip:"f_win_emak",lines:{intro:"EH, KAMU TAHU GAK?!",atk:["Astaga!","Dasar kamu!","Sini sini!"],guard:"Ih apaan sih!",ult:"KATANYA DIA...!",win:"Makanya dengerin Emak!",lose:"Emak... pegel..."},specials:[{id:"sandal",name:"BUMERANG SANDAL!",kind:"proj",anim:"f_throw",s:12,a:0,r:16,cd:65,spawns:[{f:13,ox:.7,oy:1.4,vx:9,vy:0,g:0,w:.55,h:.4,life:110,boom:34,dmg:36,hs:16,bs:10,kb:2,sprite:"sandal_emak",sfx:"throw",pierce:!0}]},{id:"sapu",name:"RODOKAN SAPU!",kind:"melee",anim:"f_broom_thrust",s:13,a:4,r:30,cd:45,box:[.3,2.7,.4,1.7],dmg:60,hs:22,bs:14,kb:7,sfx:"broom",swing:"sapu",sweep:!0},{id:"uang",name:"UANG ARISAN!",kind:"rain",anim:"f_money",s:14,a:0,r:22,cd:230,count:10,spread:2.4,gap:5,dmg:11,fall:18,item:"uang",hs:12,cdRefund:22}],ult:{name:"JURUS GIBAH",kind:"proj",anim:"f_gossip",s:26,a:52,r:30,cut:"#7a1f4e",spawns:Array.from({length:11},(i,t)=>({f:30+t*4,ox:.9,oy:1+t%3*.35,vx:7.6,vy:0,g:0,w:1,h:.55,life:60,dmg:20,hs:18,bs:8,kb:1.3,sprite:"gibah"+t%5,sfx:t%2?null:"gossip",fx:"tampar",meterDrain:9}))}},{id:"bapak",name:"Bapak",title:"The Relaxed Heavyweight",arch:"Heavy / Summoner",color:"#3d5a80",accent:"#c9a05a",stats:{power:5,speed:1,range:3,defense:4,tech:3},hp:1100,walk:1.8,back:1.6,mod:{A:{dmg:1.15,s:2,reach:1.05},B:{dmg:1.3,s:3,reach:1.05}},unique:"Santai tapi berat: sarung, tumbukan perut, ayam peliharaan & touring motor.",rage:"BAPAK SERIUS",voice:{pitch:.72,rate:.85},idleClip:"f_stance_bapak",introClip:"f_intro_bapak",winClip:"f_win_bapak",lines:{intro:"Lha, terus sekarang disuruh berantem?",atk:["Hmm.","Santai...","Ya sudah."],guard:"Waduh.",ult:"AYO TOURING!",win:"Ya... begitulah.",lose:"Bapak ngantuk..."},specials:[{id:"sarung",name:"TAMPARAN SARUNG!",kind:"melee",anim:"f_whip",s:14,a:4,r:22,cd:40,box:[.3,3,.5,1.9],dmg:56,hs:20,bs:12,kb:1.2,sfx:"whip",swing:"sarung",lock:30},{id:"perut",name:"TUMBUKAN PERUT!",kind:"dash",anim:"f_belly",s:14,a:24,r:26,cd:130,vx:7.5,hop:6,box:[.1,1.7,-.3,2],dmg:80,hs:28,bs:15,kb:6.5,kd:!0,sfx:"belly",sprite:"dust",shockDmg:46,shockR:2.5},{id:"ayam",name:"PAKAN AYAM!",kind:"proj",sow:!0,anim:"f_sow",s:14,a:0,r:22,cd:250,spawns:[[20,1.1],[26,2.1],[32,1.6],[38,2.6],[44,.9]].map(([i,t],e)=>({f:i,atOpp:!0,ox:t,oy:3.4+e%2*.5,vx:5.2,vy:-7,g:0,floor:.42,w:.8,h:.7,life:70,dmg:26,hs:15,bs:8,kb:1.8,sprite:"ayam",sfx:e===0?"chicken":null,fx:"bulu"}))}],ult:{name:"TOURING BAPAK",kind:"ride",anim:"f_ride",s:26,r:40,cut:"#233a57",spawn:{vx:10.5,w:2.1,h:1.3,life:110,dmg:80,hs:18,bs:10,kb:3.2,every:7,kdEvery:2,sprite:"motor"},after:{self:{heal:90,meter:20}}}});Object.assign(Te,{"bocil|emak":["Emak! Itu orangnya yang ganggu aku!","HAH?! SINI KAMU!"],"bocil|bapak":["Pak! Belikan jajan dulu!","Lah, duitnya habis buat bensin."],"emak|bapak":["Bapak! Dari tadi cuma duduk saja!","Lha, terus sekarang disuruh berantem?"],"bapak|bocil":["Main yang benar, jangan nangis.","Aku panggil Emak nanti!"],"emak|bocil":["Kamu lagi?! Jajan mulu!","Emak jangan marah-marah dong..."]});Object.assign(ss.reason,{bocil:"Bocil ingin jadi yang paling jago di kompleks.",emak:"Emak mau memastikan lomba berjalan tertib.",bapak:"Bapak cuma ikut karena diajak... dan ada hadiahnya."});Ve=Object.fromEntries(oe.map(i=>[i.id,i]));var De=1/60,$t=(i,t,e)=>i<t?t:i>e?e:i;function Us(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Ne=()=>({l:0,r:0,u:0,d:0,A:0,B:0,C:0,D:0,G:0,U:0}),Ml=["A","B","C","D","U"],Sl=["silence","stealMeter","blind","marked","noGuard","noJump","confuse","wet","cdAdd","cdRefund","heal","pull","lock","wallBonus","meterDrain","erase","guardBreak","chip"],$r={silence:["BISU!","#ce93d8"],noGuard:["GUARD RUSAK!","#ef5350"],blind:["SILAU!","#fff176"],marked:["DITANDAI!","#ff8a65"],confuse:["BINGUNG!","#f48fb1"],wet:["BASAH!","#81d4fa"],noJump:["KAKI BERAT!","#aed581"]},Kr=new Set(["idle","walk","crouch","guard","jump","land"]),Ls=class{constructor(t,e,n){this.def=t,this.side=e,this.m=n,this.id=t.id,this.size=t.size||1,this.maxHp=t.hp,this.hp=t.hp,this.meter=0,this.wins=0,this.in=Ne(),this.prev=Ne(),this.buf={A:0,B:0,C:0,D:0,U:0},this.stats={dmg:0,hits:0,maxCombo:0,blocks:0,specials:0},this.reset(e?2.6:-2.6,e?-1:1)}reset(t,e,n){this.x=t,this.px=t,this.y=0,this.vx=0,this.vy=0,this.face=e,this.state="idle",this.stf=0,this.stun=0,this.stunMax=1,this.hidden=!1,this.silence=0,this.noGuard=0,this.blind=0,this.marked=0,this.confuse=0,this.wet=0,this.noJump=0,this.move=null,this.mf=0,this.hitSet=null,this.cancelUntil=-1,this.connected=!1,this.chainA=0,this.chainT=0,this.cd=[0,0,0],this.cdMax=[1,1,1],this.invuln=0,this.armor=!1,this.crouch=!1,this.airUsed=!1,this.comboTaken=0,this.comboDmg=0,this.debuff=0,this.slowF=0,this.slickT=0,this.fxF=0,this.guardF=99,this.counterOn=!1,this.pending=[],this.anim={name:"f_stance",t:0,loop:!0},this.walkV=0,this.kdF=0,this.lastMoveName="",this.st={style:0,mode:null,modeF:0,stance:"stand",rage:!1,rageF:0,rageUsed:!1},n||(this.hp=this.maxHp),this.lastHitBy=null,this.stateOut=null}get facingFwd(){return this.face}get hurt(){let t=xt.bodyW*this.size*(this.st.stance==="crawl"?1.25:1),n=(this.st.stance==="crawl"?.85:this.crouch?xt.crouchH:xt.bodyH)*this.size;return{x0:this.x-t/2,x1:this.x+t/2,y0:this.y,y1:this.y+n}}get airborne(){return this.y>.001}get dmgMul(){return(this.st.mode==="tanggal_tua"?1.3:1)*(this.st.rage?1.15:1)*(this.debuff>0?.65:1)}get takenMul(){return(this.st.mode==="tanggal_tua"?1.25:1)*(this.marked>0?1.25:1)}get speedMul(){return(this.st.mode==="tanggal_tua"?1.25:1)*(this.st.rage?1.08:1)*(this.slowF>0?this.slowMag:1)*(this.debuff>0?.85:1)*(this.wet>0?.85:1)}fwd(){return this.in.F?1:this.face>0?this.in.r:this.in.l}back(){return this.face>0?this.in.l:this.in.r}setInput(t){if(this.prev=this.in,this.in=Object.assign(Ne(),t||{}),this.confuse>0){let e=this.in.l;this.in.l=this.in.r,this.in.r=e}for(let e of Ml)this.in[e]&&!this.prev[e]&&(this.buf[e]=xt.bufferFrames)}decBuf(){for(let t of Ml)this.buf[t]>0&&this.buf[t]--}},rs=class{constructor(t){this.o=t,this.rng=Us(t.seed||1234),this.tick=0,this.events=[];let e=Object.assign({},Ve[t.p1]),n=Object.assign({},Ve[t.p2]);e.size=t.size&&t.size[t.p1]||e.size||1,n.size=t.size&&t.size[t.p2]||n.size||1,this.f=[new Ls(e,0,this),new Ls(n,1,this)],t.hp&&(t.hp[0]!=null&&(this.f[0].hp=t.hp[0]),t.hp[1]!=null&&(this.f[1].hp=t.hp[1])),this.training=!!t.training,this.roundsToWin=t.rounds||xt.roundsToWin,this.round=1,this.phase="intro",this.phaseF=0,this.time=xt.roundTime,this.timeF=0,this.hitstop=0,this.freeze=0,this.slow=!1,this.proj=[],this.barriers=[],this.zones=[],this.fx=[],this.rain=[],this.winner=-1,this.roundWinner=-2,this.shakeAmt=0,this.keepHp=!!t.hp,this.log=[],this.emit("intro",{round:this.round})}emit(t,e){return e=e||{},e.type=t,this.events.push(e),e}drain(){let t=this.events;return this.events=[],t}rand(){return this.rng()}opp(t){return this.f[1-t.side]}step(t){this.tick++;for(let e=0;e<2;e++)this.f[e].setInput(t[e]);if(this.freeze>0){this.freeze--;return}if(this.hitstop>0){this.hitstop--;return}if(this.phaseF++,this.phase==="intro"){for(let e of this.f)e.anim={name:e.def.introClip||"f_intro",t:$t(this.phaseF/90,0,1),loop:!1};if(this.phaseF===70&&this.emit("voice",{who:0,kind:"intro"}),this.phaseF===100&&this.emit("voice",{who:1,kind:"intro"}),this.phaseF>=150){this.phase="fight",this.phaseF=0;for(let e of this.f)e.state="idle";this.emit("fight")}return}if((this.phase==="fight"||this.phase==="ko")&&this.fightStep(),this.phase==="ko")this.phaseF>110&&this.endRound();else if(this.phase==="roundEnd"){for(let e of this.f)this.updateAnim(e);this.phaseF>170&&this.nextRound()}else if(this.phase==="matchEnd")for(let e of this.f)this.updateAnim(e)}fightStep(){let[t,e]=this.f;for(let n of this.f)this.timers(n);for(let n of this.f)this.think(n);this.updateZones(),this.updateProj(),this.updateRain();for(let n of this.f)this.updateMoveHits(n);for(let n of this.f)this.physics(n);this.pushApart(t,e);for(let n of this.f)n.px=n.x,n.decBuf(),this.updateAnim(n);for(let n of this.f)this.checkRage(n);this.phase==="fight"&&(this.training?this.trainingTick():(this.timeF++,this.timeF>=60&&(this.timeF=0,this.time--,this.time<=0&&(this.time=0,this.timeOut()))),(t.hp<=0||e.hp<=0)&&this.koRound())}timers(t){for(let e=0;e<3;e++)t.cd[e]>0&&t.cd[e]--;t.invuln>0&&t.invuln--,t.debuff>0&&t.debuff--,t.fxF>0&&t.fxF--,t.slowF>0&&t.slowF--,t.guardF<99&&t.guardF++;for(let e of["silence","noGuard","blind","marked","confuse","wet","noJump"])t[e]>0&&t[e]--;t.st.modeF>0&&(t.st.modeF--,t.st.modeF===0&&(t.st.mode=null,this.emit("banner",{who:t.side,text:"MODE SELESAI",color:"#bbb"}))),t.st.rage&&(t.st.rageF--,t.st.rageF<=0&&(t.st.rage=!1)),t.chainT>0&&(t.chainT--,t.chainT===0&&(t.chainA=0)),t.stf++,t.meter>xt.meterMax&&(t.meter=xt.meterMax),this.training&&(t.meter=Math.max(t.meter,100))}checkRage(t){t.st.rageUsed||t.hp<=0||this.phase!=="fight"||t.hp<=t.maxHp*xt.rageHpRatio&&(t.st.rageUsed=!0,t.st.rage=!0,t.st.rageF=xt.rageDur,t.meter=Math.min(xt.meterMax,t.meter+35),this.emit("rage",{who:t.side,text:t.def.rage}),this.emit("sfx",{name:"rage"}))}trainingTick(){for(let t of this.f)t.hp<t.maxHp&&t.state==="idle"&&t.stf>90&&(t.hp=Math.min(t.maxHp,t.hp+20)),t.state==="ko"&&(t.hp=t.maxHp,t.reset(t.x,t.face,!1))}think(t){let e=this.opp(t),n=t.in,s=t.state;switch(t.pending.length&&(t.pending=t.pending.filter(r=>--r.t<=0?(r.fn(),!1):!0)),s){case"idle":case"walk":case"crouch":case"guard":case"land":this.groundThink(t,e);break;case"jump":this.airThink(t,e);break;case"atk":this.tickAtk(t,e);break;case"hit":case"block":--t.stun<=0&&(t.stun=0,this.toIdle(t),t.comboTaken=0,t.comboDmg=0);break;case"launched":case"thrown":break;case"down":--t.kdF<=0&&(t.state="getup",t.stf=0,t.kdF=24,t.invuln=Math.max(t.invuln,26));break;case"getup":--t.kdF<=0&&(this.toIdle(t),t.comboTaken=0,t.comboDmg=0);break;case"cine":this.tickCine(t,e);break;case"locked":--t.stun<=0&&this.toIdle(t);break;case"ult_pose":this.tickUltPose(t,e);break;case"counter":this.tickCounter(t,e);break;case"ko":case"win":break}}toIdle(t){t.state="idle",t.stf=0,t.move=null,t.armor=!1,t.counterOn=!1,t.crouch=!1}faceOpp(t){let e=this.opp(t);Math.abs(e.x-t.x)>.05&&(t.face=e.x>t.x?1:-1)}groundThink(t,e){let n=t.in,s=t.def;t.state!=="land"?this.faceOpp(t):t.stf>=4&&(t.state="idle"),t.crouch=!1,t.walkV=0;let r=t.st.stance==="crawl";if(this.tryAction(t,e))return;if(t.noGuard<=0&&(n.G||t.back()&&e.state==="atk"&&Math.abs(e.x-t.x)<3.2)){t.state!=="guard"&&(t.guardF=0),t.state="guard",t.crouch=!!n.d||r,t.vx=0,t.walkV=0;return}if(n.u&&!r&&t.state!=="land"&&t.noJump<=0){this.jump(t);return}if(n.d){t.crouch=!0,t.state="crouch",t.vx=0;return}let a=(n.r?1:0)-(n.l?1:0);if(a&&t.stun<=0){let o=a===t.face,l=(r&&s.crawl?s.crawl.walk:o?s.walk:s.back)*t.speedMul;t.walkV=a*l,t.vx=t.walkV,t.state="walk",t.crouch=r,t.slickT>0&&(t.vx*=1.4)}else t.state=t.state==="land"?"land":"idle",t.vx=0,t.crouch=r;t.crouch=t.crouch||r}jump(t){t.state="jump",t.stf=0,t.vy=xt.jumpV,t.y=.01,t.airUsed=!1;let e=(t.in.r?1:0)-(t.in.l?1:0);t.vx=e*t.def.walk*1.15*t.speedMul,this.emit("sfx",{name:"jump"}),this.emit("dust",{x:t.x,y:0})}airThink(t,e){this.faceOpp(t),this.tryAction(t,e)}tryAction(t,e,n){let s=t.buf,r=t.in,a=t.airborne;t.silence>0&&(s.U>0||s.C>0)&&((s.U===xt.bufferFrames||s.C===xt.bufferFrames)&&this.emit("sfx",{name:"deny"}),s.U=0,s.C=0);let o=t.fwd(),l=t.st.stance==="crawl";if(s.U>0&&!a&&t.meter>=xt.meterMax&&t.def.ult)return s.U=0,this.startUlt(t,e),!0;if(s.D>0&&!a&&!n)return s.D=0,this.startMove(t,this.mk(t,"D"));if(s.C>0&&!a){let c=o?1:r.d||r.S3?2:0,h=t.def.specials[c];if(t.cd[c]<=0)return s.C=0,this.startSpecial(t,c,h);s.C===xt.bufferFrames&&(this.emit("sfx",{name:"deny"}),s.C=0)}if(s.B>0){s.B=0;let c;if(a?c=t.airUsed?null:"JB":l?c="CRAWL_B":r.d?c="CB":r.u?c="BU":o&&t.state==="walk"?c="BF":c="B",c)return this.startMove(t,this.mk(t,c))}if(s.A>0){s.A=0;let c;if(a?c=t.airUsed?null:"JA":l?c="CRAWL_A":r.d?c="CA":c=t.chainA===0?"A":t.chainA===1?"A2":"A3",c)return this.startMove(t,this.mk(t,c))}return!1}mk(t,e){let n=t.def,s;e==="CRAWL_A"?s=Object.assign({},ks.CA,n.crawl.A,{id:"A",rank:1}):e==="CRAWL_B"?s=Object.assign({},ks.CB,n.crawl.B,{id:"B",rank:2}):s=Object.assign({},ks[e]),s.key=e,s.name=e;let r=s.id==="D"?"A":s.id,a=Object.assign({dmg:1,s:0,reach:1},n.mod[r]||{});if(n.styles&&s.id!=="D"){let o=n.styles[t.st.style][r.toLowerCase()];a={dmg:a.dmg*o.dmg,s:a.s+o.s,reach:a.reach*o.reach}}return s.s=Math.max(3,s.s+a.s),s.dmg=Math.round(s.dmg*a.dmg*t.dmgMul),s.throwDmg&&(s.throwDmg=Math.round(s.throwDmg*t.dmgMul)),t.blind>0&&(a.reach*=.7),s.box=[s.box[0]*t.size,s.box[1]*t.size*a.reach,s.box[2]*t.size,s.box[3]*t.size],s.air&&(s.r=0),s.kind=s.grab?"grab":"melee",s}startMove(t,e){return e?(t.state="atk",t.stf=0,t.move=e,t.mf=0,t.hitSet=new Set,t.connected=!1,t.cancelUntil=-1,t.crouch=e.key==="CA"||e.key==="CB"||t.st.stance==="crawl",e.air?t.airUsed=!0:t.vx=0,e.id==="A"&&!e.air&&!t.crouch?(t.chainA=Math.min(2,t.chainA+1),t.chainT=28):e.id!=="A"&&(t.chainA=0),this.emit("sfx",{name:e.whiff||"whoosh_l"}),(e.id==="B"||e.kind==="grab")&&this.emit("voice",{who:t.side,kind:"atk"}),t.lastMoveName=e.key,!0):!1}startSpecial(t,e,n){let s=Object.assign({},n,{key:"S"+e,special:!0,id:"C",rank:3,slot:e});return s.dmg=Math.round((n.dmg||0)*t.dmgMul),n.box&&(s.box=[n.box[0]*t.size,n.box[1]*t.size,n.box[2]*t.size,n.box[3]*t.size]),s.total=s.s+(s.a||0)+s.r,s.gain=6,t.cd[e]=n.cd||0,t.cdMax[e]=Math.max(1,n.cd||1),t.stats.specials++,t.state="atk",t.stf=0,t.move=s,t.mf=0,t.hitSet=new Set,t.connected=!1,t.cancelUntil=-1,t.vx=0,t.crouch=!1,t.chainA=0,t.armor=!1,this.emit("banner",{who:t.side,text:n.name,color:t.def.color}),this.emit("voice",{who:t.side,kind:"atk",special:!0}),n.kind==="teleport"&&(t.invuln=Math.max(t.invuln,n.invuln+n.s)),n.kind==="counter"&&(t.state="counter",t.stf=0,t.counterOn=!1),!0}tickAtk(t,e){let n=t.move;if(!n){this.toIdle(t);return}let s=t.mf,r=s>=n.s&&s<n.s+(n.a||0);if(t.armor=!!(n.armor&&s>=n.armor[0]&&s<n.armor[1]),t.connected&&t.mf<=t.cancelUntil&&!n.air&&n.kind!=="ult"){let o=t.buf,l=!1;if(o.U>0&&t.meter>=xt.meterMax&&t.def.ult)l=!0;else if(o.C>0&&n.rank<3){let c=t.fwd()?1:t.in.d||t.in.S3?2:0;l=t.cd[c]<=0}else o.B>0&&n.rank<2?l=!0:o.A>0&&n.id==="A"&&t.chainA<3&&n.key!=="CA"?l=t.chainA<3&&n.key.startsWith("A"):o.B>0&&n.id==="A"&&n.rank===1&&(l=!0);if(l&&(t.cancelUntil=-1,this.emit("cancel",{who:t.side}),this.tryAction(t,e,!0)))return}switch(n.sow&&s===n.s&&this.emit("sow",{who:t.side}),n.swing&&s===n.s&&(this.emit("swing",{who:t.side,sw:n.swing,len:n.box?n.box[1]:2}),this.emit("sfx",{name:n.swing==="sarung"?"whip":"broom"})),n.kind){case"proj":for(let o of n.spawns)o.f===s&&this.spawnProj(t,o);break;case"barrier":n.barrier.f===s&&this.spawnBarrier(t,n);break;case"zone":n.zone.f===s&&this.spawnZone(t,n);break;case"dash":n.hop&&s===n.s&&(t.vy=n.hop,t.y=.02),r?(t.vx=t.face*n.vx,s%3===0&&this.emit("dust",{x:t.x,y:0})):s===n.s+n.a&&(t.vx=0);break;case"taunt":s===n.s&&this.doTaunt(t,e,n);break;case"style":if(s===n.s){t.st.style=(t.st.style+1)%t.def.styles.length;let o=t.def.styles[t.st.style];t.meter=Math.min(100,t.meter+(n.meter||0)),this.emit("banner",{who:t.side,text:"GAYA "+o.name,color:o.color}),this.emit("sfx",{name:"switch"})}break;case"teleport":s===n.s&&this.doTeleport(t,e,n);break;case"buff":s===n.s&&(t.st.mode=n.mode,t.st.modeF=n.dur,this.emit("sfx",{name:"powerup"}),this.emit("burst",{x:t.x,y:1,color:t.def.accent}));break;case"stance":s===n.s&&(t.st.stance=t.st.stance==="crawl"?"stand":"crawl",this.emit("sfx",{name:"switch"}));break;case"fxzone":s===n.s&&(e.fxF=n.dur,n.confuse&&this.setStatus(e,"confuse",n.confuse),t.meter=Math.min(xt.meterMax,t.meter+n.meter),this.emit("sfx",{name:"energy"}));break;case"beam":this.tickBeam(t,e,n);break;case"machine":s===n.s&&this.spawnMachine(t,n);break;case"rain":s===n.s&&this.startRain(t,e,n);break}t.mf++;let a=n.s+(n.a||0)+(n.r||0);if(t.mf>=a){if(n.air&&t.airborne){t.state="jump",t.move=null;return}n.kind==="dash"&&(t.vx=0),this.toIdle(t)}n.air&&!t.airborne&&t.state==="atk"&&(t.state="land",t.stf=0,t.move=null,t.vx=0)}updateMoveHits(t){if(t.state!=="atk"||!t.move)return;let e=t.move,n=t.mf-1;if(n<0||!e.box||e.kind!=="melee"&&e.kind!=="dash"&&e.kind!=="grab"||n<e.s||n>=e.s+(e.a||0))return;let s=this.opp(t),r=0;if(e.rehit){let o=n-e.s;if(!e.rehit.includes(o))return;r=o}if(t.hitSet.has(r))return;let a=this.worldBox(t,e.box);for(let o of this.barriers)o.owner!==t&&this.overlapBarrier(a,o)&&(t.hitSet.has("b"+o.id)||(t.hitSet.add("b"+o.id),this.hitBarrier(o,t,!0)));if(e.sweep&&!t.hitSet.has("sw")){t.hitSet.add("sw");let o=0,l=c=>c.x-(c.w||1)/2<a.x1&&c.x+(c.w||1)/2>a.x0;for(let c of this.barriers)c.owner!==t&&this.overlapBarrier(a,c)&&(c.life=0,o++,this.emit("burst",{x:c.x,y:.8,color:"#fff"}));for(let c of this.zones)c.owner!==t&&l(c)&&(c.life=0,o++);for(let c of this.proj)c.owner!==t&&c.x>a.x0-.3&&c.x<a.x1+.3&&(c.life=0,o++);o&&(this.emit("banner",{who:t.side,text:"BERSIH!",color:"#ffe082"}),this.emit("sfx",{name:"break"}))}if(e.kind==="grab"){this.boxHit(a,s.hurt)&&this.canBeGrabbed(s)&&(t.hitSet.add(r),this.doThrow(t,s,e));return}this.boxHit(a,s.hurt)&&(t.hitSet.add(r),this.resolveHit(t,s,e,{x:$t(s.x-t.face*.15,Math.min(a.x0,a.x1),Math.max(a.x0,a.x1)),y:(a.y0+a.y1)/2}))}worldBox(t,e){let n=t.x+t.face*e[0],s=t.x+t.face*e[1];return{x0:Math.min(n,s),x1:Math.max(n,s),y0:t.y+e[2],y1:t.y+e[3]}}boxHit(t,e){return t.x0<e.x1&&t.x1>e.x0&&t.y0<e.y1&&t.y1>e.y0}overlapBarrier(t,e){return t.x0<e.x+e.w/2&&t.x1>e.x-e.w/2&&t.y0<e.h}canBeGrabbed(t){return!t.airborne&&["idle","walk","crouch","guard","block","land","atk"].includes(t.state)&&t.invuln<=0}resolveHit(t,e,n,s){if(e.invuln>0||e.state==="ko"||e.state==="down"||e.state==="getup"||e.state==="cine")return!1;s=s||{x:e.x,y:e.y+1};let r=!!n.isProj;if(e.state==="counter"&&e.counterOn&&!n.noCounter){let c=e.move;return c.reflect&&r&&n.hit?(this.reflectProj(e,n),!0):(this.doCounter(e,t,c),!0)}if(e.armor&&!n.grab){let c=Math.round(n.dmg*.5*e.takenMul);return this.damage(e,c,t),this.hitstop=Math.max(this.hitstop,5),this.emit("hit",{x:s.x,y:s.y,power:2,armor:!0,who:e.side}),this.emit("sfx",{name:"armor"}),t.meter=Math.min(100,t.meter+3),e.meter=Math.min(100,e.meter+c*.1),!0}let a=(t.x-e.x)*e.face>=-.2,o=e.noGuard<=0&&!e.airborne&&a&&["idle","walk","crouch","guard","block","land"].includes(e.state)&&!n.grab&&!n.unblockable,l=e.in.G||e.back();if(o&&l&&n.guardBreak)this.emit("banner",{who:e.side,text:"GUARD BREAK!",color:"#ff7043"}),this.emit("sfx",{name:"break"});else if(o&&l){let c=n.low,h=n.high;if(!(c&&!e.crouch)&&!(h&&e.crouch&&!e.in.G))return this.blocked(t,e,n,s)}return this.landed(t,e,n,s)}blocked(t,e,n,s){let r=e.guardF<=(e.def.pgWin||xt.perfectGuardWin)&&e.in.G,a=Math.round(n.dmg*(n.chip!=null?n.chip:xt.chipRatio)*e.takenMul);return a>0&&e.hp-a>1&&this.damage(e,a,t,!0),e.state="block",e.stun=r?Math.max(3,Math.floor(n.bs*.4)):n.bs+(t.st.rage?2:0),e.stunMax=e.stun,e.stf=0,e.vx=-e.face*$t(n.kb*(r?.4:.7),.4,4),e.crouch=e.crouch,t.vx=t.state==="atk"&&!n.isProj?-t.face*(r?2.8:1.2):t.vx,t.connected=!r,t.cancelUntil=t.mf+12,r?(t.pendingStun=0,this.stunAttacker(t,e,n),e.meter=Math.min(100,e.meter+10),this.emit("perfect",{x:s.x,y:s.y,who:e.side}),this.emit("sfx",{name:"perfect"})):(this.emit("block",{x:s.x,y:s.y,who:e.side}),this.emit("sfx",{name:"block"})),e.meter=Math.min(100,e.meter+3),t.meter=Math.min(100,t.meter+2),e.stats.blocks++,this.hitstop=Math.max(this.hitstop,r?8:4),this.emit("voice",{who:e.side,kind:"guard"}),!0}stunAttacker(t,e,n){t.state==="atk"&&t.move&&!n.isProj&&(t.mf=Math.min(t.mf+0,t.move.s+(t.move.a||0)),t.move.r=(t.move.r||0)+14)}landed(t,e,n,s){let r=Math.max(xt.comboScaleMin,Math.pow(xt.comboScale,e.comboTaken)),a=Math.round((n.dmg||0)*r*e.takenMul);n.wallBonus&&Math.abs(e.x)>xt.arenaHalf-1.5&&(a+=n.wallBonus,this.emit("banner",{who:e.side,text:"TEMBOK!",color:"#ffcc80"}));let o=e.airborne;this.damage(e,a,t),e.comboTaken++,e.comboDmg+=a,t.comboHits=e.comboTaken,t.stats.hits++,t.stats.maxCombo=Math.max(t.stats.maxCombo,e.comboTaken),t.meter=Math.min(100,t.meter+(n.gain||5)*(t.st.rage?1.4:1)),e.wet<=0&&(e.meter=Math.min(100,e.meter+a*.12)),t.connected=!0,t.cancelUntil=t.mf+14,e.lastHitBy=t,e.state==="atk"&&(e.move=null,e.armor=!1),e.counterOn=!1,e.stun=n.hs||14,e.stunMax=e.stun,e.stf=0,e.crouch=!1;let l=n.launch||o||n.kd||n.ky,c=a>=55||l?3:a>=30?2:1;return l?(e.state="launched",e.vy=n.ky!=null?n.ky<0?n.ky:Math.max(n.ky,3):n.kd?4.5:3.2,e.y=Math.max(e.y,.02),e.vx=t.face*(n.kb||2.5),e.kdOnLand=!!(n.kd||n.launch||o&&e.comboTaken>4),n.ky&&n.ky<0&&(e.vy=n.ky,e.vx=t.face*1.5,e.kdOnLand=!0),e.state==="launched"&&(e.kdOnLand=e.kdOnLand||n.kd)):(e.state="hit",e.vx=t.face*(n.kb||1.5)*1),e.state==="hit"&&!e.airborne&&(e.vy=0),this.hitstop=Math.max(this.hitstop,c===3?9:c===2?6:4),this.emit("hit",{x:s.x,y:s.y,power:c,who:e.side,sprite:n.sprite,fx:n.fx}),this.emit("sfx",{name:n.sfx||(c===3?"hit_h":c===2?"hit_m":"hit_l")}),c>=2&&this.emit("voice",{who:e.side,kind:"hit"}),c===3&&(this.shakeAmt=Math.max(this.shakeAmt,.5)),this.applyOnHit(t,e,n),e.comboTaken>=3&&this.emit("combo",{who:t.side,n:e.comboTaken,dmg:e.comboDmg}),e.hp<=0,!0}setStatus(t,e,n){if(!(n>0))return;let s=t[e]>0;t[e]=Math.max(t[e],n),!s&&$r[e]&&this.emit("banner",{who:t.side,text:$r[e][0],color:$r[e][1]})}applyOnHit(t,e,n){for(let s of["silence","noGuard","blind","marked","confuse","wet","noJump"])n[s]&&this.setStatus(e,s,n[s]);if(n.stealMeter){let s=Math.min(e.meter,n.stealMeter);e.meter-=s,t.meter=Math.min(100,t.meter+s)}if(n.meterDrain&&(e.meter=Math.max(0,e.meter-n.meterDrain)),n.cdAdd)for(let s=0;s<3;s++)(e.cd[s]>0||e.cdMax[s]>1)&&(e.cd[s]=Math.min(600,e.cd[s]+n.cdAdd));if(n.cdRefund)for(let s=0;s<3;s++)t.cd[s]=Math.max(0,t.cd[s]-n.cdRefund);n.heal&&(t.hp=Math.min(t.maxHp,t.hp+n.heal)),n.pull&&!e.airborne&&(e.x=$t(t.x+t.face*Math.max(.9*t.size,Math.abs(e.x-t.x)-n.pull),-xt.arenaHalf,xt.arenaHalf),this.emit("banner",{who:e.side,text:"DITARIK!",color:"#a5d6a7"})),n.lock&&(e.state="locked",e.stun=n.lock,e.stunMax=n.lock,e.vx=0,e.vy=0,e.y=0,this.emit("banner",{who:e.side,text:"TERLILIT!",color:"#90caf9"}))}applyAfter(t,e,n){let s=n.after;if(!s)return;for(let a of["silence","noGuard","blind","marked","confuse","wet","noJump"])s[a]&&this.setStatus(e,a,s[a]);s.meterDrain&&(e.meter=Math.max(0,e.meter-s.meterDrain)),s.debuff&&(e.debuff=Math.max(e.debuff,s.debuff),this.emit("banner",{who:e.side,text:"MALU!",color:"#b39ddb"}));let r=s.self;r&&(r.heal&&(t.hp=Math.min(t.maxHp,t.hp+r.heal)),r.meter&&(t.meter=Math.min(100,t.meter+r.meter)),r.stance&&(t.st.stance=r.stance),r.rage&&!t.st.rage&&(t.st.rage=!0,t.st.rageUsed=!0,t.st.rageF=xt.rageDur,this.emit("rage",{who:t.side,text:t.def.rage}),this.emit("sfx",{name:"rage"})))}damage(t,e,n,s){this.training&&t.hp-e<1&&(e=t.hp-1),t.hp=Math.max(0,t.hp-e),n&&(n.stats.dmg+=e),e>0&&this.emit("dmg",{who:t.side,n:e,chip:!!s})}doThrow(t,e,n){t.connected=!0,this.hitstop=Math.max(this.hitstop,6),e.state="locked",e.stun=26,e.stunMax=26,e.vx=0,e.crouch=!1,e.armor=!1,e.move=null,e.counterOn=!1,t.vx=0,t.move=Object.assign({},n,{kind:"throw",s:0,a:0,r:26,anim:"f_grab_throw",box:null,key:"throw"}),t.mf=0,t.state="atk",this.emit("sfx",{name:"grab"}),this.emit("voice",{who:t.side,kind:"atk"}),t.pending.push({t:18,fn:()=>{if(e.state!=="locked")return;let s=Math.round(n.throwDmg*Math.max(xt.comboScaleMin,Math.pow(xt.comboScale,e.comboTaken))*e.takenMul);this.damage(e,s,t),t.stats.hits++,e.state="launched",e.vy=5.2,e.y=.05,e.vx=t.face*5.5,e.kdOnLand=!0,e.stun=0,e.comboTaken++,t.meter=Math.min(100,t.meter+10),e.meter=Math.min(100,e.meter+10),this.hitstop=Math.max(this.hitstop,8),this.shakeAmt=.6,this.emit("hit",{x:e.x,y:1,power:3,who:e.side}),this.emit("sfx",{name:"throw_hit"}),this.emit("voice",{who:e.side,kind:"hit"})}})}doTaunt(t,e,n){this.emit("sfx",{name:"taunt"}),this.emit("burst",{x:t.x,y:1,color:t.def.accent,ring:!0}),Math.abs(e.x-t.x)<=n.range&&e.state!=="ko"&&(e.debuff=n.debuff,!e.airborne&&Kr.has(e.state)&&(e.vx=t.face*n.push*2.5),this.emit("banner",{who:e.side,text:"CIUT!",color:"#ff9"})),t.meter=Math.min(100,t.meter+n.meter)}doTeleport(t,e,n){this.emit("smoke",{x:t.x,y:1});let s=e.x+t.face*1.15;t.x=$t(s,-xt.arenaHalf+.3,xt.arenaHalf-.3),t.px=t.x,t.face=e.x>t.x?1:-1,this.emit("smoke",{x:t.x,y:1}),this.emit("sfx",{name:"teleport"})}spawnProj(t,e){e.sfx&&this.emit("sfx",{name:e.sfx});let n=this.opp(t),s=t.x+t.face*e.ox*t.size,r=t.y+e.oy*t.size,a=e.vx*t.face,o=e.vy;e.atOpp&&(s=$t(n.x-t.face*e.ox,-xt.arenaHalf+.3,xt.arenaHalf-.3),r=e.oy),this.proj.push({owner:t,x:s,y:r,vx:a,vy:o,g:e.g||0,w:e.w,h:e.h,life:e.life,dmg:Math.round(e.dmg*t.dmgMul),hs:e.hs,bs:e.bs,kb:e.kb,sprite:e.sprite,pierce:!!e.pierce,hit:new Set,rehit:e.rehit,age:0,spin:!!e.spin,face:t.face,isProj:!0,gain:5,sfx:e.hitSfx||null,low:!!e.low,kd:!!e.kd,ky:e.ky,floor:e.floor,boom:e.boom,fx:e.fx});let l=this.proj[this.proj.length-1];for(let c of Sl)e[c]!=null&&(l[c]=e[c])}updateProj(){for(let t of this.proj){if(t.age++,t.life--,t.vy-=t.g*De,t.x+=t.vx*De,t.y+=t.vy*De,t.floor!=null&&t.y<=t.floor&&(t.y=t.floor,t.vy=0),t.boom&&t.age===t.boom&&(t.vx=-t.vx,t.face=-t.face,t.hit.clear(),t.turned=!0),t.turned&&(t.owner.x-t.x)*Math.sign(t.vx)<=.2&&(t.life=0),t.rehit&&t.age%t.rehit===0&&t.hit.clear(),t.y<0&&t.g>0&&(t.life=0),(t.x<-xt.arenaHalf-3||t.x>xt.arenaHalf+3)&&(t.life=0),t.life<=0)continue;if(t.erase)for(let s of this.proj)s.owner!==t.owner&&s.life>0&&Math.abs(s.x-t.x)<(t.w+s.w)/2&&Math.abs(s.y-t.y)<(t.h+s.h)/2+.4&&(s.life=0,this.emit("burst",{x:s.x,y:s.y,color:"#fff"}),this.emit("sfx",{name:"clang"}));let e={x0:t.x-t.w/2,x1:t.x+t.w/2,y0:t.y-t.h/2,y1:t.y+t.h/2};for(let s of this.barriers)s.owner!==t.owner&&this.overlapBarrier(e,s)&&!t.hit.has("b"+s.id)&&(t.hit.add("b"+s.id),this.hitBarrier(s,t.owner),t.pierce||(t.life=0));if(t.life<=0)continue;let n=this.opp(t.owner);!t.hit.has("o")&&this.boxHit(e,n.hurt)&&(t.kdEvery&&(t.hitN=(t.hitN||0)+1,t.kd=t.launch=t.hitN%t.kdEvery===0,t.kd&&(t.ky=5)),this.resolveHit(t.owner,n,t,{x:t.x,y:t.y})&&(t.hit.add("o"),!t.pierce&&!t.rehit&&(t.life=0)))}this.proj=this.proj.filter(t=>t.life>0)}reflectProj(t,e){e.owner=t,e.vx=-e.vx*1.25,e.face=-e.face,e.hit.clear(),e.life=Math.max(e.life,50),e.dmg=Math.round(e.dmg*1.1),this.emit("sfx",{name:"clang"}),this.emit("hit",{x:e.x,y:e.y,power:2,who:t.side,reflect:!0}),this.emit("banner",{who:t.side,text:"PANTUL!",color:"#fff"}),this.hitstop=Math.max(this.hitstop,5)}spawnBarrier(t,e){let n=e.barrier;this.barriers=this.barriers.filter(o=>!(o.owner===t&&o.slot===e.slot));let s=$t(t.x+t.face*n.ox*t.size,-xt.arenaHalf,xt.arenaHalf),r={id:++this.uid||(this.uid=1),owner:t,slot:e.slot,x:s,w:n.w,h:n.h*t.size,hp:n.hp,life:n.life,sprite:n.sprite,age:0,shake:0,recoil:!!n.recoil};if(this.barriers.push(r),this.emit("sfx",{name:"barrier"}),this.emit("dust",{x:s,y:0}),n.spawnHit){let o=this.opp(t),l={x0:s-n.spawnHit.w/2,x1:s+n.spawnHit.w/2,y0:0,y1:n.h};this.boxHit(l,o.hurt)&&this.resolveHit(t,o,Object.assign({gain:6,isProj:!0,sfx:"hit_h"},n.spawnHit,{bs:12,dmg:Math.round(n.spawnHit.dmg*t.dmgMul),launch:!!n.spawnHit.launch}),{x:s,y:1})}let a=this.opp(t);Math.abs(a.x-s)<r.w/2+.25&&!a.airborne&&(a.x=s+(a.x>=s?1:-1)*(r.w/2+.3))}hitBarrier(t,e,n){t.hp--,t.shake=8,t.recoil&&n&&e&&e.state==="atk"&&(e.state="hit",e.stun=18,e.stunMax=18,e.vx=-e.face*3,e.move=null,this.emit("banner",{who:e.side,text:"MENTAL!",color:"#90caf9"})),this.emit("hit",{x:t.x,y:t.h*.6,power:1,who:-1}),this.emit("sfx",{name:"clang"}),t.hp<=0&&(t.life=0,this.emit("burst",{x:t.x,y:t.h/2,color:"#fff"}),this.emit("sfx",{name:"break"}))}spawnZone(t,e){let n=e.zone;this.zones=this.zones.filter(r=>!(r.owner===t&&r.slot===e.slot));let s=$t(t.x+t.face*n.ox*t.size,-xt.arenaHalf,xt.arenaHalf);this.zones.push(Object.assign({},n,{owner:t,slot:e.slot,x:s,age:0,life:n.life,tick:0,used:!1,dmgMul:t.dmgMul,left:n.effect==="marbles"?8:0,cool:0})),this.emit("sfx",{name:n.sprite==="kelereng"?"marbles":n.effect==="slick"?"splash":n.effect==="smoke"?"engine":n.effect==="wind"?"wind":"zone"})}updateZones(){for(let t of this.zones){if(t.age++,t.life--,t.life<=0)continue;let e=this.opp(t.owner),n=Math.abs(e.x-t.x)<t.w/2+xt.bodyW/2&&e.y<1.2&&e.state!=="ko";switch(t.effect){case"slow":n&&(e.slowF=3,e.slowMag=t.mag,t.noJump&&(e.noJump=Math.max(e.noJump,3)));break;case"marbles":t.cool>0&&t.cool--,n&&t.cool<=0&&!e.airborne&&Kr.has(e.state)&&Math.abs(e.vx)>.3&&(t.cool=36,t.left--,e.state="launched",e.vy=3.4,e.y=.05,e.vx=Math.sign(e.vx)*2.4,e.kdOnLand=!0,e.crouch=!1,this.damage(e,Math.round(t.dmg*t.dmgMul),t.owner),this.emit("hit",{x:e.x,y:.3,power:2,who:e.side}),this.emit("banner",{who:e.side,text:"KEPELESET KELERENG!",color:"#ffd54f"}),this.emit("sfx",{name:"marbles"}),t.left<=0&&(t.life=Math.min(t.life,20)));break;case"slick":n&&!e.airborne&&Kr.has(e.state)&&e.state!=="jump"?(e.slickT++,e.state==="walk"&&(e.vx*=1.5),e.slickT===1&&this.emit("sfx",{name:"slip"}),e.slickT>=26&&(e.slickT=0,e.state="launched",e.vy=4.2,e.y=.05,e.vx=(e.x>=t.x?1:-1)*3,e.kdOnLand=!0,e.crouch=!1,this.damage(e,Math.round(t.dmg*t.dmgMul),t.owner),this.emit("hit",{x:e.x,y:.3,power:2,who:e.side}),this.emit("banner",{who:e.side,text:"KEPELESET!",color:"#ffd54f"}))):e.slickT>0&&(e.slickT=Math.max(0,e.slickT-2));break;case"wind":for(let s of this.proj)s.owner!==t.owner&&s.life>0&&Math.abs(s.x-t.x)<t.w/2&&!s.big&&(s.owner=t.owner,s.vx=-s.vx*1.15,s.face=-s.face,s.hit.clear(),this.emit("banner",{who:t.owner.side,text:"TERTIUP BALIK!",color:"#b3e5fc"}),this.emit("sfx",{name:"wind"}));if(n||Math.abs(e.x-t.x)<t.w/2+1){let s=e.x>=t.owner.x?1:-1;e.airborne,e.x=$t(e.x+s*t.mag*De,-xt.arenaHalf,xt.arenaHalf),t.age%20===0&&t.dmgTick&&this.damage(e,t.dmgTick,t.owner,!0)}break;case"trap":if(n&&!t.used&&!e.airborne){if(t.used=!0,t.life=12,e.state="locked",e.stun=t.stun,e.stunMax=t.stun,e.vx=0,this.damage(e,Math.round(t.dmg*t.dmgMul),t.owner),t.steal){let s=Math.min(e.meter,t.steal);e.meter-=s,t.owner.meter=Math.min(100,t.owner.meter+s)}e.crouch=!1,this.emit("banner",{who:e.side,text:"KENA UTANG!",color:"#ffd54f"}),this.emit("hit",{x:e.x,y:.8,power:2,who:e.side}),this.emit("sfx",{name:"trap"}),t.owner.meter=Math.min(100,t.owner.meter+8)}break;case"smoke":n&&t.noGuard&&(e.noGuard=Math.max(e.noGuard,3)),n&&t.age%(t.tickEvery||10)===0&&(this.damage(e,t.dmgTick,t.owner,!0),e.meter=Math.min(100,e.meter+.6),t.age%30===0&&this.emit("sfx",{name:"cough"}));break}}this.zones=this.zones.filter(t=>t.life>0);for(let t of this.barriers)t.age++,t.life--,t.shake>0&&t.shake--;this.barriers=this.barriers.filter(t=>t.life>0)}tickCounter(t,e){let n=t.move;this.faceOpp(t),t.counterOn=t.stf>=n.s&&t.stf<n.s+n.a,t.vx=0,t.stf>=n.s+n.a+n.r&&this.toIdle(t)}doCounter(t,e,n){let s=n.counter;t.counterOn=!1,this.hitstop=10,this.emit("banner",{who:t.side,text:"COUNTER!",color:"#fff"}),this.emit("sfx",{name:"counter"}),t.state="atk",t.stf=0,t.mf=0,t.hitSet=new Set([0]),t.connected=!0,t.cancelUntil=-1,t.move={kind:"melee",key:"counter",anim:s.anim,s:2,a:1,r:26,box:null,id:"C",rank:3,special:!0};let r=Math.round(s.dmg*t.dmgMul);e.pending=[];let a={dmg:r,hs:s.hs,kb:s.kb,kd:s.kd,launch:s.kd,bs:12,gain:10,sfx:"hit_h",unblockable:!0,noCounter:!0};e.invuln=0,e.armor=!1,e.counterOn=!1,this.landed(t,e,a,{x:e.x,y:1}),t.meter=Math.min(100,t.meter+10)}startUlt(t,e){let n=t.def.ult;t.meter=0,this.freeze=46,this.shakeAmt=.3,this.emit("cutin",{who:t.side,title:n.name,color:n.cut,accent:t.def.color}),this.emit("sfx",{name:"ult_cut"}),this.emit("voice",{who:t.side,kind:"ult"});let s=Object.assign({},n,{key:"ULT",special:!0,id:"U",rank:4,a:n.a||3,total:n.s+(n.a||3)+n.r,box:n.box?n.box:n.reach?[.1*t.size,n.reach,0,2.1]:null});t.state="ult_pose",t.stf=0,t.move=s,t.mf=0,t.vx=0,t.invuln=Math.max(t.invuln,50),t.crouch=!1,t.counterOn=!1,t.armor=!1,t.hitSet=new Set,t.connected=!1,t.cancelUntil=-1,t.stats.specials++}tickUltPose(t,e){let n=t.move;if(t.mf++,this.faceOpp(t),n.kind==="cine"){if(t.mf>=n.s&&t.mf<n.s+n.a&&!t.hitSet.has("u")){let r=this.worldBox(t,n.box);if(this.boxHit(r,e.hurt)&&e.invuln<=0&&!e.airborne&&e.state!=="ko"&&e.state!=="cine"){t.hitSet.add("u"),this.startCine(t,e,n);return}}}else if(n.kind==="beam")this.tickBeam(t,e,n);else if(n.kind==="machine")t.mf===n.s&&this.spawnMachine(t,n);else if(n.kind==="rain")t.mf===n.s&&this.startRain(t,e,n);else if(n.kind==="proj")for(let r of n.spawns)r.f===t.mf&&this.spawnProj(t,r);else n.kind==="ride"&&this.tickRide(t,e,n);let s=n.s+n.a+n.r+(n.kind==="rain"?n.count*n.gap+n.fall:0);n.kind==="ride"&&(s=n.rideEnd!=null?n.rideEnd+n.r:99999),t.mf>=s&&this.toIdle(t)}tickRide(t,e,n){let s=xt.arenaHalf;if(t.mf===n.s){let r=n.spawn,a=t.x-t.face*2.4,o={owner:t,x:a,y:r.h/2,vx:r.vx*t.face,vy:0,g:0,w:r.w,h:r.h,life:r.life,dmg:Math.round(r.dmg*t.dmgMul),hs:r.hs,bs:r.bs,kb:r.kb,sprite:r.sprite,pierce:!0,hit:new Set,rehit:r.every,age:0,face:t.face,isProj:!0,gain:4,big:!0,rider:!0,kdEvery:r.kdEvery};this.proj.push(o),n.rideProj=o,t.hidden=!0,t.invuln=9999,this.emit("sfx",{name:"motor"}),this.emit("smoke",{x:t.x,y:.6})}n.rideProj&&!n.rideDone&&(!this.proj.includes(n.rideProj)||t.mf>n.s+240)&&(this.applyAfter(t,this.opp(t),n),n.rideDone=!0,n.rideEnd=t.mf,t.hidden=!1,t.invuln=12,t.x=$t(n.rideProj.x-t.face*0,-s+.6,s-.6),t.face=this.opp(t).x>t.x?1:-1,this.emit("smoke",{x:t.x,y:.8}),this.emit("sfx",{name:"taunt"}))}startCine(t,e,n){e.state="cine",e.stf=0,e.vx=0,e.vy=0,e.y=0,e.crouch=!1,e.move=null,e.armor=!1,e.counterOn=!1,e.pending=[],t.state="cine",t.stf=0,t.cineT=0,t.cineM=n,t.vx=0,e.cineT=0,t.x=$t(t.x,-xt.arenaHalf,xt.arenaHalf),this.emit("sfx",{name:"ult_grab"}),this.hitstop=6,this.emit("cine_start",{who:t.side}),t.cineSteps=n.steps.map(s=>Object.assign({},s)),t.cineEnd=n.steps[n.steps.length-1].t+36}tickCine(t,e){if(!t.cineM){this.toIdle(t);return}t.cineT++,e.cineT=t.cineT;for(let n of t.cineSteps)if(!n.done&&t.cineT>=n.t){n.done=!0;let s=Math.round(n.dmg*t.dmgMul*e.takenMul);this.damage(e,s,t),t.stats.hits++,e.meter=Math.min(100,e.meter+s*.05),this.emit("hit",{x:e.x+(this.rand()-.5)*.5,y:.7+this.rand()*.9,power:2,who:e.side,fx:n.fx,ult:!0}),this.emit("sfx",{name:n.sfx}),this.emit("ultfx",{fx:n.fx,x:e.x,who:t.side}),this.shakeAmt=Math.max(this.shakeAmt,n.shake),this.hitstop=Math.max(this.hitstop,2),e.hp<=0&&this.training}if(t.cineT>=t.cineEnd){let n=t.cineM.launch||{kb:6,ky:6};e.state="launched",e.vy=n.ky,e.y=.05,e.vx=t.face*n.kb,e.kdOnLand=!0,e.comboTaken=3,this.emit("sfx",{name:"throw_hit"}),this.shakeAmt=.8,this.hitstop=8,this.emit("hit",{x:e.x,y:1,power:3,who:e.side}),this.applyAfter(t,e,t.cineM),t.cineM=null,this.toIdle(t)}e.hp<=0&&t.cineM&&(e.hp=Math.max(0,e.hp))}tickBeam(t,e,n){let s=t.state==="ult_pose"?t.mf-n.s:-1;if(t.state==="ult_pose"&&(s===0&&this.emit("sfx",{name:"beam"}),s>=0&&s<n.a)){if(s%n.tick===0){let r=this.worldBox(t,n.box);this.emit("beamfx",{who:t.side}),this.boxHit(r,e.hurt)&&this.resolveHit(t,e,{dmg:n.dmg,hs:n.hs,bs:8,kb:n.kb,gain:2,isProj:!0,sfx:"hit_m",noCounter:!1},{x:e.x,y:1.1})}if(s===n.a-1){let r=this.worldBox(t,n.box);this.boxHit(r,e.hurt)&&(this.resolveHit(t,e,{dmg:n.finish,hs:30,bs:14,kb:8,kd:!0,launch:!0,gain:0,isProj:!0,sfx:"hit_h",confuse:n.finishConfuse||0},{x:e.x,y:1.1}),this.shakeAmt=.8)}}}spawnMachine(t,e){let n=e.spawn,s=t.x-t.face*1.8;this.proj.push({owner:t,x:s,y:n.h/2,vx:n.vx*t.face,vy:0,g:0,w:n.w,h:n.h,life:n.life,dmg:Math.round(n.dmg*t.dmgMul),hs:n.hs,bs:n.bs,kb:n.kb,sprite:n.sprite,pierce:!0,hit:new Set,rehit:n.every,age:0,face:t.face,isProj:!0,gain:3,big:!0,noGuard:n.noGuard}),this.emit("sfx",{name:"engine"})}startRain(t,e,n){n.item==="uang"&&this.emit("sfx",{name:"money"});for(let s=0;s<n.count;s++)this.rain.push({owner:t,t:s*n.gap,fall:n.fall,spawned:!1,x:0,m:n,item:n.item,i:s})}updateRain(){for(let t of this.rain){if(t.t--,t.t===0&&!t.spawned){let e=this.opp(t.owner);t.spawned=!0,t.x=$t(e.x+(this.rand()*2-1)*t.m.spread,-xt.arenaHalf,xt.arenaHalf),t.ft=t.fall,this.emit("rain_spawn",{x:t.x,fall:t.fall,item:t.item,i:t.i})}if(t.spawned&&(t.ft--,t.ft===0)){let e=this.opp(t.owner);t.done=!0,this.emit("rain_hit",{x:t.x,item:t.item});let n={x0:t.x-.55,x1:t.x+.55,y0:0,y1:2.2};if(this.boxHit(n,e.hurt)){let s={dmg:t.m.dmg,hs:t.m.hs,bs:9,kb:.6,gain:2,isProj:!0,sfx:"hit_m"};for(let r of Sl)t.m[r]!=null&&(s[r]=t.m[r]);this.resolveHit(t.owner,e,s,{x:t.x,y:1})}else this.emit("dust",{x:t.x,y:0})}}this.rain=this.rain.filter(t=>!t.done)}physics(t){let e=xt.arenaHalf;if(t.state==="launched"||t.state==="thrown")t.vy-=xt.gravity*De,t.y+=t.vy*De,t.x+=t.vx*De,t.y<=0&&t.vy<0&&(t.y=0,t.vy=0,this.land(t));else if(t.state==="jump"||t.state==="atk"&&t.airborne||t.state==="hit"&&t.airborne){if(t.vy-=xt.gravity*De,t.y+=t.vy*De,t.x+=t.vx*De,t.y<=0){if(t.y=0,t.vy=0,t.state==="atk"&&t.move&&t.move.hop&&!t.move.landed){t.move.landed=!0,this.emit("shock",{x:t.x}),this.emit("sfx",{name:"thud"}),this.shakeAmt=Math.max(this.shakeAmt,.5);let n=this.opp(t);t.move.shockDmg&&!n.airborne&&Math.abs(n.x-t.x)<t.move.shockR&&this.resolveHit(t,n,{dmg:Math.round(t.move.shockDmg*t.dmgMul),hs:24,bs:12,kb:3.4,gain:5,isProj:!0,sfx:"hit_h"},{x:n.x,y:.3})}t.state==="jump"?(t.state="land",t.stf=0,t.vx=0,this.emit("dust",{x:t.x,y:0}),this.emit("sfx",{name:"land"})):t.state==="hit"&&(t.state="hit")}}else t.x+=t.vx*De,t.state==="hit"||t.state==="block"||t.state==="down"||t.state==="getup"?t.vx*=.86:t.state==="atk"?t.move&&t.move.kind!=="dash"&&(t.vx*=.8):(t.state==="cine"||t.state==="locked")&&(t.vx=0);for(let n of this.barriers)if(n.owner!==t&&t.y<n.h){let s=n.w/2+xt.bodyW*t.size/2;if(Math.abs(t.x-n.x)<s){let r=t.px<=n.x?-1:1;t.x=n.x+r*s,t.vx=0}}t.x=$t(t.x,-e,e),t.state!=="ko"&&t.state!=="launched"&&t.y<0&&(t.y=0)}land(t){this.emit("dust",{x:t.x,y:0}),this.emit("sfx",{name:"thud"}),t.kdOnLand||t.hp<=0?(t.state=t.hp<=0?"ko":"down",t.stf=0,t.kdF=36,t.vx=0,t.kdOnLand=!1,t.stun=0,this.shakeAmt=Math.max(this.shakeAmt,.3),t.hp<=0&&this.phase==="fight"&&this.koRound()):(t.state="hit",t.stun=14,t.stunMax=14,t.vx*=.3)}pushApart(t,e){if((t.state==="cine"||e.state==="cine")&&t.state==="cine"&&e.state==="cine"||t.state==="ko"||e.state==="ko"||t.hidden||e.hidden)return;let n=t.hurt,s=e.hurt,r=Math.min(n.y1,s.y1)-Math.max(n.y0,s.y0),a=(xt.bodyW*t.size+xt.bodyW*e.size)/2*.9,o=e.x-t.x;if(Math.abs(o)<a&&r>.4&&!(t.state==="launched"||e.state==="launched")){let l=a-Math.abs(o),c=o>=0?1:-1,h=-c*l/2,u=c*l/2,d=xt.arenaHalf;t.x+h<-d&&(u+=-d-(t.x+h),h=-d-t.x),t.x+h>d&&(u-=t.x+h-d,h=d-t.x),e.x+u<-d&&(h+=-d-(e.x+u),u=-d-e.x),e.x+u>d&&(h-=e.x+u-d,u=d-e.x),t.x=$t(t.x+h,-d,d),e.x=$t(e.x+u,-d,d)}}updateAnim(t){let e=typeof UG!="undefined"&&UG.FIGHT_MARKS?UG.FIGHT_MARKS:this.marks||{},n;switch(t.state){case"idle":n={name:t.def.idleClip||"f_stance",loop:!0},t.st.stance==="crawl"&&(n={name:"f_crawl",loop:!0});break;case"walk":n=t.st.stance==="crawl"?{name:"f_crawl",loop:!0}:{name:"walk",speed:Math.abs(t.vx),back:t.vx*t.face<0,loop:!0};break;case"crouch":n={name:"f_crouch",loop:!0};break;case"guard":n={name:t.crouch?"f_guard_low":"f_guard",loop:!0},t.st.stance==="crawl"&&(n={name:"f_crawl",loop:!0});break;case"land":n={name:"f_land",t:$t(t.stf/5,0,1)};break;case"jump":{let s=$t((xt.jumpV-t.vy)/(2*xt.jumpV),0,1);n={name:"f_jump",t:$t(.12+s*.88,.12,1)};break}case"atk":case"counter":case"ult_pose":case"cine":n=this.moveAnim(t,e);break;case"hit":n={name:t.stunMax>22||t.comboTaken>3?"f_hurt_b":"f_hurt_a",t:$t(1-t.stun/t.stunMax,0,1)*.85+.1},t.airborne&&(n={name:"f_air_hurt_clip",t:.3});break;case"block":n={name:t.crouch?"f_guard_low":"f_guard",loop:!0,shake:t.stun/Math.max(1,t.stunMax)};break;case"locked":n={name:"f_stun",loop:!0};break;case"launched":case"thrown":{n={name:"f_launch",t:$t(t.stf/40,0,1)};break}case"down":n={name:"f_knockdown",t:$t(t.stf/10,0,1)};break;case"getup":n={name:"f_getup",t:$t(t.stf/24,0,1)};break;case"ko":n={name:"f_ko",t:$t(t.stf/24,0,1)};break;case"win":n={name:t.def.winClip||"f_win",loop:!0};break;default:n={name:"f_stance",loop:!0}}n.name==="f_air_hurt_clip"&&(n={name:"f_launch",t:.1}),t.anim=n}moveAnim(t,e){let n=t.move;if(t.state==="cine"){let o=t.cineM||{anim:"f_cast"};return o.assist?{name:"f_laugh",loop:!0}:{name:o.anim==="f_grab"?"f_grab_throw":o.anim||"f_cast",t:$t((t.cineT||0)%14/14,.3,.8)}}if(!n)return{name:"f_stance",loop:!0};if(t.state==="ult_pose"){if(t.mf<14)return{name:"f_ult",loop:!0};if(n.kind==="ride")return n.rideDone?{name:"f_shades",t:$t((t.mf-n.rideEnd)/Math.max(1,n.r*.6),0,1)}:{name:"f_ride",loop:!0};let o=n.anim,l=e[o],c=n.s+n.a+n.r;return{name:o,t:this.phaseT(t.mf-14,c-14,n.s-14,n.a,l)}}if(t.state==="counter"){let o=n.anim;return{name:o,t:o==="f_sleep"?0:$t(t.stf/Math.max(1,n.s+6),0,1),loop:o==="f_sleep"}}let s=n.anim,r=e[s];if(n.kind==="throw")return{name:s,t:$t(t.mf/26,0,1)};let a=n.s+(n.a||0)+(n.r||0);return n.air?{name:s,t:this.phaseT(t.mf,n.s+n.a+8,n.s,n.a,r)}:{name:s,t:this.phaseT(t.mf,a,n.s,n.a||0,r)}}phaseT(t,e,n,s,r){if(!r)return $t(t/Math.max(1,e),0,1);let[a,o]=r;if(t<n)return n<=0?a:$t(t/n,0,1)*a;if(t<n+s)return s<=0?a:a+$t((t-n)/s,0,1)*(o-a)*.6;let l=e-n-s;return o+$t((t-n-s)/Math.max(1,l),0,1)*(1-o)}timeOut(){let[t,e]=this.f,n=t.hp/t.maxHp,s=e.hp/e.maxHp;this.roundWinner=n===s?-1:n>s?0:1,this.emit("timeout"),this.phase="ko",this.phaseF=0,this.slow=!1;for(let r of this.f)r.vx=0,["launched","down"].includes(r.state)||this.toIdle(r)}koRound(){if(this.phase!=="fight")return;let[t,e]=this.f;for(let n of this.f)n.hp<=0&&n.state!=="ko"&&(n.state=n.airborne||n.state==="launched"?"launched":"ko",n.kdOnLand=!0,n.state==="launched"&&(n.vy=Math.max(n.vy,4),n.vx=-n.face*3),n.stf=0);this.roundWinner=t.hp<=0&&e.hp<=0?-1:t.hp<=0?1:0,this.phase="ko",this.phaseF=0,this.slow=!0,this.emit("ko",{winner:this.roundWinner}),this.emit("sfx",{name:"ko"}),this.hitstop=10,this.shakeAmt=1;for(let n of this.f)n.pending=[];this.proj=[],this.rain=[]}endRound(){this.slow=!1,this.phase="roundEnd",this.phaseF=0;let t=this.roundWinner;t===-1?(this.f[0].wins++,this.f[1].wins++):this.f[t].wins++;for(let r of this.f)r.hp>0&&r.state!=="ko"&&(r.state="win"),r.vx=0,r.pending=[];t>=0&&this.f[t].state!=="ko"&&(this.f[t].state="win",this.f[t].move=null,this.emit("voice",{who:t,kind:"win"})),this.emit("roundEnd",{winner:t,wins:[this.f[0].wins,this.f[1].wins]});let e=this.roundsToWin,n=this.f[0].wins>=e,s=this.f[1].wins>=e;(n||s)&&(this.winner=n&&s?this.f[0].hp>=this.f[1].hp?0:1:n?0:1,this.matchOver=!0)}nextRound(){if(this.matchOver){this.phase="matchEnd",this.phaseF=0,this.emit("matchEnd",{winner:this.winner});return}this.round++,this.time=xt.roundTime,this.timeF=0,this.proj=[],this.barriers=[],this.zones=[],this.rain=[],this.f[0].reset(-2.6,1,this.keepHp),this.f[1].reset(2.6,-1,this.keepHp),this.phase="intro",this.phaseF=0,this.emit("intro",{round:this.round})}};var wl={1:{react:26,aggr:.35,block:.25,combo:.35,special:.25,think:18,rest:[70,120],comboMax:1,burst:2},2:{react:15,aggr:.55,block:.5,combo:.6,special:.4,think:12,rest:[42,85],comboMax:2,burst:2},3:{react:8,aggr:.75,block:.75,combo:.85,special:.55,think:8,rest:[26,55],comboMax:3,burst:3}},Qn=class{constructor(t,e){this.L=wl[t]||wl[2],this.rng=e,this.hold=Ne(),this.t=0,this.plan="wait",this.pulse=null,this.seeBlock=0,this.lastOppF=-1,this.dummy=null,this.wasAtk=!1,this.restT=0,this.comboLeft=0,this.atkN=0,this.wasHit=!1}think(t,e,n){let s=Ne(),r=this.L,a=this.rng;if(this.dummy)return this.dummyInput(e,s);if(t.phase!=="fight")return s;this.t++;let o=n.x-e.x,l=Math.abs(o),c=o>0?"r":"l",h=o>0?"l":"r",u=["idle","walk","crouch","guard","land","jump"].includes(e.state),p=n.state==="atk"&&n.move&&n.mf<=(n.move.s||0)+(n.move.a||0)+2&&l<(n.move.box?Math.max(1.6,n.move.box[1]+.8):3.5),g=t.proj.some(x=>x.owner!==e&&Math.abs(x.x-e.x)<2.6&&x.vx*(e.x-x.x)>0);if(p||g?this.seeBlock++:this.seeBlock=0,(p||g)&&this.seeBlock===r.react&&a()<r.block&&!e.airborne&&(this.guardT=14+(a()*14|0),this.guardLow=n.move&&n.move.low),e.state==="atk")this.wasAtk=!0;else if(this.wasAtk){this.wasAtk=!1,this.atkN++,this.comboLeft=r.comboMax;let x=this.atkN%r.burst===0;this.restT=Math.round(r.rest[0]+a()*(r.rest[1]-r.rest[0])*(x?1.6:1))}if(e.state==="hit"||e.state==="launched"?this.wasHit=!0:this.wasHit&&["idle","walk","guard"].includes(e.state)&&(this.wasHit=!1,this.restT=Math.max(this.restT,14+(a()*16|0))),this.restT>0&&["idle","walk","crouch","guard","land"].includes(e.state))return this.restT--,this.restInput(e,n,s,l,h,c,p||g);if(this.guardT>0)return this.guardT--,s.G=1,this.guardLow&&(s.d=1),s[h]=0,s;if(!u)return e.state==="atk"&&e.connected&&this.comboLeft>0&&a()<r.combo*.25?(this.comboLeft--,this.comboPress(e,n,s)):s;if(e.state==="jump")return a()<.06&&!e.airUsed&&(s[a()<.5?"A":"B"]=1),s;if(e.meter>=100&&e.def.ult&&a()<.06){let x=e.def.ult,m=x.reach||8;if(l<m*.85||x.kind!=="cine")return s.U=1,s}switch((this.t%r.think===0||this.plan==="wait")&&this.decide(t,e,n,l),this.plan){case"approach":s[c]=1;break;case"retreat":s[h]=1;break;case"crouch":s.d=1;break;case"jumpin":s.u=1,s[c]=1,this.plan="wait";break;case"poke":this.pokeInput(e,n,s,l);break;case"special":this.specialInput(e,n,s,l);break;case"grab":s.D=1,this.plan="wait";break;case"guard":s.G=1;break}return s}restInput(t,e,n,s,r,a,o){let l=this.rng;return o&&l()<this.L.block?(n.G=1,n):s<1.7?(l()<.6&&(n[r]=1),n):(s>5.5&&l()<.5&&(n[a]=1),this.restT%40===0&&l()<.15&&(n.d=1),n)}decide(t,e,n,s){let r=this.L,a=this.rng,o=e.def.specials.some((u,d)=>u.kind==="proj"&&e.cd[d]<=0),l=e.st.stance==="crawl",c=["pak_rt","mak_ipeh","wibu_akut","anak_kos","emak_marpuah","satpam","emak"].includes(e.id);if(n.state==="down"||n.state==="getup"){this.plan=s>1.4?"approach":"poke";return}if(a()<.06&&!l){this.plan="jumpin";return}if(s>5&&o&&a()<r.special){this.plan="special";return}if(s>4.2){this.plan=c&&a()<.35?"special":"approach";return}if(s>2){let u=a();u<r.special*.6?this.plan="special":u<r.aggr+.3?this.plan="approach":c?this.plan="retreat":this.plan="wait";return}let h=a();h<r.aggr?this.plan="poke":h<r.aggr+.12?this.plan="grab":h<r.aggr+.2?this.plan="guard":h<r.aggr+.3?this.plan="retreat":this.plan="wait"}pokeInput(t,e,n,s){let r=this.rng,a=t.def.mod,o=1.4*t.size;if(s>o+.5){n[e.x>t.x?"r":"l"]=1,this.plan="wait";return}let l=r();l<.5?n.A=1:l<.75?n.B=1:l<.85?(n.d=1,n.B=1):l<.92?(n.u=1,n.B=1):n.C=1,this.plan="wait"}specialInput(t,e,n,s){let r=this.rng,a=[];if(t.def.specials.forEach((l,c)=>{if(t.cd[c]>0)return;let h=1;l.kind==="proj"?h=s>3?4:.5:l.kind==="barrier"?h=s<4?1.5:.5:l.kind==="zone"?h=s>1.5&&s<4.5?2:.3:l.kind==="dash"?h=s>1.5&&s<5?3:.3:l.kind==="melee"?h=s<(l.box?l.box[1]*t.size:2)?3:.2:l.kind==="teleport"?h=s>2.5?2:.5:l.kind==="buff"?h=t.st.mode?0:1:l.kind==="counter"?h=s<2.5?1.2:.1:l.kind==="style"?h=r()<.2?1:0:l.kind==="stance"?h=r()<.1?1:0:l.kind==="taunt"?h=s<5?1:0:l.kind==="fxzone"&&(h=.6);for(let u=0;u<h*4;u++)a.push(c)}),!a.length){this.plan="wait";return}let o=a[r()*a.length|0];o===1?n[t.face>0?"r":"l"]=1:o===2&&(n.d=1),n.C=1,this.plan="wait"}comboPress(t,e,n){let s=this.rng,r=t.move;return r&&r.rank<2&&s()<.5?n.B=1:r&&r.rank<3&&s()<.4?(n.C=1,s()<.4&&(n[t.face>0?"r":"l"]=1)):n.A=1,n}dummyInput(t,e){let n=this.dummy;return n==="crouch"?e.d=1:n==="jump"&&t.state==="idle"?e.u=1:n==="guard"?e.G=1:n==="guardlow"&&(e.G=1,e.d=1),e}};var vh=0,Al=1,yh=2;var Rc=1,bh=2,wn=3,dn=0,Oe=1,nn=2,Gn=0,zi=1,Tl=2,El=3,Rl=4,Mh=5,oi=100,Sh=101,wh=102,Ah=103,Th=104,Eh=200,Rh=201,Ch=202,Ph=203,Ra=204,Ca=205,Ih=206,kh=207,Lh=208,Uh=209,Dh=210,Nh=211,Fh=212,Oh=213,Bh=214,Pa=0,Ia=1,ka=2,Wi=3,La=4,Ua=5,Da=6,Na=7,qo=0,zh=1,Hh=2,Wn=0,Vh=1,Gh=2,Wh=3,Xh=4,qh=5,Yh=6,$h=7;var Cc=300,Xi=301,qi=302,Fa=303,Oa=304,Dr=306,Yi=1e3,hn=1001,Ba=1002,qe=1003,Kh=1004;var Oi=1005;var un=1006,Jr=1007;var ci=1008;var Pn=1009,Pc=1010,Ic=1011,gs=1012,Yo=1013,hi=1014,Tn=1015,bs=1016,$o=1017,Ko=1018,$i=1020,kc=35902,Lc=1021,Uc=1022,sn=1023,Dc=1024,Nc=1025,Hi=1026,Ki=1027,Fc=1028,Jo=1029,Oc=1030,Zo=1031;var jo=1033,rr=33776,ar=33777,or=33778,lr=33779,za=35840,Ha=35841,Va=35842,Ga=35843,Wa=36196,Xa=37492,qa=37496,Ya=37808,$a=37809,Ka=37810,Ja=37811,Za=37812,ja=37813,Qa=37814,to=37815,eo=37816,no=37817,io=37818,so=37819,ro=37820,ao=37821,cr=36492,oo=36494,lo=36495,Bc=36283,co=36284,ho=36285,uo=36286;var hr=2300,fo=2301,Zr=2302,Cl=2400,Pl=2401,Il=2402;var Jh=3200,Zh=3201;var zc=0,jh=1,zn="",Ce="srgb",Qi="srgb-linear",Nr="linear",jt="srgb";var yi=7680;var kl=519,Qh=512,tu=513,eu=514,Hc=515,nu=516,iu=517,su=518,ru=519,po=35044;var Ll="300 es",En=2e3,ur=2001,qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jr=Math.PI/180,mo=180/Math.PI;function Xn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ee[i&255]+Ee[i>>8&255]+Ee[i>>16&255]+Ee[i>>24&255]+"-"+Ee[t&255]+Ee[t>>8&255]+"-"+Ee[t>>16&15|64]+Ee[t>>24&255]+"-"+Ee[e&63|128]+Ee[e>>8&255]+"-"+Ee[e>>16&255]+Ee[e>>24&255]+Ee[n&255]+Ee[n>>8&255]+Ee[n>>16&255]+Ee[n>>24&255]).toLowerCase()}function Fe(i,t,e){return Math.max(t,Math.min(e,i))}function au(i,t){return(i%t+t)%t}function Qr(i,t,e){return(1-e)*i+e*t}function cn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Qt(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Dt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],x=s[0],m=s[3],f=s[6],A=s[1],w=s[4],b=s[7],U=s[2],T=s[5],E=s[8];return r[0]=a*x+o*A+l*U,r[3]=a*m+o*w+l*T,r[6]=a*f+o*b+l*E,r[1]=c*x+h*A+u*U,r[4]=c*m+h*w+u*T,r[7]=c*f+h*b+u*E,r[2]=d*x+p*A+g*U,r[5]=d*m+p*w+g*T,r[8]=d*f+p*b+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=e*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ta.makeScale(t,e)),this}rotate(t){return this.premultiply(ta.makeRotation(-t)),this}translate(t,e){return this.premultiply(ta.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ta=new Pt;function Vc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ou(){let i=dr("canvas");return i.style.display="block",i}var Ul={};function fs(i){i in Ul||(Ul[i]=!0,console.warn(i))}function lu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function cu(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function hu(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var qt={enabled:!0,workingColorSpace:Qi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===jt&&(i.r=Rn(i.r),i.g=Rn(i.g),i.b=Rn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===jt&&(i.r=Vi(i.r),i.g=Vi(i.g),i.b=Vi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===zn?Nr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Rn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Dl=[.64,.33,.3,.6,.15,.06],Nl=[.2126,.7152,.0722],Fl=[.3127,.329],Ol=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bl=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);qt.define({[Qi]:{primaries:Dl,whitePoint:Fl,transfer:Nr,toXYZ:Ol,fromXYZ:Bl,luminanceCoefficients:Nl,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:Dl,whitePoint:Fl,transfer:jt,toXYZ:Ol,fromXYZ:Bl,luminanceCoefficients:Nl,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}});var bi,go=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{bi===void 0&&(bi=dr("canvas")),bi.width=t.width,bi.height=t.height;let n=bi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=bi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=dr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Rn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Rn(e[n]/255)*255):e[n]=Rn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},uu=0,fr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=Xn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ea(s[a].image)):r.push(ea(s[a]))}else r=ea(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ea(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?go.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var du=0,Le=class i extends qn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hn,s=hn,r=un,a=ci,o=sn,l=Pn,c=i.DEFAULT_ANISOTROPY,h=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=Xn(),this.name="",this.source=new fr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yi:t.x=t.x-Math.floor(t.x);break;case hn:t.x=t.x<0?0:1;break;case Ba:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yi:t.y=t.y-Math.floor(t.y);break;case hn:t.y=t.y<0?0:1;break;case Ba:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Le.DEFAULT_IMAGE=null;Le.DEFAULT_MAPPING=Cc;Le.DEFAULT_ANISOTROPY=1;var de=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,b=(p+1)/2,U=(f+1)/2,T=(h+d)/4,E=(u+x)/4,k=(g+m)/4;return w>b&&w>U?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=T/n,r=E/n):b>U?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=T/s,r=k/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=E/r,s=k/r),this.set(n,s,r,e),this}let A=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(A)<.001&&(A=1),this.x=(m-g)/A,this.y=(u-x)/A,this.z=(d-h)/A,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xo=class extends qn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Le(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new fr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends xo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},pr=class extends Le{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _o=class extends Le{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==p||h!==g){let m=1-o,f=l*d+c*p+h*g+u*x,A=f>=0?1:-1,w=1-f*f;if(w>Number.EPSILON){let U=Math.sqrt(w),T=Math.atan2(U,f*A);m=Math.sin(m*T)/U,o=Math.sin(o*T)/U}let b=o*A;if(l=l*m+d*b,c=c*m+p*b,h=h*m+g*b,u=u*m+x*b,m===1-o){let U=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=U,c*=U,h*=U,u*=U}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*p-c*d,t[e+1]=l*g+h*d+c*u-o*p,t[e+2]=c*g+h*p+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return na.copy(this).projectOnVector(t),this.sub(na)}reflect(t){return this.sub(na.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},na=new N,zl=new Yn,ui=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Qe):Qe.fromBufferAttribute(r,a),Qe.applyMatrix4(t.matrixWorld),this.expandByPoint(Qe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ds.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ds.copy(n.boundingBox)),Ds.applyMatrix4(t.matrixWorld),this.union(Ds)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qe),Qe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(as),Ns.subVectors(this.max,as),Mi.subVectors(t.a,as),Si.subVectors(t.b,as),wi.subVectors(t.c,as),Un.subVectors(Si,Mi),Dn.subVectors(wi,Si),ti.subVectors(Mi,wi);let e=[0,-Un.z,Un.y,0,-Dn.z,Dn.y,0,-ti.z,ti.y,Un.z,0,-Un.x,Dn.z,0,-Dn.x,ti.z,0,-ti.x,-Un.y,Un.x,0,-Dn.y,Dn.x,0,-ti.y,ti.x,0];return!ia(e,Mi,Si,wi,Ns)||(e=[1,0,0,0,1,0,0,0,1],!ia(e,Mi,Si,wi,Ns))?!1:(Fs.crossVectors(Un,Dn),e=[Fs.x,Fs.y,Fs.z],ia(e,Mi,Si,wi,Ns))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},vn=[new N,new N,new N,new N,new N,new N,new N,new N],Qe=new N,Ds=new ui,Mi=new N,Si=new N,wi=new N,Un=new N,Dn=new N,ti=new N,as=new N,Ns=new N,Fs=new N,ei=new N;function ia(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ei.fromArray(i,r);let o=s.x*Math.abs(ei.x)+s.y*Math.abs(ei.y)+s.z*Math.abs(ei.z),l=t.dot(ei),c=e.dot(ei),h=n.dot(ei);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var fu=new ui,os=new N,sa=new N,xs=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):fu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;os.subVectors(t,this.center);let e=os.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(os,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(os.copy(t.center).add(sa)),this.expandByPoint(os.copy(t.center).sub(sa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},yn=new N,ra=new N,Os=new N,Nn=new N,aa=new N,Bs=new N,oa=new N,vo=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yn.copy(this.origin).addScaledVector(this.direction,e),yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ra.copy(t).add(e).multiplyScalar(.5),Os.copy(e).sub(t).normalize(),Nn.copy(this.origin).sub(ra);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Os),o=Nn.dot(this.direction),l=-Nn.dot(Os),c=Nn.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ra).addScaledVector(Os,d),p}intersectSphere(t,e){yn.subVectors(t.center,this.origin);let n=yn.dot(this.direction),s=yn.dot(yn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,yn)!==null}intersectTriangle(t,e,n,s,r){aa.subVectors(e,t),Bs.subVectors(n,t),oa.crossVectors(aa,Bs);let a=this.direction.dot(oa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Nn.subVectors(this.origin,t);let l=o*this.direction.dot(Bs.crossVectors(Nn,Bs));if(l<0)return null;let c=o*this.direction.dot(aa.cross(Nn));if(c<0||l+c>a)return null;let h=-o*Nn.dot(oa);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ce=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,d,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,p,g,x,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,p,g,x,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ai.setFromMatrixColumn(t,0).length(),r=1/Ai.setFromMatrixColumn(t,1).length(),a=1/Ai.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,g=c*h,x=c*u;e[0]=d+x*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,g=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,p=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pu,t,mu)}lookAt(t,e,n){let s=this.elements;return Ge.subVectors(t,e),Ge.lengthSq()===0&&(Ge.z=1),Ge.normalize(),Fn.crossVectors(n,Ge),Fn.lengthSq()===0&&(Math.abs(n.z)===1?Ge.x+=1e-4:Ge.z+=1e-4,Ge.normalize(),Fn.crossVectors(n,Ge)),Fn.normalize(),zs.crossVectors(Ge,Fn),s[0]=Fn.x,s[4]=zs.x,s[8]=Ge.x,s[1]=Fn.y,s[5]=zs.y,s[9]=Ge.y,s[2]=Fn.z,s[6]=zs.z,s[10]=Ge.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],A=n[3],w=n[7],b=n[11],U=n[15],T=s[0],E=s[4],k=s[8],M=s[12],y=s[1],R=s[5],G=s[9],B=s[13],W=s[2],J=s[6],z=s[10],Z=s[14],H=s[3],et=s[7],ct=s[11],yt=s[15];return r[0]=a*T+o*y+l*W+c*H,r[4]=a*E+o*R+l*J+c*et,r[8]=a*k+o*G+l*z+c*ct,r[12]=a*M+o*B+l*Z+c*yt,r[1]=h*T+u*y+d*W+p*H,r[5]=h*E+u*R+d*J+p*et,r[9]=h*k+u*G+d*z+p*ct,r[13]=h*M+u*B+d*Z+p*yt,r[2]=g*T+x*y+m*W+f*H,r[6]=g*E+x*R+m*J+f*et,r[10]=g*k+x*G+m*z+f*ct,r[14]=g*M+x*B+m*Z+f*yt,r[3]=A*T+w*y+b*W+U*H,r[7]=A*E+w*R+b*J+U*et,r[11]=A*k+w*G+b*z+U*ct,r[15]=A*M+w*B+b*Z+U*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],x=t[7],m=t[11],f=t[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*p-n*l*p)+x*(+e*l*p-e*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+m*(+e*c*u-e*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+f*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],x=t[13],m=t[14],f=t[15],A=u*m*c-x*d*c+x*l*p-o*m*p-u*l*f+o*d*f,w=g*d*c-h*m*c-g*l*p+a*m*p+h*l*f-a*d*f,b=h*x*c-g*u*c+g*o*p-a*x*p-h*o*f+a*u*f,U=g*u*l-h*x*l-g*o*d+a*x*d+h*o*m-a*u*m,T=e*A+n*w+s*b+r*U;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return t[0]=A*E,t[1]=(x*d*r-u*m*r-x*s*p+n*m*p+u*s*f-n*d*f)*E,t[2]=(o*m*r-x*l*r+x*s*c-n*m*c-o*s*f+n*l*f)*E,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*p-n*l*p)*E,t[4]=w*E,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*f+e*d*f)*E,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*f-e*l*f)*E,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*p+e*l*p)*E,t[8]=b*E,t[9]=(g*u*r-h*x*r-g*n*p+e*x*p+h*n*f-e*u*f)*E,t[10]=(a*x*r-g*o*r+g*n*c-e*x*c-a*n*f+e*o*f)*E,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*p-e*o*p)*E,t[12]=U*E,t[13]=(h*x*s-g*u*s+g*n*d-e*x*d-h*n*m+e*u*m)*E,t[14]=(g*o*s-a*x*s-g*n*l+e*x*l+a*n*m-e*o*m)*E,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,x=a*h,m=a*u,f=o*u,A=l*c,w=l*h,b=l*u,U=n.x,T=n.y,E=n.z;return s[0]=(1-(x+f))*U,s[1]=(p+b)*U,s[2]=(g-w)*U,s[3]=0,s[4]=(p-b)*T,s[5]=(1-(d+f))*T,s[6]=(m+A)*T,s[7]=0,s[8]=(g+w)*E,s[9]=(m-A)*E,s[10]=(1-(d+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ai.set(s[0],s[1],s[2]).length(),a=Ai.set(s[4],s[5],s[6]).length(),o=Ai.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],tn.copy(this);let c=1/r,h=1/a,u=1/o;return tn.elements[0]*=c,tn.elements[1]*=c,tn.elements[2]*=c,tn.elements[4]*=h,tn.elements[5]*=h,tn.elements[6]*=h,tn.elements[8]*=u,tn.elements[9]*=u,tn.elements[10]*=u,e.setFromRotationMatrix(tn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=En){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,g;if(o===En)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ur)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=En){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*c,p=(n+s)*h,g,x;if(o===En)g=(a+r)*u,x=-2*u;else if(o===ur)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ai=new N,tn=new ce,pu=new N(0,0,0),mu=new N(1,1,1),Fn=new N,zs=new N,Ge=new N,Hl=new ce,Vl=new Yn,fn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Fe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vl.setFromEuler(this),this.setFromQuaternion(Vl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gu=0,Gl=new N,Ti=new Yn,bn=new ce,Hs=new N,ls=new N,xu=new N,_u=new Yn,Wl=new N(1,0,0),Xl=new N(0,1,0),ql=new N(0,0,1),Yl={type:"added"},vu={type:"removed"},Ei={type:"childadded",child:null},la={type:"childremoved",child:null},we=class i extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new fn,n=new Yn,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new Pt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ti.setFromAxisAngle(t,e),this.quaternion.multiply(Ti),this}rotateOnWorldAxis(t,e){return Ti.setFromAxisAngle(t,e),this.quaternion.premultiply(Ti),this}rotateX(t){return this.rotateOnAxis(Wl,t)}rotateY(t){return this.rotateOnAxis(Xl,t)}rotateZ(t){return this.rotateOnAxis(ql,t)}translateOnAxis(t,e){return Gl.copy(t).applyQuaternion(this.quaternion),this.position.add(Gl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wl,t)}translateY(t){return this.translateOnAxis(Xl,t)}translateZ(t){return this.translateOnAxis(ql,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Hs.copy(t):Hs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(ls,Hs,this.up):bn.lookAt(Hs,ls,this.up),this.quaternion.setFromRotationMatrix(bn),s&&(bn.extractRotation(s.matrixWorld),Ti.setFromRotationMatrix(bn),this.quaternion.premultiply(Ti.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yl),Ei.child=t,this.dispatchEvent(Ei),Ei.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vu),la.child=t,this.dispatchEvent(la),la.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yl),Ei.child=t,this.dispatchEvent(Ei),Ei.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,t,xu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,_u,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};we.DEFAULT_UP=new N(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var en=new N,Mn=new N,ca=new N,Sn=new N,Ri=new N,Ci=new N,$l=new N,ha=new N,ua=new N,da=new N,fa=new de,pa=new de,ma=new de,Hn=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),en.subVectors(t,e),s.cross(en);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){en.subVectors(s,e),Mn.subVectors(n,e),ca.subVectors(t,e);let a=en.dot(en),o=en.dot(Mn),l=en.dot(ca),c=Mn.dot(Mn),h=Mn.dot(ca),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Sn)===null?!1:Sn.x>=0&&Sn.y>=0&&Sn.x+Sn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Sn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Sn.x),l.addScaledVector(a,Sn.y),l.addScaledVector(o,Sn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return fa.setScalar(0),pa.setScalar(0),ma.setScalar(0),fa.fromBufferAttribute(t,e),pa.fromBufferAttribute(t,n),ma.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(fa,r.x),a.addScaledVector(pa,r.y),a.addScaledVector(ma,r.z),a}static isFrontFacing(t,e,n,s){return en.subVectors(n,e),Mn.subVectors(t,e),en.cross(Mn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return en.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),en.cross(Mn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ri.subVectors(s,n),Ci.subVectors(r,n),ha.subVectors(t,n);let l=Ri.dot(ha),c=Ci.dot(ha);if(l<=0&&c<=0)return e.copy(n);ua.subVectors(t,s);let h=Ri.dot(ua),u=Ci.dot(ua);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ri,a);da.subVectors(t,r);let p=Ri.dot(da),g=Ci.dot(da);if(g>=0&&p<=g)return e.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Ci,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return $l.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector($l,o);let f=1/(m+x+d);return a=x*f,o=d*f,e.copy(n).addScaledVector(Ri,a).addScaledVector(Ci,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},Vs={h:0,s:0,l:0};function ga(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,qt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=qt.workingColorSpace){if(t=au(t,1),e=Fe(e,0,1),n=Fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ga(a,r,t+1/3),this.g=ga(a,r,t),this.b=ga(a,r,t-1/3)}return qt.toWorkingColorSpace(this,s),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){let n=Gc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Rn(t.r),this.g=Rn(t.g),this.b=Rn(t.b),this}copyLinearToSRGB(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return qt.fromWorkingColorSpace(Re.copy(this),t),Math.round(Fe(Re.r*255,0,255))*65536+Math.round(Fe(Re.g*255,0,255))*256+Math.round(Fe(Re.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.fromWorkingColorSpace(Re.copy(this),e);let n=Re.r,s=Re.g,r=Re.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=qt.workingColorSpace){return qt.fromWorkingColorSpace(Re.copy(this),e),t.r=Re.r,t.g=Re.g,t.b=Re.b,t}getStyle(t=Ce){qt.fromWorkingColorSpace(Re.copy(this),t);let e=Re.r,n=Re.g,s=Re.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(On),this.setHSL(On.h+t,On.s+e,On.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(On),t.getHSL(Vs);let n=Qr(On.h,Vs.h,e),s=Qr(On.s,Vs.s,e),r=Qr(On.l,Vs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Re=new Ot;Ot.NAMES=Gc;var yu=0,$n=class extends qn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=Xn(),this.name="",this.blending=zi,this.side=dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ra,this.blendDst=Ca,this.blendEquation=oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yi,this.stencilZFail=yi,this.stencilZPass=yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zi&&(n.blending=this.blending),this.side!==dn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ra&&(n.blendSrc=this.blendSrc),this.blendDst!==Ca&&(n.blendDst=this.blendDst),this.blendEquation!==oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Wi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ji=class extends $n{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ge=new N,Gs=new Dt,ve=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=po,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Gs.fromBufferAttribute(this,e),Gs.applyMatrix3(t),this.setXY(e,Gs.x,Gs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix3(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=cn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=cn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=cn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=cn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array),s=Qt(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array),s=Qt(s,this.array),r=Qt(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==po&&(t.usage=this.usage),t}};var gr=class extends ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var xr=class extends ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Cn=class extends ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},bu=0,Je=new ce,xa=new we,Pi=new N,We=new ui,cs=new ui,Se=new N,pn=class i extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vc(t)?xr:gr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Pt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Je.makeRotationFromQuaternion(t),this.applyMatrix4(Je),this}rotateX(t){return Je.makeRotationX(t),this.applyMatrix4(Je),this}rotateY(t){return Je.makeRotationY(t),this.applyMatrix4(Je),this}rotateZ(t){return Je.makeRotationZ(t),this.applyMatrix4(Je),this}translate(t,e,n){return Je.makeTranslation(t,e,n),this.applyMatrix4(Je),this}scale(t,e,n){return Je.makeScale(t,e,n),this.applyMatrix4(Je),this}lookAt(t){return xa.lookAt(t),xa.updateMatrix(),this.applyMatrix4(xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pi).negate(),this.translate(Pi.x,Pi.y,Pi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Cn(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];We.setFromBufferAttribute(r),this.morphTargetsRelative?(Se.addVectors(this.boundingBox.min,We.min),this.boundingBox.expandByPoint(Se),Se.addVectors(this.boundingBox.max,We.max),this.boundingBox.expandByPoint(Se)):(this.boundingBox.expandByPoint(We.min),this.boundingBox.expandByPoint(We.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(We.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];cs.setFromBufferAttribute(o),this.morphTargetsRelative?(Se.addVectors(We.min,cs.min),We.expandByPoint(Se),Se.addVectors(We.max,cs.max),We.expandByPoint(Se)):(We.expandByPoint(cs.min),We.expandByPoint(cs.max))}We.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Se.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Se));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Se.fromBufferAttribute(o,c),l&&(Pi.fromBufferAttribute(t,c),Se.add(Pi)),s=Math.max(s,n.distanceToSquared(Se))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let k=0;k<n.count;k++)o[k]=new N,l[k]=new N;let c=new N,h=new N,u=new N,d=new Dt,p=new Dt,g=new Dt,x=new N,m=new N;function f(k,M,y){c.fromBufferAttribute(n,k),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,k),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(R),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),o[k].add(x),o[M].add(x),o[y].add(x),l[k].add(m),l[M].add(m),l[y].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let k=0,M=A.length;k<M;++k){let y=A[k],R=y.start,G=y.count;for(let B=R,W=R+G;B<W;B+=3)f(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let w=new N,b=new N,U=new N,T=new N;function E(k){U.fromBufferAttribute(s,k),T.copy(U);let M=o[k];w.copy(M),w.sub(U.multiplyScalar(U.dot(M))).normalize(),b.crossVectors(T,M);let R=b.dot(l[k])<0?-1:1;a.setXYZW(k,w.x,w.y,w.z,R)}for(let k=0,M=A.length;k<M;++k){let y=A[k],R=y.start,G=y.count;for(let B=R,W=R+G;B<W;B+=3)E(t.getX(B+0)),E(t.getX(B+1)),E(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Se.fromBufferAttribute(t,e),Se.normalize(),t.setXYZ(e,Se.x,Se.y,Se.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new ve(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kl=new ce,ni=new vo,Ws=new xs,Jl=new N,Xs=new N,qs=new N,Ys=new N,_a=new N,$s=new N,Zl=new N,Ks=new N,Xe=class extends we{constructor(t=new pn,e=new Ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){$s.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(_a.fromBufferAttribute(u,t),a?$s.addScaledVector(_a,h):$s.addScaledVector(_a.sub(e),h))}e.add($s)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ws.copy(n.boundingSphere),Ws.applyMatrix4(r),ni.copy(t.ray).recast(t.near),!(Ws.containsPoint(ni.origin)===!1&&(ni.intersectSphere(Ws,Jl)===null||ni.origin.distanceToSquared(Jl)>(t.far-t.near)**2))&&(Kl.copy(r).invert(),ni.copy(t.ray).applyMatrix4(Kl),!(n.boundingBox!==null&&ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ni)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=a[m.materialIndex],A=Math.max(m.start,p.start),w=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=A,U=w;b<U;b+=3){let T=o.getX(b),E=o.getX(b+1),k=o.getX(b+2);s=Js(this,f,t,n,c,h,u,T,E,k),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let A=o.getX(m),w=o.getX(m+1),b=o.getX(m+2);s=Js(this,a,t,n,c,h,u,A,w,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=a[m.materialIndex],A=Math.max(m.start,p.start),w=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=A,U=w;b<U;b+=3){let T=b,E=b+1,k=b+2;s=Js(this,f,t,n,c,h,u,T,E,k),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let A=m,w=m+1,b=m+2;s=Js(this,a,t,n,c,h,u,A,w,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Mu(i,t,e,n,s,r,a,o){let l;if(t.side===Oe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===dn,o),l===null)return null;Ks.copy(o),Ks.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ks);return c<e.near||c>e.far?null:{distance:c,point:Ks.clone(),object:i}}function Js(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Xs),i.getVertexPosition(l,qs),i.getVertexPosition(c,Ys);let h=Mu(i,t,e,n,Xs,qs,Ys,Zl);if(h){let u=new N;Hn.getBarycoord(Zl,Xs,qs,Ys,u),s&&(h.uv=Hn.getInterpolatedAttribute(s,o,l,c,u,new Dt)),r&&(h.uv1=Hn.getInterpolatedAttribute(r,o,l,c,u,new Dt)),a&&(h.normal=Hn.getInterpolatedAttribute(a,o,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};Hn.getNormal(Xs,qs,Ys,d.normal),h.face=d,h.barycoord=u}return h}var _s=class i extends pn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Cn(c,3)),this.setAttribute("normal",new Cn(h,3)),this.setAttribute("uv",new Cn(u,2));function g(x,m,f,A,w,b,U,T,E,k,M){let y=b/E,R=U/k,G=b/2,B=U/2,W=T/2,J=E+1,z=k+1,Z=0,H=0,et=new N;for(let ct=0;ct<z;ct++){let yt=ct*R-B;for(let Lt=0;Lt<J;Lt++){let te=Lt*y-G;et[x]=te*A,et[m]=yt*w,et[f]=W,c.push(et.x,et.y,et.z),et[x]=0,et[m]=0,et[f]=T>0?1:-1,h.push(et.x,et.y,et.z),u.push(Lt/E),u.push(1-ct/k),Z+=1}}for(let ct=0;ct<k;ct++)for(let yt=0;yt<E;yt++){let Lt=d+yt+J*ct,te=d+yt+J*(ct+1),q=d+(yt+1)+J*(ct+1),tt=d+(yt+1)+J*ct;l.push(Lt,te,tt),l.push(te,q,tt),H+=6}o.addGroup(p,H,M),p+=H,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Zi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ie(i){let t={};for(let e=0;e<i.length;e++){let n=Zi(i[e]);for(let s in n)t[s]=n[s]}return t}function Su(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Wc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}var wu={clone:Zi,merge:Ie},Au=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends $n{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Au,this.fragmentShader=Tu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zi(t.uniforms),this.uniformsGroups=Su(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},_r=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=En}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bn=new N,jl=new Dt,Ql=new Dt,ke=class extends _r{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=mo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(jr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mo*2*Math.atan(Math.tan(jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z),Bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z)}getViewSize(t,e){return this.getViewBounds(t,jl,Ql),e.subVectors(Ql,jl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(jr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ii=-90,ki=1,yo=class extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ke(Ii,ki,t,e);s.layers=this.layers,this.add(s);let r=new ke(Ii,ki,t,e);r.layers=this.layers,this.add(r);let a=new ke(Ii,ki,t,e);a.layers=this.layers,this.add(a);let o=new ke(Ii,ki,t,e);o.layers=this.layers,this.add(o);let l=new ke(Ii,ki,t,e);l.layers=this.layers,this.add(l);let c=new ke(Ii,ki,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===En)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},vr=class extends Le{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Xi,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bo=class extends In{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new vr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:un}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new _s(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:Zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Oe,blending:Gn});r.uniforms.tEquirect.value=e;let a=new Xe(s,r),o=e.minFilter;return e.minFilter===ci&&(e.minFilter=un),new yo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},va=new N,Eu=new N,Ru=new Pt,An=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=va.subVectors(n,e).cross(Eu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(va),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ru.getNormalMatrix(t),s=this.coplanarPoint(va).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ii=new xs,Zs=new N,vs=class{constructor(t=new An,e=new An,n=new An,s=new An,r=new An,a=new An){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=En){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],x=s[10],m=s[11],f=s[12],A=s[13],w=s[14],b=s[15];if(n[0].setComponents(l-r,d-c,m-p,b-f).normalize(),n[1].setComponents(l+r,d+c,m+p,b+f).normalize(),n[2].setComponents(l+a,d+h,m+g,b+A).normalize(),n[3].setComponents(l-a,d-h,m-g,b-A).normalize(),n[4].setComponents(l-o,d-u,m-x,b-w).normalize(),e===En)n[5].setComponents(l+o,d+u,m+x,b+w).normalize();else if(e===ur)n[5].setComponents(o,u,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ii)}intersectsSprite(t){return ii.center.set(0,0,0),ii.radius=.7071067811865476,ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(ii)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Zs.x=s.normal.x>0?t.max.x:t.min.x,Zs.y=s.normal.y>0?t.max.y:t.min.y,Zs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zs)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Xc(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Cu(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var yr=class i extends pn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let A=f*d-a;for(let w=0;w<c;w++){let b=w*u-r;g.push(b,-A,0),x.push(0,0,1),m.push(w/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let A=0;A<o;A++){let w=A+c*f,b=A+c*(f+1),U=A+1+c*(f+1),T=A+1+c*f;p.push(w,b,T),p.push(b,U,T)}this.setIndex(p),this.setAttribute("position",new Cn(g,3)),this.setAttribute("normal",new Cn(x,3)),this.setAttribute("uv",new Cn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Pu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Iu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ku=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Du=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Fu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ou=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Bu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vu=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Gu=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Wu=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Xu=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,qu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$u=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ku=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ju=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ju=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Qu=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,td=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ed=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,nd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,id=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ad="gl_FragColor = linearToOutputTexel( gl_FragColor );",od=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ld=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,cd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ud=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,md=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,_d=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Md=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Sd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ad=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Td=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ed=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Rd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Cd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Pd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Id=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ld=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ud=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Od=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Bd=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xd=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,qd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,$d=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Kd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jd=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Qd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ef=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,af=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,of=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,df=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ff=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,pf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,mf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,gf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xf=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,_f=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vf=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,yf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sf=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,wf=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Af=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Tf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ef=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Rf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Cf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,If=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Df=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ff=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Of=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Bf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,zf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vf=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Gf=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Wf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Xf=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qf=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Yf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$f=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Kf=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jf=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Zf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,jf=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ep=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,np=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ip=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,rp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ap=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,op=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,lp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,cp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,kt={alphahash_fragment:Pu,alphahash_pars_fragment:Iu,alphamap_fragment:ku,alphamap_pars_fragment:Lu,alphatest_fragment:Uu,alphatest_pars_fragment:Du,aomap_fragment:Nu,aomap_pars_fragment:Fu,batching_pars_vertex:Ou,batching_vertex:Bu,begin_vertex:zu,beginnormal_vertex:Hu,bsdfs:Vu,iridescence_fragment:Gu,bumpmap_pars_fragment:Wu,clipping_planes_fragment:Xu,clipping_planes_pars_fragment:qu,clipping_planes_pars_vertex:Yu,clipping_planes_vertex:$u,color_fragment:Ku,color_pars_fragment:Ju,color_pars_vertex:Zu,color_vertex:ju,common:Qu,cube_uv_reflection_fragment:td,defaultnormal_vertex:ed,displacementmap_pars_vertex:nd,displacementmap_vertex:id,emissivemap_fragment:sd,emissivemap_pars_fragment:rd,colorspace_fragment:ad,colorspace_pars_fragment:od,envmap_fragment:ld,envmap_common_pars_fragment:cd,envmap_pars_fragment:hd,envmap_pars_vertex:ud,envmap_physical_pars_fragment:Md,envmap_vertex:dd,fog_vertex:fd,fog_pars_vertex:pd,fog_fragment:md,fog_pars_fragment:gd,gradientmap_pars_fragment:xd,lightmap_pars_fragment:_d,lights_lambert_fragment:vd,lights_lambert_pars_fragment:yd,lights_pars_begin:bd,lights_toon_fragment:Sd,lights_toon_pars_fragment:wd,lights_phong_fragment:Ad,lights_phong_pars_fragment:Td,lights_physical_fragment:Ed,lights_physical_pars_fragment:Rd,lights_fragment_begin:Cd,lights_fragment_maps:Pd,lights_fragment_end:Id,logdepthbuf_fragment:kd,logdepthbuf_pars_fragment:Ld,logdepthbuf_pars_vertex:Ud,logdepthbuf_vertex:Dd,map_fragment:Nd,map_pars_fragment:Fd,map_particle_fragment:Od,map_particle_pars_fragment:Bd,metalnessmap_fragment:zd,metalnessmap_pars_fragment:Hd,morphinstance_vertex:Vd,morphcolor_vertex:Gd,morphnormal_vertex:Wd,morphtarget_pars_vertex:Xd,morphtarget_vertex:qd,normal_fragment_begin:Yd,normal_fragment_maps:$d,normal_pars_fragment:Kd,normal_pars_vertex:Jd,normal_vertex:Zd,normalmap_pars_fragment:jd,clearcoat_normal_fragment_begin:Qd,clearcoat_normal_fragment_maps:tf,clearcoat_pars_fragment:ef,iridescence_pars_fragment:nf,opaque_fragment:sf,packing:rf,premultiplied_alpha_fragment:af,project_vertex:of,dithering_fragment:lf,dithering_pars_fragment:cf,roughnessmap_fragment:hf,roughnessmap_pars_fragment:uf,shadowmap_pars_fragment:df,shadowmap_pars_vertex:ff,shadowmap_vertex:pf,shadowmask_pars_fragment:mf,skinbase_vertex:gf,skinning_pars_vertex:xf,skinning_vertex:_f,skinnormal_vertex:vf,specularmap_fragment:yf,specularmap_pars_fragment:bf,tonemapping_fragment:Mf,tonemapping_pars_fragment:Sf,transmission_fragment:wf,transmission_pars_fragment:Af,uv_pars_fragment:Tf,uv_pars_vertex:Ef,uv_vertex:Rf,worldpos_vertex:Cf,background_vert:Pf,background_frag:If,backgroundCube_vert:kf,backgroundCube_frag:Lf,cube_vert:Uf,cube_frag:Df,depth_vert:Nf,depth_frag:Ff,distanceRGBA_vert:Of,distanceRGBA_frag:Bf,equirect_vert:zf,equirect_frag:Hf,linedashed_vert:Vf,linedashed_frag:Gf,meshbasic_vert:Wf,meshbasic_frag:Xf,meshlambert_vert:qf,meshlambert_frag:Yf,meshmatcap_vert:$f,meshmatcap_frag:Kf,meshnormal_vert:Jf,meshnormal_frag:Zf,meshphong_vert:jf,meshphong_frag:Qf,meshphysical_vert:tp,meshphysical_frag:ep,meshtoon_vert:np,meshtoon_frag:ip,points_vert:sp,points_frag:rp,shadow_vert:ap,shadow_frag:op,sprite_vert:lp,sprite_frag:cp},nt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},ln={basic:{uniforms:Ie([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:Ie([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:Ie([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:Ie([nt.common,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.roughnessmap,nt.metalnessmap,nt.fog,nt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:Ie([nt.common,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.gradientmap,nt.fog,nt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:Ie([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:Ie([nt.points,nt.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:Ie([nt.common,nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:Ie([nt.common,nt.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:Ie([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:Ie([nt.sprite,nt.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:Ie([nt.common,nt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:Ie([nt.lights,nt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};ln.physical={uniforms:Ie([ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var js={r:0,b:0,g:0},si=new fn,hp=new ce;function up(i,t,e,n,s,r,a){let o=new Ot(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(A){let w=A.isScene===!0?A.background:null;return w&&w.isTexture&&(w=(A.backgroundBlurriness>0?e:t).get(w)),w}function x(A){let w=!1,b=g(A);b===null?f(o,l):b&&b.isColor&&(f(b,1),w=!0);let U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,a):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(A,w){let b=g(w);b&&(b.isCubeTexture||b.mapping===Dr)?(h===void 0&&(h=new Xe(new _s(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:Zi(ln.backgroundCube.uniforms),vertexShader:ln.backgroundCube.vertexShader,fragmentShader:ln.backgroundCube.fragmentShader,side:Oe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),si.copy(w.backgroundRotation),si.x*=-1,si.y*=-1,si.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hp.makeRotationFromEuler(si)),h.material.toneMapped=qt.getTransfer(b.colorSpace)!==jt,(u!==b||d!==b.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,p=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Xe(new yr(2,2),new mn({name:"BackgroundMaterial",uniforms:Zi(ln.background.uniforms),vertexShader:ln.background.vertexShader,fragmentShader:ln.background.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=qt.getTransfer(b.colorSpace)!==jt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,p=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function f(A,w){A.getRGB(js,Wc(i)),n.buffers.color.setClear(js.r,js.g,js.b,w,a)}return{getClearColor:function(){return o},setClearColor:function(A,w=1){o.set(A),l=w,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,f(o,l)},render:x,addToRenderList:m}}function dp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(y,R,G,B,W){let J=!1,z=u(B,G,R);r!==z&&(r=z,c(r.object)),J=p(y,B,G,W),J&&g(y,B,G,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,b(y,R,G,B),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,R,G){let B=G.wireframe===!0,W=n[y.id];W===void 0&&(W={},n[y.id]=W);let J=W[R.id];J===void 0&&(J={},W[R.id]=J);let z=J[B];return z===void 0&&(z=d(l()),J[B]=z),z}function d(y){let R=[],G=[],B=[];for(let W=0;W<e;W++)R[W]=0,G[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:G,attributeDivisors:B,object:y,attributes:{},index:null}}function p(y,R,G,B){let W=r.attributes,J=R.attributes,z=0,Z=G.getAttributes();for(let H in Z)if(Z[H].location>=0){let ct=W[H],yt=J[H];if(yt===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(yt=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(yt=y.instanceColor)),ct===void 0||ct.attribute!==yt||yt&&ct.data!==yt.data)return!0;z++}return r.attributesNum!==z||r.index!==B}function g(y,R,G,B){let W={},J=R.attributes,z=0,Z=G.getAttributes();for(let H in Z)if(Z[H].location>=0){let ct=J[H];ct===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor));let yt={};yt.attribute=ct,ct&&ct.data&&(yt.data=ct.data),W[H]=yt,z++}r.attributes=W,r.attributesNum=z,r.index=B}function x(){let y=r.newAttributes;for(let R=0,G=y.length;R<G;R++)y[R]=0}function m(y){f(y,0)}function f(y,R){let G=r.newAttributes,B=r.enabledAttributes,W=r.attributeDivisors;G[y]=1,B[y]===0&&(i.enableVertexAttribArray(y),B[y]=1),W[y]!==R&&(i.vertexAttribDivisor(y,R),W[y]=R)}function A(){let y=r.newAttributes,R=r.enabledAttributes;for(let G=0,B=R.length;G<B;G++)R[G]!==y[G]&&(i.disableVertexAttribArray(G),R[G]=0)}function w(y,R,G,B,W,J,z){z===!0?i.vertexAttribIPointer(y,R,G,W,J):i.vertexAttribPointer(y,R,G,B,W,J)}function b(y,R,G,B){x();let W=B.attributes,J=G.getAttributes(),z=R.defaultAttributeValues;for(let Z in J){let H=J[Z];if(H.location>=0){let et=W[Z];if(et===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(et=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(et=y.instanceColor)),et!==void 0){let ct=et.normalized,yt=et.itemSize,Lt=t.get(et);if(Lt===void 0)continue;let te=Lt.buffer,q=Lt.type,tt=Lt.bytesPerElement,gt=q===i.INT||q===i.UNSIGNED_INT||et.gpuType===Yo;if(et.isInterleavedBufferAttribute){let st=et.data,wt=st.stride,Et=et.offset;if(st.isInstancedInterleavedBuffer){for(let Ut=0;Ut<H.locationSize;Ut++)f(H.location+Ut,st.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Ut=0;Ut<H.locationSize;Ut++)m(H.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Ut=0;Ut<H.locationSize;Ut++)w(H.location+Ut,yt/H.locationSize,q,ct,wt*tt,(Et+yt/H.locationSize*Ut)*tt,gt)}else{if(et.isInstancedBufferAttribute){for(let st=0;st<H.locationSize;st++)f(H.location+st,et.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let st=0;st<H.locationSize;st++)m(H.location+st);i.bindBuffer(i.ARRAY_BUFFER,te);for(let st=0;st<H.locationSize;st++)w(H.location+st,yt/H.locationSize,q,ct,yt*tt,yt/H.locationSize*st*tt,gt)}}else if(z!==void 0){let ct=z[Z];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(H.location,ct);break;case 3:i.vertexAttrib3fv(H.location,ct);break;case 4:i.vertexAttrib4fv(H.location,ct);break;default:i.vertexAttrib1fv(H.location,ct)}}}}A()}function U(){k();for(let y in n){let R=n[y];for(let G in R){let B=R[G];for(let W in B)h(B[W].object),delete B[W];delete R[G]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;let R=n[y.id];for(let G in R){let B=R[G];for(let W in B)h(B[W].object),delete B[W];delete R[G]}delete n[y.id]}function E(y){for(let R in n){let G=n[R];if(G[y.id]===void 0)continue;let B=G[y.id];for(let W in B)h(B[W].object),delete B[W];delete G[y.id]}}function k(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:M,dispose:U,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:A}}function fp(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function l(c,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function pp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==sn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let k=E===bs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Pn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Tn&&!k)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:A,maxVaryings:w,maxFragmentUniforms:b,vertexTextures:U,maxSamples:T}}function mp(i){let t=this,e=null,n=0,s=!1,r=!1,a=new An,o=new Pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let A=r?0:n,w=A*4,b=f.clippingState||null;l.value=b,b=h(g,d,w,p);for(let U=0;U!==w;++U)b[U]=e[U];f.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let f=p+x*4,A=d.matrixWorldInverse;o.getNormalMatrix(A),(m===null||m.length<f)&&(m=new Float32Array(f));for(let w=0,b=p;w!==x;++w,b+=4)a.copy(u[w]).applyMatrix4(A,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function gp(i){let t=new WeakMap;function e(a,o){return o===Fa?a.mapping=Xi:o===Oa&&(a.mapping=qi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Fa||o===Oa)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new bo(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var br=class extends _r{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bi=4,tc=[.125,.215,.35,.446,.526,.582],li=20,ya=new br,ec=new Ot,ba=null,Ma=0,Sa=0,wa=!1,ai=(1+Math.sqrt(5))/2,Li=1/ai,nc=[new N(-ai,Li,0),new N(ai,Li,0),new N(-Li,0,ai),new N(Li,0,ai),new N(0,ai,-Li),new N(0,ai,Li),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Mr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ba=this._renderer.getRenderTarget(),Ma=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ba,Ma,Sa),this._renderer.xr.enabled=wa,t.scissorTest=!1,Qs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xi||t.mapping===qi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ba=this._renderer.getRenderTarget(),Ma=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:un,minFilter:un,generateMipmaps:!1,type:bs,format:sn,colorSpace:Qi,depthBuffer:!1},s=ic(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ic(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xp(r)),this._blurMaterial=_p(r,t,e)}return s}_compileMaterial(t){let e=new Xe(this._lodPlanes[0],t);this._renderer.compile(e,ya)}_sceneToCubeUV(t,e,n,s){let o=new ke(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(ec),h.toneMapping=Wn,h.autoClear=!1;let p=new Ji({name:"PMREM.Background",side:Oe,depthWrite:!1,depthTest:!1}),g=new Xe(new _s,p),x=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(ec),x=!0);for(let f=0;f<6;f++){let A=f%3;A===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):A===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));let w=this._cubeSize;Qs(s,A*w,f>2?w:0,w,w),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Xi||t.mapping===qi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Xe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Qs(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ya)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=nc[(s-r-1)%nc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Xe(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*li-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):li;m>li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${li}`);let f=[],A=0;for(let E=0;E<li;++E){let k=E/x,M=Math.exp(-k*k/2);f.push(M),E===0?A+=M:E<m&&(A+=2*M)}for(let E=0;E<f.length;E++)f[E]=f[E]/A;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-n;let b=this._sizeLods[s],U=3*b*(s>w-Bi?s-w+Bi:0),T=4*(this._cubeSize-b);Qs(e,U,T,3*b,2*b),l.setRenderTarget(e),l.render(u,ya)}};function xp(i){let t=[],e=[],n=[],s=i,r=i-Bi+1+tc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Bi?l=tc[a-i+Bi-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,f=1,A=new Float32Array(x*g*p),w=new Float32Array(m*g*p),b=new Float32Array(f*g*p);for(let T=0;T<p;T++){let E=T%3*2/3-1,k=T>2?0:-1,M=[E,k,0,E+2/3,k,0,E+2/3,k+1,0,E,k,0,E+2/3,k+1,0,E,k+1,0];A.set(M,x*g*T),w.set(d,m*g*T);let y=[T,T,T,T,T,T];b.set(y,f*g*T)}let U=new pn;U.setAttribute("position",new ve(A,x)),U.setAttribute("uv",new ve(w,m)),U.setAttribute("faceIndex",new ve(b,f)),t.push(U),s>Bi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ic(i,t,e){let n=new In(i,t,e);return n.texture.mapping=Dr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qs(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function _p(i,t,e){let n=new Float32Array(li),s=new N(0,1,0);return new mn({name:"SphericalGaussianBlur",defines:{n:li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function sc(){return new mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function rc(){return new mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Qo(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function vp(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Fa||l===Oa,h=l===Xi||l===qi;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Mr(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Mr(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function yp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&fs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function bp(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,f=x.length;m<f;m++)t.remove(x[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let x=p[g];for(let m=0,f=x.length;m<f;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let A=p.array;x=p.version;for(let w=0,b=A.length;w<b;w+=3){let U=A[w+0],T=A[w+1],E=A[w+2];d.push(U,T,T,E,E,U)}}else if(g!==void 0){let A=g.array;x=g.version;for(let w=0,b=A.length/3-1;w<b;w+=3){let U=w+0,T=w+1,E=w+2;d.push(U,T,T,E,E,U)}}else return;let m=new(Vc(d)?xr:gr)(d,1);m.version=x;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Mp(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*a),e.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function u(d,p,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,x,0,g);let f=0;for(let A=0;A<g;A++)f+=p[A]*x[A];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Sp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function wp(i,t,e){let n=new WeakMap,s=new de;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let M=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],w=0;p===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let b=o.attributes.position.count*w,U=1;b>t.maxTextureSize&&(U=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let T=new Float32Array(b*U*4*u),E=new pr(T,b,U,u);E.type=Tn,E.needsUpdate=!0;let k=w*4;for(let y=0;y<u;y++){let R=m[y],G=f[y],B=A[y],W=b*U*4*y;for(let J=0;J<R.count;J++){let z=J*k;p===!0&&(s.fromBufferAttribute(R,J),T[W+z+0]=s.x,T[W+z+1]=s.y,T[W+z+2]=s.z,T[W+z+3]=0),g===!0&&(s.fromBufferAttribute(G,J),T[W+z+4]=s.x,T[W+z+5]=s.y,T[W+z+6]=s.z,T[W+z+7]=0),x===!0&&(s.fromBufferAttribute(B,J),T[W+z+8]=s.x,T[W+z+9]=s.y,T[W+z+10]=s.z,T[W+z+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new Dt(b,U)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ap(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Sr=class extends Le{constructor(t,e,n,s,r,a,o,l,c,h=Hi){if(h!==Hi&&h!==Ki)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Hi&&(n=hi),n===void 0&&h===Ki&&(n=$i),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:qe,this.minFilter=l!==void 0?l:qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},qc=new Le,ac=new Sr(1,1),Yc=new pr,$c=new _o,Kc=new vr,oc=[],lc=[],cc=new Float32Array(16),hc=new Float32Array(9),uc=new Float32Array(4);function ts(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=oc[s];if(r===void 0&&(r=new Float32Array(s),oc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Fr(i,t){let e=lc[t];e===void 0&&(e=new Int32Array(t),lc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Tp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ep(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2fv(this.addr,t),be(e,t)}}function Rp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ye(e,t))return;i.uniform3fv(this.addr,t),be(e,t)}}function Cp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4fv(this.addr,t),be(e,t)}}function Pp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(ye(e,n))return;uc.set(n),i.uniformMatrix2fv(this.addr,!1,uc),be(e,n)}}function Ip(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(ye(e,n))return;hc.set(n),i.uniformMatrix3fv(this.addr,!1,hc),be(e,n)}}function kp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(ye(e,n))return;cc.set(n),i.uniformMatrix4fv(this.addr,!1,cc),be(e,n)}}function Lp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Up(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2iv(this.addr,t),be(e,t)}}function Dp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;i.uniform3iv(this.addr,t),be(e,t)}}function Np(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4iv(this.addr,t),be(e,t)}}function Fp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Op(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2uiv(this.addr,t),be(e,t)}}function Bp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;i.uniform3uiv(this.addr,t),be(e,t)}}function zp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4uiv(this.addr,t),be(e,t)}}function Hp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ac.compareFunction=Hc,r=ac):r=qc,e.setTexture2D(t||r,s)}function Vp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$c,s)}function Gp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Kc,s)}function Wp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yc,s)}function Xp(i){switch(i){case 5126:return Tp;case 35664:return Ep;case 35665:return Rp;case 35666:return Cp;case 35674:return Pp;case 35675:return Ip;case 35676:return kp;case 5124:case 35670:return Lp;case 35667:case 35671:return Up;case 35668:case 35672:return Dp;case 35669:case 35673:return Np;case 5125:return Fp;case 36294:return Op;case 36295:return Bp;case 36296:return zp;case 35678:case 36198:case 36298:case 36306:case 35682:return Hp;case 35679:case 36299:case 36307:return Vp;case 35680:case 36300:case 36308:case 36293:return Gp;case 36289:case 36303:case 36311:case 36292:return Wp}}function qp(i,t){i.uniform1fv(this.addr,t)}function Yp(i,t){let e=ts(t,this.size,2);i.uniform2fv(this.addr,e)}function $p(i,t){let e=ts(t,this.size,3);i.uniform3fv(this.addr,e)}function Kp(i,t){let e=ts(t,this.size,4);i.uniform4fv(this.addr,e)}function Jp(i,t){let e=ts(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Zp(i,t){let e=ts(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function jp(i,t){let e=ts(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Qp(i,t){i.uniform1iv(this.addr,t)}function tm(i,t){i.uniform2iv(this.addr,t)}function em(i,t){i.uniform3iv(this.addr,t)}function nm(i,t){i.uniform4iv(this.addr,t)}function im(i,t){i.uniform1uiv(this.addr,t)}function sm(i,t){i.uniform2uiv(this.addr,t)}function rm(i,t){i.uniform3uiv(this.addr,t)}function am(i,t){i.uniform4uiv(this.addr,t)}function om(i,t,e){let n=this.cache,s=t.length,r=Fr(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||qc,r[a])}function lm(i,t,e){let n=this.cache,s=t.length,r=Fr(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||$c,r[a])}function cm(i,t,e){let n=this.cache,s=t.length,r=Fr(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Kc,r[a])}function hm(i,t,e){let n=this.cache,s=t.length,r=Fr(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Yc,r[a])}function um(i){switch(i){case 5126:return qp;case 35664:return Yp;case 35665:return $p;case 35666:return Kp;case 35674:return Jp;case 35675:return Zp;case 35676:return jp;case 5124:case 35670:return Qp;case 35667:case 35671:return tm;case 35668:case 35672:return em;case 35669:case 35673:return nm;case 5125:return im;case 36294:return sm;case 36295:return rm;case 36296:return am;case 35678:case 36198:case 36298:case 36306:case 35682:return om;case 35679:case 36299:case 36307:return lm;case 35680:case 36300:case 36308:case 36293:return cm;case 36289:case 36303:case 36311:case 36292:return hm}}var Mo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Xp(e.type)}},So=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=um(e.type)}},wo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Aa=/(\w+)(\])?(\[|\.)?/g;function dc(i,t){i.seq.push(t),i.map[t.id]=t}function dm(i,t,e){let n=i.name,s=n.length;for(Aa.lastIndex=0;;){let r=Aa.exec(n),a=Aa.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){dc(e,c===void 0?new Mo(o,i,t):new So(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new wo(o),dc(e,u)),e=u}}}var Gi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);dm(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function fc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var fm=37297,pm=0;function mm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var pc=new Pt;function gm(i){qt._getMatrix(pc,qt.workingColorSpace,i);let t=`mat3( ${pc.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(i)){case Nr:return[t,"LinearTransferOETF"];case jt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function mc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+mm(i.getShaderSource(t),a)}else return s}function xm(i,t){let e=gm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function _m(i,t){let e;switch(t){case Vh:e="Linear";break;case Gh:e="Reinhard";break;case Wh:e="Cineon";break;case Xh:e="ACESFilmic";break;case Yh:e="AgX";break;case $h:e="Neutral";break;case qh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var tr=new N;function vm(){qt.getLuminanceCoefficients(tr);let i=tr.x.toFixed(4),t=tr.y.toFixed(4),e=tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ym(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ps).join(`
`)}function bm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Mm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ps(i){return i!==""}function gc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ao(i){return i.replace(Sm,Am)}var wm=new Map;function Am(i,t){let e=kt[t];if(e===void 0){let n=wm.get(t);if(n!==void 0)e=kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ao(e)}var Tm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _c(i){return i.replace(Tm,Em)}function Em(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Rm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Rc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===bh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wn&&(t="SHADOWMAP_TYPE_VSM"),t}function Cm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xi:case qi:t="ENVMAP_TYPE_CUBE";break;case Dr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Pm(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===qi&&(t="ENVMAP_MODE_REFRACTION"),t}function Im(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qo:t="ENVMAP_BLENDING_MULTIPLY";break;case zh:t="ENVMAP_BLENDING_MIX";break;case Hh:t="ENVMAP_BLENDING_ADD";break}return t}function km(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Lm(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Rm(e),c=Cm(e),h=Pm(e),u=Im(e),d=km(e),p=ym(e),g=bm(r),x=s.createProgram(),m,f,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ps).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ps).join(`
`),f.length>0&&(f+=`
`)):(m=[vc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ps).join(`
`),f=[vc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wn?"#define TONE_MAPPING":"",e.toneMapping!==Wn?kt.tonemapping_pars_fragment:"",e.toneMapping!==Wn?_m("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,xm("linearToOutputTexel",e.outputColorSpace),vm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ps).join(`
`)),a=Ao(a),a=gc(a,e),a=xc(a,e),o=Ao(o),o=gc(o,e),o=xc(o,e),a=_c(a),o=_c(o),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let w=A+m+a,b=A+f+o,U=fc(s,s.VERTEX_SHADER,w),T=fc(s,s.FRAGMENT_SHADER,b);s.attachShader(x,U),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(R){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(x).trim(),B=s.getShaderInfoLog(U).trim(),W=s.getShaderInfoLog(T).trim(),J=!0,z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,U,T);else{let Z=mc(s,U,"vertex"),H=mc(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+Z+`
`+H)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(B===""||W==="")&&(z=!1);z&&(R.diagnostics={runnable:J,programLog:G,vertexShader:{log:B,prefix:m},fragmentShader:{log:W,prefix:f}})}s.deleteShader(U),s.deleteShader(T),k=new Gi(s,x),M=Mm(s,x)}let k;this.getUniforms=function(){return k===void 0&&E(this),k};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,fm)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=pm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=U,this.fragmentShader=T,this}var Um=0,To=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Eo(t),e.set(t,n)),n}},Eo=class{constructor(t){this.id=Um++,this.code=t,this.usedTimes=0}};function Dm(i,t,e,n,s,r,a){let o=new mr,l=new To,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,y,R,G,B){let W=G.fog,J=B.geometry,z=M.isMeshStandardMaterial?G.environment:null,Z=(M.isMeshStandardMaterial?e:t).get(M.envMap||z),H=Z&&Z.mapping===Dr?Z.image.height:null,et=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let ct=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,yt=ct!==void 0?ct.length:0,Lt=0;J.morphAttributes.position!==void 0&&(Lt=1),J.morphAttributes.normal!==void 0&&(Lt=2),J.morphAttributes.color!==void 0&&(Lt=3);let te,q,tt,gt;if(et){let Zt=ln[et];te=Zt.vertexShader,q=Zt.fragmentShader}else te=M.vertexShader,q=M.fragmentShader,l.update(M),tt=l.getVertexShaderID(M),gt=l.getFragmentShaderID(M);let st=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Et=B.isInstancedMesh===!0,Ut=B.isBatchedMesh===!0,he=!!M.map,Wt=!!M.matcap,me=!!Z,L=!!M.aoMap,$e=!!M.lightMap,Ht=!!M.bumpMap,Vt=!!M.normalMap,Mt=!!M.displacementMap,se=!!M.emissiveMap,bt=!!M.metalnessMap,S=!!M.roughnessMap,_=M.anisotropy>0,D=M.clearcoat>0,Y=M.dispersion>0,K=M.iridescence>0,X=M.sheen>0,_t=M.transmission>0,rt=_&&!!M.anisotropyMap,ht=D&&!!M.clearcoatMap,Xt=D&&!!M.clearcoatNormalMap,j=D&&!!M.clearcoatRoughnessMap,ut=K&&!!M.iridescenceMap,St=K&&!!M.iridescenceThicknessMap,At=X&&!!M.sheenColorMap,dt=X&&!!M.sheenRoughnessMap,Gt=!!M.specularMap,It=!!M.specularColorMap,ne=!!M.specularIntensityMap,C=_t&&!!M.transmissionMap,it=_t&&!!M.thicknessMap,V=!!M.gradientMap,$=!!M.alphaMap,lt=M.alphaTest>0,at=!!M.alphaHash,Rt=!!M.extensions,ue=Wn;M.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(ue=i.toneMapping);let Ae={shaderID:et,shaderType:M.type,shaderName:M.name,vertexShader:te,fragmentShader:q,defines:M.defines,customVertexShaderID:tt,customFragmentShaderID:gt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Ut,batchingColor:Ut&&B._colorsTexture!==null,instancing:Et,instancingColor:Et&&B.instanceColor!==null,instancingMorph:Et&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Qi,alphaToCoverage:!!M.alphaToCoverage,map:he,matcap:Wt,envMap:me,envMapMode:me&&Z.mapping,envMapCubeUVHeight:H,aoMap:L,lightMap:$e,bumpMap:Ht,normalMap:Vt,displacementMap:d&&Mt,emissiveMap:se,normalMapObjectSpace:Vt&&M.normalMapType===jh,normalMapTangentSpace:Vt&&M.normalMapType===zc,metalnessMap:bt,roughnessMap:S,anisotropy:_,anisotropyMap:rt,clearcoat:D,clearcoatMap:ht,clearcoatNormalMap:Xt,clearcoatRoughnessMap:j,dispersion:Y,iridescence:K,iridescenceMap:ut,iridescenceThicknessMap:St,sheen:X,sheenColorMap:At,sheenRoughnessMap:dt,specularMap:Gt,specularColorMap:It,specularIntensityMap:ne,transmission:_t,transmissionMap:C,thicknessMap:it,gradientMap:V,opaque:M.transparent===!1&&M.blending===zi&&M.alphaToCoverage===!1,alphaMap:$,alphaTest:lt,alphaHash:at,combine:M.combine,mapUv:he&&x(M.map.channel),aoMapUv:L&&x(M.aoMap.channel),lightMapUv:$e&&x(M.lightMap.channel),bumpMapUv:Ht&&x(M.bumpMap.channel),normalMapUv:Vt&&x(M.normalMap.channel),displacementMapUv:Mt&&x(M.displacementMap.channel),emissiveMapUv:se&&x(M.emissiveMap.channel),metalnessMapUv:bt&&x(M.metalnessMap.channel),roughnessMapUv:S&&x(M.roughnessMap.channel),anisotropyMapUv:rt&&x(M.anisotropyMap.channel),clearcoatMapUv:ht&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Xt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:St&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:At&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:dt&&x(M.sheenRoughnessMap.channel),specularMapUv:Gt&&x(M.specularMap.channel),specularColorMapUv:It&&x(M.specularColorMap.channel),specularIntensityMapUv:ne&&x(M.specularIntensityMap.channel),transmissionMapUv:C&&x(M.transmissionMap.channel),thicknessMapUv:it&&x(M.thicknessMap.channel),alphaMapUv:$&&x(M.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Vt||_),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!J.attributes.uv&&(he||$),fog:!!W,useFog:M.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:wt,skinning:B.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Lt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:he&&M.map.isVideoTexture===!0&&qt.getTransfer(M.map.colorSpace)===jt,decodeVideoTextureEmissive:se&&M.emissiveMap.isVideoTexture===!0&&qt.getTransfer(M.emissiveMap.colorSpace)===jt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===nn,flipSided:M.side===Oe,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Rt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&M.extensions.multiDraw===!0||Ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function f(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)y.push(R),y.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(A(y,M),w(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function A(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function w(M,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),M.push(o.mask)}function b(M){let y=g[M.type],R;if(y){let G=ln[y];R=wu.clone(G.uniforms)}else R=M.uniforms;return R}function U(M,y){let R;for(let G=0,B=h.length;G<B;G++){let W=h[G];if(W.cacheKey===y){R=W,++R.usedTimes;break}}return R===void 0&&(R=new Lm(i,y,M,r),h.push(R)),R}function T(M){if(--M.usedTimes===0){let y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function E(M){l.remove(M)}function k(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:b,acquireProgram:U,releaseProgram:T,releaseShaderCache:E,programs:h,dispose:k}}function Nm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Fm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function yc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function bc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,p,g,x,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),t++,f}function o(u,d,p,g,x,m){let f=a(u,d,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(u,d,p,g,x,m){let f=a(u,d,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||Fm),n.length>1&&n.sort(d||yc),s.length>1&&s.sort(d||yc)}function h(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Om(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new bc,i.set(n,[a])):s>=r.length?(a=new bc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Bm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Ot};break;case"SpotLight":e={position:new N,direction:new N,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function zm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Hm=0;function Vm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Gm(i){let t=new Bm,e=zm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new ce,a=new ce;function o(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,A=0,w=0,b=0,U=0,T=0,E=0;c.sort(Vm);for(let M=0,y=c.length;M<y;M++){let R=c[M],G=R.color,B=R.intensity,W=R.distance,J=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=G.r*B,u+=G.g*B,d+=G.b*B;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],B);E++}else if(R.isDirectionalLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Z=R.shadow,H=e.get(R);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=R.shadow.matrix,A++}n.directional[p]=z,p++}else if(R.isSpotLight){let z=t.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(G).multiplyScalar(B),z.distance=W,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[x]=z;let Z=R.shadow;if(R.map&&(n.spotLightMap[U]=R.map,U++,Z.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[x]=Z.matrix,R.castShadow){let H=e.get(R);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=J,b++}x++}else if(R.isRectAreaLight){let z=t.get(R);z.color.copy(G).multiplyScalar(B),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=z,m++}else if(R.isPointLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){let Z=R.shadow,H=e.get(R);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,H.shadowCameraNear=Z.camera.near,H.shadowCameraFar=Z.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=R.shadow.matrix,w++}n.point[g]=z,g++}else if(R.isHemisphereLight){let z=t.get(R);z.skyColor.copy(R.color).multiplyScalar(B),z.groundColor.copy(R.groundColor).multiplyScalar(B),n.hemi[f]=z,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=nt.LTC_FLOAT_1,n.rectAreaLTC2=nt.LTC_FLOAT_2):(n.rectAreaLTC1=nt.LTC_HALF_1,n.rectAreaLTC2=nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let k=n.hash;(k.directionalLength!==p||k.pointLength!==g||k.spotLength!==x||k.rectAreaLength!==m||k.hemiLength!==f||k.numDirectionalShadows!==A||k.numPointShadows!==w||k.numSpotShadows!==b||k.numSpotMaps!==U||k.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=b+U-T,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,k.directionalLength=p,k.pointLength=g,k.spotLength=x,k.rectAreaLength=m,k.hemiLength=f,k.numDirectionalShadows=A,k.numPointShadows=w,k.numSpotShadows=b,k.numSpotMaps=U,k.numLightProbes=E,n.version=Hm++)}function l(c,h){let u=0,d=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,A=c.length;f<A;f++){let w=c[f];if(w.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(w.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),p++}else if(w.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(w.width*.5,0,0),b.halfHeight.set(0,w.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Mc(i){let t=new Gm(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Wm(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Mc(i),t.set(s,[o])):r>=a.length?(o=new Mc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ro=class extends $n{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Co=class extends $n{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Xm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Ym(i,t,e){let n=new vs,s=new Dt,r=new Dt,a=new de,o=new Ro({depthPacking:Zh}),l=new Co,c={},h=e.maxTextureSize,u={[dn]:Oe,[Oe]:dn,[nn]:nn},d=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:Xm,fragmentShader:qm}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new pn;g.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xe(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rc;let f=this.type;this.render=function(T,E,k){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let M=i.getRenderTarget(),y=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Gn),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let B=f!==wn&&this.type===wn,W=f===wn&&this.type!==wn;for(let J=0,z=T.length;J<z;J++){let Z=T[J],H=Z.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let et=H.getFrameExtents();if(s.multiply(et),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,H.mapSize.y=r.y)),H.map===null||B===!0||W===!0){let yt=this.type!==wn?{minFilter:qe,magFilter:qe}:{};H.map!==null&&H.map.dispose(),H.map=new In(s.x,s.y,yt),H.map.texture.name=Z.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let ct=H.getViewportCount();for(let yt=0;yt<ct;yt++){let Lt=H.getViewport(yt);a.set(r.x*Lt.x,r.y*Lt.y,r.x*Lt.z,r.y*Lt.w),G.viewport(a),H.updateMatrices(Z,yt),n=H.getFrustum(),b(E,k,H.camera,Z,this.type)}H.isPointLightShadow!==!0&&this.type===wn&&A(H,k),H.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(M,y,R)};function A(T,E){let k=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new In(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(E,null,k,d,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(E,null,k,p,x,null)}function w(T,E,k,M){let y=null,R=k.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)y=R;else if(y=k.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let G=y.uuid,B=E.uuid,W=c[G];W===void 0&&(W={},c[G]=W);let J=W[B];J===void 0&&(J=y.clone(),W[B]=J,E.addEventListener("dispose",U)),y=J}if(y.visible=E.visible,y.wireframe=E.wireframe,M===wn?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:u[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,k.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let G=i.properties.get(y);G.light=k}return y}function b(T,E,k,M,y){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===wn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,T.matrixWorld);let B=t.update(T),W=T.material;if(Array.isArray(W)){let J=B.groups;for(let z=0,Z=J.length;z<Z;z++){let H=J[z],et=W[H.materialIndex];if(et&&et.visible){let ct=w(T,et,M,y);T.onBeforeShadow(i,T,E,k,B,ct,H),i.renderBufferDirect(k,null,B,ct,T,H),T.onAfterShadow(i,T,E,k,B,ct,H)}}}else if(W.visible){let J=w(T,W,M,y);T.onBeforeShadow(i,T,E,k,B,J,null),i.renderBufferDirect(k,null,B,J,T,null),T.onAfterShadow(i,T,E,k,B,J,null)}}let G=T.children;for(let B=0,W=G.length;B<W;B++)b(G[B],E,k,M,y)}function U(T){T.target.removeEventListener("dispose",U);for(let k in c){let M=c[k],y=T.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var $m={[Pa]:Ia,[ka]:Da,[La]:Na,[Wi]:Ua,[Ia]:Pa,[Da]:ka,[Na]:La,[Ua]:Wi};function Km(i,t){function e(){let C=!1,it=new de,V=null,$=new de(0,0,0,0);return{setMask:function(lt){V!==lt&&!C&&(i.colorMask(lt,lt,lt,lt),V=lt)},setLocked:function(lt){C=lt},setClear:function(lt,at,Rt,ue,Ae){Ae===!0&&(lt*=ue,at*=ue,Rt*=ue),it.set(lt,at,Rt,ue),$.equals(it)===!1&&(i.clearColor(lt,at,Rt,ue),$.copy(it))},reset:function(){C=!1,V=null,$.set(-1,0,0,0)}}}function n(){let C=!1,it=!1,V=null,$=null,lt=null;return{setReversed:function(at){if(it!==at){let Rt=t.get("EXT_clip_control");it?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT);let ue=lt;lt=null,this.setClear(ue)}it=at},getReversed:function(){return it},setTest:function(at){at?st(i.DEPTH_TEST):wt(i.DEPTH_TEST)},setMask:function(at){V!==at&&!C&&(i.depthMask(at),V=at)},setFunc:function(at){if(it&&(at=$m[at]),$!==at){switch(at){case Pa:i.depthFunc(i.NEVER);break;case Ia:i.depthFunc(i.ALWAYS);break;case ka:i.depthFunc(i.LESS);break;case Wi:i.depthFunc(i.LEQUAL);break;case La:i.depthFunc(i.EQUAL);break;case Ua:i.depthFunc(i.GEQUAL);break;case Da:i.depthFunc(i.GREATER);break;case Na:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}$=at}},setLocked:function(at){C=at},setClear:function(at){lt!==at&&(it&&(at=1-at),i.clearDepth(at),lt=at)},reset:function(){C=!1,V=null,$=null,lt=null,it=!1}}}function s(){let C=!1,it=null,V=null,$=null,lt=null,at=null,Rt=null,ue=null,Ae=null;return{setTest:function(Zt){C||(Zt?st(i.STENCIL_TEST):wt(i.STENCIL_TEST))},setMask:function(Zt){it!==Zt&&!C&&(i.stencilMask(Zt),it=Zt)},setFunc:function(Zt,Ze,xn){(V!==Zt||$!==Ze||lt!==xn)&&(i.stencilFunc(Zt,Ze,xn),V=Zt,$=Ze,lt=xn)},setOp:function(Zt,Ze,xn){(at!==Zt||Rt!==Ze||ue!==xn)&&(i.stencilOp(Zt,Ze,xn),at=Zt,Rt=Ze,ue=xn)},setLocked:function(Zt){C=Zt},setClear:function(Zt){Ae!==Zt&&(i.clearStencil(Zt),Ae=Zt)},reset:function(){C=!1,it=null,V=null,$=null,lt=null,at=null,Rt=null,ue=null,Ae=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,A=null,w=null,b=null,U=null,T=null,E=new Ot(0,0,0),k=0,M=!1,y=null,R=null,G=null,B=null,W=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Z=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=Z>=2);let et=null,ct={},yt=i.getParameter(i.SCISSOR_BOX),Lt=i.getParameter(i.VIEWPORT),te=new de().fromArray(yt),q=new de().fromArray(Lt);function tt(C,it,V,$){let lt=new Uint8Array(4),at=i.createTexture();i.bindTexture(C,at),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Rt=0;Rt<V;Rt++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,$,0,i.RGBA,i.UNSIGNED_BYTE,lt):i.texImage2D(it+Rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,lt);return at}let gt={};gt[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),gt[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),gt[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(i.DEPTH_TEST),a.setFunc(Wi),Ht(!1),Vt(Al),st(i.CULL_FACE),L(Gn);function st(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function wt(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function Et(C,it){return u[C]!==it?(i.bindFramebuffer(C,it),u[C]=it,C===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=it),C===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=it),!0):!1}function Ut(C,it){let V=p,$=!1;if(C){V=d.get(it),V===void 0&&(V=[],d.set(it,V));let lt=C.textures;if(V.length!==lt.length||V[0]!==i.COLOR_ATTACHMENT0){for(let at=0,Rt=lt.length;at<Rt;at++)V[at]=i.COLOR_ATTACHMENT0+at;V.length=lt.length,$=!0}}else V[0]!==i.BACK&&(V[0]=i.BACK,$=!0);$&&i.drawBuffers(V)}function he(C){return g!==C?(i.useProgram(C),g=C,!0):!1}let Wt={[oi]:i.FUNC_ADD,[Sh]:i.FUNC_SUBTRACT,[wh]:i.FUNC_REVERSE_SUBTRACT};Wt[Ah]=i.MIN,Wt[Th]=i.MAX;let me={[Eh]:i.ZERO,[Rh]:i.ONE,[Ch]:i.SRC_COLOR,[Ra]:i.SRC_ALPHA,[Dh]:i.SRC_ALPHA_SATURATE,[Lh]:i.DST_COLOR,[Ih]:i.DST_ALPHA,[Ph]:i.ONE_MINUS_SRC_COLOR,[Ca]:i.ONE_MINUS_SRC_ALPHA,[Uh]:i.ONE_MINUS_DST_COLOR,[kh]:i.ONE_MINUS_DST_ALPHA,[Nh]:i.CONSTANT_COLOR,[Fh]:i.ONE_MINUS_CONSTANT_COLOR,[Oh]:i.CONSTANT_ALPHA,[Bh]:i.ONE_MINUS_CONSTANT_ALPHA};function L(C,it,V,$,lt,at,Rt,ue,Ae,Zt){if(C===Gn){x===!0&&(wt(i.BLEND),x=!1);return}if(x===!1&&(st(i.BLEND),x=!0),C!==Mh){if(C!==m||Zt!==M){if((f!==oi||b!==oi)&&(i.blendEquation(i.FUNC_ADD),f=oi,b=oi),Zt)switch(C){case zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tl:i.blendFunc(i.ONE,i.ONE);break;case El:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case El:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}A=null,w=null,U=null,T=null,E.set(0,0,0),k=0,m=C,M=Zt}return}lt=lt||it,at=at||V,Rt=Rt||$,(it!==f||lt!==b)&&(i.blendEquationSeparate(Wt[it],Wt[lt]),f=it,b=lt),(V!==A||$!==w||at!==U||Rt!==T)&&(i.blendFuncSeparate(me[V],me[$],me[at],me[Rt]),A=V,w=$,U=at,T=Rt),(ue.equals(E)===!1||Ae!==k)&&(i.blendColor(ue.r,ue.g,ue.b,Ae),E.copy(ue),k=Ae),m=C,M=!1}function $e(C,it){C.side===nn?wt(i.CULL_FACE):st(i.CULL_FACE);let V=C.side===Oe;it&&(V=!V),Ht(V),C.blending===zi&&C.transparent===!1?L(Gn):L(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let $=C.stencilWrite;o.setTest($),$&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),se(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(C){y!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),y=C)}function Vt(C){C!==vh?(st(i.CULL_FACE),C!==R&&(C===Al?i.cullFace(i.BACK):C===yh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):wt(i.CULL_FACE),R=C}function Mt(C){C!==G&&(z&&i.lineWidth(C),G=C)}function se(C,it,V){C?(st(i.POLYGON_OFFSET_FILL),(B!==it||W!==V)&&(i.polygonOffset(it,V),B=it,W=V)):wt(i.POLYGON_OFFSET_FILL)}function bt(C){C?st(i.SCISSOR_TEST):wt(i.SCISSOR_TEST)}function S(C){C===void 0&&(C=i.TEXTURE0+J-1),et!==C&&(i.activeTexture(C),et=C)}function _(C,it,V){V===void 0&&(et===null?V=i.TEXTURE0+J-1:V=et);let $=ct[V];$===void 0&&($={type:void 0,texture:void 0},ct[V]=$),($.type!==C||$.texture!==it)&&(et!==V&&(i.activeTexture(V),et=V),i.bindTexture(C,it||gt[C]),$.type=C,$.texture=it)}function D(){let C=ct[et];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function X(){try{i.texSubImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function _t(){try{i.texSubImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function rt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ht(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Xt(){try{i.texStorage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function j(){try{i.texStorage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ut(){try{i.texImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function St(){try{i.texImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function At(C){te.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),te.copy(C))}function dt(C){q.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),q.copy(C))}function Gt(C,it){let V=c.get(it);V===void 0&&(V=new WeakMap,c.set(it,V));let $=V.get(C);$===void 0&&($=i.getUniformBlockIndex(it,C.name),V.set(C,$))}function It(C,it){let $=c.get(it).get(C);l.get(it)!==$&&(i.uniformBlockBinding(it,$,C.__bindingPointIndex),l.set(it,$))}function ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},et=null,ct={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,A=null,w=null,b=null,U=null,T=null,E=new Ot(0,0,0),k=0,M=!1,y=null,R=null,G=null,B=null,W=null,te.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:wt,bindFramebuffer:Et,drawBuffers:Ut,useProgram:he,setBlending:L,setMaterial:$e,setFlipSided:Ht,setCullFace:Vt,setLineWidth:Mt,setPolygonOffset:se,setScissorTest:bt,activeTexture:S,bindTexture:_,unbindTexture:D,compressedTexImage2D:Y,compressedTexImage3D:K,texImage2D:ut,texImage3D:St,updateUBOMapping:Gt,uniformBlockBinding:It,texStorage2D:Xt,texStorage3D:j,texSubImage2D:X,texSubImage3D:_t,compressedTexSubImage2D:rt,compressedTexSubImage3D:ht,scissor:At,viewport:dt,reset:ne}}function Sc(i,t,e,n){let s=Jm(n);switch(e){case Lc:return i*t;case Dc:return i*t;case Nc:return i*t*2;case Fc:return i*t/s.components*s.byteLength;case Jo:return i*t/s.components*s.byteLength;case Oc:return i*t*2/s.components*s.byteLength;case Zo:return i*t*2/s.components*s.byteLength;case Uc:return i*t*3/s.components*s.byteLength;case sn:return i*t*4/s.components*s.byteLength;case jo:return i*t*4/s.components*s.byteLength;case rr:case ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case or:case lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ha:case Ga:return Math.max(i,16)*Math.max(t,8)/4;case za:case Va:return Math.max(i,8)*Math.max(t,8)/2;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $a:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Za:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ja:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case to:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case eo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case no:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case io:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case so:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ro:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ao:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case cr:case oo:case lo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Bc:case co:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ho:case uo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jm(i){switch(i){case Pn:case Pc:return{byteLength:1,components:1};case gs:case Ic:case bs:return{byteLength:2,components:1};case $o:case Ko:return{byteLength:2,components:4};case hi:case Yo:case Tn:return{byteLength:4,components:1};case kc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Zm(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,_){return p?new OffscreenCanvas(S,_):dr("canvas")}function x(S,_,D){let Y=1,K=bt(S);if((K.width>D||K.height>D)&&(Y=D/Math.max(K.width,K.height)),Y<1)if(typeof HTMLImageElement!="undefined"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&S instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&S instanceof ImageBitmap||typeof VideoFrame!="undefined"&&S instanceof VideoFrame){let X=Math.floor(Y*K.width),_t=Math.floor(Y*K.height);u===void 0&&(u=g(X,_t));let rt=_?g(X,_t):u;return rt.width=X,rt.height=_t,rt.getContext("2d").drawImage(S,0,0,X,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+X+"x"+_t+")."),rt}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),S;return S}function m(S){return S.generateMipmaps}function f(S){i.generateMipmap(S)}function A(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(S,_,D,Y,K=!1){if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let X=_;if(_===i.RED&&(D===i.FLOAT&&(X=i.R32F),D===i.HALF_FLOAT&&(X=i.R16F),D===i.UNSIGNED_BYTE&&(X=i.R8)),_===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(X=i.R8UI),D===i.UNSIGNED_SHORT&&(X=i.R16UI),D===i.UNSIGNED_INT&&(X=i.R32UI),D===i.BYTE&&(X=i.R8I),D===i.SHORT&&(X=i.R16I),D===i.INT&&(X=i.R32I)),_===i.RG&&(D===i.FLOAT&&(X=i.RG32F),D===i.HALF_FLOAT&&(X=i.RG16F),D===i.UNSIGNED_BYTE&&(X=i.RG8)),_===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(X=i.RG8UI),D===i.UNSIGNED_SHORT&&(X=i.RG16UI),D===i.UNSIGNED_INT&&(X=i.RG32UI),D===i.BYTE&&(X=i.RG8I),D===i.SHORT&&(X=i.RG16I),D===i.INT&&(X=i.RG32I)),_===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(X=i.RGB8UI),D===i.UNSIGNED_SHORT&&(X=i.RGB16UI),D===i.UNSIGNED_INT&&(X=i.RGB32UI),D===i.BYTE&&(X=i.RGB8I),D===i.SHORT&&(X=i.RGB16I),D===i.INT&&(X=i.RGB32I)),_===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),D===i.UNSIGNED_INT&&(X=i.RGBA32UI),D===i.BYTE&&(X=i.RGBA8I),D===i.SHORT&&(X=i.RGBA16I),D===i.INT&&(X=i.RGBA32I)),_===i.RGB&&D===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),_===i.RGBA){let _t=K?Nr:qt.getTransfer(Y);D===i.FLOAT&&(X=i.RGBA32F),D===i.HALF_FLOAT&&(X=i.RGBA16F),D===i.UNSIGNED_BYTE&&(X=_t===jt?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function b(S,_){let D;return S?_===null||_===hi||_===$i?D=i.DEPTH24_STENCIL8:_===Tn?D=i.DEPTH32F_STENCIL8:_===gs&&(D=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===hi||_===$i?D=i.DEPTH_COMPONENT24:_===Tn?D=i.DEPTH_COMPONENT32F:_===gs&&(D=i.DEPTH_COMPONENT16),D}function U(S,_){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==qe&&S.minFilter!==un?Math.log2(Math.max(_.width,_.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?_.mipmaps.length:1}function T(S){let _=S.target;_.removeEventListener("dispose",T),k(_),_.isVideoTexture&&h.delete(_)}function E(S){let _=S.target;_.removeEventListener("dispose",E),y(_)}function k(S){let _=n.get(S);if(_.__webglInit===void 0)return;let D=S.source,Y=d.get(D);if(Y){let K=Y[_.__cacheKey];K.usedTimes--,K.usedTimes===0&&M(S),Object.keys(Y).length===0&&d.delete(D)}n.remove(S)}function M(S){let _=n.get(S);i.deleteTexture(_.__webglTexture);let D=S.source,Y=d.get(D);delete Y[_.__cacheKey],a.memory.textures--}function y(S){let _=n.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),n.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(_.__webglFramebuffer[Y]))for(let K=0;K<_.__webglFramebuffer[Y].length;K++)i.deleteFramebuffer(_.__webglFramebuffer[Y][K]);else i.deleteFramebuffer(_.__webglFramebuffer[Y]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[Y])}else{if(Array.isArray(_.__webglFramebuffer))for(let Y=0;Y<_.__webglFramebuffer.length;Y++)i.deleteFramebuffer(_.__webglFramebuffer[Y]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Y=0;Y<_.__webglColorRenderbuffer.length;Y++)_.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[Y]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let D=S.textures;for(let Y=0,K=D.length;Y<K;Y++){let X=n.get(D[Y]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(D[Y])}n.remove(S)}let R=0;function G(){R=0}function B(){let S=R;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),R+=1,S}function W(S){let _=[];return _.push(S.wrapS),_.push(S.wrapT),_.push(S.wrapR||0),_.push(S.magFilter),_.push(S.minFilter),_.push(S.anisotropy),_.push(S.internalFormat),_.push(S.format),_.push(S.type),_.push(S.generateMipmaps),_.push(S.premultiplyAlpha),_.push(S.flipY),_.push(S.unpackAlignment),_.push(S.colorSpace),_.join()}function J(S,_){let D=n.get(S);if(S.isVideoTexture&&Mt(S),S.isRenderTargetTexture===!1&&S.version>0&&D.__version!==S.version){let Y=S.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(D,S,_);return}}e.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+_)}function z(S,_){let D=n.get(S);if(S.version>0&&D.__version!==S.version){q(D,S,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+_)}function Z(S,_){let D=n.get(S);if(S.version>0&&D.__version!==S.version){q(D,S,_);return}e.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+_)}function H(S,_){let D=n.get(S);if(S.version>0&&D.__version!==S.version){tt(D,S,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+_)}let et={[Yi]:i.REPEAT,[hn]:i.CLAMP_TO_EDGE,[Ba]:i.MIRRORED_REPEAT},ct={[qe]:i.NEAREST,[Kh]:i.NEAREST_MIPMAP_NEAREST,[Oi]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[Jr]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},yt={[Qh]:i.NEVER,[ru]:i.ALWAYS,[tu]:i.LESS,[Hc]:i.LEQUAL,[eu]:i.EQUAL,[su]:i.GEQUAL,[nu]:i.GREATER,[iu]:i.NOTEQUAL};function Lt(S,_){if(_.type===Tn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===un||_.magFilter===Jr||_.magFilter===Oi||_.magFilter===ci||_.minFilter===un||_.minFilter===Jr||_.minFilter===Oi||_.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,et[_.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,et[_.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,et[_.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,ct[_.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,ct[_.minFilter]),_.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,yt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===qe||_.minFilter!==Oi&&_.minFilter!==ci||_.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let D=t.get("EXT_texture_filter_anisotropic");i.texParameterf(S,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function te(S,_){let D=!1;S.__webglInit===void 0&&(S.__webglInit=!0,_.addEventListener("dispose",T));let Y=_.source,K=d.get(Y);K===void 0&&(K={},d.set(Y,K));let X=W(_);if(X!==S.__cacheKey){K[X]===void 0&&(K[X]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,D=!0),K[X].usedTimes++;let _t=K[S.__cacheKey];_t!==void 0&&(K[S.__cacheKey].usedTimes--,_t.usedTimes===0&&M(_)),S.__cacheKey=X,S.__webglTexture=K[X].texture}return D}function q(S,_,D){let Y=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Y=i.TEXTURE_3D);let K=te(S,_),X=_.source;e.bindTexture(Y,S.__webglTexture,i.TEXTURE0+D);let _t=n.get(X);if(X.version!==_t.__version||K===!0){e.activeTexture(i.TEXTURE0+D);let rt=qt.getPrimaries(qt.workingColorSpace),ht=_.colorSpace===zn?null:qt.getPrimaries(_.colorSpace),Xt=_.colorSpace===zn||rt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let j=x(_.image,!1,s.maxTextureSize);j=se(_,j);let ut=r.convert(_.format,_.colorSpace),St=r.convert(_.type),At=w(_.internalFormat,ut,St,_.colorSpace,_.isVideoTexture);Lt(Y,_);let dt,Gt=_.mipmaps,It=_.isVideoTexture!==!0,ne=_t.__version===void 0||K===!0,C=X.dataReady,it=U(_,j);if(_.isDepthTexture)At=b(_.format===Ki,_.type),ne&&(It?e.texStorage2D(i.TEXTURE_2D,1,At,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,At,j.width,j.height,0,ut,St,null));else if(_.isDataTexture)if(Gt.length>0){It&&ne&&e.texStorage2D(i.TEXTURE_2D,it,At,Gt[0].width,Gt[0].height);for(let V=0,$=Gt.length;V<$;V++)dt=Gt[V],It?C&&e.texSubImage2D(i.TEXTURE_2D,V,0,0,dt.width,dt.height,ut,St,dt.data):e.texImage2D(i.TEXTURE_2D,V,At,dt.width,dt.height,0,ut,St,dt.data);_.generateMipmaps=!1}else It?(ne&&e.texStorage2D(i.TEXTURE_2D,it,At,j.width,j.height),C&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,j.width,j.height,ut,St,j.data)):e.texImage2D(i.TEXTURE_2D,0,At,j.width,j.height,0,ut,St,j.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){It&&ne&&e.texStorage3D(i.TEXTURE_2D_ARRAY,it,At,Gt[0].width,Gt[0].height,j.depth);for(let V=0,$=Gt.length;V<$;V++)if(dt=Gt[V],_.format!==sn)if(ut!==null)if(It){if(C)if(_.layerUpdates.size>0){let lt=Sc(dt.width,dt.height,_.format,_.type);for(let at of _.layerUpdates){let Rt=dt.data.subarray(at*lt/dt.data.BYTES_PER_ELEMENT,(at+1)*lt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,at,dt.width,dt.height,1,ut,Rt)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,dt.width,dt.height,j.depth,ut,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,V,At,dt.width,dt.height,j.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?C&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,dt.width,dt.height,j.depth,ut,St,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,V,At,dt.width,dt.height,j.depth,0,ut,St,dt.data)}else{It&&ne&&e.texStorage2D(i.TEXTURE_2D,it,At,Gt[0].width,Gt[0].height);for(let V=0,$=Gt.length;V<$;V++)dt=Gt[V],_.format!==sn?ut!==null?It?C&&e.compressedTexSubImage2D(i.TEXTURE_2D,V,0,0,dt.width,dt.height,ut,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,V,At,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?C&&e.texSubImage2D(i.TEXTURE_2D,V,0,0,dt.width,dt.height,ut,St,dt.data):e.texImage2D(i.TEXTURE_2D,V,At,dt.width,dt.height,0,ut,St,dt.data)}else if(_.isDataArrayTexture)if(It){if(ne&&e.texStorage3D(i.TEXTURE_2D_ARRAY,it,At,j.width,j.height,j.depth),C)if(_.layerUpdates.size>0){let V=Sc(j.width,j.height,_.format,_.type);for(let $ of _.layerUpdates){let lt=j.data.subarray($*V/j.data.BYTES_PER_ELEMENT,($+1)*V/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,j.width,j.height,1,ut,St,lt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ut,St,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,At,j.width,j.height,j.depth,0,ut,St,j.data);else if(_.isData3DTexture)It?(ne&&e.texStorage3D(i.TEXTURE_3D,it,At,j.width,j.height,j.depth),C&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ut,St,j.data)):e.texImage3D(i.TEXTURE_3D,0,At,j.width,j.height,j.depth,0,ut,St,j.data);else if(_.isFramebufferTexture){if(ne)if(It)e.texStorage2D(i.TEXTURE_2D,it,At,j.width,j.height);else{let V=j.width,$=j.height;for(let lt=0;lt<it;lt++)e.texImage2D(i.TEXTURE_2D,lt,At,V,$,0,ut,St,null),V>>=1,$>>=1}}else if(Gt.length>0){if(It&&ne){let V=bt(Gt[0]);e.texStorage2D(i.TEXTURE_2D,it,At,V.width,V.height)}for(let V=0,$=Gt.length;V<$;V++)dt=Gt[V],It?C&&e.texSubImage2D(i.TEXTURE_2D,V,0,0,ut,St,dt):e.texImage2D(i.TEXTURE_2D,V,At,ut,St,dt);_.generateMipmaps=!1}else if(It){if(ne){let V=bt(j);e.texStorage2D(i.TEXTURE_2D,it,At,V.width,V.height)}C&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,St,j)}else e.texImage2D(i.TEXTURE_2D,0,At,ut,St,j);m(_)&&f(Y),_t.__version=X.version,_.onUpdate&&_.onUpdate(_)}S.__version=_.version}function tt(S,_,D){if(_.image.length!==6)return;let Y=te(S,_),K=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+D);let X=n.get(K);if(K.version!==X.__version||Y===!0){e.activeTexture(i.TEXTURE0+D);let _t=qt.getPrimaries(qt.workingColorSpace),rt=_.colorSpace===zn?null:qt.getPrimaries(_.colorSpace),ht=_.colorSpace===zn||_t===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Xt=_.isCompressedTexture||_.image[0].isCompressedTexture,j=_.image[0]&&_.image[0].isDataTexture,ut=[];for(let $=0;$<6;$++)!Xt&&!j?ut[$]=x(_.image[$],!0,s.maxCubemapSize):ut[$]=j?_.image[$].image:_.image[$],ut[$]=se(_,ut[$]);let St=ut[0],At=r.convert(_.format,_.colorSpace),dt=r.convert(_.type),Gt=w(_.internalFormat,At,dt,_.colorSpace),It=_.isVideoTexture!==!0,ne=X.__version===void 0||Y===!0,C=K.dataReady,it=U(_,St);Lt(i.TEXTURE_CUBE_MAP,_);let V;if(Xt){It&&ne&&e.texStorage2D(i.TEXTURE_CUBE_MAP,it,Gt,St.width,St.height);for(let $=0;$<6;$++){V=ut[$].mipmaps;for(let lt=0;lt<V.length;lt++){let at=V[lt];_.format!==sn?At!==null?It?C&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt,0,0,at.width,at.height,At,at.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt,Gt,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?C&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt,0,0,at.width,at.height,At,dt,at.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt,Gt,at.width,at.height,0,At,dt,at.data)}}}else{if(V=_.mipmaps,It&&ne){V.length>0&&it++;let $=bt(ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,it,Gt,$.width,$.height)}for(let $=0;$<6;$++)if(j){It?C&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ut[$].width,ut[$].height,At,dt,ut[$].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Gt,ut[$].width,ut[$].height,0,At,dt,ut[$].data);for(let lt=0;lt<V.length;lt++){let Rt=V[lt].image[$].image;It?C&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt+1,0,0,Rt.width,Rt.height,At,dt,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt+1,Gt,Rt.width,Rt.height,0,At,dt,Rt.data)}}else{It?C&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,At,dt,ut[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Gt,At,dt,ut[$]);for(let lt=0;lt<V.length;lt++){let at=V[lt];It?C&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt+1,0,0,At,dt,at.image[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt+1,Gt,At,dt,at.image[$])}}}m(_)&&f(i.TEXTURE_CUBE_MAP),X.__version=K.version,_.onUpdate&&_.onUpdate(_)}S.__version=_.version}function gt(S,_,D,Y,K,X){let _t=r.convert(D.format,D.colorSpace),rt=r.convert(D.type),ht=w(D.internalFormat,_t,rt,D.colorSpace),Xt=n.get(_),j=n.get(D);if(j.__renderTarget=_,!Xt.__hasExternalTextures){let ut=Math.max(1,_.width>>X),St=Math.max(1,_.height>>X);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,X,ht,ut,St,_.depth,0,_t,rt,null):e.texImage2D(K,X,ht,ut,St,0,_t,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),Vt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,K,j.__webglTexture,0,Ht(_)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,K,j.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(S,_,D){if(i.bindRenderbuffer(i.RENDERBUFFER,S),_.depthBuffer){let Y=_.depthTexture,K=Y&&Y.isDepthTexture?Y.type:null,X=b(_.stencilBuffer,K),_t=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=Ht(_);Vt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,X,_.width,_.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,X,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,X,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,S)}else{let Y=_.textures;for(let K=0;K<Y.length;K++){let X=Y[K],_t=r.convert(X.format,X.colorSpace),rt=r.convert(X.type),ht=w(X.internalFormat,_t,rt,X.colorSpace),Xt=Ht(_);D&&Vt(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,ht,_.width,_.height):Vt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xt,ht,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ht,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(S,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(_.depthTexture);Y.__renderTarget=_,(!Y.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),J(_.depthTexture,0);let K=Y.__webglTexture,X=Ht(_);if(_.depthTexture.format===Hi)Vt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(_.depthTexture.format===Ki)Vt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Et(S){let _=n.get(S),D=S.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==S.depthTexture){let Y=S.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Y){let K=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Y.removeEventListener("dispose",K)};Y.addEventListener("dispose",K),_.__depthDisposeCallback=K}_.__boundDepthTexture=Y}if(S.depthTexture&&!_.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");wt(_.__webglFramebuffer,S)}else if(D){_.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[Y]),_.__webglDepthbuffer[Y]===void 0)_.__webglDepthbuffer[Y]=i.createRenderbuffer(),st(_.__webglDepthbuffer[Y],S,!1);else{let K=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,X)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),st(_.__webglDepthbuffer,S,!1);else{let Y=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,K)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(S,_,D){let Y=n.get(S);_!==void 0&&gt(Y.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&Et(S)}function he(S){let _=S.texture,D=n.get(S),Y=n.get(_);S.addEventListener("dispose",E);let K=S.textures,X=S.isWebGLCubeRenderTarget===!0,_t=K.length>1;if(_t||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=_.version,a.memory.textures++),X){D.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(_.mipmaps&&_.mipmaps.length>0){D.__webglFramebuffer[rt]=[];for(let ht=0;ht<_.mipmaps.length;ht++)D.__webglFramebuffer[rt][ht]=i.createFramebuffer()}else D.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){D.__webglFramebuffer=[];for(let rt=0;rt<_.mipmaps.length;rt++)D.__webglFramebuffer[rt]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(_t)for(let rt=0,ht=K.length;rt<ht;rt++){let Xt=n.get(K[rt]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&Vt(S)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let rt=0;rt<K.length;rt++){let ht=K[rt];D.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[rt]);let Xt=r.convert(ht.format,ht.colorSpace),j=r.convert(ht.type),ut=w(ht.internalFormat,Xt,j,ht.colorSpace,S.isXRRenderTarget===!0),St=Ht(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,St,ut,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,D.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),st(D.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Lt(i.TEXTURE_CUBE_MAP,_);for(let rt=0;rt<6;rt++)if(_.mipmaps&&_.mipmaps.length>0)for(let ht=0;ht<_.mipmaps.length;ht++)gt(D.__webglFramebuffer[rt][ht],S,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ht);else gt(D.__webglFramebuffer[rt],S,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(_)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let rt=0,ht=K.length;rt<ht;rt++){let Xt=K[rt],j=n.get(Xt);e.bindTexture(i.TEXTURE_2D,j.__webglTexture),Lt(i.TEXTURE_2D,Xt),gt(D.__webglFramebuffer,S,Xt,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,0),m(Xt)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(rt=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,Y.__webglTexture),Lt(rt,_),_.mipmaps&&_.mipmaps.length>0)for(let ht=0;ht<_.mipmaps.length;ht++)gt(D.__webglFramebuffer[ht],S,_,i.COLOR_ATTACHMENT0,rt,ht);else gt(D.__webglFramebuffer,S,_,i.COLOR_ATTACHMENT0,rt,0);m(_)&&f(rt),e.unbindTexture()}S.depthBuffer&&Et(S)}function Wt(S){let _=S.textures;for(let D=0,Y=_.length;D<Y;D++){let K=_[D];if(m(K)){let X=A(S),_t=n.get(K).__webglTexture;e.bindTexture(X,_t),f(X),e.unbindTexture()}}}let me=[],L=[];function $e(S){if(S.samples>0){if(Vt(S)===!1){let _=S.textures,D=S.width,Y=S.height,K=i.COLOR_BUFFER_BIT,X=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(S),rt=_.length>1;if(rt)for(let ht=0;ht<_.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let ht=0;ht<_.length;ht++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[ht]);let Xt=n.get(_[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xt,0)}i.blitFramebuffer(0,0,D,Y,0,0,D,Y,K,i.NEAREST),l===!0&&(me.length=0,L.length=0,me.push(i.COLOR_ATTACHMENT0+ht),S.depthBuffer&&S.resolveDepthBuffer===!1&&(me.push(X),L.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,me))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let ht=0;ht<_.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,_t.__webglColorRenderbuffer[ht]);let Xt=n.get(_[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,Xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){let _=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Ht(S){return Math.min(s.maxSamples,S.samples)}function Vt(S){let _=n.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Mt(S){let _=a.render.frame;h.get(S)!==_&&(h.set(S,_),S.update())}function se(S,_){let D=S.colorSpace,Y=S.format,K=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||D!==Qi&&D!==zn&&(qt.getTransfer(D)===jt?(Y!==sn||K!==Pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),_}function bt(S){return typeof HTMLImageElement!="undefined"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame!="undefined"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=G,this.setTexture2D=J,this.setTexture2DArray=z,this.setTexture3D=Z,this.setTextureCube=H,this.rebindTextures=Ut,this.setupRenderTarget=he,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Vt}function jm(i,t){function e(n,s=zn){let r,a=qt.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===$o)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ko)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pc)return i.BYTE;if(n===Ic)return i.SHORT;if(n===gs)return i.UNSIGNED_SHORT;if(n===Yo)return i.INT;if(n===hi)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===bs)return i.HALF_FLOAT;if(n===Lc)return i.ALPHA;if(n===Uc)return i.RGB;if(n===sn)return i.RGBA;if(n===Dc)return i.LUMINANCE;if(n===Nc)return i.LUMINANCE_ALPHA;if(n===Hi)return i.DEPTH_COMPONENT;if(n===Ki)return i.DEPTH_STENCIL;if(n===Fc)return i.RED;if(n===Jo)return i.RED_INTEGER;if(n===Oc)return i.RG;if(n===Zo)return i.RG_INTEGER;if(n===jo)return i.RGBA_INTEGER;if(n===rr||n===ar||n===or||n===lr)if(a===jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===za||n===Ha||n===Va||n===Ga)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wa||n===Xa||n===qa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wa||n===Xa)return a===jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ya||n===$a||n===Ka||n===Ja||n===Za||n===ja||n===Qa||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ya)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$a)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ka)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ja)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Za)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ja)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===to)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===eo)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===no)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===io)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===so)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ro)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ao)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===cr||n===oo||n===lo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===cr)return a===jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bc||n===co||n===ho||n===uo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===cr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===co)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$i?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Po=class extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Vn=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qm={type:"move"},ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Vn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Io=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Le,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new mn({vertexShader:tg,fragmentShader:eg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xe(new yr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ko=class extends qn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,x=new Io,m=e.getContextAttributes(),f=null,A=null,w=[],b=[],U=new Dt,T=null,E=new ke;E.viewport=new de;let k=new ke;k.viewport=new de;let M=[E,k],y=new Po,R=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let tt=w[q];return tt===void 0&&(tt=new ms,w[q]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(q){let tt=w[q];return tt===void 0&&(tt=new ms,w[q]=tt),tt.getGripSpace()},this.getHand=function(q){let tt=w[q];return tt===void 0&&(tt=new ms,w[q]=tt),tt.getHandSpace()};function B(q){let tt=b.indexOf(q.inputSource);if(tt===-1)return;let gt=w[tt];gt!==void 0&&(gt.update(q.inputSource,q.frame,c||a),gt.dispatchEvent({type:q.type,data:q.inputSource}))}function W(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",J);for(let q=0;q<w.length;q++){let tt=b[q];tt!==null&&(b[q]=null,w[q].disconnect(tt))}R=null,G=null,x.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,A=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",W),s.addEventListener("inputsourceschange",J),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(U),s.renderState.layers===void 0){let tt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new In(p.framebufferWidth,p.framebufferHeight,{format:sn,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let tt=null,gt=null,st=null;m.depth&&(st=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=m.stencil?Ki:Hi,gt=m.stencil?$i:hi);let wt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(wt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),A=new In(d.textureWidth,d.textureHeight,{format:sn,type:Pn,depthTexture:new Sr(d.textureWidth,d.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function J(q){for(let tt=0;tt<q.removed.length;tt++){let gt=q.removed[tt],st=b.indexOf(gt);st>=0&&(b[st]=null,w[st].disconnect(gt))}for(let tt=0;tt<q.added.length;tt++){let gt=q.added[tt],st=b.indexOf(gt);if(st===-1){for(let Et=0;Et<w.length;Et++)if(Et>=b.length){b.push(gt),st=Et;break}else if(b[Et]===null){b[Et]=gt,st=Et;break}if(st===-1)break}let wt=w[st];wt&&wt.connect(gt)}}let z=new N,Z=new N;function H(q,tt,gt){z.setFromMatrixPosition(tt.matrixWorld),Z.setFromMatrixPosition(gt.matrixWorld);let st=z.distanceTo(Z),wt=tt.projectionMatrix.elements,Et=gt.projectionMatrix.elements,Ut=wt[14]/(wt[10]-1),he=wt[14]/(wt[10]+1),Wt=(wt[9]+1)/wt[5],me=(wt[9]-1)/wt[5],L=(wt[8]-1)/wt[0],$e=(Et[8]+1)/Et[0],Ht=Ut*L,Vt=Ut*$e,Mt=st/(-L+$e),se=Mt*-L;if(tt.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(se),q.translateZ(Mt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),wt[10]===-1)q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let bt=Ut+Mt,S=he+Mt,_=Ht-se,D=Vt+(st-se),Y=Wt*he/S*bt,K=me*he/S*bt;q.projectionMatrix.makePerspective(_,D,Y,K,bt,S),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function et(q,tt){tt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(tt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let tt=q.near,gt=q.far;x.texture!==null&&(x.depthNear>0&&(tt=x.depthNear),x.depthFar>0&&(gt=x.depthFar)),y.near=k.near=E.near=tt,y.far=k.far=E.far=gt,(R!==y.near||G!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,G=y.far),E.layers.mask=q.layers.mask|2,k.layers.mask=q.layers.mask|4,y.layers.mask=E.layers.mask|k.layers.mask;let st=q.parent,wt=y.cameras;et(y,st);for(let Et=0;Et<wt.length;Et++)et(wt[Et],st);wt.length===2?H(y,E,k):y.projectionMatrix.copy(E.projectionMatrix),ct(q,y,st)};function ct(q,tt,gt){gt===null?q.matrix.copy(tt.matrixWorld):(q.matrix.copy(gt.matrixWorld),q.matrix.invert(),q.matrix.multiply(tt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=mo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let yt=null;function Lt(q,tt){if(h=tt.getViewerPose(c||a),g=tt,h!==null){let gt=h.views;p!==null&&(t.setRenderTargetFramebuffer(A,p.framebuffer),t.setRenderTarget(A));let st=!1;gt.length!==y.cameras.length&&(y.cameras.length=0,st=!0);for(let Et=0;Et<gt.length;Et++){let Ut=gt[Et],he=null;if(p!==null)he=p.getViewport(Ut);else{let me=u.getViewSubImage(d,Ut);he=me.viewport,Et===0&&(t.setRenderTargetTextures(A,me.colorTexture,d.ignoreDepthValues?void 0:me.depthStencilTexture),t.setRenderTarget(A))}let Wt=M[Et];Wt===void 0&&(Wt=new ke,Wt.layers.enable(Et),Wt.viewport=new de,M[Et]=Wt),Wt.matrix.fromArray(Ut.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Ut.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(he.x,he.y,he.width,he.height),Et===0&&(y.matrix.copy(Wt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),st===!0&&y.cameras.push(Wt)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")){let Et=u.getDepthInformation(gt[0]);Et&&Et.isValid&&Et.texture&&x.init(t,Et,s.renderState)}}for(let gt=0;gt<w.length;gt++){let st=b[gt],wt=w[gt];st!==null&&wt!==void 0&&wt.update(st,tt,c||a)}yt&&yt(q,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}let te=new Xc;te.setAnimationLoop(Lt),this.setAnimationLoop=function(q){yt=q},this.dispose=function(){}}},ri=new fn,ng=new ce;function ig(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Wc(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,A,w,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,b)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,A,w):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Oe&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Oe&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let A=t.get(f),w=A.envMap,b=A.envMapRotation;w&&(m.envMap.value=w,ri.copy(b),ri.x*=-1,ri.y*=-1,ri.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ri.y*=-1,ri.z*=-1),m.envMapRotation.value.setFromMatrix4(ng.makeRotationFromEuler(ri)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,A,w){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*A,m.scale.value=w*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,A){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Oe&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let A=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sg(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,w){let b=w.program;n.uniformBlockBinding(A,b)}function c(A,w){let b=s[A.id];b===void 0&&(g(A),b=h(A),s[A.id]=b,A.addEventListener("dispose",m));let U=w.program;n.updateUBOMapping(A,U);let T=t.render.frame;r[A.id]!==T&&(d(A),r[A.id]=T)}function h(A){let w=u();A.__bindingPointIndex=w;let b=i.createBuffer(),U=A.__size,T=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,U,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,b),b}function u(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){let w=s[A.id],b=A.uniforms,U=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let T=0,E=b.length;T<E;T++){let k=Array.isArray(b[T])?b[T]:[b[T]];for(let M=0,y=k.length;M<y;M++){let R=k[M];if(p(R,T,M,U)===!0){let G=R.__offset,B=Array.isArray(R.value)?R.value:[R.value],W=0;for(let J=0;J<B.length;J++){let z=B[J],Z=x(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,G+W,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,W),W+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(A,w,b,U){let T=A.value,E=w+"_"+b;if(U[E]===void 0)return typeof T=="number"||typeof T=="boolean"?U[E]=T:U[E]=T.clone(),!0;{let k=U[E];if(typeof T=="number"||typeof T=="boolean"){if(k!==T)return U[E]=T,!0}else if(k.equals(T)===!1)return k.copy(T),!0}return!1}function g(A){let w=A.uniforms,b=0,U=16;for(let E=0,k=w.length;E<k;E++){let M=Array.isArray(w[E])?w[E]:[w[E]];for(let y=0,R=M.length;y<R;y++){let G=M[y],B=Array.isArray(G.value)?G.value:[G.value];for(let W=0,J=B.length;W<J;W++){let z=B[W],Z=x(z),H=b%U,et=H%Z.boundary,ct=H+et;b+=et,ct!==0&&U-ct<Z.storage&&(b+=U-ct),G.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=b,b+=Z.storage}}}let T=b%U;return T>0&&(b+=U-T),A.__size=b,A.__cache={},this}function x(A){let w={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(w.boundary=4,w.storage=4):A.isVector2?(w.boundary=8,w.storage=8):A.isVector3||A.isColor?(w.boundary=16,w.storage=12):A.isVector4?(w.boundary=16,w.storage=16):A.isMatrix3?(w.boundary=48,w.storage=48):A.isMatrix4?(w.boundary=64,w.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),w}function m(A){let w=A.target;w.removeEventListener("dispose",m);let b=a.indexOf(w.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function f(){for(let A in s)i.deleteBuffer(s[A]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var wr=class{constructor(t={}){let{canvas:e=ou(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,A=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ce,this.toneMapping=Wn,this.toneMappingExposure=1;let b=this,U=!1,T=0,E=0,k=null,M=-1,y=null,R=new de,G=new de,B=null,W=new Ot(0),J=0,z=e.width,Z=e.height,H=1,et=null,ct=null,yt=new de(0,0,z,Z),Lt=new de(0,0,z,Z),te=!1,q=new vs,tt=!1,gt=!1,st=new ce,wt=new ce,Et=new N,Ut=new de,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function me(){return k===null?H:1}let L=n;function $e(v,P){return e.getContext(v,P)}try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",$,!1),e.addEventListener("webglcontextrestored",lt,!1),e.addEventListener("webglcontextcreationerror",at,!1),L===null){let P="webgl2";if(L=$e(P,v),L===null)throw $e(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let Ht,Vt,Mt,se,bt,S,_,D,Y,K,X,_t,rt,ht,Xt,j,ut,St,At,dt,Gt,It,ne,C;function it(){Ht=new yp(L),Ht.init(),It=new jm(L,Ht),Vt=new pp(L,Ht,t,It),Mt=new Km(L,Ht),Vt.reverseDepthBuffer&&d&&Mt.buffers.depth.setReversed(!0),se=new Sp(L),bt=new Nm,S=new Zm(L,Ht,Mt,bt,Vt,It,se),_=new gp(b),D=new vp(b),Y=new Cu(L),ne=new dp(L,Y),K=new bp(L,Y,se,ne),X=new Ap(L,K,Y,se),At=new wp(L,Vt,S),j=new mp(bt),_t=new Dm(b,_,D,Ht,Vt,ne,j),rt=new ig(b,bt),ht=new Om,Xt=new Wm(Ht),St=new up(b,_,D,Mt,X,p,l),ut=new Ym(b,X,Vt),C=new sg(L,se,Vt,Mt),dt=new fp(L,Ht,se),Gt=new Mp(L,Ht,se),se.programs=_t.programs,b.capabilities=Vt,b.extensions=Ht,b.properties=bt,b.renderLists=ht,b.shadowMap=ut,b.state=Mt,b.info=se}it();let V=new ko(b,L);this.xr=V,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let v=Ht.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Ht.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(v){v!==void 0&&(H=v,this.setSize(z,Z,!1))},this.getSize=function(v){return v.set(z,Z)},this.setSize=function(v,P,F=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=v,Z=P,e.width=Math.floor(v*H),e.height=Math.floor(P*H),F===!0&&(e.style.width=v+"px",e.style.height=P+"px"),this.setViewport(0,0,v,P)},this.getDrawingBufferSize=function(v){return v.set(z*H,Z*H).floor()},this.setDrawingBufferSize=function(v,P,F){z=v,Z=P,H=F,e.width=Math.floor(v*F),e.height=Math.floor(P*F),this.setViewport(0,0,v,P)},this.getCurrentViewport=function(v){return v.copy(R)},this.getViewport=function(v){return v.copy(yt)},this.setViewport=function(v,P,F,O){v.isVector4?yt.set(v.x,v.y,v.z,v.w):yt.set(v,P,F,O),Mt.viewport(R.copy(yt).multiplyScalar(H).round())},this.getScissor=function(v){return v.copy(Lt)},this.setScissor=function(v,P,F,O){v.isVector4?Lt.set(v.x,v.y,v.z,v.w):Lt.set(v,P,F,O),Mt.scissor(G.copy(Lt).multiplyScalar(H).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(v){Mt.setScissorTest(te=v)},this.setOpaqueSort=function(v){et=v},this.setTransparentSort=function(v){ct=v},this.getClearColor=function(v){return v.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor.apply(St,arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha.apply(St,arguments)},this.clear=function(v=!0,P=!0,F=!0){let O=0;if(v){let I=!1;if(k!==null){let Q=k.texture.format;I=Q===jo||Q===Zo||Q===Jo}if(I){let Q=k.texture.type,ot=Q===Pn||Q===hi||Q===gs||Q===$i||Q===$o||Q===Ko,ft=St.getClearColor(),pt=St.getClearAlpha(),Tt=ft.r,Ct=ft.g,mt=ft.b;ot?(g[0]=Tt,g[1]=Ct,g[2]=mt,g[3]=pt,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Tt,x[1]=Ct,x[2]=mt,x[3]=pt,L.clearBufferiv(L.COLOR,0,x))}else O|=L.COLOR_BUFFER_BIT}P&&(O|=L.DEPTH_BUFFER_BIT),F&&(O|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",$,!1),e.removeEventListener("webglcontextrestored",lt,!1),e.removeEventListener("webglcontextcreationerror",at,!1),ht.dispose(),Xt.dispose(),bt.dispose(),_.dispose(),D.dispose(),X.dispose(),ne.dispose(),C.dispose(),_t.dispose(),V.dispose(),V.removeEventListener("sessionstart",fl),V.removeEventListener("sessionend",pl),Zn.stop()};function $(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function lt(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;let v=se.autoReset,P=ut.enabled,F=ut.autoUpdate,O=ut.needsUpdate,I=ut.type;it(),se.autoReset=v,ut.enabled=P,ut.autoUpdate=F,ut.needsUpdate=O,ut.type=I}function at(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Rt(v){let P=v.target;P.removeEventListener("dispose",Rt),ue(P)}function ue(v){Ae(v),bt.remove(v)}function Ae(v){let P=bt.get(v).programs;P!==void 0&&(P.forEach(function(F){_t.releaseProgram(F)}),v.isShaderMaterial&&_t.releaseShaderCache(v))}this.renderBufferDirect=function(v,P,F,O,I,Q){P===null&&(P=he);let ot=I.isMesh&&I.matrixWorld.determinant()<0,ft=gh(v,P,F,O,I);Mt.setMaterial(O,ot);let pt=F.index,Tt=1;if(O.wireframe===!0){if(pt=K.getWireframeAttribute(F),pt===void 0)return;Tt=2}let Ct=F.drawRange,mt=F.attributes.position,Yt=Ct.start*Tt,ie=(Ct.start+Ct.count)*Tt;Q!==null&&(Yt=Math.max(Yt,Q.start*Tt),ie=Math.min(ie,(Q.start+Q.count)*Tt)),pt!==null?(Yt=Math.max(Yt,0),ie=Math.min(ie,pt.count)):mt!=null&&(Yt=Math.max(Yt,0),ie=Math.min(ie,mt.count));let re=ie-Yt;if(re<0||re===1/0)return;ne.setup(I,O,ft,F,pt);let Ue,Kt=dt;if(pt!==null&&(Ue=Y.get(pt),Kt=Gt,Kt.setIndex(Ue)),I.isMesh)O.wireframe===!0?(Mt.setLineWidth(O.wireframeLinewidth*me()),Kt.setMode(L.LINES)):Kt.setMode(L.TRIANGLES);else if(I.isLine){let vt=O.linewidth;vt===void 0&&(vt=1),Mt.setLineWidth(vt*me()),I.isLineSegments?Kt.setMode(L.LINES):I.isLineLoop?Kt.setMode(L.LINE_LOOP):Kt.setMode(L.LINE_STRIP)}else I.isPoints?Kt.setMode(L.POINTS):I.isSprite&&Kt.setMode(L.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)Kt.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))Kt.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{let vt=I._multiDrawStarts,_n=I._multiDrawCounts,Jt=I._multiDrawCount,je=pt?Y.get(pt).bytesPerElement:1,vi=bt.get(O).currentProgram.getUniforms();for(let He=0;He<Jt;He++)vi.setValue(L,"_gl_DrawID",He),Kt.render(vt[He]/je,_n[He])}else if(I.isInstancedMesh)Kt.renderInstances(Yt,re,I.count);else if(F.isInstancedBufferGeometry){let vt=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,_n=Math.min(F.instanceCount,vt);Kt.renderInstances(Yt,re,_n)}else Kt.render(Yt,re)};function Zt(v,P,F){v.transparent===!0&&v.side===nn&&v.forceSinglePass===!1?(v.side=Oe,v.needsUpdate=!0,Is(v,P,F),v.side=dn,v.needsUpdate=!0,Is(v,P,F),v.side=nn):Is(v,P,F)}this.compile=function(v,P,F=null){F===null&&(F=v),f=Xt.get(F),f.init(P),w.push(f),F.traverseVisible(function(I){I.isLight&&I.layers.test(P.layers)&&(f.pushLight(I),I.castShadow&&f.pushShadow(I))}),v!==F&&v.traverseVisible(function(I){I.isLight&&I.layers.test(P.layers)&&(f.pushLight(I),I.castShadow&&f.pushShadow(I))}),f.setupLights();let O=new Set;return v.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;let Q=I.material;if(Q)if(Array.isArray(Q))for(let ot=0;ot<Q.length;ot++){let ft=Q[ot];Zt(ft,F,I),O.add(ft)}else Zt(Q,F,I),O.add(Q)}),w.pop(),f=null,O},this.compileAsync=function(v,P,F=null){let O=this.compile(v,P,F);return new Promise(I=>{function Q(){if(O.forEach(function(ot){bt.get(ot).currentProgram.isReady()&&O.delete(ot)}),O.size===0){I(v);return}setTimeout(Q,10)}Ht.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let Ze=null;function xn(v){Ze&&Ze(v)}function fl(){Zn.stop()}function pl(){Zn.start()}let Zn=new Xc;Zn.setAnimationLoop(xn),typeof self!="undefined"&&Zn.setContext(self),this.setAnimationLoop=function(v){Ze=v,V.setAnimationLoop(v),v===null?Zn.stop():Zn.start()},V.addEventListener("sessionstart",fl),V.addEventListener("sessionend",pl),this.render=function(v,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(P),P=V.getCamera()),v.isScene===!0&&v.onBeforeRender(b,v,P,k),f=Xt.get(v,w.length),f.init(P),w.push(f),wt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),q.setFromProjectionMatrix(wt),gt=this.localClippingEnabled,tt=j.init(this.clippingPlanes,gt),m=ht.get(v,A.length),m.init(),A.push(m),V.enabled===!0&&V.isPresenting===!0){let Q=b.xr.getDepthSensingMesh();Q!==null&&qr(Q,P,-1/0,b.sortObjects)}qr(v,P,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(et,ct),Wt=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,Wt&&St.addToRenderList(m,v),this.info.render.frame++,tt===!0&&j.beginShadows();let F=f.state.shadowsArray;ut.render(F,v,P),tt===!0&&j.endShadows(),this.info.autoReset===!0&&this.info.reset();let O=m.opaque,I=m.transmissive;if(f.setupLights(),P.isArrayCamera){let Q=P.cameras;if(I.length>0)for(let ot=0,ft=Q.length;ot<ft;ot++){let pt=Q[ot];gl(O,I,v,pt)}Wt&&St.render(v);for(let ot=0,ft=Q.length;ot<ft;ot++){let pt=Q[ot];ml(m,v,pt,pt.viewport)}}else I.length>0&&gl(O,I,v,P),Wt&&St.render(v),ml(m,v,P);k!==null&&(S.updateMultisampleRenderTarget(k),S.updateRenderTargetMipmap(k)),v.isScene===!0&&v.onAfterRender(b,v,P),ne.resetDefaultState(),M=-1,y=null,w.pop(),w.length>0?(f=w[w.length-1],tt===!0&&j.setGlobalState(b.clippingPlanes,f.state.camera)):f=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function qr(v,P,F,O){if(v.visible===!1)return;if(v.layers.test(P.layers)){if(v.isGroup)F=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(P);else if(v.isLight)f.pushLight(v),v.castShadow&&f.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||q.intersectsSprite(v)){O&&Ut.setFromMatrixPosition(v.matrixWorld).applyMatrix4(wt);let ot=X.update(v),ft=v.material;ft.visible&&m.push(v,ot,ft,F,Ut.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||q.intersectsObject(v))){let ot=X.update(v),ft=v.material;if(O&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Ut.copy(v.boundingSphere.center)):(ot.boundingSphere===null&&ot.computeBoundingSphere(),Ut.copy(ot.boundingSphere.center)),Ut.applyMatrix4(v.matrixWorld).applyMatrix4(wt)),Array.isArray(ft)){let pt=ot.groups;for(let Tt=0,Ct=pt.length;Tt<Ct;Tt++){let mt=pt[Tt],Yt=ft[mt.materialIndex];Yt&&Yt.visible&&m.push(v,ot,Yt,F,Ut.z,mt)}}else ft.visible&&m.push(v,ot,ft,F,Ut.z,null)}}let Q=v.children;for(let ot=0,ft=Q.length;ot<ft;ot++)qr(Q[ot],P,F,O)}function ml(v,P,F,O){let I=v.opaque,Q=v.transmissive,ot=v.transparent;f.setupLightsView(F),tt===!0&&j.setGlobalState(b.clippingPlanes,F),O&&Mt.viewport(R.copy(O)),I.length>0&&Ps(I,P,F),Q.length>0&&Ps(Q,P,F),ot.length>0&&Ps(ot,P,F),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function gl(v,P,F,O){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[O.id]===void 0&&(f.state.transmissionRenderTarget[O.id]=new In(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?bs:Pn,minFilter:ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qt.workingColorSpace}));let Q=f.state.transmissionRenderTarget[O.id],ot=O.viewport||R;Q.setSize(ot.z,ot.w);let ft=b.getRenderTarget();b.setRenderTarget(Q),b.getClearColor(W),J=b.getClearAlpha(),J<1&&b.setClearColor(16777215,.5),b.clear(),Wt&&St.render(F);let pt=b.toneMapping;b.toneMapping=Wn;let Tt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),f.setupLightsView(O),tt===!0&&j.setGlobalState(b.clippingPlanes,O),Ps(v,F,O),S.updateMultisampleRenderTarget(Q),S.updateRenderTargetMipmap(Q),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let mt=0,Yt=P.length;mt<Yt;mt++){let ie=P[mt],re=ie.object,Ue=ie.geometry,Kt=ie.material,vt=ie.group;if(Kt.side===nn&&re.layers.test(O.layers)){let _n=Kt.side;Kt.side=Oe,Kt.needsUpdate=!0,xl(re,F,O,Ue,Kt,vt),Kt.side=_n,Kt.needsUpdate=!0,Ct=!0}}Ct===!0&&(S.updateMultisampleRenderTarget(Q),S.updateRenderTargetMipmap(Q))}b.setRenderTarget(ft),b.setClearColor(W,J),Tt!==void 0&&(O.viewport=Tt),b.toneMapping=pt}function Ps(v,P,F){let O=P.isScene===!0?P.overrideMaterial:null;for(let I=0,Q=v.length;I<Q;I++){let ot=v[I],ft=ot.object,pt=ot.geometry,Tt=O===null?ot.material:O,Ct=ot.group;ft.layers.test(F.layers)&&xl(ft,P,F,pt,Tt,Ct)}}function xl(v,P,F,O,I,Q){v.onBeforeRender(b,P,F,O,I,Q),v.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),I.onBeforeRender(b,P,F,O,v,Q),I.transparent===!0&&I.side===nn&&I.forceSinglePass===!1?(I.side=Oe,I.needsUpdate=!0,b.renderBufferDirect(F,P,O,I,v,Q),I.side=dn,I.needsUpdate=!0,b.renderBufferDirect(F,P,O,I,v,Q),I.side=nn):b.renderBufferDirect(F,P,O,I,v,Q),v.onAfterRender(b,P,F,O,I,Q)}function Is(v,P,F){P.isScene!==!0&&(P=he);let O=bt.get(v),I=f.state.lights,Q=f.state.shadowsArray,ot=I.state.version,ft=_t.getParameters(v,I.state,Q,P,F),pt=_t.getProgramCacheKey(ft),Tt=O.programs;O.environment=v.isMeshStandardMaterial?P.environment:null,O.fog=P.fog,O.envMap=(v.isMeshStandardMaterial?D:_).get(v.envMap||O.environment),O.envMapRotation=O.environment!==null&&v.envMap===null?P.environmentRotation:v.envMapRotation,Tt===void 0&&(v.addEventListener("dispose",Rt),Tt=new Map,O.programs=Tt);let Ct=Tt.get(pt);if(Ct!==void 0){if(O.currentProgram===Ct&&O.lightsStateVersion===ot)return vl(v,ft),Ct}else ft.uniforms=_t.getUniforms(v),v.onBeforeCompile(ft,b),Ct=_t.acquireProgram(ft,pt),Tt.set(pt,Ct),O.uniforms=ft.uniforms;let mt=O.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(mt.clippingPlanes=j.uniform),vl(v,ft),O.needsLights=_h(v),O.lightsStateVersion=ot,O.needsLights&&(mt.ambientLightColor.value=I.state.ambient,mt.lightProbe.value=I.state.probe,mt.directionalLights.value=I.state.directional,mt.directionalLightShadows.value=I.state.directionalShadow,mt.spotLights.value=I.state.spot,mt.spotLightShadows.value=I.state.spotShadow,mt.rectAreaLights.value=I.state.rectArea,mt.ltc_1.value=I.state.rectAreaLTC1,mt.ltc_2.value=I.state.rectAreaLTC2,mt.pointLights.value=I.state.point,mt.pointLightShadows.value=I.state.pointShadow,mt.hemisphereLights.value=I.state.hemi,mt.directionalShadowMap.value=I.state.directionalShadowMap,mt.directionalShadowMatrix.value=I.state.directionalShadowMatrix,mt.spotShadowMap.value=I.state.spotShadowMap,mt.spotLightMatrix.value=I.state.spotLightMatrix,mt.spotLightMap.value=I.state.spotLightMap,mt.pointShadowMap.value=I.state.pointShadowMap,mt.pointShadowMatrix.value=I.state.pointShadowMatrix),O.currentProgram=Ct,O.uniformsList=null,Ct}function _l(v){if(v.uniformsList===null){let P=v.currentProgram.getUniforms();v.uniformsList=Gi.seqWithValue(P.seq,v.uniforms)}return v.uniformsList}function vl(v,P){let F=bt.get(v);F.outputColorSpace=P.outputColorSpace,F.batching=P.batching,F.batchingColor=P.batchingColor,F.instancing=P.instancing,F.instancingColor=P.instancingColor,F.instancingMorph=P.instancingMorph,F.skinning=P.skinning,F.morphTargets=P.morphTargets,F.morphNormals=P.morphNormals,F.morphColors=P.morphColors,F.morphTargetsCount=P.morphTargetsCount,F.numClippingPlanes=P.numClippingPlanes,F.numIntersection=P.numClipIntersection,F.vertexAlphas=P.vertexAlphas,F.vertexTangents=P.vertexTangents,F.toneMapping=P.toneMapping}function gh(v,P,F,O,I){P.isScene!==!0&&(P=he),S.resetTextureUnits();let Q=P.fog,ot=O.isMeshStandardMaterial?P.environment:null,ft=k===null?b.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Qi,pt=(O.isMeshStandardMaterial?D:_).get(O.envMap||ot),Tt=O.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Ct=!!F.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),mt=!!F.morphAttributes.position,Yt=!!F.morphAttributes.normal,ie=!!F.morphAttributes.color,re=Wn;O.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(re=b.toneMapping);let Ue=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Kt=Ue!==void 0?Ue.length:0,vt=bt.get(O),_n=f.state.lights;if(tt===!0&&(gt===!0||v!==y)){let Ke=v===y&&O.id===M;j.setState(O,v,Ke)}let Jt=!1;O.version===vt.__version?(vt.needsLights&&vt.lightsStateVersion!==_n.state.version||vt.outputColorSpace!==ft||I.isBatchedMesh&&vt.batching===!1||!I.isBatchedMesh&&vt.batching===!0||I.isBatchedMesh&&vt.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&vt.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&vt.instancing===!1||!I.isInstancedMesh&&vt.instancing===!0||I.isSkinnedMesh&&vt.skinning===!1||!I.isSkinnedMesh&&vt.skinning===!0||I.isInstancedMesh&&vt.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&vt.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&vt.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&vt.instancingMorph===!1&&I.morphTexture!==null||vt.envMap!==pt||O.fog===!0&&vt.fog!==Q||vt.numClippingPlanes!==void 0&&(vt.numClippingPlanes!==j.numPlanes||vt.numIntersection!==j.numIntersection)||vt.vertexAlphas!==Tt||vt.vertexTangents!==Ct||vt.morphTargets!==mt||vt.morphNormals!==Yt||vt.morphColors!==ie||vt.toneMapping!==re||vt.morphTargetsCount!==Kt)&&(Jt=!0):(Jt=!0,vt.__version=O.version);let je=vt.currentProgram;Jt===!0&&(je=Is(O,P,I));let vi=!1,He=!1,ns=!1,ae=je.getUniforms(),on=vt.uniforms;if(Mt.useProgram(je.program)&&(vi=!0,He=!0,ns=!0),O.id!==M&&(M=O.id,He=!0),vi||y!==v){Mt.buffers.depth.getReversed()?(st.copy(v.projectionMatrix),cu(st),hu(st),ae.setValue(L,"projectionMatrix",st)):ae.setValue(L,"projectionMatrix",v.projectionMatrix),ae.setValue(L,"viewMatrix",v.matrixWorldInverse);let kn=ae.map.cameraPosition;kn!==void 0&&kn.setValue(L,Et.setFromMatrixPosition(v.matrixWorld)),Vt.logarithmicDepthBuffer&&ae.setValue(L,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&ae.setValue(L,"isOrthographic",v.isOrthographicCamera===!0),y!==v&&(y=v,He=!0,ns=!0)}if(I.isSkinnedMesh){ae.setOptional(L,I,"bindMatrix"),ae.setOptional(L,I,"bindMatrixInverse");let Ke=I.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),ae.setValue(L,"boneTexture",Ke.boneTexture,S))}I.isBatchedMesh&&(ae.setOptional(L,I,"batchingTexture"),ae.setValue(L,"batchingTexture",I._matricesTexture,S),ae.setOptional(L,I,"batchingIdTexture"),ae.setValue(L,"batchingIdTexture",I._indirectTexture,S),ae.setOptional(L,I,"batchingColorTexture"),I._colorsTexture!==null&&ae.setValue(L,"batchingColorTexture",I._colorsTexture,S));let is=F.morphAttributes;if((is.position!==void 0||is.normal!==void 0||is.color!==void 0)&&At.update(I,F,je),(He||vt.receiveShadow!==I.receiveShadow)&&(vt.receiveShadow=I.receiveShadow,ae.setValue(L,"receiveShadow",I.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(on.envMap.value=pt,on.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),O.isMeshStandardMaterial&&O.envMap===null&&P.environment!==null&&(on.envMapIntensity.value=P.environmentIntensity),He&&(ae.setValue(L,"toneMappingExposure",b.toneMappingExposure),vt.needsLights&&xh(on,ns),Q&&O.fog===!0&&rt.refreshFogUniforms(on,Q),rt.refreshMaterialUniforms(on,O,H,Z,f.state.transmissionRenderTarget[v.id]),Gi.upload(L,_l(vt),on,S)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Gi.upload(L,_l(vt),on,S),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&ae.setValue(L,"center",I.center),ae.setValue(L,"modelViewMatrix",I.modelViewMatrix),ae.setValue(L,"normalMatrix",I.normalMatrix),ae.setValue(L,"modelMatrix",I.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){let Ke=O.uniformsGroups;for(let kn=0,Ln=Ke.length;kn<Ln;kn++){let yl=Ke[kn];C.update(yl,je),C.bind(yl,je)}}return je}function xh(v,P){v.ambientLightColor.needsUpdate=P,v.lightProbe.needsUpdate=P,v.directionalLights.needsUpdate=P,v.directionalLightShadows.needsUpdate=P,v.pointLights.needsUpdate=P,v.pointLightShadows.needsUpdate=P,v.spotLights.needsUpdate=P,v.spotLightShadows.needsUpdate=P,v.rectAreaLights.needsUpdate=P,v.hemisphereLights.needsUpdate=P}function _h(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(v,P,F){bt.get(v.texture).__webglTexture=P,bt.get(v.depthTexture).__webglTexture=F;let O=bt.get(v);O.__hasExternalTextures=!0,O.__autoAllocateDepthBuffer=F===void 0,O.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),O.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(v,P){let F=bt.get(v);F.__webglFramebuffer=P,F.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(v,P=0,F=0){k=v,T=P,E=F;let O=!0,I=null,Q=!1,ot=!1;if(v){let pt=bt.get(v);if(pt.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(L.FRAMEBUFFER,null),O=!1;else if(pt.__webglFramebuffer===void 0)S.setupRenderTarget(v);else if(pt.__hasExternalTextures)S.rebindTextures(v,bt.get(v.texture).__webglTexture,bt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let mt=v.depthTexture;if(pt.__boundDepthTexture!==mt){if(mt!==null&&bt.has(mt)&&(v.width!==mt.image.width||v.height!==mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(v)}}let Tt=v.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(ot=!0);let Ct=bt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ct[P])?I=Ct[P][F]:I=Ct[P],Q=!0):v.samples>0&&S.useMultisampledRTT(v)===!1?I=bt.get(v).__webglMultisampledFramebuffer:Array.isArray(Ct)?I=Ct[F]:I=Ct,R.copy(v.viewport),G.copy(v.scissor),B=v.scissorTest}else R.copy(yt).multiplyScalar(H).floor(),G.copy(Lt).multiplyScalar(H).floor(),B=te;if(Mt.bindFramebuffer(L.FRAMEBUFFER,I)&&O&&Mt.drawBuffers(v,I),Mt.viewport(R),Mt.scissor(G),Mt.setScissorTest(B),Q){let pt=bt.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+P,pt.__webglTexture,F)}else if(ot){let pt=bt.get(v.texture),Tt=P||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,pt.__webglTexture,F||0,Tt)}M=-1},this.readRenderTargetPixels=function(v,P,F,O,I,Q,ot){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=bt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ot!==void 0&&(ft=ft[ot]),ft){Mt.bindFramebuffer(L.FRAMEBUFFER,ft);try{let pt=v.texture,Tt=pt.format,Ct=pt.type;if(!Vt.textureFormatReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=v.width-O&&F>=0&&F<=v.height-I&&L.readPixels(P,F,O,I,It.convert(Tt),It.convert(Ct),Q)}finally{let pt=k!==null?bt.get(k).__webglFramebuffer:null;Mt.bindFramebuffer(L.FRAMEBUFFER,pt)}}},this.readRenderTargetPixelsAsync=async function(v,P,F,O,I,Q,ot){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=bt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ot!==void 0&&(ft=ft[ot]),ft){let pt=v.texture,Tt=pt.format,Ct=pt.type;if(!Vt.textureFormatReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(P>=0&&P<=v.width-O&&F>=0&&F<=v.height-I){Mt.bindFramebuffer(L.FRAMEBUFFER,ft);let mt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,mt),L.bufferData(L.PIXEL_PACK_BUFFER,Q.byteLength,L.STREAM_READ),L.readPixels(P,F,O,I,It.convert(Tt),It.convert(Ct),0);let Yt=k!==null?bt.get(k).__webglFramebuffer:null;Mt.bindFramebuffer(L.FRAMEBUFFER,Yt);let ie=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await lu(L,ie,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,mt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Q),L.deleteBuffer(mt),L.deleteSync(ie),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(v,P=null,F=0){v.isTexture!==!0&&(fs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),P=arguments[0]||null,v=arguments[1]);let O=Math.pow(2,-F),I=Math.floor(v.image.width*O),Q=Math.floor(v.image.height*O),ot=P!==null?P.x:0,ft=P!==null?P.y:0;S.setTexture2D(v,0),L.copyTexSubImage2D(L.TEXTURE_2D,F,0,0,ot,ft,I,Q),Mt.unbindTexture()},this.copyTextureToTexture=function(v,P,F=null,O=null,I=0){v.isTexture!==!0&&(fs("WebGLRenderer: copyTextureToTexture function signature has changed."),O=arguments[0]||null,v=arguments[1],P=arguments[2],I=arguments[3]||0,F=null);let Q,ot,ft,pt,Tt,Ct,mt,Yt,ie,re=v.isCompressedTexture?v.mipmaps[I]:v.image;F!==null?(Q=F.max.x-F.min.x,ot=F.max.y-F.min.y,ft=F.isBox3?F.max.z-F.min.z:1,pt=F.min.x,Tt=F.min.y,Ct=F.isBox3?F.min.z:0):(Q=re.width,ot=re.height,ft=re.depth||1,pt=0,Tt=0,Ct=0),O!==null?(mt=O.x,Yt=O.y,ie=O.z):(mt=0,Yt=0,ie=0);let Ue=It.convert(P.format),Kt=It.convert(P.type),vt;P.isData3DTexture?(S.setTexture3D(P,0),vt=L.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(S.setTexture2DArray(P,0),vt=L.TEXTURE_2D_ARRAY):(S.setTexture2D(P,0),vt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,P.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,P.unpackAlignment);let _n=L.getParameter(L.UNPACK_ROW_LENGTH),Jt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),je=L.getParameter(L.UNPACK_SKIP_PIXELS),vi=L.getParameter(L.UNPACK_SKIP_ROWS),He=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,re.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,re.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,pt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Tt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ct);let ns=v.isDataArrayTexture||v.isData3DTexture,ae=P.isDataArrayTexture||P.isData3DTexture;if(v.isRenderTargetTexture||v.isDepthTexture){let on=bt.get(v),is=bt.get(P),Ke=bt.get(on.__renderTarget),kn=bt.get(is.__renderTarget);Mt.bindFramebuffer(L.READ_FRAMEBUFFER,Ke.__webglFramebuffer),Mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,kn.__webglFramebuffer);for(let Ln=0;Ln<ft;Ln++)ns&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,bt.get(v).__webglTexture,I,Ct+Ln),v.isDepthTexture?(ae&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,bt.get(P).__webglTexture,I,ie+Ln),L.blitFramebuffer(pt,Tt,Q,ot,mt,Yt,Q,ot,L.DEPTH_BUFFER_BIT,L.NEAREST)):ae?L.copyTexSubImage3D(vt,I,mt,Yt,ie+Ln,pt,Tt,Q,ot):L.copyTexSubImage2D(vt,I,mt,Yt,ie+Ln,pt,Tt,Q,ot);Mt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ae?v.isDataTexture||v.isData3DTexture?L.texSubImage3D(vt,I,mt,Yt,ie,Q,ot,ft,Ue,Kt,re.data):P.isCompressedArrayTexture?L.compressedTexSubImage3D(vt,I,mt,Yt,ie,Q,ot,ft,Ue,re.data):L.texSubImage3D(vt,I,mt,Yt,ie,Q,ot,ft,Ue,Kt,re):v.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,I,mt,Yt,Q,ot,Ue,Kt,re.data):v.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,I,mt,Yt,re.width,re.height,Ue,re.data):L.texSubImage2D(L.TEXTURE_2D,I,mt,Yt,Q,ot,Ue,Kt,re);L.pixelStorei(L.UNPACK_ROW_LENGTH,_n),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Jt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,je),L.pixelStorei(L.UNPACK_SKIP_ROWS,vi),L.pixelStorei(L.UNPACK_SKIP_IMAGES,He),I===0&&P.generateMipmaps&&L.generateMipmap(vt),Mt.unbindTexture()},this.copyTextureToTexture3D=function(v,P,F=null,O=null,I=0){return v.isTexture!==!0&&(fs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,O=arguments[1]||null,v=arguments[2],P=arguments[3],I=arguments[4]||0),fs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(v,P,F,O,I)},this.initRenderTarget=function(v){bt.get(v).__webglFramebuffer===void 0&&S.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?S.setTextureCube(v,0):v.isData3DTexture?S.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?S.setTexture2DArray(v,0):S.setTexture2D(v,0),Mt.unbindTexture()},this.resetState=function(){T=0,E=0,k=null,Mt.reset(),ne.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}};var Ar=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ot(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Tr=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Lo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=po,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Pe=new N,Er=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qt(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=cn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=cn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=cn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=cn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array),s=Qt(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array),s=Qt(s,this.array),r=Qt(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ys=class extends $n{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ui,hs=new N,Di=new N,Ni=new N,Fi=new Dt,us=new Dt,Jc=new ce,er=new N,ds=new N,nr=new N,wc=new Dt,Ta=new Dt,Ac=new Dt,Rr=class extends we{constructor(t=new ys){if(super(),this.isSprite=!0,this.type="Sprite",Ui===void 0){Ui=new pn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Lo(e,5);Ui.setIndex([0,1,2,0,2,3]),Ui.setAttribute("position",new Er(n,3,0,!1)),Ui.setAttribute("uv",new Er(n,2,3,!1))}this.geometry=Ui,this.material=t,this.center=new Dt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Di.setFromMatrixScale(this.matrixWorld),Jc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ni.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Di.multiplyScalar(-Ni.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ir(er.set(-.5,-.5,0),Ni,a,Di,s,r),ir(ds.set(.5,-.5,0),Ni,a,Di,s,r),ir(nr.set(.5,.5,0),Ni,a,Di,s,r),wc.set(0,0),Ta.set(1,0),Ac.set(1,1);let o=t.ray.intersectTriangle(er,ds,nr,!1,hs);if(o===null&&(ir(ds.set(-.5,.5,0),Ni,a,Di,s,r),Ta.set(0,1),o=t.ray.intersectTriangle(er,nr,ds,!1,hs),o===null))return;let l=t.ray.origin.distanceTo(hs);l<t.near||l>t.far||e.push({distance:l,point:hs.clone(),uv:Hn.getInterpolation(hs,er,ds,nr,wc,Ta,Ac,new Dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ir(i,t,e,n,s,r){Fi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(us.x=r*Fi.x-s*Fi.y,us.y=s*Fi.x+r*Fi.y):us.copy(Fi),i.copy(t),i.x+=us.x,i.y+=us.y,i.applyMatrix4(Jc)}var Cr=class extends Le{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pr=class extends $n{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zc,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function sr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function rg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ji=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Uo=class extends ji{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cl,endingEnd:Cl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pl:r=t,o=2*e-n;break;case Il:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pl:a=t,l=2*n-e;break;case Il:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,f=-d*m+2*d*x-d*g,A=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,w=(-1-p)*m+(1.5+p)*x+.5*g,b=p*m-p*x;for(let U=0;U!==o;++U)r[U]=f*a[h+U]+A*a[c+U]+w*a[l+U]+b*a[u+U];return r}},Do=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},No=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},rn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sr(e,this.TimeBufferType),this.values=sr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:sr(t.times,Array),values:sr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new No(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Do(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Uo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case hr:e=this.InterpolantFactoryMethodDiscrete;break;case fo:e=this.InterpolantFactoryMethodLinear;break;case Zr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hr;case this.InterpolantFactoryMethodLinear:return fo;case this.InterpolantFactoryMethodSmooth:return Zr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&rg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Zr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[p+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};rn.prototype.TimeBufferType=Float32Array;rn.prototype.ValueBufferType=Float32Array;rn.prototype.DefaultInterpolation=fo;var di=class extends rn{constructor(t,e,n){super(t,e,n)}};di.prototype.ValueTypeName="bool";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=hr;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;var Fo=class extends rn{};Fo.prototype.ValueTypeName="color";var Oo=class extends rn{};Oo.prototype.ValueTypeName="number";var Bo=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Yn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ir=class extends rn{InterpolantFactoryMethodLinear(t){return new Bo(this.times,this.values,this.getValueSize(),t)}};Ir.prototype.ValueTypeName="quaternion";Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var fi=class extends rn{constructor(t,e,n){super(t,e,n)}};fi.prototype.ValueTypeName="string";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=hr;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends rn{};zo.prototype.ValueTypeName="vector";var Ho=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},ag=new Ho,Vo=class{constructor(t){this.manager=t!==void 0?t:ag,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Vo.DEFAULT_MATERIAL_NAME="__DEFAULT";var kr=class extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Lr=class extends kr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ea=new ce,Tc=new N,Ec=new N,Go=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vs,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Tc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tc),Ec.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ec),e.updateMatrixWorld(),Ea.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ea),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ea)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Wo=class extends Go{constructor(){super(new br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ur=class extends kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new Wo}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var tl="\\[\\]\\.:\\/",og=new RegExp("["+tl+"]","g"),el="[^"+tl+"]",lg="[^"+tl.replace("\\.","")+"]",cg=/((?:WC+[\/:])*)/.source.replace("WC",el),hg=/(WCOD+)?/.source.replace("WCOD",lg),ug=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",el),dg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",el),fg=new RegExp("^"+cg+hg+ug+dg+"$"),pg=["material","materials","bones","map"],Xo=class{constructor(t,e,n){let s=n||le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(og,"")}static parseTrackName(t){let e=fg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);pg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};le.Composite=Xo;le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};le.prototype.GetterByBindingType=[le.prototype._getValue_direct,le.prototype._getValue_array,le.prototype._getValue_arrayElement,le.prototype._getValue_toArray];le.prototype.SetterByBindingTypeAndVersioning=[[le.prototype._setValue_direct,le.prototype._setValue_direct_setNeedsUpdate,le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[le.prototype._setValue_array,le.prototype._setValue_array_setNeedsUpdate,le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[le.prototype._setValue_arrayElement,le.prototype._setValue_arrayElement_setNeedsUpdate,le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[le.prototype._setValue_fromArray,le.prototype._setValue_fromArray_setNeedsUpdate,le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qg=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var gg={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},xg={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16};async function _g(i){let t=new DataView(i);if(t.getUint32(0,!0)!==1179937895)throw new Error("bukan GLB");let e=t.getUint32(12,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(i,20,e))),s=20+e+8,r=i.slice(s,s+t.getUint32(20+e,!0)),a=g=>{let x=n.accessors[g],m=n.bufferViews[x.bufferView],f=gg[x.componentType],A=xg[x.type],w=(m.byteOffset||0)+(x.byteOffset||0),b=m.byteStride;if(!b||b===A*f.BYTES_PER_ELEMENT)return{arr:new f(r,w,x.count*A),n:A,norm:x.normalized,T:f};let U=new f(x.count*A),T=new DataView(r);for(let E=0;E<x.count;E++)for(let k=0;k<A;k++)U[E*A+k]=f===Float32Array?T.getFloat32(w+E*b+k*4,!0):f===Uint16Array?T.getUint16(w+E*b+k*2,!0):T.getUint8(w+E*b+k);return{arr:U,n:A,norm:x.normalized,T:f}},o=await Promise.all(n.images.map(async g=>{let x=n.bufferViews[g.bufferView],m=new Blob([new Uint8Array(r,x.byteOffset||0,x.byteLength)],{type:g.mimeType});return await createImageBitmap(m,{imageOrientation:"none",premultiplyAlpha:"none"})})),l={},c=g=>{if(l[g])return l[g];let x=n.textures[g],m=n.samplers?n.samplers[x.sampler||0]:{},f=new Le(o[x.source]);return f.flipY=!1,f.colorSpace=Ce,f.magFilter=qe,f.minFilter=Oi,f.generateMipmaps=!0,f.wrapS=m.wrapS===33071?hn:Yi,f.wrapT=m.wrapT===33071?hn:Yi,f.anisotropy=4,f.needsUpdate=!0,l[g]=f},h=n.materials.map(g=>{let x=g.pbrMetallicRoughness||{},m=x.baseColorTexture?c(x.baseColorTexture.index):null,f=g.extensions&&g.extensions.KHR_materials_unlit,A={map:m,side:g.doubleSided?nn:dn,name:g.name};g.alphaMode==="MASK"&&(A.alphaTest=g.alphaCutoff!=null?g.alphaCutoff:.5);let w=f||g.emissiveFactor?new Ji(A):new Pr(A);return g.name==="MAT_sky"&&(w.fog=!1),w}),u=n.meshes.map(g=>g.primitives.map(x=>{let m=new pn,f=x.attributes,A=a(f.POSITION);if(m.setAttribute("position",new ve(A.arr,3)),f.NORMAL){let U=a(f.NORMAL);m.setAttribute("normal",new ve(U.arr,3))}else m.computeVertexNormals();if(f.TEXCOORD_0){let U=a(f.TEXCOORD_0);m.setAttribute("uv",new ve(U.arr,2))}let w=!1;if(f.COLOR_0){let U=a(f.COLOR_0),T=U.arr;if(U.T!==Float32Array){let E=U.T===Uint8Array?255:65535;T=Float32Array.from(T,k=>k/E)}if(U.n===4){let E=new Float32Array(T.length/4*3);for(let k=0,M=0;k<T.length;k+=4,M+=3)E[M]=T[k],E[M+1]=T[k+1],E[M+2]=T[k+2];T=E}m.setAttribute("color",new ve(T,3)),w=!0}if(x.indices!=null){let U=a(x.indices);m.setIndex(new ve(U.T===Uint8Array?Uint16Array.from(U.arr):U.arr,1))}let b=h[x.material];return w&&(b=b.clone(),b.vertexColors=!0),new Xe(m,b)})),d=n.nodes.map(g=>{let x=new we;if(x.name=g.name||"",x.userData=g.extras||{},g.matrix&&new ce().fromArray(g.matrix).decompose(x.position,x.quaternion,x.scale),g.translation&&x.position.fromArray(g.translation),g.rotation&&x.quaternion.fromArray(g.rotation),g.scale&&x.scale.fromArray(g.scale),g.mesh!=null)for(let m of u[g.mesh])x.add(m.clone());return x});n.nodes.forEach((g,x)=>(g.children||[]).forEach(m=>d[x].add(d[m])));let p=new Vn;for(let g of n.scenes[0].nodes)p.add(d[g]);return{root:p,byName:Object.fromEntries(d.map(g=>[g.name,g])),nodes:d}}var Or=class{constructor(t){this.canvas=t,this.r=new wr({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.r.setClearColor(16042122),this.r.outputColorSpace=Ce,this.scene=new Tr,this.scene.fog=new Ar(15911058,26,70),this.cam=new ke(32,16/9,.5,200),this.amb=new Lr(14673663,15251590,1.05),this.scene.add(this.amb),this.sun=new Ur(16765600,1.15),this.sun.position.set(-10,14,12),this.scene.add(this.sun),this.camX=0,this.dist=17,this.shake=0,this.t=0,this.anims=[],this.props={},this.w=1,this.h=1,this.onSfx=null,this.night=0}async load(t){let e=await(await fetch(t)).arrayBuffer(),n=await _g(e);this.g=n,this.scene.add(n.root),n.root.traverse(u=>{u.matrixAutoUpdate=!0});for(let u of n.nodes)/^(TRG_|SP_|BND_|CAM_|FX_|LIGHT_|UCX_)/.test(u.name)&&(u.visible=!1);let s=n.byName,r=u=>s[u];this.trg=n.nodes.filter(u=>u.name.startsWith("TRG_")).map(u=>({name:u.name,x:u.position.x,sx:(u.userData.size||[1])[0]})),this.rest=new Map;let a=u=>(u&&!this.rest.has(u)&&this.rest.set(u,{p:u.position.clone(),q:u.quaternion.clone(),s:u.scale.clone()}),u),o=u=>n.nodes.filter(d=>u.test(d.name)).map(a);this.pots=o(/PotBunga_\d+$/),this.cloth=o(/Jemuran_Kain_\d+$/),this.chairs=o(/KursiPlastik_Jalan/),this.bikes=o(/Motor_Parkir_\d+$/),this.gates=o(/Pagar_Gerbang(_Jeruji)?$/),this.trees=o(/Pohon_Depan|Daun_Pisang/),this.bulbs=n.nodes.filter(u=>/Bohlam/.test(u.name));let l=document.createElement("canvas");l.width=128,l.height=96;let c=l.getContext("2d");c.fillStyle="#2b2623",c.strokeStyle="#0d0b0b",c.lineWidth=4,c.beginPath(),c.ellipse(60,58,34,20,0,0,7),c.fill(),c.stroke(),c.beginPath(),c.arc(98,40,16,0,7),c.fill(),c.stroke(),c.beginPath(),c.moveTo(88,28),c.lineTo(90,12),c.lineTo(100,26),c.fill(),c.moveTo(100,26),c.lineTo(108,12),c.lineTo(110,32),c.fill(),c.beginPath(),c.moveTo(28,52),c.quadraticCurveTo(8,40,14,18),c.lineWidth=8,c.stroke(),c.fillStyle="#f2c14e",c.fillRect(95,36,4,4),c.fillRect(104,36,4,4);for(let u of[44,62,76])c.fillStyle="#2b2623",c.fillRect(u,66,8,22);let h=new Cr(l);h.colorSpace=Ce,this.cat=new Rr(new ys({map:h,transparent:!0})),this.cat.scale.set(.75,.56,1),this.cat.position.set(-14,1.78,-3.4),this.scene.add(this.cat),this.catT=14,this.camera(0,17)}setSize(t,e,n){this.w=t,this.h=e,this.r.setPixelRatio(n),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix()}camera(t,e){let n=this.cam.aspect,s=11/(2*Math.tan(16*Math.PI/180)*n);e=Math.max(e,s),this.camX=t,this.dist=e;let r=e/17,a=this.shake?(Math.random()-.5)*this.shake*.5:0,o=this.shake?(Math.random()-.5)*this.shake*.4:0;this.cam.position.set(t+a,4*r+o,e),this.cam.lookAt(t,2.9*r,0),this.cam.updateMatrixWorld(),this.cam.updateProjectionMatrix()}project(t,e,n){let s=new N(t,e,n||0).project(this.cam);return{x:(s.x*.5+.5)*this.w,y:(-s.y*.5+.5)*this.h}}ppm(t){let e=this.project(t,0,0),n=this.project(t,1,0);return e.y-n.y}react(t,e,n){let s=r=>Math.abs(r.position.x-t)<1.9+e*.4;for(let r of this.pots)if(s(r)){let a=e>=3&&Math.random()<.35;this.addAnim(r,"sway",1.1,a?"fall":null)}for(let r of this.gates)s(r)&&this.addAnim(r,"rattle",.7);(this.cloth.some(s)||Math.abs(t-7.5)<2.6)&&this.cloth.forEach((r,a)=>this.addAnim(r,"cloth",1.4,e>=3&&a%3===0?"drop":null));for(let r of this.chairs)Math.abs(r.position.x-t)<1.4+e*.3&&e>=2&&this.addAnim(r,"slide",1,null,t<r.position.x?1:-1);for(let r of this.bikes)s(r)&&(this.addAnim(r,"rattle",.9),e>=2&&this.onSfx&&!this._horn&&(this.onSfx("horn"),this._horn=40))}addAnim(t,e,n,s,r){this.anims=this.anims.filter(a=>!(a.n===t&&a.type===e)),this.anims.push({n:t,type:e,t:0,dur:n,end:s,dir:r||1,ph:Math.random()*6})}resetProps(){this.anims=[];for(let[t,e]of this.rest)t.position.copy(e.p),t.quaternion.copy(e.q),t.scale.copy(e.s)}update(t){this.t+=t,this._horn&&this._horn--;for(let e of this.trees){let n=this.rest.get(e);e.rotation.z=Math.sin(this.t*1.4+n.p.x)*.025}for(let e of this.cloth){let n=this.rest.get(e);this.anims.some(s=>s.n===e)||(e.rotation.z=Math.sin(this.t*1.8+n.p.x*3)*.05)}for(let e of this.anims){e.t+=t;let n=Math.min(1,e.t/e.dur),s=e.n,r=this.rest.get(s),a=Math.exp(-3.2*n);if(e.type==="sway"){if(s.rotation.z=Math.sin(e.t*22+e.ph)*.22*a,e.end==="fall"){let o=Math.min(1,e.t/.45);s.rotation.z=o*1.57*(e.ph>3?1:-1),s.position.y=r.p.y+.15*(1-o)}}else if(e.type==="rattle")s.rotation.y=Math.sin(e.t*40+e.ph)*.06*a,s.position.x=r.p.x+Math.sin(e.t*50)*.03*a;else if(e.type==="cloth"){if(s.rotation.z=Math.sin(e.t*12+e.ph)*.45*a,e.end==="drop"){let o=Math.min(1,e.t/.5);s.position.y=r.p.y-1.7*o*o,s.rotation.z=o*1.3}}else if(e.type==="slide"){let o=1-Math.pow(1-n,3);s.position.x=r.p.x+e.dir*1.1*o,s.rotation.z=-e.dir*Math.sin(n*Math.PI)*.6,s.position.y=r.p.y+Math.sin(n*Math.PI)*.35}}this.anims=this.anims.filter(e=>e.t<e.dur||e.end),this.catT-=t,this.catT<0&&(this.cat.position.x+=t*1.1,this.cat.position.y=1.78+Math.sin(this.t*7)*.02,this.cat.position.x>14&&(this.cat.position.x=-14,this.catT=22+Math.random()*15))}setNight(t){this.night=t;let e=1-t*.5;this.amb.intensity=1.05*e,this.sun.intensity=1.15*e,this.scene.fog.color.setHex(t>.5?3424362:15911058),this.r.setClearColor(t>.5?3424362:16042122)}render(){this.r.render(this.scene,this.cam)}};var Zc=()=>window.UG;var ee={};function fe(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t;let s=n.getContext("2d");return s.lineJoin="round",s.lineCap="round",s.lineWidth=5,s.strokeStyle="#0d0b0b",e(s,i,t),n}var zt=(i,t)=>{i.fillStyle=t,i.fill(),i.stroke()};function vg(){ee.surat=fe(96,72,i=>{i.beginPath(),i.rect(10,12,76,48),zt(i,"#fffdf2"),i.beginPath(),i.moveTo(10,12),i.lineTo(48,40),i.lineTo(86,12),i.stroke(),i.beginPath(),i.arc(70,46,9,0,7),zt(i,"#d94b3a")}),ee.kursi=fe(96,128,i=>{i.beginPath(),i.roundRect(14,8,68,50,10),zt(i,"#e8453c"),i.beginPath(),i.roundRect(8,56,80,18,6),zt(i,"#e8453c");for(let t of[16,70])i.beginPath(),i.moveTo(t,74),i.lineTo(t+(t<40?-4:4),120),i.lineWidth=9,i.stroke(),i.strokeStyle="#e8453c",i.lineWidth=4,i.stroke(),i.strokeStyle="#0d0b0b",i.lineWidth=5}),ee.portal=fe(256,80,i=>{i.beginPath(),i.roundRect(6,22,244,34,8),zt(i,"#f4f0e6");for(let t=0;t<6;t++)i.beginPath(),i.rect(30+t*38,22,18,34),i.fillStyle="#d94b3a",i.fill();i.beginPath(),i.roundRect(6,22,244,34,8),i.stroke(),i.beginPath(),i.arc(20,64,9,0,7),zt(i,"#d94b3a")}),ee.jam=fe(160,160,i=>{i.beginPath(),i.arc(80,80,66,0,7),zt(i,"rgba(255,230,120,.35)"),i.beginPath(),i.arc(80,80,40,0,7),zt(i,"#fffdf2"),i.lineWidth=6,i.beginPath(),i.moveTo(80,80),i.lineTo(80,52),i.moveTo(80,80),i.lineTo(100,86),i.stroke()}),ee.sachet=fe(48,64,i=>{i.beginPath(),i.moveTo(8,8),i.lineTo(40,8),i.lineTo(40,56),i.lineTo(8,56),zt(i,"#f0b83a"),i.beginPath(),i.rect(14,24,20,14),zt(i,"#d94b3a")}),ee.utang=fe(120,70,i=>{i.beginPath(),i.roundRect(10,10,100,52,6),zt(i,"#7a4a28"),i.beginPath(),i.rect(26,20,68,32),zt(i,"#fffdf2"),i.lineWidth=3;for(let t=0;t<3;t++)i.beginPath(),i.moveTo(34,28+t*9),i.lineTo(86,28+t*9),i.stroke()}),ee.rak=fe(160,240,i=>{i.beginPath(),i.rect(10,10,140,226),zt(i,"#a86a3a");for(let t=0;t<4;t++){i.beginPath(),i.rect(10,20+t*54,140,12),zt(i,"#7a4a28");let e=["#d94b3a","#f0b83a","#4aa3df","#6bbf59"];for(let n=0;n<4;n++)i.beginPath(),i.rect(20+n*33,t*54-14+40,24,30),zt(i,e[(t+n)%4])}}),ee.indomie=fe(72,56,i=>{i.beginPath(),i.roundRect(6,8,60,40,8),zt(i,"#f2a33a"),i.beginPath(),i.arc(36,28,11,0,7),zt(i,"#fffdf2")}),ee.kipas=fe(150,150,i=>{i.beginPath(),i.arc(75,75,64,0,7),zt(i,"rgba(210,240,255,.5)");for(let t=0;t<4;t++)i.save(),i.translate(75,75),i.rotate(t*Math.PI/2),i.beginPath(),i.ellipse(0,-30,14,30,0,0,7),zt(i,"#8fd0f0"),i.restore();i.beginPath(),i.arc(75,75,9,0,7),zt(i,"#fffdf2")}),ee.sendal=fe(80,44,i=>{i.beginPath(),i.ellipse(40,22,32,14,0,0,7),zt(i,"#2a9d8f"),i.beginPath(),i.moveTo(30,10),i.lineTo(50,22),i.lineTo(30,34),i.stroke()}),ee.energi=fe(200,170,i=>{let t=i.createRadialGradient(100,85,8,100,85,80);t.addColorStop(0,"#fff"),t.addColorStop(.35,"#ffd1f3"),t.addColorStop(.7,"#c46bff"),t.addColorStop(1,"rgba(100,60,255,0)"),i.fillStyle=t,i.beginPath(),i.arc(100,85,80,0,7),i.fill()}),ee.wave=fe(150,220,i=>{for(let t=0;t<3;t++)i.beginPath(),i.arc(30+t*34,110,40+t*14,-1.1,1.1),i.lineWidth=12-t*2,i.strokeStyle=t?"rgba(255,255,255,.9)":"#0d0b0b",i.stroke()}),ee.sonic=fe(180,250,i=>{for(let t=0;t<4;t++)i.beginPath(),i.arc(20+t*36,125,48+t*18,-1.2,1.2),i.lineWidth=14-t*2,i.strokeStyle="#0d0b0b",i.stroke(),i.lineWidth=7-t,i.strokeStyle=["#fff","#ffd1e8","#f08bb4","#fff"][t],i.stroke()}),ee.air=fe(56,40,i=>{i.beginPath(),i.ellipse(28,20,22,12,0,0,7),zt(i,"#7fd3ff")}),ee.oli=fe(240,60,i=>{i.beginPath(),i.ellipse(120,32,108,22,0,0,7),i.fillStyle="rgba(30,24,20,.78)",i.fill(),i.lineWidth=3,i.stroke(),i.beginPath(),i.ellipse(90,26,34,7,0,0,7),i.fillStyle="rgba(140,200,255,.35)",i.fill()}),ee.mesin_kecil=fe(120,100,i=>{i.beginPath(),i.roundRect(10,30,100,62,8),zt(i,"#d94b3a"),i.beginPath(),i.rect(70,8,18,26),zt(i,"#555"),i.beginPath(),i.arc(40,60,14,0,7),zt(i,"#222")}),ee.mesin=fe(260,200,i=>{i.beginPath(),i.roundRect(14,50,232,130,14),zt(i,"#2e6fb0"),i.beginPath(),i.rect(160,8,34,50),zt(i,"#555"),i.beginPath(),i.arc(70,116,38,0,7),zt(i,"#222"),i.beginPath(),i.arc(70,116,14,0,7),zt(i,"#f2a33a"),i.beginPath(),i.rect(116,80,100,60),zt(i,"#f2a33a");for(let t=0;t<3;t++)i.beginPath(),i.arc(40+t*80,188,18,0,7),zt(i,"#222")}),ee.barang=fe(64,64,i=>{i.beginPath(),i.roundRect(8,8,48,48,6),zt(i,"#c88a4a"),i.beginPath(),i.rect(8,26,48,10),i.fillStyle="#f0e0b0",i.fill(),i.stroke()}),ee.kiriman=fe(72,64,i=>{i.beginPath(),i.roundRect(6,10,60,48,6),zt(i,"#d9a860"),i.beginPath(),i.moveTo(36,10),i.lineTo(36,58),i.stroke(),i.beginPath(),i.rect(10,20,20,12),zt(i,"#fffdf2")}),ee.flash=fe(160,90,i=>{let t=i.createLinearGradient(0,0,160,0);t.addColorStop(0,"rgba(255,255,200,.9)"),t.addColorStop(1,"rgba(255,255,200,0)"),i.fillStyle=t,i.beginPath(),i.moveTo(0,45),i.lineTo(160,0),i.lineTo(160,90),i.fill()}),ee.slash=fe(120,120,i=>{i.beginPath(),i.arc(20,60,78,-.9,.9),i.lineWidth=16,i.strokeStyle="#fff",i.stroke()}),ee.stamp=fe(100,100,i=>{i.beginPath(),i.roundRect(14,14,72,72,8),zt(i,"#d94b3a"),i.fillStyle="#fff",i.font="900 22px system-ui",i.textAlign="center",i.fillText("LUNAS",50,56)})}var xe=class{constructor(t){Object.assign(this,{x:0,y:0,vx:0,vy:0,g:0,life:30,age:0,size:10,color:"#fff",type:"dot",rot:0,vr:0,a:1,grow:0},t)}},Br=class{constructor(t,e){this.cv=t,this.x=t.getContext("2d"),this.arena=e,this.parts=[],this.texts=[],this.actors=[null,null],this.cut=null,this.w=1,this.h=1,this.dpr=1,this.shake=0,this.flash=0,this.slowT=0,this.hitFlash=[0,0],this.bubbles=[],this.combo=[null,null],this.tint=null,this.speedLines=0,this.showBoxes=!1,this.fxSmoke=[],this.portraits={},this.rainItems=[],vg(),this.fx={},this.swings=[],this.npcs={}}async loadFx(t){try{let e=await(await fetch(t+"fx_manifest.json")).json();await Promise.all(Object.keys(e).map(n=>new Promise(s=>{let r=new Image;r.onload=()=>{this.fx[n]=Object.assign({img:r},e[n]),s()},r.onerror=()=>s(),r.src=t+n+".png"})))}catch(e){console.warn("fx gagal",e)}}drawStrip(t,e,n,s,r,a,o,l,c,h){let u=this.fx[e];if(!u)return!1;n=Math.max(0,Math.min(u.n-1,n|0));let d=a*u.fh/u.fw;return l=l==null?.5:l,c=c==null?.5:c,t.save(),t.translate(s,r),h&&t.rotate(h),o&&t.scale(-1,1),t.drawImage(u.img,n*u.fw,0,u.fw,u.fh,-l*a,-c*d,a,d),t.restore(),!0}fxAnim(t,e,n,s,r){let a=this.fx[t];if(!a)return;let o=this.arena.project(e,n,0),l=this.arena.ppm(e);this.parts.push(new xe(Object.assign({x:o.x,y:o.y,type:"fxanim",fxn:t,life:Math.max(4,Math.round(a.n*60/Math.max(1,a.fps))),size:s*l},r||{})))}getNpc(t){return this.npcs[t]||(this.npcs[t]=Zc().create(t,{secondary:!0,inPlace:!0}))}resize(t,e,n){this.w=t,this.h=e,this.dpr=n,this.cv.width=Math.round(t*n),this.cv.height=Math.round(e*n)}setActors(t,e){this.actors=[t,e]}poseActor(t,e,n){this.poseAnim(t.anim,t.face,e,n)}poseAnim(t,e,n,s){let r=Zc();n.facing=e,n.inPlace=!0,n.autoIdle=!0;let a=n._an;if(t.name==="walk"||t.name==="run"){(!n.clip||n.clip.name!==t.name)&&n.playClip(t.name,1,!0);let o=270*n.cfg.bones.thigh/136,l=n.worldScale,c=o*l/1.08,h=t.speed,u=h*this.ppm;n.clip.speed=jc(u/c,.3,3)*(t.back?-1:1)}else t.t!=null?((!n.clip||n.clip.name!==t.name)&&n.playClip(t.name,0,!1),n.clip.t=t.t,n.clip.speed=0,n.clip.loop=!1):((!n.clip||n.clip.name!==t.name)&&n.playClip(t.name,1,!0),n.clip.loop=!0,n.clip.speed=1);n._an=t.name,n.update(s)}burst(t,e,n,s){for(let r=0;r<n;r++){let a=Math.random()*6.28,o=(s.spd||300)*(.4+Math.random()*.8);this.parts.push(new xe(Object.assign({x:t,y:e,vx:Math.cos(a)*o,vy:Math.sin(a)*o-(s.up||0),life:(s.life||24)*(.6+Math.random()*.8),size:(s.size||10)*(.6+Math.random()),g:s.g||0},s,{spd:0})))}}onEvent(t,e){let n=this.arena;switch(t.type){case"hit":{let s=this.world(t.x,t.y),r=t.power||1;t.who>=0&&(this.hitFlash[t.who]=5),this.parts.push(new xe({x:s.x,y:s.y,type:"star",life:12+r*3,size:34+r*22,color:r===3?"#fff176":r===2?"#ffffff":"#ffe0b2",rot:Math.random()*6})),this.burst(s.x,s.y,4+r*4,{spd:260+r*120,life:18,size:7+r*2,color:"#fff7c2",type:"spark"}),t.reflect&&this.parts.push(new xe({x:s.x,y:s.y,type:"ring",life:14,size:20,grow:14,color:"#fff"})),t.fx==="splat"?this.fxAnim("telur_splat",t.x,t.y,1.5):t.fx==="tampar"?this.fxAnim("tampar",t.x,t.y,1.4):t.fx==="bulu"&&this.fxAnim("bulu",t.x,t.y,1.1),t.fx==="stamp"&&this.stampFx(s),t.fx==="hair"&&this.burst(s.x,s.y,8,{spd:220,life:36,size:8,color:"#2b1d18",g:600,type:"dot"}),n.react(t.x,r);break}case"block":{let s=this.world(t.x,t.y);this.parts.push(new xe({x:s.x,y:s.y,type:"shield",life:12,size:50,color:"#8fd0ff"})),this.burst(s.x,s.y,5,{spd:200,life:14,size:6,color:"#bfe6ff",type:"spark"});break}case"perfect":{let s=this.world(t.x,t.y);this.parts.push(new xe({x:s.x,y:s.y,type:"ring",life:18,size:20,grow:18,color:"#ffe082"})),this.burst(s.x,s.y,12,{spd:380,life:22,size:8,color:"#ffe082",type:"spark"}),this.text("PERFECT!",s.x,s.y-40,"#ffe082",34);break}case"dust":{let s=this.world(t.x,t.y);this.burst(s.x,s.y,5,{spd:140,life:22,size:16,color:"rgba(220,205,180,.8)",type:"puff",up:40});break}case"smoke":{let s=this.world(t.x,t.y);this.burst(s.x,s.y,9,{spd:160,life:30,size:26,color:"rgba(235,230,255,.9)",type:"puff"});break}case"burst":{let s=this.world(t.x,t.y);this.burst(s.x,s.y,16,{spd:330,life:30,size:10,color:t.color||"#fff",type:"spark"}),t.ring&&this.parts.push(new xe({x:s.x,y:s.y,type:"ring",life:24,size:20,grow:14,color:t.color||"#fff"}));break}case"banner":{let s=e.f[t.who],r=this.world(s.x,s.y+2.15*s.size);this.text(t.text,r.x,r.y,t.color||"#fff",30,56,!0);break}case"dmg":{if(t.n>=1){let s=e.f[t.who],r=this.world(s.x,s.y+1.9*s.size);this.text(String(t.n),r.x+(Math.random()-.5)*40,r.y,t.chip?"#9ecfff":"#fff",t.n>60?38:28,34)}break}case"combo":this.combo[t.who]={n:t.n,dmg:t.dmg,t:90};break;case"rage":{this.flash=1;let s=e.f[t.who],r=this.world(s.x,s.y+1);this.parts.push(new xe({x:r.x,y:r.y,type:"ring",life:30,size:30,grow:22,color:"#ff5252"})),this.bigText(t.text+"!",s.def.color);break}case"cutin":this.cut={who:t.who,title:t.title,color:t.color,accent:t.accent,t:0,dur:46},this.flash=1;break;case"ko":this.bigText("K.O.!","#ff5252",90),this.flash=1;break;case"timeout":this.bigText("WAKTU HABIS","#ffd54f",80);break;case"fight":this.bigText("MULAI!","#fff",70);break;case"intro":this.bigText("RONDE "+t.round,"#fff",80);break;case"ultfx":{let s=this.world(t.x,1.1);if(t.fx==="broom"&&this.fxAnim("sapu_fx",t.x,1.1,2.2,{flip:e.f[t.who].face<0}),t.fx==="tampar"&&this.fxAnim("tampar",t.x,1.2,1.4),t.fx==="slash")for(let r=0;r<2;r++)this.parts.push(new xe({x:s.x+(Math.random()-.5)*120,y:s.y+(Math.random()-.5)*140,type:"slash",life:8,size:90+Math.random()*60,rot:Math.random()*3,color:"#fff"}));t.fx==="boom"&&this.parts.push(new xe({x:s.x,y:s.y,type:"ring",life:16,size:30,grow:30,color:"#ff9800"}));break}case"beamfx":this.speedLines=6;break;case"swing":this.swings.push({who:t.who,type:t.sw,len:t.len,age:0});break;case"shock":this.fxAnim("shock",t.x,.05,3.4,{ay:.72}),this.shake=Math.max(this.shake,10);break;case"sow":{let s=e.f[t.who];this.fxAnim("pakan",s.x+s.face*1.1*s.size,1.6*s.size,1.6,{flip:s.face<0});break}case"rain_spawn":this.rainItems.push({x:t.x,t:0,fall:t.fall,item:t.item,seed:Math.random()*3});break;case"rain_hit":{let s=this.world(t.x,0);this.burst(s.x,s.y,6,{spd:200,life:20,size:9,color:"#e8d4a0",type:"dot",g:700});break}case"matchEnd":break}t.type==="hit"&&t.power===3&&(this.shake=Math.max(this.shake,14))}stampFx(t){this.parts.push(new xe({x:t.x,y:t.y,type:"stampspr",life:16,size:80,rot:(Math.random()-.5)*.8}))}bigText(t,e,n){this.texts.push({big:!0,t,c:e,size:n||64,life:70,age:0})}text(t,e,n,s,r,a,o){this.texts.push({t,x:e,y:n,c:s,size:r,life:a||40,age:0,pop:o})}world(t,e){return this.arena.project(t,e,0)}draw(t,e,n,s){this.frozen=!!s;let r=this.x,a=this.arena;n=n||{},r.setTransform(this.dpr,0,0,this.dpr,0,0),r.globalAlpha=1,r.globalCompositeOperation="source-over",r.shadowBlur=0,r.imageSmoothingEnabled=!0,r.imageSmoothingQuality="high",r.clearRect(0,0,this.w,this.h),this.shake*=.82,this.flash*=.86,this.speedLines*=.85;let o=this.shake?(Math.random()-.5)*this.shake:0,l=this.shake?(Math.random()-.5)*this.shake:0;r.save(),r.translate(o,l),this.ppm=a.ppm(0);for(let h of t.f){if(h.hidden)continue;let u=a.project(h.x,0,0),d=a.ppm(h.x),p=1/(1+h.y*.5);r.fillStyle="rgba(30,20,30,.38)",r.beginPath(),r.ellipse(u.x,u.y+2,d*.52*h.size*p,d*.13*h.size*p,0,0,7),r.fill()}this.drawZones(t),this.drawBarriers(t);let c=t.f.slice().sort((h,u)=>(h.state==="cine"||h.state==="ult_pose")-(u.state==="cine"||u.state==="ult_pose"));for(let h of c)this.drawFighter(t,h,e);for(let h of t.f)h.state==="cine"&&h.cineM&&h.cineM.assist&&this.drawAssist(t,h,e);this.drawProj(t),this.drawRain(t),this.drawSwings(t),this.drawParts(e),this.showBoxes&&this.drawBoxes(t),r.restore(),this.drawOverlays(t,e)}buf(t,e,n){let s=this.dpr;this.bufs=this.bufs||[null,null];let r=this.bufs[t],a=Math.ceil(e*s),o=Math.ceil(n*s);if(!r||r.c.width!==a||r.c.height!==o){let l=document.createElement("canvas");l.width=a,l.height=o,r=this.bufs[t]={c:l,x:l.getContext("2d",{willReadFrequently:!0}),w:e,h:n}}return r.w=e,r.h=n,r}blitActor(t,e,n,s,r,a,o,l,c,h,u){let d=this.x,p=this.arena,g=p.project(r,0,0),x=p.ppm(r),m=Math.max(64,x*o*4.8),f=Math.max(64,x*o*2.7),A=f*.92,w=this.buf(t,m,f),b=w.x;b.setTransform(1,0,0,1,0,0),b.clearRect(0,0,w.c.width,w.c.height),b.setTransform(this.dpr,0,0,this.dpr,0,0),b.globalAlpha=1,b.globalCompositeOperation="source-over",b.shadowBlur=0,e.x=m/2,e.groundY=A,e.scale=x*1.7/790,this.poseAnim(n,s,e,l),e.draw(b),c&&(b.save(),b.setTransform(1,0,0,1,0,0),b.globalCompositeOperation="source-atop",b.fillStyle=c,b.fillRect(0,0,w.c.width,w.c.height),b.restore()),d.save(),d.globalAlpha=h==null?1:h,d.globalCompositeOperation="source-over",d.shadowBlur=0,d.drawImage(w.c,g.x-m/2+(u||0),g.y-a*x-A,m,f),d.restore()}drawFighter(t,e,n){let s=this.x,r=this.arena,a=this.actors[e.side];if(!a||e.hidden)return;let o=r.project(e.x,e.y,0),l=r.project(e.x,0,0),c=r.ppm(e.x),h=e.size,u=null;if(this.hitFlash[e.side]>0?(this.hitFlash[e.side]--,u="rgba(255,255,255,.5)"):e.debuff>0&&(u="rgba(126,87,194,.28)"),e.st.mode==="tanggal_tua"||e.st.rage){let p=l.y-e.y*c-c*h*.85,g=c*h*1.25,x=e.st.rage?"255,80,30":"255,200,40",m=.75+Math.sin(t.tick*.25)*.25,f=s.createRadialGradient(l.x,p,g*.2,l.x,p,g);f.addColorStop(0,`rgba(${x},${.28*m})`),f.addColorStop(1,`rgba(${x},0)`),s.fillStyle=f,s.fillRect(l.x-g,p-g,g*2,g*2)}e.state==="atk"&&e.move&&e.move.trail&&e.mf>e.move.s&&e.mf<=e.move.s+e.move.a+4&&this.drawStrip(s,e.move.trail,(e.mf>>1)%4,l.x-e.face*c*h*.9,l.y-c*.45,c*h*3.2,e.face<0,.5,.5);let d=0;e.state==="block"&&e.anim.shake&&(d=Math.sin(t.tick*2)*3*e.anim.shake),this.blitActor(e.side,a,e.anim,e.face,e.x,e.y,h,n,u,e.state==="getup"&&Math.floor(e.stf/3)%2?.6:1,d),e.fxF>0&&this.drawOpening(e),this.drawBadges(e,l,c,h),e.st.rage&&t.tick%4===0&&this.parts.push(new xe({x:o.x+(Math.random()-.5)*c*.6,y:o.y-c*.2,vy:-120,life:20,size:12,color:"#ff7043",type:"dot",a:.8})),e.st.mode==="tanggal_tua"&&t.tick%6===0&&this.parts.push(new xe({x:o.x+(Math.random()-.5)*c*.6,y:o.y-c*1.2,vy:-60,life:20,size:10,color:"#ffe082",type:"star"}))}drawBadges(t,e,n,s){let r=[];if(t.silence>0&&r.push(["BISU","#ab47bc",t.silence]),t.noGuard>0&&r.push(["GUARD RUSAK","#e53935",t.noGuard]),t.blind>0&&r.push(["SILAU","#f9a825",t.blind]),t.marked>0&&r.push(["DITANDAI","#ef6c00",t.marked]),t.confuse>0&&r.push(["BINGUNG","#d81b60",t.confuse]),t.wet>0&&r.push(["BASAH","#0288d1",t.wet]),t.noJump>0&&r.push(["KAKI BERAT","#689f38",t.noJump]),t.debuff>0&&r.push(["CIUT","#5e35b1",t.debuff]),!r.length)return;let a=this.x,o=Math.max(9,Math.min(15,n*.12));a.save(),a.font=`800 ${o}px system-ui,sans-serif`,a.textAlign="center",a.textBaseline="middle";let l=e.y-t.y*n-1.78*s*n-o*1.2;for(let[c,h,u]of r.slice(0,3)){let d=a.measureText(c).width+o*1.1,p=o*1.5;a.globalAlpha=u<40&&Math.floor(u/4)%2?.45:1,a.fillStyle=h,a.strokeStyle="#0d0b0b",a.lineWidth=3,a.beginPath(),a.roundRect(e.x-d/2,l-p/2,d,p,p/2),a.fill(),a.stroke(),a.fillStyle="#fff",a.fillText(c,e.x,l+1),l-=p+3}a.restore()}drawAssist(t,e,n){let s=t.f[1-e.side],r=e.cineT||0,a=e.cineEnd||80,o=this.getNpc(e.cineM.assist),l=e.face,c=o.cfg.size||1,h=s.x-l*1.1,u=jc(e.x-l*9,-12,12),d,p,g=l,x=22,m=26;if(r<x){let w=1-Math.pow(1-r/x,2);d=u+(h-u)*w,p={name:"run",speed:Math.abs(h-u)/(x/60)*.9,loop:!0}}else if(r<a-m)d=h,p={name:"f_broom_thrust",t:.3+(r-x)%12/12*.3};else{let w=Math.min(1,(r-(a-m))/m);d=h+(u-h)*w*w,g=-l,p={name:"run",speed:Math.abs(h-u)/(m/60)*.8,loop:!0}}this.blitActor(2,o,p,g,d,0,c,n,null,1);let f=this.arena.project(e.x,2*e.size,0),A=this.arena.ppm(e.x);this.drawStrip(this.x,"haha",Math.floor(r/7)%3,f.x,f.y-A*.15,A*1.9,!1,.5,.5)}drawOpening(t){let e=this.x,n=this.arena.project(t.x,1,0),s=performance.now()/120;e.save(),e.globalAlpha=.55;for(let r=0;r<10;r++){let a=r*.63+s*.2;e.strokeStyle=["#ff80ab","#80d8ff","#ffff8d"][r%3],e.lineWidth=3,e.beginPath(),e.moveTo(n.x+Math.cos(a)*60,n.y+Math.sin(a)*90),e.lineTo(n.x+Math.cos(a)*190,n.y+Math.sin(a)*260),e.stroke()}e.restore()}drawZones(t){let e=this.x,n=this.arena;for(let s of t.zones){let r=n.project(s.x,0,0),a=n.ppm(s.x),o=s.w*a,l=Math.min(1,s.life/20,s.age/8),c=ee[s.sprite];if(e.save(),e.globalAlpha=l*.92,s.sprite==="kelereng"){if(this.fx.kelereng){let u=Math.min(1,s.age/10);e.globalAlpha=Math.min(1,s.life/25);for(let d=0;d<Math.max(2,Math.min(16,(s.left==null?8:s.left)*2));d++){let p=d*7919%97/97,g=d*104729%89/89,x=a*(.13+d%3*.02);this.drawStrip(e,"kelereng",d%6,r.x+(p-.5)*o*u,r.y-a*.02+g*a*.12,x*2,!1,.5,.6)}}}else if(s.sprite==="jam")e.drawImage(c,r.x-o/2,r.y-a*.35,o,a*.5),e.globalAlpha=l*.25,e.fillStyle="#ffeb3b",e.beginPath(),e.ellipse(r.x,r.y,o/2,a*.13,0,0,7),e.fill();else if(s.sprite==="oli")e.drawImage(c,r.x-o/2,r.y-a*.1,o,a*.25);else if(s.sprite==="utang")e.drawImage(c,r.x-a*.4,r.y-a*.3,a*.8,a*.46);else if(s.sprite==="kipas"){let h=t.tick*.5;e.translate(r.x-s.owner.face*0,r.y-a*.8),e.rotate(h),e.drawImage(c,-a*.45,-a*.45,a*.9,a*.9),e.rotate(-h);for(let u=0;u<5;u++){e.strokeStyle="rgba(255,255,255,.7)",e.lineWidth=3;let d=-a*.5+u*a*.25,p=(t.tick*14+u*40)%o-o/2;e.beginPath(),e.moveTo(p*(s.owner.x<s.x?1:-1),d),e.lineTo(p*(s.owner.x<s.x?1:-1)+40,d),e.stroke()}}else s.sprite==="mesin_kecil"&&(e.drawImage(c,r.x-a*.4,r.y-a*.75,a*.8,a*.67),t.tick%5===0&&this.parts.push(new xe({x:r.x+(Math.random()-.5)*o*.7,y:r.y-a*.7,vy:-90,vx:(Math.random()-.5)*60,life:40,size:34,color:"rgba(70,70,75,.75)",type:"puff",grow:.8})));e.restore()}}drawBarriers(t){let e=this.x,n=this.arena;for(let s of t.barriers){let r=n.project(s.x,0,0),a=n.ppm(s.x),o=ee[s.sprite],l=s.h*a,c=l*o.width/o.height*(s.sprite==="portal"?.5:1),h=Math.min(1,s.life/15,s.age/6);e.save(),e.globalAlpha=h,e.translate(r.x+(s.shake?(Math.random()-.5)*8:0),r.y),s.sprite==="portal"?e.drawImage(o,-c/2*3.6,-l*1.1,c*3.6,l*1.1*.9):e.drawImage(o,-c/2,-l,c,l),e.restore()}}drawProj(t){let e=this.x,n=this.arena;for(let s of t.proj){let r=n.project(s.x,s.y,0),a=n.ppm(s.x),o=ee[s.sprite];if(this.drawFxProj(t,s,r,a)||!o)continue;let l=Math.max(s.w*a*(s.sprite==="sonic"||s.sprite==="wave"?1.5:1.4),26),c=l*o.height/o.width;if(s.big&&(l=s.w*a,c=l*o.height/o.width),e.save(),e.translate(r.x,r.y),e.scale(s.vx>=0?1:-1,1),(s.spin||s.sprite==="surat"||s.sprite==="indomie"||s.sprite==="sachet")&&e.rotate(s.age*.35*(s.spin?1:.4)),s.sprite==="energi"){e.rotate(0);let h=1+Math.sin(s.age*.6)*.08;e.scale(h,h)}e.drawImage(o,-l/2,-c/2,l,c),e.restore(),s.age%3===0&&!s.big&&this.parts.push(new xe({x:r.x,y:r.y,life:12,size:Math.max(8,l*.2),color:s.sprite==="energi"?"#d9a4ff":"rgba(255,255,255,.55)",type:"dot"})),s.big&&s.age%3===0&&this.parts.push(new xe({x:r.x-Math.sign(s.vx)*l*.5,y:r.y-c*.3,vy:-80,life:30,size:40,color:"rgba(60,60,60,.7)",type:"puff"}))}}drawSwings(t){let e=this.x,n=this.arena;for(let s of this.swings){this.frozen||s.age++;let r=t.f[s.who],a=this.fx[s.type==="sarung"?"sarung":"sapu_fx"];if(!a||!r){s.dead=!0;continue}let o=Math.floor(s.age*a.fps/60);if(o>=a.n){s.dead=!0;continue}let l=n.project(r.x+r.face*.4*r.size,r.y+(s.type==="sarung"?1.12:1)*r.size,0),c=n.ppm(r.x);s.type==="sarung"?this.drawStrip(e,"sarung",o,l.x,l.y,s.len*c*1.04*(384/360),r.face<0,10/384,.5):this.drawStrip(e,"sapu_fx",o,l.x,l.y,s.len*c*1.1,r.face<0,30/256,.5)}this.swings=this.swings.filter(s=>!s.dead)}drawFxProj(t,e,n,s){let r=this.x,a=e.sprite,o=e.vx<0,l=null,c=0,h=0,u=.5;if(a==="telur")l="telur",c=Math.floor(e.age*.25)%6,h=s*.62;else if(a==="sandal_emak")l="sandal_emak",c=Math.floor(e.age*.3)%4,h=s*.95;else if(a==="ayam")l="ayam",c=e.y>(e.floor||0)+.08?8+Math.floor(e.age/4)%2:Math.floor(e.age*.45)%8,h=s*1.45,u=.55;else if(/^gibah\d$/.test(a))l="gibah",c=+a.slice(5),h=s*1.5;else if(a==="motor"){let p=this.fx.motor;if(!p)return!1;let g=e.vx>=0?1:-1,x=this.arena.project(e.x,0,0),m=e.w*s*1.2,f=m*p.fh/p.fw;if(this.drawStrip(r,"motor",Math.floor(e.age*.5)%4,x.x,x.y+f*.06,m,g<0,.5,1),e.rider&&this.actors[e.owner.side]){let A=(p.seat?p.seat[0]:.43)-.5;this.blitActor(e.owner.side,this.actors[e.owner.side],{name:"f_ride",loop:!0},g,e.x+g*A*e.w*1.2,.28,e.owner.size,1/60,null,1)}return e.age%4===0&&this.parts.push(new xe({x:x.x-g*m*.5,y:x.y-f*.1,vy:-40,life:24,size:26,color:"rgba(120,120,125,.7)",type:"puff",grow:.8})),!0}else return!1;return this.fx[l]?(this.drawStrip(r,l,c,n.x,n.y,h,o&&!/^gibah/.test(a),.5,u),e.age%4===0&&a!=="gibah"&&!/^gibah/.test(a)&&this.parts.push(new xe({x:n.x,y:n.y,life:10,size:Math.max(6,h*.08),color:"rgba(255,255,255,.5)",type:"dot"})),!0):!1}drawRain(t){let e=this.x,n=this.arena;for(let s of this.rainItems){this.frozen||s.t++;let r=s.t/s.fall;if(r>=1){s.dead=!0;continue}let a=n.project(s.x,0,0),o=n.ppm(s.x),l=-1.2*this.h/o*0-this.h*.6,c=a.y-o*4.2*(1-r*r),h=ee[s.item];if(s.item==="uang"&&this.fx.uang){e.save(),e.globalAlpha=.35+r*.3,e.fillStyle="#000",e.beginPath(),e.ellipse(a.x,a.y+2,o*.3*r,o*.07*r,0,0,7),e.fill(),e.restore(),this.drawStrip(e,"uang",Math.floor(s.t*.3+s.seed*3)%6,a.x+Math.sin(s.t*.3+s.seed)*o*.15,c,o*.75,!1);continue}e.save(),e.globalAlpha=.35+r*.3,e.fillStyle="#000",e.beginPath(),e.ellipse(a.x,a.y+2,o*.4*r,o*.09*r,0,0,7),e.fill(),e.restore(),e.save(),e.translate(a.x,c),e.rotate(s.t*.2+s.seed);let u=o*.7;e.drawImage(h,-u/2,-u/2,u,u*h.height/h.width),e.restore()}this.rainItems=this.rainItems.filter(s=>!s.dead)}drawParts(t){let e=this.x;for(let n of this.parts){this.frozen||n.age++,n.x+=n.vx*t,n.y+=n.vy*t,n.vy+=n.g*t,n.rot+=n.vr,n.grow&&(n.size+=n.grow);let s=1-n.age/n.life;if(!(s<=0)){switch(e.save(),e.globalAlpha=Math.max(0,n.a*(n.type==="puff"?s*.8:Math.min(1,s*2))),e.translate(n.x,n.y),e.rotate(n.rot),n.type){case"dot":e.fillStyle=n.color,e.beginPath(),e.arc(0,0,n.size*s,0,7),e.fill();break;case"puff":e.fillStyle=n.color,e.beginPath(),e.arc(0,0,n.size*(1.3-s*.5),0,7),e.fill();break;case"spark":e.strokeStyle=n.color,e.lineWidth=4,e.lineCap="round",e.beginPath(),e.moveTo(0,0),e.lineTo(-n.vx*t*3,-n.vy*t*3),e.stroke();break;case"ring":e.strokeStyle=n.color,e.lineWidth=8*s,e.beginPath(),e.arc(0,0,n.size,0,7),e.stroke();break;case"shield":e.strokeStyle=n.color,e.lineWidth=7*s,e.beginPath(),e.arc(0,0,n.size*(1.2-s*.3),-1.3,1.3),e.stroke();break;case"star":{let r=n.size*(.6+.4*s),a=r*.42;e.beginPath();for(let o=0;o<16;o++){let l=o*Math.PI/8,c=o%2?a:r;e.lineTo(Math.cos(l)*c,Math.sin(l)*c)}e.closePath(),e.fillStyle=n.color,e.fill(),e.lineWidth=5,e.strokeStyle="#0d0b0b",e.stroke();break}case"slash":e.strokeStyle=n.color,e.lineWidth=9*s,e.beginPath(),e.moveTo(-n.size,n.size*.5),e.lineTo(n.size,-n.size*.5),e.stroke();break;case"fxanim":{let r=this.fx[n.fxn];if(r){let a=Math.min(r.n-1,Math.floor(n.age*r.fps/60));e.rotate(-n.rot),this.drawStrip(e,n.fxn,a,0,0,n.size,!!n.flip,.5,n.ay==null?.5:n.ay)}break}case"stampspr":{let r=ee.stamp,a=n.size*(1.4-s*.4);e.drawImage(r,-a/2,-a/2,a,a);break}}e.restore()}}this.parts=this.parts.filter(n=>n.age<n.life)}drawBoxes(t){let e=this.x,n=this.arena;e.save(),e.lineWidth=2;for(let s of t.f){let r=s.hurt,a=n.project(r.x0,r.y1,0),o=n.project(r.x1,r.y0,0);e.strokeStyle="#4caf50",e.strokeRect(a.x,a.y,o.x-a.x,o.y-a.y);let l=s.move;if(s.state==="atk"&&l&&l.box&&s.mf>l.s&&s.mf<=l.s+(l.a||0)){let c=s.x+s.face*l.box[0],h=s.x+s.face*l.box[1],u=n.project(Math.min(c,h),s.y+l.box[3],0),d=n.project(Math.max(c,h),s.y+l.box[2],0);e.strokeStyle="#f44336",e.strokeRect(u.x,u.y,d.x-u.x,d.y-u.y)}}e.restore()}drawOverlays(t,e){let n=this.x,s=this.w,r=this.h;if(n.setTransform(this.dpr,0,0,this.dpr,0,0),this.speedLines>.5){n.save(),n.strokeStyle="rgba(255,255,255,.5)",n.lineWidth=3;for(let a=0;a<24;a++){let o=Math.random()*r,l=80+Math.random()*240,c=Math.random()*s;n.beginPath(),n.moveTo(c,o),n.lineTo(c+l,o),n.stroke()}n.restore()}for(let a of this.texts){this.frozen||a.age++;let o=a.age/a.life;if(!(o>=1)){if(n.save(),n.textAlign="center",n.lineJoin="round",a.big){let l=o<.15?.4+o/.15*.8:1.2-(o-.15)*.25;n.translate(s/2,r*.38),n.scale(l,l),n.globalAlpha=o>.8?(1-o)*5:1,n.font=`900 ${a.size}px "Impact","Arial Black",system-ui`,n.lineWidth=a.size*.22,n.strokeStyle="#0d0b0b",n.strokeText(a.t,0,0),n.fillStyle=a.c,n.fillText(a.t,0,0)}else{let l=a.age*(a.pop?.5:1.2);n.globalAlpha=o>.6?(1-o)/.4:1;let c=a.pop&&a.age<8?1+(8-a.age)*.06:1;n.translate(a.x,a.y-l),n.scale(c,c),n.font=`900 ${a.size}px "Impact","Arial Black",system-ui`,n.lineWidth=a.size*.2,n.strokeStyle="#0d0b0b",n.strokeText(a.t,0,0),n.fillStyle=a.c,n.fillText(a.t,0,0)}n.restore()}}this.texts=this.texts.filter(a=>a.age<a.life),this.flash>.05&&(n.fillStyle=`rgba(255,255,255,${this.flash*.5})`,n.fillRect(0,0,s,r)),this.cut&&this.drawCut(t);for(let a of t.f)if(a.st.rage&&a.hp>0){let o=n.createRadialGradient(s/2,r/2,r*.5,s/2,r/2,r*1.1);o.addColorStop(0,"rgba(255,0,0,0)"),o.addColorStop(1,"rgba(255,40,0,.16)"),n.fillStyle=o,n.fillRect(0,0,s,r);break}}drawCut(t){let e=this.cut,n=this.x,s=this.w,r=this.h;this.frozen||e.t++;let a=e.t/e.dur;if(a>=1){this.cut=null;return}let o=t.f[e.who],l=this.actors[e.who],c=a<.2?a/.2:1,h=a>.85?(a-.85)/.15:0,u=e.who===0?1:-1;n.save(),n.globalAlpha=1-h,n.fillStyle="rgba(0,0,0,.55)",n.fillRect(0,0,s,r);let d=r*.46,p=r*.27;n.save(),n.beginPath(),n.rect(0,p,s,d),n.clip();let g=n.createLinearGradient(0,p,s,p+d);g.addColorStop(0,e.color),g.addColorStop(1,e.accent),n.fillStyle=g,n.fillRect(0,p,s,d),n.globalAlpha*=.35,n.strokeStyle="#fff",n.lineWidth=4;for(let U=0;U<40;U++){let T=U/40*6.28+e.t*.01,E=s*(e.who?.3:.7),k=r/2;n.beginPath(),n.moveTo(E+Math.cos(T)*80,k+Math.sin(T)*80),n.lineTo(E+Math.cos(T)*s,k+Math.sin(T)*s),n.stroke()}n.restore();let x=1-Math.pow(1-c,3),m=(1-x)*s*.6*u*-1;n.save();let f=[l.x,l.groundY,l.scale,l.facing];l.facing=u,l.x=s*(e.who?.78:.22)+m,l.groundY=p+d*1.42,l.scale=d*1.55/790/(l.cfg.size||1),(!l.clip||l.clip.name!=="f_ult")&&l.playClip("f_ult",1,!0),l.update(.016),l.draw(n),[l.x,l.groundY,l.scale,l.facing]=f,n.restore(),n.save(),n.beginPath(),n.rect(0,p,s,d),n.clip(),n.textAlign=e.who?"left":"right",n.lineJoin="round";let A=e.who?s*.05:s*.95,w=p+d*.55;n.translate(-m*1.4,0);let b=Math.min(r*.15,s*.085);for(n.font=`900 ${b}px Poppins,Impact,"Arial Black",system-ui`;n.measureText(e.title).width>s*.56&&b>12;)b-=2,n.font=`900 ${b}px Poppins,Impact,"Arial Black",system-ui`;n.lineWidth=b*.22,n.strokeStyle="#0d0b0b",n.strokeText(e.title,A,w),n.fillStyle="#fff",n.fillText(e.title,A,w),n.font=`800 ${r*.05}px Poppins,system-ui`,n.lineWidth=6,n.strokeText(o.def.name+" \xB7 ULTIMATE",A,w+r*.08),n.fillStyle="#ffe082",n.fillText(o.def.name+" \xB7 ULTIMATE",A,w+r*.08),n.restore(),n.restore()}},jc=(i,t,e)=>i<t?t:i>e?e:i;var yg=["hit_l","hit_m","hit_h","whoosh_l","whoosh_h","block","perfect","armor","clang","counter","grab","throw","throw_hit","thud","land","jump","deny","dash","slash","tongue","switch","powerup","rage","taunt","teleport","energy","beam","whistle","scream","spray","splash","slip","trap","cough","wind","engine","zone","barrier","break","stamp","boom","ult_cut","ult_grab","ko","ui_move","ui_ok","ui_back","ui_start","ui_select","bell","count","win","lose","v_atk","v_hit","v_ko","v_ult","v_win","v_guard","v_intro","marbles","splat","sling","chicken","motor","money","gossip","whip","belly","broom","v_laugh","bgm_battle","bgm_menu"],Bt=Object.assign({music:.6,sfx:.9,voice:.9,tts:!1,haptic:!0,quality:1,ctrlSize:1,ctrlAlpha:.8,ctrlEdge:44,lefty:!1,boxes:!1,fps:!1,shake:!0,diff:2},(()=>{try{return JSON.parse(localStorage.getItem("kr_settings")||"{}")}catch{return{}}})()),Ms=()=>{try{localStorage.setItem("kr_settings",JSON.stringify(Bt))}catch{}},nl=class{constructor(){this.ctx=null,this.buf={},this.last={},this.musicSrc=null,this.musicName=null,this.ready=!1,this.loading=null}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;t&&(this.ctx=new t,this.master=this.ctx.createGain(),this.master.connect(this.ctx.destination),this.gm=this.ctx.createGain(),this.gs=this.ctx.createGain(),this.gv=this.ctx.createGain(),this.gm.connect(this.master),this.gs.connect(this.master),this.gv.connect(this.master),this.apply(),this.loading=this.loadAll())}apply(){this.ctx&&(this.gm.gain.value=Bt.music*.55,this.gs.gain.value=Bt.sfx,this.gv.gain.value=Bt.voice)}async loadAll(){await Promise.all(yg.map(async t=>{try{let n=await(await fetch("assets/audio/"+t+".ogg")).arrayBuffer();this.buf[t]=await new Promise((s,r)=>this.ctx.decodeAudioData(n,s,r))}catch(e){console.warn("audio gagal",t,e&&e.message)}})),this.ready=!0,this.pendingMusic&&this.music(this.pendingMusic)}play(t,e){if(!this.ctx||!this.buf[t])return;e=e||{};let n=this.ctx.currentTime;if(this.last[t]&&n-this.last[t]<(e.gap!=null?e.gap:.035))return;this.last[t]=n;let s=this.ctx.createBufferSource();s.buffer=this.buf[t],s.playbackRate.value=e.rate||1;let r=this.ctx.createGain();return r.gain.value=e.vol!=null?e.vol:1,s.connect(r),r.connect(e.voice?this.gv:this.gs),s.start(),s}voice(t,e,n){let s=e.voice||{pitch:1,rate:1},r={atk:"v_atk",hit:"v_hit",ko:"v_ko",ult:"v_ult",win:"v_win",guard:"v_guard",intro:"v_intro"}[t];r&&(this.play(r,{voice:!0,rate:s.pitch*(.96+Math.random()*.08),vol:.85,gap:.12}),Bt.tts&&window.speechSynthesis&&(t==="intro"||t==="win"||t==="ult"||t==="atk"&&n&&Math.random()<.5)&&this.speak(e,t))}speak(t,e){try{let n=t.lines,s=e==="intro"?n.intro:e==="win"?n.win:e==="ult"?n.ult:n.atk[Math.random()*n.atk.length|0],r=new SpeechSynthesisUtterance(s);r.lang="id-ID",r.pitch=Math.min(2,t.voice.pitch*1.1),r.rate=Math.min(2,t.voice.rate*1.15),r.volume=Bt.voice,speechSynthesis.cancel(),speechSynthesis.speak(r)}catch{}}music(t){if(!this.ctx){this.pendingMusic=t;return}if(this.musicName===t||(this.pendingMusic=t,!this.buf[t]))return;this.stopMusic();let e=this.ctx.createBufferSource();e.buffer=this.buf[t],e.loop=!0;let n=this.ctx.createGain();n.gain.value=0,n.gain.linearRampToValueAtTime(1,this.ctx.currentTime+.6),e.connect(n),n.connect(this.gm),e.start(),this.musicSrc={s:e,g:n},this.musicName=t}stopMusic(t){if(this.musicSrc){let{s:e,g:n}=this.musicSrc;try{n.gain.cancelScheduledValues(0),n.gain.linearRampToValueAtTime(0,this.ctx.currentTime+(t||.25)),e.stop(this.ctx.currentTime+(t||.25)+.05)}catch{}this.musicSrc=null,this.musicName=null}}duck(t){this.gm&&this.gm.gain.linearRampToValueAtTime(Bt.music*(t?.2:.55),this.ctx.currentTime+.15)}},Nt=new nl;function pi(i){if(Bt.haptic)try{window.AndroidBridge&&window.AndroidBridge.vibrate?window.AndroidBridge.vibrate(i):navigator.vibrate&&navigator.vibrate(i)}catch{}}var bg=[{l:"KeyA",r:"KeyD",u:"KeyW",d:"KeyS",A:"KeyF",B:"KeyG",C:"KeyH",D:"KeyR",G:"KeyT",U:"KeyY"},{l:"ArrowLeft",r:"ArrowRight",u:"ArrowUp",d:"ArrowDown",A:"KeyJ",B:"KeyK",C:"KeyL",D:"KeyU",G:"KeyI",U:"KeyO"}],zr=class{constructor(){this.kb=[Ne(),Ne()],this.touch=[Ne(),Ne()],this.pad=[Ne(),Ne()],this.codes=new Set,this.enabled=[!0,!0],this.onPause=null,addEventListener("keydown",t=>{t.repeat||(this.codes.add(t.code),(t.code==="Escape"||t.code==="KeyP")&&this.onPause&&this.onPause(),/Arrow|Space/.test(t.code)&&t.preventDefault())}),addEventListener("keyup",t=>this.codes.delete(t.code)),addEventListener("blur",()=>this.codes.clear())}poll(t){let e=Ne(),n=bg[t];for(let o in n)this.codes.has(n[o])&&(e[o]=1);let s=navigator.getGamepads?navigator.getGamepads():[],r=s&&s[t];if(r){let o=r.axes[0]||0,l=r.axes[1]||0,c=h=>r.buttons[h]&&r.buttons[h].pressed;(o<-.4||c(14))&&(e.l=1),(o>.4||c(15))&&(e.r=1),(l<-.5||c(12))&&(e.u=1),(l>.5||c(13))&&(e.d=1),c(2)&&(e.A=1),c(3)&&(e.B=1),c(1)&&(e.C=1),c(0)&&(e.D=1),(c(4)||c(6))&&(e.G=1),(c(5)||c(7))&&(e.U=1)}let a=this.touch[t];for(let o in a)a[o]&&(e[o]=1);return e}};function Qc(i,t,e){i.innerHTML="";let n=e.players===2,s=e.defs,r=o=>{let l=t.touch[o],c=document.createElement("div");c.className="pad pad"+o+(n?" compact":"");let h=Bt.lefty!==!1;c.style.setProperty("--cs",Bt.ctrlSize),c.style.setProperty("--ca",Bt.ctrlAlpha),c.style.setProperty("--edge",(n?Math.min(24,Bt.ctrlEdge):Bt.ctrlEdge)+"px");let u=n?o===0?"left":"right":Bt.lefty?"right":"left";c.innerHTML=`<div class="stick ${u}"><div class="base"></div><div class="knob"></div></div><div class="btns ${u==="left"?"right":"left"}"></div>`;let d=c.querySelector(".stick"),p=c.querySelector(".knob"),g=c.querySelector(".btns"),x=null,m=0,f=0,A=()=>d.getBoundingClientRect().width/2,w=y=>{let R=d.getBoundingClientRect();m=R.left+R.width/2,f=R.top+R.height/2;let G=(y.clientX-m)/A(),B=(y.clientY-f)/A(),W=Math.hypot(G,B);W>1&&(G/=W,B/=W),p.style.transform=`translate(${G*A()*.6}px,${B*A()*.6}px)`;let J=l.u,z=l.d;l.l=G<-.32?1:0,l.r=G>.32?1:0,l.u=B<-.5?1:0,l.d=B>.45?1:0,(l.u&&!J||l.d&&!z)&&pi(8)};d.addEventListener("pointerdown",y=>{x=y.pointerId,d.setPointerCapture(x),Nt.init(),w(y),y.preventDefault()}),d.addEventListener("pointermove",y=>{y.pointerId===x&&w(y)});let b=y=>{y.pointerId===x&&(x=null,l.l=l.r=l.u=l.d=0,p.style.transform="")};d.addEventListener("pointerup",b),d.addEventListener("pointercancel",b);let U=s[o],T=(y,R,G,B,W,J)=>{let z=document.createElement("button");z.className="tb "+y,z.innerHTML=`<span class="l">${R}</span>${G?`<span class="s">${G}</span>`:""}${J?'<i class="cd"></i>':""}`;let Z=null;z.addEventListener("pointerdown",et=>{Z=et.pointerId,z.setPointerCapture(Z),z.classList.add("on"),B(),pi(10),Nt.init(),et.preventDefault()});let H=et=>{et.pointerId===Z&&(Z=null,z.classList.remove("on"),W())};return z.addEventListener("pointerup",H),z.addEventListener("pointercancel",H),g.appendChild(z),z},E=y=>[()=>{l[y]=1},()=>{l[y]=0}],k=U.specials,M={};return M.A=T("bA","A","Ringan",...E("A")),M.B=T("bB","B","Berat",...E("B")),M.S1=T("bS1","C1",il(k[0].name),()=>{l.C=1},()=>{l.C=0},!0),M.S2=T("bS2","C2",il(k[1].name),()=>{l.C=1,l.F=1},()=>{l.C=0,l.F=0},!0),M.S3=T("bS3","C3",il(k[2].name),()=>{l.C=1,l.S3=1},()=>{l.C=0,l.S3=0},!0),M.D=T("bD","D","Banting",...E("D")),M.G=T("bG","G","Jaga",...E("G")),M.U=T("bU","U","ULTI",...E("U")),c._btns=M,i.appendChild(c),c},a=[r(0)];return n&&a.push(r(1)),a}var il=i=>i.replace(/[!.?]+$/,"").toLowerCase().replace(/\b\w/g,t=>t.toUpperCase()).slice(0,14);function th(i,t){i.forEach((e,n)=>{let s=t.f[n],r=e._btns;r&&([r.S1,r.S2,r.S3].forEach((a,o)=>{let l=s.cd[o]/s.cdMax[o];a.style.setProperty("--cd",s.cd[o]>0?l:0),a.classList.toggle("cool",s.cd[o]>0)}),r.U.classList.toggle("ready",s.meter>=100),r.U.style.setProperty("--m",s.meter/100))})}var xi=window.UG,_e=i=>document.querySelector(i),ze=_e("#ui"),ws=_e("#hud"),Jn=_e("#touch"),sl=_e("#toast"),es=new zr,Me,pe,Ft=null,Ts=null,Be="boot",ol=0,Hr=0,rl=0,eh=60,Mg=0,Es=null,gn={},cl={},Vr={best:0,...(()=>{try{return JSON.parse(localStorage.getItem("kr_save")||"{}")}catch{return{}}})()},Sg=()=>{try{localStorage.setItem("kr_save",JSON.stringify(Vr))}catch{}},ll=i=>{sl.textContent=i,sl.classList.add("on"),clearTimeout(ll.t),ll.t=setTimeout(()=>sl.classList.remove("on"),1600)},rh=i=>Math.floor(Math.random()*i),mi=i=>i[rh(i.length)];async function wg(){let i=_e("#bootbar"),t=_e("#boottxt"),e=(n,s)=>{i.style.width=n*100+"%",s&&(t.textContent=s)};try{e(.05,"Menyiapkan karakter\u2026");for(let n of oe)cl[n.id]=xi.CAST[n.id].size||1;for(let n of oe)gn[n.id]=Tg(n.id);e(.25,"Membangun arena Gang Komplek\u2026"),Me=new Or(_e("#gl")),pe=new Br(_e("#fx"),Me),Me.onSfx=n=>Nt.play(n==="horn"?"engine":n,{vol:.5}),await pe.loadFx("assets/fx/"),await Me.load("assets/arena/AR_GangKomplek.glb"),e(.9,"Hampir siap\u2026"),Gr(),addEventListener("resize",Gr),addEventListener("orientationchange",()=>setTimeout(Gr,200)),es.onPause=()=>{Ft&&!Ft.demo&&Kn()},Xr(),e(1,"Siap!"),requestAnimationFrame(n=>{ol=n,lh(n)}),setTimeout(()=>{_e("#boot").style.opacity=0,setTimeout(()=>_e("#boot").classList.add("hide"),450),Ig()},250)}catch(n){t.textContent="Gagal memuat: "+n.message,console.error(n)}Bt.boxes&&(pe.showBoxes=!0)}function Gr(){var n;let i=innerWidth,t=innerHeight,e=Math.min(devicePixelRatio||1,2)*[.6,.8,1][(n=Bt.quality)!=null?n:1];Me.setSize(i,t,e),pe.resize(i,t,e)}function Ag(i,t){let e=xi.CAST[i],n=e.size||1,s=e.proportions.headRy||108,r=document.createElement("canvas");r.width=600,r.height=1100;let a=r.getContext("2d"),o=xi.create(i,{x:300,groundY:1e3,scale:1,secondary:!1});o.autoIdle=!1,o.update(.3),o.draw(a);let l=a.getImageData(0,0,600,1100).data,c=1100;for(let u=3;u<l.length;u+=4)if(l[u]>20){c=(u>>2)/600|0;break}let h=t*.56/(2*s*n);return{scale:h,groundY:t*.06+(1e3-c)*h}}function Tg(i,t=256){let e=Ve[i],n=document.createElement("canvas");n.width=n.height=t;let s=n.getContext("2d"),r=s.createRadialGradient(t*.5,t*.35,10,t*.5,t*.5,t*.8);r.addColorStop(0,"#fff4d6"),r.addColorStop(.35,e.color),r.addColorStop(1,"#1a100c"),s.fillStyle=r,s.fillRect(0,0,t,t),s.strokeStyle="rgba(255,255,255,.18)",s.lineWidth=6;for(let l=0;l<14;l++){let c=l/14*6.28;s.beginPath(),s.moveTo(t/2,t*.42),s.lineTo(t/2+Math.cos(c)*t,t*.42+Math.sin(c)*t),s.stroke()}let a=Ag(i,t),o=xi.create(i,{x:t/2,groundY:a.groundY,scale:a.scale,secondary:!1});return o.autoIdle=!1,o.update(.3),o.setEmotion("santai"),o.update(.3),o.draw(s),s.lineWidth=8,s.strokeStyle="#0d0b0b",s.strokeRect(0,0,t,t),n.toDataURL("image/png")}function Xr(){let i=mi(oe).id,t=mi(oe).id;for(;t===i;)t=mi(oe).id;Ts=ah({p1:i,p2:t,ai:[2,2],demo:!0,rounds:1}),Ft||(Ft=Ts)}function ah(i){let t=new rs({p1:i.p1,p2:i.p2,size:cl,seed:Math.random()*1e9|0,training:i.training,hp:i.hp,rounds:i.rounds}),e=Us(Math.random()*1e9|0),n=[i.ai[0]?new Qn(i.ai[0],e):null,i.ai[1]?new Qn(i.ai[1],e):null];i.dummy&&(n[1].dummy=i.dummy);let s=[xi.create(i.p1,{secondary:!0,inPlace:!0}),xi.create(i.p2,{secondary:!0,inPlace:!0})];return{M:t,ais:n,cfg:i,acc:0,demo:!!i.demo,actors:s,finished:!1,endT:0,paused:!1,slowAcc:0,comboTrail:[0,0],hpTrail:[1,1],lastMove:["",""]}}function hl(i){ul();let t=ah(i);Ft=t,t.cfg=i,Me.resetProps(),Me.camX=0,pe.parts=[],pe.texts=[],pe.swings=[],pe.cut=null,pe.rainItems=[],pe.setActors(...t.actors),Eg(t);let e=[!i.ai[0],!i.ai[1]];Jn.innerHTML="",Es=null,(e[0]||e[1])&&(Es=Qc(Jn,es,{players:e[0]&&e[1]?2:1,defs:[t.M.f[0].def,t.M.f[1].def]})),Nt.music("bgm_battle"),Be="game";for(let n of["hp1","hp2"]);}function ul(){ze.innerHTML="",ws.innerHTML="",Jn.innerHTML="",Jn.style.display="",Es=null}function nh(){for(let i of es.touch)for(let t in i)i[t]=0;es.codes.clear(),Jn.querySelectorAll(".tb.on").forEach(i=>i.classList.remove("on")),Jn.querySelectorAll(".knob").forEach(i=>i.style.transform="")}function oh(){ul(),Ft=Ts=null,Xr(),Nt.music("bgm_menu")}function Eg(i){let t=i.M,e=(n,s)=>`<div class="hp ${s?"r":""}" id="hp${s}"><div class="top"><img src="${gn[n.id]}"><div class="bars"><div class="nm t">${n.def.name}</div><div class="bar"><u></u><i></i></div><div class="mt"><i></i></div></div></div>
    <div class="sub"><div class="pips">${i.cfg.training?"":Array.from({length:Math.min(t.roundsToWin,3)},()=>"<b></b>").join("")}</div><div class="mode hide"></div></div><div class="spw">${n.def.specials.map((r,a)=>`<div class="sl"><b>C${a+1}</b> ${r.name.replace(/[!.?]+$/,"")}<i></i></div>`).join("")}</div></div>`;ws.innerHTML=`<div class="hud">${e(t.f[0],0)}<div class="mid t"><div class="tm">${i.cfg.training?"\u221E":t.time}</div><div class="rd">RONDE 1</div>${i.demo?"":'<button class="btn sm ghost pausebtn" data-act="pause" aria-label="Jeda">\u275A\u275A</button>'}</div>${e(t.f[1],1)}</div>
    <div class="combo l t hide"></div><div class="combo r t hide"></div><div class="tinfo hide"></div><div class="fps ${Bt.fps?"":"hide"}"></div>`,i.hud={hp:[0,1].map(n=>_e("#hp"+n)),tm:_e(".mid .tm"),rd:_e(".mid .rd"),combo:[_e(".combo.l"),_e(".combo.r")],tinfo:_e(".tinfo"),fps:_e(".fps")},i.demo?ws.style.display="none":ws.style.display=""}function Rg(i){let t=i.M,e=i.hud;if(!(!e||i.demo)){for(let n=0;n<2;n++){let s=t.f[n],r=e.hp[n],a=s.hp/s.maxHp;i.hpTrail[n]+=(a-i.hpTrail[n])*(a<i.hpTrail[n]?.04:1);let o=r.querySelector(".bar");o.querySelector("i").style.transform=`scaleX(${a})`,o.querySelector("i").classList.toggle("lo",a<.3),o.querySelector("u").style.transform=`scaleX(${Math.max(a,i.hpTrail[n])})`;let l=r.querySelector(".mt");l.querySelector("i").style.transform=`scaleX(${s.meter/100})`,l.classList.toggle("full",s.meter>=100),r.querySelectorAll(".pips b").forEach((g,x)=>g.classList.toggle("w",x<s.wins)),r.querySelectorAll(".sl").forEach((g,x)=>{g.querySelector("i").style.transform=`scaleX(${s.cd[x]/s.cdMax[x]})`});let c=r.querySelector(".mode"),h="";s.def.styles&&(h="GAYA "+s.def.styles[s.st.style].name),s.st.stance==="crawl"&&(h="STANCE KADAL"),s.st.mode&&(h="TANGGAL TUA "+Math.ceil(s.st.modeF/60)+"s"),s.st.rage&&(h=s.def.rage),s.debuff>0&&(h="CIUT"),c.textContent=h,c.classList.toggle("hide",!h);let u=t.f[n].comboHits,d=e.combo[n],p=pe.combo[n];p&&p.t>0?(p.t--,d.innerHTML=`${p.n} HIT!<small>${p.dmg} damage</small>`,d.classList.remove("hide")):d.classList.add("hide")}if(e.tm.textContent=i.cfg.training?"\u221E":t.time,e.rd.textContent=i.cfg.training?"LATIHAN":"RONDE "+t.round,i.cfg.training){let n=t.f[0];if(n.state==="atk"&&n.move&&n.mf===1){let s=n.move;i.lastMove=[`${s.name&&s.special?n.def.specials[s.slot].name:s.key}: startup ${s.s}f \xB7 aktif ${s.a||0}f \xB7 recovery ${s.r||0}f \xB7 dmg ${s.dmg||s.throwDmg||"-"}`,""]}e.tinfo.textContent=i.lastMove[0]||"Coba serang boneka latihan",e.tinfo.classList.remove("hide")}Es&&th(Es,t)}}function lh(i){requestAnimationFrame(lh);let t=Math.min(.05,(i-ol)/1e3);ol=i,Mg+=t,rl++,Hr+=t,Hr>=.5&&(eh=rl/Hr,rl=0,Hr=0,Ft&&Ft.hud&&Bt.fps&&(Ft.hud.fps.textContent=Math.round(eh)+" fps"));let e=Ft;if(!e)return;if(e.demo&&e.M.phase==="matchEnd"&&(Xr(),Ft=Ts,e=Ft),!e.paused){let u=e.M,d=u.slow?.35:1;e.acc+=t*d;let p=0;for(;e.acc>=De&&p<5;)e.acc-=De,p++,Cg(e);p===5&&(e.acc=0)}let n=e.M,s=n.f[0],r=n.f[1],a=(s.x+r.x)/2,o=Math.abs(s.x-r.x),l=Math.max(-3.3,Math.min(3.3,a)),c=10.6+Math.min(1,Math.max(0,(o-1.5)/8.5))*5.6;Be!=="game"&&(e.cfg&&e.cfg.training),Me.shake=Bt.shake?n.shakeAmt*1.4:0,n.shakeAmt*=.9,pe.shake=Math.max(pe.shake,Me.shake*4)*1;let h=1-Math.pow(8e-4,t);Me.camX+=(l-Me.camX)*h,Me.dist+=(c-Me.dist)*h,Me.camera(Me.camX,Me.dist),Me.update(t),Me.render(),pe.draw(n,e.paused?0:t,{},e.paused),e.demo||Rg(e),n.phase==="matchEnd"&&!e.finished&&!e.demo&&(e.endT+=t,e.endT>1.2&&(e.finished=!0,Fg(e)))}function Cg(i){let t=i.M,e=[null,null];for(let n=0;n<2;n++){let s=t.f[n],r=t.f[1-n];if(i.ais[n])e[n]=i.ais[n].think(t,s,r);else{let a=!i.cfg.ai[0]&&!i.cfg.ai[1],o=es.poll(n);if(!a){let l=es.poll(1-n);for(let c in l)l[c]&&(o[c]=1)}e[n]=o}}t.step(e);for(let n of t.drain())Pg(i,n)}function Pg(i,t){let e=i.M;if(pe.onEvent(t,e),!i.demo)switch(t.type){case"sfx":Nt.play(t.name,{vol:t.name.startsWith("hit")?1:.9});break;case"voice":Nt.voice(t.kind,e.f[t.who].def,t.special);break;case"fight":Nt.play("bell");break;case"intro":Nt.play("count");break;case"cutin":Nt.duck(!0),setTimeout(()=>Nt.duck(!1),1400);break;case"ko":t.winner>=0&&Nt.voice("ko",e.f[1-t.winner].def);break;case"matchEnd":{let n=!i.cfg.ai[t.winner];Nt.play(n?"win":"lose");break}case"hit":{let n=[!i.cfg.ai[0],!i.cfg.ai[1]];t.who>=0&&n[t.who]?pi(t.power*14):t.who>=0&&n[1-t.who]&&pi(8);break}case"rage":pi(60);break;case"cine_start":e.f[t.who].def.ult.assist&&Nt.play("v_laugh",{voice:!0,rate:e.f[t.who].def.voice.pitch*.7});break}}function Kn(){if(!(!Ft||Ft.demo))if(Ft.paused=!Ft.paused,Ft.paused){let i=Ft.cfg.training;ze.innerHTML=`<div class="screen shade" id="pause" style="align-items:center;justify-content:center"><div class="panel" style="padding:12px 24px;display:flex;flex-direction:column;gap:8px;min-width:min(60vw,360px);max-height:94vh;overflow:auto;touch-action:pan-y">
      <div class="t" style="font-size:clamp(20px,6vh,36px);color:var(--yel);text-align:center">JEDA</div>
      <button class="btn" data-act="resume">Lanjut</button>
      ${i?`<div class="sr" style="border:0"><span>Boneka</span><div class="seg" id="dummySeg">${[["stand","Diam"],["crouch","Jongkok"],["jump","Lompat"],["guard","Jaga"],["cpu","CPU"]].map(([t,e])=>`<button data-act="dummy" data-v="${t}" class="${(Ft.ais[1].dummy||"cpu")===t||t==="stand"&&Ft.ais[1].dummy==="stand"?"on":""}">${e}</button>`).join("")}</div></div>
      <div class="sr" style="border:0"><span>Tampilkan hitbox</span><div class="sw ${pe.showBoxes?"on":""}" data-act="boxes"></div></div><button class="btn sm ghost" data-act="resetpos">Reset posisi & HP</button>`:""}
      <button class="btn ghost" data-act="moves">Daftar Jurus</button><button class="btn ghost" data-act="settings-p">Pengaturan</button>
      <button class="btn" data-act="restart">Ulangi</button><button class="btn red" data-act="quit">Keluar ke Menu</button></div></div>`,Nt.duck(!0),nh(),Jn.style.display="none"}else ze.innerHTML="",Nt.duck(!1),nh(),Jn.style.display=""}function Ye(i,t,e){Be=i,ze.innerHTML=`<div class="screen ${e||""}" id="${i}">${t}</div>`}function Ig(){Ye("splash",'<img class="logo" src="assets/ui/logo.png"><div class="t" style="color:var(--yel);font-size:clamp(11px,3vh,20px)">Warga Boleh Ribut, Kompleks Tetap Rukun.</div><div class="blink">SENTUH UNTUK MULAI</div>',"splash"),ze.firstChild.addEventListener("pointerdown",()=>{Nt.init(),Nt.music("bgm_menu"),Nt.play("ui_start"),Rs()},{once:!0})}function Rs(){Ye("menu",`<div style="display:flex;flex-direction:column;align-items:center;gap:1vh;flex:1.1"><img class="logo" src="assets/ui/logo.png"><div class="tag">Comedy Fighting 1 vs 1 \xB7 2.5D</div></div>
    <div class="col">${bl.map(i=>`<button class="btn" data-act="mode" data-m="${i.id}">${i.name}<small>${i.sub}</small></button>`).join("")}
    <div class="row" style="gap:8px;flex-wrap:nowrap"><button class="btn sm ghost" style="flex:1" data-act="moves">Cara Main</button><button class="btn sm ghost" style="flex:1" data-act="settings">Pengaturan</button></div></div>`)}var an=null;function Ss(i,t){an={mode:i,two:!!t,turn:0,p:[null,null],cur:0,diff:Bt.diff||2};let e={versus:t?"VERSUS 2 PEMAIN":"VERSUS CPU",story:"STORY \u2014 KONFLIK KOMPLEK",survival:"SURVIVAL",training:"LATIHAN",tournament:"TURNAMEN WARGA"}[i];Ye("sel",`<div class="top"><button class="btn sm ghost" data-act="back">\u2039 Kembali</button><h2 class="t">${e}</h2><div class="bar2" id="diffbar">${i==="training"||t?"":`<div class="seg">${["Mudah","Normal","Sulit"].map((n,s)=>`<button data-act="diff" data-v="${s+1}" class="${an.diff===s+1?"on":""}">${n}</button>`).join("")}</div>`}<button class="btn sm teal" id="go" data-act="go" disabled>MULAI</button></div></div>
    <div class="body"><div class="pv panel" id="pv0"></div><div class="grid panel">${oe.map((n,s)=>`<button class="cell" data-act="pickc" data-i="${s}"><img src="${gn[n.id]}"><span class="n">${n.name}</span></button>`).join("")}<button class="cell rnd" data-act="pickc" data-i="-1"><b>?</b><span class="n">ACAK</span></button></div><div class="pv panel" id="pv1"></div></div>
    <div class="t" id="hint" style="text-align:center;font-size:clamp(10px,2.4vh,15px);color:var(--yel)"></div>`),ch(),dl(!0)}function kg(i,t){let e=t!=null?oe[t]:null;if(!e)return`<div class="nm t" style="color:var(--yel)">${i===0?"PEMAIN 1":an.two?"PEMAIN 2":"LAWAN"}</div><div class="tt">${an&&an.turn===i?"Pilih petarung\u2026":i===1&&!an.two?"Dipilih acak / sesuai mode":"\u2014"}</div><canvas></canvas>`;let n=e.stats,s={power:"Tenaga",speed:"Cepat",range:"Jarak",defense:"Tahan",tech:"Teknik"};return`<div class="nm t">${e.name}</div><div class="tt">${e.title} \xB7 ${e.arch}</div><canvas data-id="${e.id}"></canvas><div class="st">${Object.keys(s).map(r=>`<span>${s[r]}</span><i><b style="width:${n[r]*20}%"></b></i>`).join("")}</div><div class="un">${e.unique}</div>
    <div class="mv">${e.specials.map((r,a)=>`<span>${["C1","C2","C3"][a]}</span> ${r.name.replace(/[!.?]+$/,"")}`).join(" \xB7 ")}<br><span>ULTI</span> ${e.ult.name}</div>`}function ch(){let i=an;if(!i)return;for(let e=0;e<2;e++)_e("#pv"+e).innerHTML=kg(e,i.p[e]);document.querySelectorAll(".cell").forEach((e,n)=>{e.classList.toggle("p0",i.p[0]===n),e.classList.toggle("p1",i.p[1]===n),e.querySelectorAll(".tag").forEach(s=>s.remove()),i.p[0]===n&&e.insertAdjacentHTML("beforeend",'<span class="tag a">P1</span>'),i.p[1]===n&&e.insertAdjacentHTML("beforeend",`<span class="tag b">${i.two?"P2":"CPU"}</span>`)});let t=i.p[0]!=null&&(!i.two||i.p[1]!=null);_e("#go").disabled=!t,_e("#hint").textContent=i.two?i.p[0]==null?"Pemain 1: pilih karakter":i.p[1]==null?"Pemain 2: pilih karakter":"Tekan MULAI":i.p[0]==null?"Pilih karakter petarungmu":i.mode==="versus"?"Ketuk karakter lain untuk memilih lawan, atau MULAI (lawan acak)":"Tekan MULAI",i.actors={},document.querySelectorAll(".pv canvas[data-id]").forEach(e=>{let n=e.dataset.id,s=xi.create(n,{secondary:!0,inPlace:!0,facing:e.closest("#pv1")?-1:1});s.playClip("f_taunt",1,!1),i.actors[e.closest(".pv").id]={c:e,a:s,t:0}})}var al=0;function dl(i){if(cancelAnimationFrame(al),!i)return;let t=performance.now(),e=n=>{if(Be!=="sel")return;let s=Math.min(.05,(n-t)/1e3);t=n;let r=an;for(let a in r&&r.actors||{}){let o=r.actors[a],l=o.c,c=l.getBoundingClientRect(),h=Math.max(40,c.width*1.5|0),u=Math.max(40,c.height*1.5|0);l.width!==h&&(l.width=h,l.height=u);let d=l.getContext("2d"),p=o.a,g=p.cfg.size||1;d.clearRect(0,0,h,u),o.t+=s,p.scale=u*.86/(790*g),p.x=h/2,p.groundY=u*.95,o.t>2.4&&o.t<2.5&&p.playClip("f_stance",1,!0),o.t>4.5&&(o.t=0,p.playClip(mi(["f_taunt","f_intro","f_pose_up"]),1,!1)),p.update(s),p.drawShadow&&p.drawShadow(d),p.draw(d)}al=requestAnimationFrame(e)};al=requestAnimationFrame(e)}function ih(i){return`<div class="nm t" style="font-size:clamp(16px,4vh,26px);color:var(--yel)">${i.name} <small style="font-size:.5em">${i.arch}</small></div>
  <div class="mv" style="font-size:clamp(10px,2.3vh,14px);line-height:1.45"><span>A</span> Ringan (rantai A-A-A) \xB7 <span>B</span> Berat \xB7 <span>\u2193+A/B</span> Jongkok \xB7 <span>\u2191+B</span> Uppercut (launcher) \xB7 <span>\u2192+B</span> Tendangan atas \xB7 <span>Lompat+A/B</span> Udara \xB7 <span>D</span> Banting (tembus jaga) \xB7 <span>G</span> Jaga (tahan, atau tahan arah belakang) \xB7 tap G tepat saat kena = <b>Perfect Guard</b><br>
  ${i.specials.map((t,e)=>`<span>${["C1 (C)","C2 (\u2192+C)","C3 (\u2193+C)"][e]}</span> ${t.name} \u2014 ${Lg(t)}`).join("<br>")}<br><span>ULTI (U)</span> ${i.ult.name} \u2014 butuh Rage Meter penuh<br><span>Mode</span> ${i.rage}: otomatis aktif saat HP &lt; 30% (damage +15%, meter lebih cepat)<br><span>Unik</span> ${i.unique}</div>`}var Lg=i=>(Yr[i.id]?"<b>"+Yr[i.id]+"</b> \xB7 ":"")+({proj:"proyektil",barrier:"penghalang sementara",zone:"zona area",dash:"dash menyerang",melee:"serangan dekat",taunt:"intimidasi",style:"ganti gaya",teleport:"teleportasi",buff:"mode nekat",stance:"ganti stance",counter:"counter/penangkis",fxzone:"efek visual + meter"}[i.kind]||"")+(i.cd?` \xB7 cooldown ${(i.cd/60).toFixed(1)}d`:"");function Ug(i,t){let e=t!=null?oe.findIndex(s=>s.id===t):9,n=s=>{ze.querySelector(".mvbody").innerHTML=ih(oe[s]),ze.querySelectorAll(".mvtabs button").forEach((r,a)=>r.classList.toggle("on",a===s))};Ye("moves",`<div style="display:flex;flex-direction:column;gap:8px;width:100%"><div class="top" style="display:flex;justify-content:space-between;align-items:center"><button class="btn sm ghost" data-act="${i}">\u2039 Kembali</button><h2 class="t" style="margin:0;color:var(--yel);font-size:clamp(16px,4vh,28px)">CARA MAIN & DAFTAR JURUS</h2><span></span></div>
  <div class="panel" style="padding:8px 12px;font-size:clamp(10px,2.3vh,14px);line-height:1.4">\u{1F3AE} <b>Joystick kiri</b> gerak/lompat/jongkok \xB7 <b>A</b> ringan \xB7 <b>B</b> berat \xB7 <b>C1/C2/C3</b> jurus khusus (ada cooldown) \xB7 <b>D</b> banting \xB7 <b>G</b> jaga \xB7 <b>U</b> ulti (Rage Meter penuh). Keyboard P1: WASD + F G H R T Y \xB7 P2: panah + J K L U I O.</div>
  <div class="seg mvtabs" style="flex-wrap:wrap">${oe.map((s,r)=>`<button data-act="mvtab" data-i="${r}" class="${r===e?"on":""}">${s.name}</button>`).join("")}</div><div class="panel mvbody" style="padding:10px 14px;overflow:auto;flex:1;touch-action:pan-y">${ih(oe[e])}</div></div>`),ze._mvRender=n}function sh(i){let t=(n,s)=>`<div class="sr"><span>${s}</span><input type="range" min="0" max="1" step=".05" value="${Bt[n]}" data-k="${n}"></div>`,e=(n,s)=>`<div class="sr"><span>${s}</span><div class="sw ${Bt[n]?"on":""}" data-act="sw" data-k="${n}"></div></div>`;Ye("set",`<div class="panel"><div class="top" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><button class="btn sm ghost" data-act="${i}">\u2039 Kembali</button><h2 class="t" style="margin:0;color:var(--yel);font-size:clamp(16px,4vh,28px)">PENGATURAN</h2><span></span></div>
    ${t("music","Musik")}${t("sfx","Efek suara")}${t("voice","Suara karakter")}${e("tts","Dialog bersuara (Text-to-Speech perangkat)")}${e("haptic","Getar (haptik)")}${e("shake","Guncangan layar")}
    <div class="sr"><span>Kualitas grafis</span><div class="seg">${["Rendah","Sedang","Tinggi"].map((n,s)=>{var r;return`<button data-act="q" data-v="${s}" class="${((r=Bt.quality)!=null?r:1)===s?"on":""}">${n}</button>`}).join("")}</div></div>
    <div class="sr"><span>Ukuran kontrol</span><input type="range" min=".7" max="1.4" step=".05" value="${Bt.ctrlSize}" data-k="ctrlSize"></div><div class="sr"><span>Opasitas kontrol</span><input type="range" min=".3" max="1" step=".05" value="${Bt.ctrlAlpha}" data-k="ctrlAlpha"></div><div class="sr"><span>Jarak kontrol dari tepi layar</span><input type="range" min="0" max="100" step="4" value="${Bt.ctrlEdge}" data-k="ctrlEdge"></div>
    ${e("lefty","Mode kidal (joystick di kanan)")}${e("boxes","Tampilkan hitbox (debug)")}${e("fps","Tampilkan FPS")}<div style="text-align:center;font-size:11px;opacity:.6;margin-top:8px">KOMPLEK RIBUT v1.0 \xB7 Aset: arena GLB & karakter UCS \xB7 Audio hasil sintesis</div></div>`)}function Dg(i,t){let e=Ve[i.p1],n=Ve[i.p2],s=e.id+"|"+n.id,r=n.id+"|"+e.id,a=e.lines.intro,o=n.lines.intro;Te[s]?[a,o]=Te[s]:Te[r]&&([o,a]=Te[r]),Ye("vs",`<div class="side"><img src="${gn[e.id]}"><div class="nm t" style="font-size:clamp(16px,5vh,34px)">${e.name}</div><div class="q">\u201C${a}\u201D</div></div><div class="v t">VS</div><div class="side r"><img src="${gn[n.id]}"><div class="nm t" style="font-size:clamp(16px,5vh,34px)">${n.name}</div><div class="q">\u201C${o}\u201D</div></div><div class="arena t">ARENA 01 \xB7 GANG KOMPLEK</div>`),Nt.play("ui_select");let l=!1,c=()=>{l||(l=!0,t())};ze.firstChild.addEventListener("pointerdown",c),setTimeout(c,3200)}function Ng(i){let t=i.M,e=t.winner,n=t.f[e],s=!i.cfg.ai[e],r=i.cfg,a=r.mode,o=t.f[0],l=t.f[1],c=u=>`<div><b>${u.def.name}</b><br>Damage ${u.stats.dmg} \xB7 Hit ${u.stats.hits}<br>Kombo maks ${u.stats.maxCombo} \xB7 Jurus ${u.stats.specials}</div>`,h="";a==="story"?h=s?gi.i>=gi.order.length-1?'<button class="btn" data-act="story-end">Lanjut</button>':'<button class="btn" data-act="story-next">Lawan Berikutnya \u25B6</button>':'<button class="btn" data-act="rematch">Coba Lagi</button><button class="btn red" data-act="quit">Menu</button>':a==="survival"?h=s?'<button class="btn" data-act="surv-next">Lawan Berikutnya \u25B6</button>':'<button class="btn" data-act="surv-over">Selesai</button>':a==="tournament"?h=s?'<button class="btn" data-act="tour-next">Lanjut Bracket \u25B6</button>':'<button class="btn" data-act="tour-out">Selesai</button>':h='<button class="btn" data-act="rematch">Ulangi</button><button class="btn ghost" data-act="again">Ganti Karakter</button><button class="btn red" data-act="quit">Menu</button>',ul(),Ye("res",`<img src="${gn[n.id]}"><h1 class="t">${n.def.name.toUpperCase()} MENANG!</h1><div class="t" style="font-size:clamp(11px,3vh,20px)">\u201C${n.def.lines.win}\u201D</div><div class="stats panel" style="padding:8px 16px">${c(o)}${c(l)}</div><div class="row">${h}</div>`,"shade"),Ft=Ts=null,Xr(),Nt.music("bgm_menu")}var gi=null,As=null,Cs=null,Wr=null;function _i(i){Wr=i;let t=()=>hl(i);i.skipVS||i.training?t():Dg(i,t)}function Fg(i){i.cfg.mode==="survival"&&(mh=i.M.winner===0?Math.min(i.M.f[0].maxHp,Math.round(i.M.f[0].hp+i.M.f[0].maxHp*.25)):null),Ng(i)}function hh(){let i=an,t=i.mode,e=oe[i.p[0]].id;Bt.diff=i.diff,Ms(),dl(!1);let n=oe.filter(s=>s.id!==e).map(s=>s.id);if(t==="versus"){let s=i.p[1]!=null?oe[i.p[1]].id:mi(oe).id;_i({mode:t,p1:e,p2:s,ai:[null,i.two?null:i.diff]})}else if(t==="training")_i({mode:t,p1:e,p2:i.p[1]!=null?oe[i.p[1]].id:mi(n),ai:[null,1],training:!0,dummy:"stand",skipVS:!0,rounds:99});else if(t==="story"){let s=e==="emak_marpuah"?"pak_rt":"emak_marpuah",r=n.filter(a=>a!==s).sort(()=>Math.random()-.5).slice(0,8);r.push(s),gi={a:e,order:r,i:0,diff:i.diff},uh()}else if(t==="survival")As={a:e,wins:0,hp:null,diff:i.diff},dh();else if(t==="tournament"){let s=n.slice().sort(()=>Math.random()-.5).slice(0,7),r=[e,...s].sort(()=>Math.random()-.5);Cs={a:e,rounds:[r],r:0,diff:i.diff},fh()}}function uh(){let i=gi,t=i.order[i.i],e=Ve[i.a],n=Ve[t],s=i.a+"|"+t,r=t+"|"+i.a,a=Te[s]||Te[r],o=Te[s]?Te[s][0]:Te[r]?Te[r][1]:e.lines.intro,l=Te[s]?Te[s][1]:Te[r]?Te[r][0]:n.lines.intro;Ye("story",`<div class="box panel"><img src="${gn[e.id]}"><div style="flex:1"><div class="who t">${i.i===0?"TURNAMEN WARGA":`PERTARUNGAN ${i.i+1}/${i.order.length}`}</div>${i.i===0?`<p>${ss.premise}</p>`:""}<p><b>${e.name}:</b> \u201C${o}\u201D</p><p><b>${n.name}:</b> \u201C${l}\u201D</p><p style="opacity:.75">${ss.reason[t]}</p><button class="btn teal" data-act="story-fight">LAWAN ${n.name.toUpperCase()}</button></div><img src="${gn[n.id]}"></div>`,"story shade")}function dh(){let i=As,t=oe.filter(s=>s.id!==i.a),e=mi(t).id,n=i.hp;_i({mode:"survival",p1:i.a,p2:e,ai:[null,Math.min(3,Math.max(1,i.diff+(i.wins>=4?1:0)))],hp:[n,null],rounds:1,skipVS:!1})}function Og(i,t){let e=Us(Math.random()*1e9|0),n=new rs({p1:i,p2:t,size:cl,seed:Math.random()*1e9|0}),s=[new Qn(2,e),new Qn(2,e)],r=0;for(;n.phase!=="matchEnd"&&r++<3600*5;)n.step([s[0].think(n,n.f[0],n.f[1]),s[1].think(n,n.f[1],n.f[0])]),n.events.length=0;return n.winner>=0?n.winner:n.f[0].hp>=n.f[1].hp?0:1}function fh(i){let t=Cs,e=["PEREMPAT FINAL","SEMI FINAL","FINAL"],n=t.rounds,s=(a,o)=>`<div class="rd">${Array.from({length:a.length/2},(l,c)=>{let h=a[c*2],u=a[c*2+1],d=n[o+1],p=d?d[c]:null,g=x=>x===t.a?"me":"";return`<div class="m"><div class="${g(h)} ${p===h?"w":""}">${Ve[h].name}</div><div class="${g(u)} ${p===u?"w":""}">${Ve[u].name}</div></div>`}).join("")}</div>`,r=n[3]?n[3][0]:null;Ye("tour",`<h2 class="t" style="color:var(--yel);margin:0;font-size:clamp(18px,5vh,32px)">TURNAMEN WARGA \u2014 ${r?"JUARA!":e[t.r]}</h2><div class="bk">${n.slice(0,3).map((a,o)=>s(a,o)).join("")}${n[3]?`<div class="rd"><div class="m"><div class="w me">\u{1F3C6} ${Ve[n[3][0]].name}</div></div></div>`:""}</div>${i?`<div class="t">${i}</div>`:""}<div class="row">${r?'<button class="btn" data-act="quit">Menu Utama</button>':'<button class="btn teal" data-act="tour-play">MAIN PERTANDINGAN</button>'}</div>`,"br shade")}function Bg(){let i=Cs,t=i.rounds[i.r],e=t.indexOf(i.a);if(e<0)return;let n=t[e^1],s=[];for(let r=0;r<t.length;r+=2)r===(e&-2)?s.push(null):s.push(t[r+Og(t[r],t[r+1])]);i.pendingNext=s,i.me=e,_i({mode:"tournament",p1:i.a,p2:n,ai:[null,i.diff]})}var ph=i=>{let t=i.target.closest("[data-act]");if(!t)return;let e=t.dataset.act;switch(Nt.init(),Nt.play(e==="back"||e==="resume"?"ui_back":"ui_ok",{vol:.7}),e){case"mode":{let n=t.dataset.m;n==="versus"?Ye("vsmode",'<div style="display:flex;flex-direction:column;gap:12px;align-items:center;justify-content:center;width:100%"><h2 class="t" style="color:var(--yel)">VERSUS</h2><button class="btn" data-act="vs1">Lawan CPU</button><button class="btn teal" data-act="vs2">2 Pemain (satu layar)</button><button class="btn ghost sm" data-act="menu">\u2039 Kembali</button></div>'):Ss(n,!1);break}case"vs1":Ss("versus",!1);break;case"vs2":Ss("versus",!0);break;case"menu":case"back":Rs(),dl(!1);break;case"pickc":{let n=+t.dataset.i;n<0&&(n=rh(oe.length));let s=an;s.two?s.p[0]==null||s.turn===0?(s.p[0]=n,s.turn=1):s.p[1]=n:s.p[0]==null||s.mode!=="versus"?s.p[0]=n:s.p[1]=n,!s.two&&s.mode==="versus"&&s.p[0]!=null&&s.p[0]!==n&&s.p[1]==null,ch(),Nt.play("ui_select"),Nt.voice("intro",oe[n]);break}case"diff":an.diff=+t.dataset.v,t.parentNode.querySelectorAll("button").forEach(n=>n.classList.toggle("on",n===t));break;case"go":hh();break;case"moves":Ug(Be==="menu"||Be==="sel"?"menu":"pause-back"),Ft&&Ft.paused&&(ze._mvBack="pause-back");break;case"mvtab":ze._mvRender(+t.dataset.i);break;case"settings":sh("menu");break;case"settings-p":sh("pause-back");break;case"pause-back":Ft.paused=!1,Kn();break;case"sw":{let n=t.dataset.k;Bt[n]=!Bt[n],t.classList.toggle("on",Bt[n]),Ms(),n==="boxes"&&(pe.showBoxes=Bt[n]),Nt.apply();break}case"q":Bt.quality=+t.dataset.v,Ms(),Gr(),t.parentNode.querySelectorAll("button").forEach(n=>n.classList.toggle("on",n===t));break;case"pause":Kn();break;case"resume":Kn();break;case"dummy":{let n=t.dataset.v;Ft.ais[1].dummy=n==="cpu"?null:n,Ft.ais[1].L={react:15,aggr:.5,block:.5,combo:.6,special:.4,think:12},t.parentNode.querySelectorAll("button").forEach(s=>s.classList.toggle("on",s===t));break}case"boxes":pe.showBoxes=!pe.showBoxes,Bt.boxes=pe.showBoxes,t.classList.toggle("on",pe.showBoxes);break;case"resetpos":{let n=Ft.M;n.f[0].reset(-2.6,1),n.f[1].reset(2.6,-1),n.proj=[],n.zones=[],n.barriers=[],n.rain=[],Kn();break}case"restart":{let n=Ft.cfg;Ft.paused=!1,Nt.duck(!1),n.mode==="story"||n.mode==="survival"||n.mode,hl(n);break}case"quit":Ft&&(Ft.paused=!1),Nt.duck(!1),oh(),Rs();break;case"rematch":_i(Object.assign({},Wr,{skipVS:!0}));break;case"again":Ss(Wr.mode,!Wr.ai[1]);break;case"story-fight":{let n=gi;_i({mode:"story",p1:n.a,p2:n.order[n.i],ai:[null,Math.min(3,n.diff+(n.i>=6?1:0))],skipVS:!1});break}case"story-next":gi.i++,uh();break;case"story-end":Ye("story",`<div class="box panel"><img src="${gn[gi.a]}"><div style="flex:1"><div class="who t">\u{1F3C6} JUARA KOMPLEK!</div><p>${ss.ending}</p><button class="btn" data-act="quit">Menu Utama</button></div></div>`,"story shade"),Nt.play("win");break;case"surv-next":{As.wins++,As.hp=mh,dh();break}case"surv-over":{let n=As.wins;n>Vr.best&&(Vr.best=n,Sg()),Ye("res",`<h1 class="t">SURVIVAL SELESAI</h1><div class="t" style="font-size:clamp(14px,4vh,26px)">Menang beruntun: ${n} \xB7 Rekor: ${Vr.best}</div><div class="row"><button class="btn" data-act="mode" data-m="survival">Main Lagi</button><button class="btn red" data-act="quit">Menu</button></div>`,"shade");break}case"tour-play":Bg();break;case"tour-next":{let n=Cs;n.rounds[n.r+1]=n.pendingNext.map((s,r)=>s==null?n.a:s),n.r++,(n.r===3||n.rounds[n.r].length===1)&&(n.rounds[3]=[n.a],n.r=3,Nt.play("win")),fh();break}case"tour-out":Ye("res",`<h1 class="t">TERSINGKIR</h1><div class="t">Kamu kalah di ${["perempat final","semi final","final"][Cs.r]}.</div><div class="row"><button class="btn" data-act="mode" data-m="tournament">Coba Lagi</button><button class="btn red" data-act="quit">Menu</button></div>`,"shade");break}};ze.addEventListener("click",ph);ws.addEventListener("click",ph);var mh=null;ze.addEventListener("input",i=>{let t=i.target.dataset&&i.target.dataset.k;t&&(Bt[t]=parseFloat(i.target.value),Ms(),Nt.apply(),(t==="ctrlSize"||t==="ctrlAlpha"||t==="ctrlEdge")&&ll("Berlaku saat pertandingan berikutnya"))});Object.defineProperty(window,"__KR",{value:{get S(){return Ft},startMatch:hl,ROSTER:oe,showSelect:Ss,showMenu:Rs,begin:hh,togglePause:Kn,portraits:gn,launch:_i,get arena(){return Me},get gfx(){return pe}}});document.addEventListener("visibilitychange",()=>{document.hidden?(Ft&&!Ft.demo&&!Ft.paused&&Be==="game"&&Kn(),Nt.ctx&&Nt.ctx.suspend()):Nt.ctx&&Nt.ctx.resume()});window.__KRback=()=>{if(Ft&&!Ft.demo&&Be==="game")return Kn(),!0;let i=ze.querySelector("[data-act=pause-back],[data-act=back],[data-act=menu]");return i&&Be!=="menu"&&Be!=="splash"?(i.click(),!0):Be==="res"||Be==="story"||Be==="tour"||Be==="vsmode"?(oh(),Rs(),!0):!1};wg();})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
