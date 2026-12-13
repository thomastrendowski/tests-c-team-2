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
assert.equal(E.sharedCount(),114);
for(const [name,check] of [
 ['Leroy Jenkins',(e)=>e._v393Attack?.hostile&&e._v393Attack.key==='leroy'&&e.x>e._v393Attack.x0+20],
 ["Li'l Sebastian",(e)=>e._v393Attack?.hostile&&e._v393Attack.key==='sebastian'&&e.x>e._v393Attack.x0+20],
 ['Count Chocula',(e)=>c.__V490_QA__.attacks().some(q=>q.owner===e&&q.hostile&&q.bats.every(b=>b.impact))],
 ['Amy Rose',(e)=>c.__V498_MORPH_QA__.state().hearts.some(q=>q.owner===e&&q.hostile)],
 ['Grinch + Max',(e)=>e._v478Attack?.hostile&&e._v478Attack.key==='sled803'&&e._v478Attack.sounded],
 ['Michelangelo',(e)=>e._v493Spin?.hostile&&e.facing===-e._v493Spin.dir],
 ['Colonel Sanders',(e)=>S.v390Shots.filter(q=>q.owner===e&&q.hostile&&q.kind==='chicken').length===3],
 ['John Wick',(e)=>e._v556Action?.hostile&&e._v556Action.shots===4]
]){
 const {e}=fixture(name,700);
 let observed=false;
 frames(name==='Count Chocula'?180:135,()=>{if(check(e))observed=true;});
 assert(observed,'native attack state for '+name);
 noStandIn(e);
 console.log('PASS original move path for '+name);
}
