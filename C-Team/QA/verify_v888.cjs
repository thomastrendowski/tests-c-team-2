const assert = require('node:assert/strict');
const c = require('./runtime_v884.cjs');
const T = c.__CT877_TEST__, S = T.S, E = c.__CT886_ENEMY__;
const roster = c.__CT586__.catalog();
const step = 1 / 60;
let hits = [];
c.__CT601__.hurt = (p, x) => { hits.push({p, x}); return true; };

function fixture(name) {
  T.build('goomba');
  Object.assign(S, {screen:'play', paused:false, questionOpen:false, cameraX:0});
  const p = S.player;
  Object.assign(p, {x:420, y:S.groundY-p.h});
  const e = c.__CT874__.spawn(
    {x:250, y:S.groundY-90, w:54, h:90, minX:150, maxX:650, active:true},
    roster.find(row => row.name === name)
  );
  assert(E.start(e, p), name);
  return {p, e};
}

function animate(seconds) {
  for (let i=0; i<Math.round(seconds / step); i++) E.animate(step);
}

const buddy = fixture('Buddy the Elf').e;
const snow = c.__CT615__.shots;
animate(.35);
assert.equal(snow.filter(q=>q.owner===buddy).length, 0);
animate(.21);
assert.deepEqual(Array.from(snow.filter(q=>q.owner===buddy), q=>q.lane), [0,1,2]);
assert(snow.filter(q=>q.owner===buddy).every(q=>q.hostile));
assert(!E.effects.some(q=>q.a.e===buddy));
console.log('PASS Buddy releases his three original snowballs with the original enemy first-release delay');

const staff = fixture('Skeletor');
animate(.32);
const spell = c.__CT883_STAFF__.shots.find(q=>q.owner===staff.e);
assert(spell?.hostile);
assert.equal(spell.vx,430);
assert(staff.e._ct883StaffCast>0);
hits=[];
for(let i=0;i<35;i++)c.__CT883_STAFF__.tick(step);
assert(hits.some(hit=>hit.p===staff.p));
console.log('PASS Skeletor uses the native staff pose, projectile, and hostile hit routing');

const mulan = fixture('Mulan & Mushu').e;
assert(c.__CT813__.casts.get(mulan)?.hostile);
for(let i=0;i<65;i++)c.__CT813__.tick(step);
assert(c.__CT813__.bombs.some(q=>q.p===mulan&&q.hostile));
assert(!E.effects.some(q=>q.a.e===mulan));
console.log('PASS Mulan and Mushu use the actual Dragon Bomb cast');

const jafar = fixture('Jafar').e;
animate(.40);
assert(c.__CT743__.jafarCasts.has(jafar));
assert(c.__CT845__.beams.some(q=>q.owner===jafar&&q.hostile));
assert(c.__CT820_JAFAR__.casts.some(q=>q.owner===jafar&&q.hostile));
assert(!E.effects.some(q=>q.a.e===jafar));
console.log('PASS Jafar casts the native beam and Iago at the previous enemy release delay');

const harry = fixture('Harry Vanderspiegel').e;
animate(.42);
assert(!harry._ct677Attack);
assert.equal(c.__CT701__.helpers.filter(q=>q.owner===harry&&q.hostile&&q.spec.pizzaArc).length,3);
console.log('PASS Harry uses the three-monster limited special and skips the regular pizza toss');

const pirate = fixture('Pirate Batman');
animate(.40);
assert.equal(c.__CT690__.pose(pirate.e,true).group,'sword');
assert(pirate.e._ct690Sword.hostile);
assert(!E.effects.some(q=>q.a.e===pirate.e));
console.log('PASS Pirate Batman uses the playable Cutlass pose');

const poca = fixture('Pocahontas').e;
animate(.4);
assert(E.events.some(q=>q.name==='Pocahontas'&&q.shared&&q.phase==='release'));
assert(!E.effects.some(q=>q.a.e===poca));
console.log('PASS Pocahontas dispatches Meeko through her playable route');
