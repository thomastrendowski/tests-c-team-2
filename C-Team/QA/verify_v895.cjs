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
assert.equal(E.sharedCount(),122);
for(const [name,x,check] of [
 ['Ganon',700,(e)=>c.__V273_POWERUPS_QA__.shots().some(q=>q.owner===e&&q.hostile&&q.kind==='ganonBolt')],
 ['King Kong',700,(e)=>e._v357KongAttack?.fired],
 ['Thanos',550,(e)=>c.__CT580__.shots().some(q=>q.owner===e&&q.hostile&&q.kind==='magic')],
 ['Dr. Doom',550,(e)=>c.__CT583__.shots().some(q=>q.owner===e&&q.hostile&&q.kind==='electric')],
 ['Spidey (Fantastic 4)',700,(e)=>e._ct691Slam?.hostile&&e._ct691Slam.landed],
 ['Randall',385,(e)=>c.__V522_QA__.pulls().some(q=>q.p===e&&q.hostile)],
 ['Woody',385,(e)=>c.__V493_QA__.ropes().some(q=>q.owner===e&&q.hostile)],
 ['Mystique',700,(e)=>Number.isInteger(e.mystiqueFormRow)&&e.mystiqueFormT>0]
]){
 const {e}=fixture(name,x);
 if(name==='Mystique')e.mystiqueCycle=[18];
 let observed=false;
 frames(170,()=>{if(check(e))observed=true;});
 assert(observed,'native attack state for '+name);
 noStandIn(e);
 console.log('PASS original move path for '+name);
}
