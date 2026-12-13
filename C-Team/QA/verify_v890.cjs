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
{
 const {e}=fixture('Mrs. Butterworth');
 frames(53);
 assert.equal(c.__CT713__.projectiles.filter(q=>q.owner===e&&q.hostile&&q.kind==='bottle').length,3);
 noStandIn(e);
 console.log('PASS Maple Bottle Volley launches all three playable syrup bottles');
}
{
 const {e}=fixture('Deadpool & Wolverine');
 frames(95);
 assert(c.__CT712__.shots.some(q=>q.owner===e&&q.hostile&&q.kind==='card'));
 noStandIn(e);
 console.log('PASS Gambit lands and throws the original kinetic cards');
}
{
 const {e}=fixture('Shredder');
 const foot=e.y+e.h;
 let rose=false, landed=false;
 frames(105,()=>{
  if(e.y+e.h<foot-20)rose=true;
  if(rose&&e.onGround&&Math.abs(e.y+e.h-foot)<.01)landed=true;
 });
 assert(rose&&landed);
 noStandIn(e);
 console.log('PASS Shredder shares playable ground-pound physics and returns to his original floor');
}
{
 const {e}=fixture('Goku');
 let burst=false;
 frames(57,()=>{if(c.__CT701__.actions.get(e)?.kind==='dash'&&Math.abs(e.vx)===560)burst=true;});
 assert(burst);
 noStandIn(e);
 console.log('PASS Goku uses the assigned standard dash at the playable dash speed');
}
{
 const {e}=fixture('Dr. Octopus');
 frames(43);
 assert(c.__CT770__.rocks.some(q=>q.owner===e&&q.hostile));
 noStandIn(e);
 console.log('PASS Dr. Octopus throws the original rock from the native wind-up');
}
{
 const {e,p}=fixture('Lilo & Stitch');
 frames(26);
 assert(c.__CT810__.dances.get(e)?.hostile);
 assert(p.playerFrozenT>0);
 noStandIn(e);
 console.log('PASS Lilo and Stitch use the paired Hawaiian Dance');
}
{
 const {e}=fixture('Snape');
 frames(28);
 assert(c.__CT701__.shots.some(q=>q.owner===e&&q.hostile&&q.spec.charFire));
 noStandIn(e);
 console.log('PASS Snape uses the playable fireball special');
}
assert.equal(E.sharedCount(),82);
console.log('Migrated move dispatch coverage:',E.sharedCount(),'of',E.plans.size);
for(const name of ['Ahsoka Tano','Bob Ross','Hank Hill','Patrick','Grimace','Zoidberg','Lara Croft',
 'Optimus Prime','Browns QBs 99–26','The Bride','Harley Quinn','Kool-Aid Man','Snoopy + Woodstock',
 'Awesomeo','Samus','Wilma','Little Debbie','Donkey + Dragon','Death Star','Oompa Loompa','T-101','Michael Jordan','Iron Man','Cookie Monster','T-Rex (Jurassic Park)']){
 const {e}=fixture(name);
 const x=e.x;
 frames(48);
 noStandIn(e);
 if(name==='Optimus Prime'){
  assert(e.x>x,'Optimus truck advances');
  assert.equal(S.keys.arrowright,undefined,'enemy truck leaves player controls alone');
 }
 console.log('PASS playable attack controller dispatched for '+name);
}
