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
assert.equal(E.sharedCount(),106);
for(const [name,check] of [
 ['Charizard',(e)=>S.v440Projectiles.some(q=>q.owner===e&&q.hostile&&q.kind==='charBig')],
 ['Storm',(e)=>S.v440Projectiles.some(q=>q.owner===e&&q.hostile&&q.kind==='tornado')],
 ['Uncle Eddie + RV',(e)=>e._v460Attack?.hostile&&e._v460Attack?.released],
 ['Shaggy + Mystery Machine',(e)=>e._v460Attack?.hostile&&e._v460Attack?.released],
 ['McFly + DeLorean',(e)=>e._v460Attack?.hostile&&e._v460Attack?.released&&Math.abs(e.x-e._v460Attack.x0)>5],
 ['Motaro',(e)=>e._ct588Action?.hostileKey==='motaro'&&e._ct588Action.fired],
 ['Randy Marsh',(e)=>c.__CT586__.guestShots.some(q=>q.p===e&&q.hostile&&q.kind==='randy')],
 ['Nala',(e)=>e.pounceT>0&&e.y+e.h<S.groundY-5],
 ['Megazord',(e)=>c.__CT588__.shots.filter(q=>q.p===e&&q.k==='mega'&&q.hostile).length===3]
]){
 const {e}=fixture(name,700);
 let observed=false;
 frames(100,()=>{if(check(e))observed=true;});
 assert(observed,'native attack state for '+name);
 noStandIn(e);
 console.log('PASS original move path for '+name);
}
