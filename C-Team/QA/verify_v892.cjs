const assert=require('node:assert/strict');
const c=require('./runtime_v884.cjs'),T=c.__CT877_TEST__,S=T.S,E=c.__CT886_ENEMY__;
const dt=1/60, roster=c.__CT586__.catalog();
const hits=[];
c.__CT601__.hurt=(p,x)=>{hits.push({p,x});return true;};
function fixture(name,x=550){
 T.build('goomba');
 Object.assign(S,{screen:'play',paused:false,questionOpen:false,keys:{}});
 const p=S.player;
 Object.assign(p,{x,y:S.groundY-p.h});
 T.step(dt);
 S.cameraX=0;
 const r=roster.find(r=>r.name===name);
 const e=c.__CT874__.spawn({x:245,y:S.groundY-90,w:54,h:90,minX:170,maxX:680,active:true},r);
 assert(E.start(e,p),name);
 return {e,p};
}
function frames(count, check=()=>{}){
 for(let i=0;i<count;i++){T.step(dt);check(i);}
}
function noStandIn(e){
 assert(!E.effects.some(q=>q.a.e===e));
 assert(E.events.some(a=>a.name===e.name&&a.phase==='release'&&a.shared),e.name);
}
assert.equal(E.sharedCount(),98);
for(const [name,check] of [
 ['Buzz',null],
 ['Dora',null],
 ['Michael Jackson',null],
 ['Wicked Witch',(e)=>e.witchPowerCooldownT>0],
 ['Stay Puft',(e)=>c.__V522_QA__.waves().some(w=>w.owner===e&&w.hostile&&w.played)],
 ['Dr. Robotnik',(e)=>e._v211RobotnikF?.hostile&&e._v211RobotnikF.whooshed],
 ['Bluey & Bingo',(e)=>c.__CT772__.balloons.some(b=>b.owner===e&&b.hostile)],
 ['Megazord',(e)=>S.v396Beams.some(b=>b.owner===e&&b.hostile)]
]){
 const {e,p}=fixture(name,check?700:345);
 const before=hits.length;
 let observed=false;
 frames(67,()=>{if(check?check(e):hits.slice(before).some(hit=>hit.p===p))observed=true;});
 assert(observed,'native attack state for '+name);
 noStandIn(e);
 console.log('PASS original move path for '+name);
}
