const assert = require('node:assert/strict');
const c = require('./runtime_v884.cjs');
const T = c.__CT877_TEST__, S = T.S, E = c.__CT886_ENEMY__, A = c.__CT874__, N = c.__CT877_ENEMIES__;
const rows = c.__CT586__.catalog();
const roster = rows.filter(r => r.kind === 'character' || r.kind === 'morph');
const build = key => {
  T.build(key);
  Object.assign(S,{screen:'play',paused:false,questionOpen:false,cameraX:0});
  return S.player;
};
c.__CT601__.hurt = () => true;
assert.equal(E.plans.size,122);
assert.equal(roster.length,122);
assert(roster.some(r=>r.name==='Wonder Woman'&&r.kind==='morph'));
assert(rows.some(r=>r.name==='Supergirl'&&r.kind==='guest'));
assert(!E.lookup('Supergirl'));
assert.deepEqual([...E.plans.values()].reduce((m,p)=>(m[p.mode]=(m[p.mode]||0)+1,m),{}),{regular:80,special:27,dash:12,groundPound:3});
assert.equal(E.lookup('Death Star').mode,'groundPound');
console.log('PASS all 122 roster names and attack categories, with Wonder Woman in Morph Ups');

const p = build('goomba');
Object.assign(p,{x:420,y:S.groundY-p.h});
for (const r of roster) {
  const enemy = A.spawn({x:255,y:S.groundY-90,w:54,h:90,minX:95,maxX:635,active:true},r);
  assert.equal(E.planFor(enemy),E.lookup(r.name),r.name);
  assert(N.fire(enemy,p),r.name);
  for(let i=0;i<220;i++){E.animate(.025);E.draw();}
  assert(!E.casts.has(enemy),r.name+' did not finish');
  assert(E.events.some(z=>z.name===r.name&&z.phase==='release'),r.name+' never released');
  enemy.alive=false;
  E.effects.length=0;
  E.actors.delete(enemy);
}
console.log('PASS every character executes and renders a complete cast via Choose Your Own Enemies');

const q = build('space');
const b = c.__CT731__.rooms.flatMap(r=>r.enemies).find(e=>e.name==='Mrs. Butterworth');
assert(b);
assert.equal(E.planFor(b).mode,'special');
Object.assign(b,{active:true,alive:true,cd:0});
Object.assign(q,{x:b.x+200,y:b.y});
S.cameraX=b.x-120;
assert(c.__CT733__.attack(b,q));
for(let i=0;i<40;i++) E.animate(.025);
const maple=c.__CT701__.helpers.find(h=>h.owner===b);
assert(maple?.hostile);
assert.equal(maple.spec.ally712,'bottles713');
assert(!E.effects.some(z=>z.a.e===b));
const record=E.actors.get(b);
assert(Number.isFinite(record.uses));
record.uses=0;
record.wait=0;
assert.equal(E.start(b,q),false);
console.log('PASS authored boss uses the same limited special instead of the legacy fallback');

for (const l of c.__CT733__.levels) {
  const hero = build(l.key);
  for (let j=0;j<4;j++) T.step(1/60);
  assert(Number.isFinite(hero.x),l.key);
}
const selectionHero=build('goomba');
const wonder=roster.find(r=>r.name==='Wonder Woman');
const selected=A.spawn({x:310,y:S.groundY-90,w:54,h:90,minX:100,maxX:610,active:true},wonder);
Object.assign(selectionHero,{x:120,y:S.groundY-selectionHero.h});
for (let j=0;j<55;j++) T.step(1/60);
assert.equal(selected._ct874Choice.name,'Wonder Woman');
assert.equal(E.actors.get(selected)?.plan.name,'Wonder Woman');
assert(E.casts.has(selected));
console.log('PASS all 24 boards build and step; selected Wonder Woman stays herself and attacks in normal gameplay');

const g=c.__CT879_ART__, hero=build('mountain');
for(const im of [...Object.values(g.saArt).flat(),...g.skWalk,...g.skFire,...g.skJump,...g.skSpecial]){
  const m=g.geometry[im.src.split('/').pop()];
  assert(m);
  c.__drawCalls.length=0;
  assert(g.fixedFrame(im,hero,1));
  const call=c.__drawCalls.at(-1);
  assert(Math.abs(call[1]+m.pivot*m.scale)<1e-9);
  assert(Math.abs(call[2]+m.feet*m.scale)<1e-9);
  assert(Math.abs(call[3]/im.naturalWidth-call[4]/im.naturalHeight)<1e-9);
}
const height=m=>(m.srcBox[3]-m.srcBox[1])*m.scale;
assert(Math.abs(height(g.geometry['sauron-fire-0.webp'])-height(g.geometry['sauron-walk-0.webp']))<.001);
assert(g.geometry['skeletor-fire-0.webp'].scale>g.geometry['skeletor-walk-0.webp'].scale);
assert(g.geometry['skeletor-jump-0.webp'].scale>g.geometry['skeletor-walk-0.webp'].scale);
console.log('PASS recut frames use the calibrated body pivots, feet anchors and equal X/Y scaling');
