// Uji: setiap jurus HARUS berdampak pada permainan (bukan efek hampa) — dan efek uniknya terpicu.
import { ROSTER } from '../src/data.js';
import { Match } from '../src/combat.js';
const SIZE={pak_rt:1.02,satpam:1.1,mak_ipeh:.88,bang_bogar:1.16,kang_cukur:.98,anak_kos:.96,wibu_akut:.98,purnomo:.86,kang_bengkel:1.04,emak_marpuah:1,bocil:.68,emak:1,bapak:1.1};
const keys=['silence','noGuard','blind','marked','confuse','wet','noJump','debuff','slowF'];
function snap(M){const a=M.f[0],b=M.f[1];return {ohp:b.hp,ometer:b.meter,ost:b.state,ox:b.x,ah:a.hp,am:a.meter,ax:a.x,mode:a.st.mode,style:a.st.style,stance:a.st.stance,rage:a.st.rage,stat:keys.map(k=>b[k]>0?1:0).join(''),cd:b.cd.join(',')}}
const rows=[];let bad=0;
for(const c of ROSTER){
  const tests=c.specials.map((s,i)=>['S'+i,s,i]).concat([['ULT',c.ult,-1]]);
  for(const [tag,sp,i] of tests){
    const M=new Match({p1:c.id,p2:'pak_rt',size:SIZE,seed:5});const f=M.f[0],o=M.f[1];
    for(let k=0;k<200;k++){M.step([{},{}]);M.drain()}
    f.meter=100; const near=['melee','dash','taunt','cine','grab','counter'].includes(sp.kind)||tag==='ULT'; o.x=f.x+(near?(sp.id==='lidah'?3:(sp.kind==='cine'?1.4:1.15)):2.4); o.meter=60; o.cd=[0,0,0]; o.cdMax=[100,100,100];
    // lawan berjalan menjauh-mendekat agar jebakan gerak (kelereng) bisa terpicu
    const before=snap(M);const evs=new Set();let walkIn=null;
    if(tag==='ULT') M.startUlt(f,o); else M.startSpecial(f,i,sp);
    let maxStat='',zones=0,bars=0,projs=0,hitsOnOpp=0;
    for(let k=0;k<420;k++){
      const oin={}; if(sp.id==='kelereng'||sp.id==='oli'){oin[k%90<45?'r':'l']=1;} if(sp.kind==='counter'&&k===sp.s+4){M.startMove(o,M.mk(o,'A'));}
      M.step([{},oin]);for(const e of M.drain()){evs.add(e.type);if(e.type==='dmg'&&e.who===1)hitsOnOpp++}
      zones=Math.max(zones,M.zones.length);bars=Math.max(bars,M.barriers.length);projs=Math.max(projs,M.proj.length);
      const s=snap(M);for(let j=0;j<keys.length;j++) if(s.stat[j]==='1')maxStat=maxStat.includes(keys[j])?maxStat:maxStat+keys[j]+' ';
    }
    const after=snap(M);
    const eff=[];
    if(after.ohp<before.ohp)eff.push('dmg '+(before.ohp-after.ohp));
    if(maxStat)eff.push('status: '+maxStat.trim());
    if(after.ometer!==before.ometer)eff.push('oppMeter '+before.ometer.toFixed(0)+'→'+after.ometer.toFixed(0));
    if(after.ah>before.ah)eff.push('selfHeal '+(after.ah-before.ah));
    if(Math.abs(after.ax-before.ax)>.3)eff.push('selfMove');
    if(after.mode!==before.mode||after.style!==before.style||after.stance!==before.stance||(after.rage&&!before.rage))eff.push('selfMode');
    if(o.cd.some(v=>v>0))eff.push('oppCD+');
    if(zones||bars)eff.push((zones?'zone ':'')+(bars?'barrier':''));
    if(evs.has('cd')) ;
    const ok=eff.length>0; if(!ok)bad++;
    rows.push(`${ok?'OK ':'XX '} ${c.id.padEnd(13)} ${tag.padEnd(4)} ${String(sp.id||sp.name).padEnd(10)} ${eff.join(' | ')}`);
  }
}
console.log(rows.join('\n'));console.log('\nTANPA EFEK:',bad,'dari',rows.length);
