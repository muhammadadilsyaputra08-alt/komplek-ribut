import { ROSTER, TUNE } from '../src/data.js';
import { Match, mulberry32 } from '../src/combat.js';
import { AI } from '../src/ai.js';
const SIZE={pak_rt:1.02,satpam:1.1,mak_ipeh:.88,bang_bogar:1.16,kang_cukur:.98,anak_kos:.96,wibu_akut:.98,purnomo:.86,kang_bengkel:1.04,emak_marpuah:1,bocil:.68,emak:1,bapak:1.1};
const lvl=+process.argv[2]||3; const only=process.argv[3];
let bad=0, total=0, ticksSum=0, wins={}, kinds={}, unfinished=0, evCount={};
const t0=Date.now();
for(const a of ROSTER) for(const b of ROSTER){
  if(a.id===b.id && only!=='self') continue; if(only && only!=='self' && a.id!==only && b.id!==only) continue;
  const m=new Match({p1:a.id,p2:b.id,size:SIZE,seed:(a.id.length*31+b.id.length*17+total)|0});
  const r=mulberry32(total+7); const ai=[new AI(lvl,r),new AI(lvl,r)]; let n=0;
  const max=60*60*7;
  while(m.phase!=='matchEnd' && n<max){
    const ins=[ai[0].think(m,m.f[0],m.f[1]),ai[1].think(m,m.f[1],m.f[0])];
    try{ m.step(ins);}catch(e){console.log('EXC',a.id,b.id,e.stack.split('\n').slice(0,3).join(' | '));bad++;break}
    for(const f of m.f){ if(!Number.isFinite(f.x)||!Number.isFinite(f.y)||!Number.isFinite(f.hp)||!Number.isFinite(f.vx)||!Number.isFinite(f.vy)){console.log('NaN',a.id,b.id,m.tick,f.state,f.x,f.y,f.hp);bad++;n=max;break}}
    for(const e of m.drain()) evCount[e.type]=(evCount[e.type]||0)+1;
    n++;
  }
  total++; ticksSum+=n; if(m.phase!=='matchEnd'){unfinished++;console.log('UNFINISHED',a.id,b.id,m.phase,m.f.map(f=>f.state+':'+f.hp).join(' '),'round',m.round)}
  else { const w=m.winner; const id=w===0?a.id:b.id; wins[id]=(wins[id]||0)+1; }
}
console.log('matches',total,'bad',bad,'unfinished',unfinished,'avg sec',(ticksSum/total/60).toFixed(1),'ms',Date.now()-t0);
console.log('wins',JSON.stringify(wins));console.log('events',JSON.stringify(evCount));
