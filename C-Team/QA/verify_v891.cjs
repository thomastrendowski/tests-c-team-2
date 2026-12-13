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
assert.equal(E.sharedCount(),90);
for(const [name,check] of [
 ['Lucky',(e)=>S.luckyRainbows.some(q=>q.owner===e)],
 ['Share Bear',(e)=>S.luckyRainbows.some(q=>q.owner===e)],
 ['Oprah',(e)=>c.__CT684__.cars.get(e)?.hostile],
 ['Katniss + My Little Pony',(e)=>c.__CT751__.shots.some(q=>q.owner===e&&q.hostile&&q.kind==='arrow')],
 ['Mike Tyson',(e)=>e._v396Tyson?.hostile&&e._v396Tyson.hit],
 ['Sketchy Hot Dog',(e)=>c.__V521_QA__.shots().some(q=>q.owner===e&&q.hostile)],
 ['Miss Piggy',(e)=>e.piggySpinT>0],
 ['Shaq(tis)',(e)=>e.cactusBurstT>0]
]){
 const {e}=fixture(name,700);
 let observed=false;
 frames(65,()=>{if(check(e))observed=true;});
 assert(observed,'native attack state for '+name);
 noStandIn(e);
 console.log('PASS original move path for '+name);
}
