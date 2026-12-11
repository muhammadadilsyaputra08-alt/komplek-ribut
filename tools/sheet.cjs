const {chromium}=require('playwright');const fs=require('fs');
const who=process.argv[2]||'emak_marpuah';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1800,height:1800}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.setContent('<body style="margin:0;background:#cfd8dc"><canvas id=c width=1800 height=1800></canvas></body>');
for(const f of ['ucs_engine','ucs_poses_expanded','ucs_register','ucs_cast_komplek_ribut','ucs_fight_clips','ucs_family_clips'])await p.addScriptTag({content:fs.readFileSync('src/'+f+'.js','utf8')});
const r=await p.evaluate((who)=>{const c=document.getElementById('c'),x=c.getContext('2d');x.font='20px sans-serif';
const list=[['f_stance',.2],['f_crouch',.2],['f_guard',.2],['f_jump',.3],['f_jump',.8],['f_jab',.42],['f_cross',.45],['f_heavy',.6],['f_kick_l',.5],['f_kick_h',.55],['f_upper',.5],['f_c_jab',.5],['f_c_sweep',.55],['f_air_a',.55],['f_air_b',.6],['f_grab',.5],['f_throw',.55],['f_cast',.6],['f_shout',.55],['f_slam',.6],['f_dash_atk',.5],['f_spin',.55],['f_scissor',.5],['f_wrench',.55],['f_anime',.6],['f_flex',.5],['f_crawl',.2],['f_crawl_atk',.5],['f_sleep',.2],['f_counter',.5],['f_hurt_a',.4],['f_hurt_b',.4],['f_launch',.5],['f_knockdown',.9],['f_getup',.5],['f_ko',.95],['f_win',.2],['f_intro',.5],['f_pose_up',.6],['f_taunt',.5],['f_stance_bocil',.2],['f_stance_emak',.2],['f_stance_bapak',.2],['f_marbles',.55],['f_sling',.58],['f_slide_kick',.5],['f_call',.6],['f_laugh',.2],['f_broom_thrust',.55],['f_money',.55],['f_gossip',.42],['f_whip',.56],['f_belly',.55],['f_belly',.8],['f_sow',.55],['f_ride',.2],['f_shades',.6],['f_intro_bocil',.5],['f_intro_emak',.5],['f_intro_bapak',.55],['f_win_bocil',.2],['f_win_emak',.2],['f_win_bapak',.2]];
const cols=10,cw=180,ch=300,fails=[];
list.forEach(([n,t],i)=>{const a=UG.create(who,{x:0,groundY:0,scale:.24,secondary:false,inPlace:true});a.autoIdle=false;a.clip={name:n,t:t,speed:0,loop:false};
 try{a.update(0)}catch(e){fails.push(n+':'+e.message)}
 const cx=(i%cols)*cw+cw/2-10,cy=Math.floor(i/cols)*ch+ch-30;a.x=cx;a.groundY=cy;a.update(0);
 x.fillStyle='#b0bec5';x.fillRect(cx-90,cy,180,3);try{a.draw(x)}catch(e){fails.push('draw '+n+':'+e.message)}x.fillStyle='#000';x.fillText(n+' '+t,cx-80,cy+22)});
return fails},who);
console.log('fails',r,'errs',errs.slice(0,5));await p.screenshot({path:'/home/claude/game/sheet_'+who+'.png'});await b.close()})();
