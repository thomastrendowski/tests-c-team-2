/* C-Team v720. Immutable maximum stats; Story save owns the permanent upgrade milestones.
   The original simulation runs against original ratings. Adapters apply small,
   reversible penalties to the existing movement, geometry and recharge paths. */
window.CTEAM_INSTALL_PROGRESSION720=function(B){
'use strict';
const S=B.state, save=()=>window.__CT553__.save(), ids=['agility','jumpPlus','range','cooldown','extra','extra2','range2','red','morphPower1','morphExtra1','shield1','shield2'];
const cards=[
 ['AGILITY','+1 Speed star and +1 Jump star for playable characters.'],
 ['STAMINA','+1 Jump star and +1 Recharge star for playable characters.'],
 ['RANGE +1','+1 Range star for playable characters (up to their maximum).'],
 ['COOLDOWN','+1 Recharge star for playable characters.'],
 ['SPECIAL ATTACKS +2','+2 Special Charges for playable characters (up to their maximum).'],
 ['SPECIAL ATTACKS +2','+2 additional Special Charges for playable characters (up to their maximum).','extra'],
 ['RANGE +1','+1 additional Range star for playable characters (up to their maximum).','range'],
 ['RED BUBBLE','Playable characters gain protective red bubbles from ? boxes.'],
 ['MORPH UP POWER +2','+2 stars to applicable Morph Up statistics.'],
 ['MORPH UP SPECIAL ATTACKS +2','+2 Special Charges for Morph Ups (up to their maximum).'],
 ['MORPH SHIELD +1','Your Morph Ups can survive one additional hit.'],
 ['MORPH SHIELD +1','Give your Morph Ups another hit of protection.','shield1']];
let fullRatingsDepth=0,rawDepth=0, dialog=null, choiceBusy=false, continuation=null, clock=0;
const originalStats=B.stats, originalActorStats=B.actorStats, originalRows=B.rows;
const regularMax=new Map(), morphMax=new Map(), actorLocks=new WeakMap();
const raw=fn=>{rawDepth++;try{return fn();}finally{rawDepth--;}};
const full=()=>fullRatingsDepth>0||window.__CT580_LOCAL__===true||!!S._ct586Run||S.screen==='secretRoster'||!!S.v161BattleActive||!!S.v161BattleSetup;
const normalized=new WeakSet();
function data(){
 const v=save();if(!v.powerUp720||![1,2].includes(v.powerUp720.version))v.powerUp720={version:2,earned:[],milestones:{}};
 const p=v.powerUp720;
 if(!normalized.has(p)){
  p.milestones=p.milestones||{};
  if(p.version===1){
   const mapped=id=>id==='morphPower2'?'morphPower1':id==='morphExtra2'?'morphExtra1':id;
   p.earned=(p.earned||[]).map(mapped);
   const owned=new Set();
   for(const [key,id] of Object.entries(p.milestones)){
    const upgrade=mapped(id);if(!ids.includes(upgrade)||owned.has(upgrade))delete p.milestones[key];
    else {p.milestones[key]=upgrade;owned.add(upgrade);}
   }
   p.version=2;
  }
  p.earned=[...new Set((p.earned||[]).filter(i=>ids.includes(i)))];normalized.add(p);
 }
 return p;
}
const has=id=>full()||data().earned.includes(id);
const stages=(a,b)=>Number(has(a))+Number(has(b));
const morphHP=()=>1+stages('shield1','shield2');
const morphUses=()=>2+2*Number(has('morphExtra1'));
function persist(){const p=data();p.morphPowerStages=2*Number(has('morphPower1'));p.morphExtraPowerStages=2*Number(has('morphExtra1'));p.morphShieldHP=morphHP();p.morphExtraPowerUses=morphUses();p.redBubbleUnlocked=has('red');p.goldBubbleUnlocked=false;return window.__CT553__.persist();}
function regularOriginal(row){if(!regularMax.has(row))regularMax.set(row,Object.freeze({...raw(()=>originalStats(row)),...(B.originalOverrides?.[B.names[row]]||{})}));return regularMax.get(row);}
function morphOriginal(r){const id=r.engine+':'+r.key;if(!morphMax.has(id))morphMax.set(id,Object.freeze({...r.stats}));return morphMax.get(id);}
// Capture untransformed roster maxima once, before practice can substitute a form.
for(let row=0;row<B.names.length;row++)regularOriginal(row);
for(const r of raw(()=>originalRows()))morphOriginal(r);
function reduceRecharge(n){return n<=0?n:n<=.5?.25:n<=1.5?.5:n-1;}
function current(stats,type='character'){const out={...stats};if(Number.isFinite(out.jump))out.jump=Math.max(2,out.jump);if(full())return out;delete out.rangeDisplay;for(const k of ['speed','jump','range','recharge']){if(k==='range'&&stats?.fixedRange)continue;const max=Number(stats?.[k]);if(!(max>0))continue;let value;if(type==='morph')value=Math.min(max,Math.max(.25,max-2)+2*Number(has('morphPower1')));else{const id=k==='speed'||k==='jump'?'agility':k==='recharge'?'cooldown':'range';value=k==='range'&&type==='character'?Math.min(max,Math.max(.5,max-2+stages('range','range2'))):has(id)?max:Math.max(.5,max-1);if(k==='recharge'&&type==='character'&&!has('jumpPlus'))value=reduceRecharge(value);}out[k]=k==='range'?Math.max(.5,value):k==='jump'?(type==='character'?Math.min(5,Math.max(2,value-Number(!has('jumpPlus')))):Math.min(5,Math.max(2,value))):value;}return out;}
let morphRows853=null,morphTime853=null,morphScreen853=null;function choiceFor(p){const id=p?._ct649MorphIdentity||p?._v463Transform?.choice;if(!morphRows853||morphTime853!==S.time||morphScreen853!==S.screen){morphRows853=raw(()=>window.__CT681__?.rows?window.__CT681__.rows():originalRows());for(const r of morphRows853)if(r?.stats)morphMax.set(r.engine+':'+r.key,Object.freeze({...r.stats}));morphTime853=S.time;morphScreen853=S.screen;}const rows=morphRows853;if(id){const r=rows.find(r=>r.engine===id.engine&&r.key===id.key);if(r)return r;}const key=p?._ct586NPC?.key||window.__V498_MORPH_QA__?.key(p);return rows.find(r=>r.key===key||key==='homer'&&r.key==='homerMarge');}
function isMorph(p){if(S._ct1480InstallingKit===p||window.__CT1467_ROSTER__?.isBaseKit(p))return false;return !!p&&(!!p._v532Shield||!!p._ct612AnyMorph||!!p._ct586MorphActive||window.__CT644__?.otherMorph(p)&&!p._ct586Guest);}
function actorOriginal(p){const alt=window.__CT1528__?.actorForm(p);if(alt)return window.__CT1528__.formStats(alt,true);if(isMorph(p)){const r=choiceFor(p);if(r)return morphOriginal(r);}const st=raw(()=>originalActorStats?.(p));if(p?._ct586Guest||isMorph(p))return {...(st||regularOriginal(B.row(p)))};return regularOriginal(B.row(p));}
function actorType(p){const alt=window.__CT1528__?.actorForm(p);if(alt)return alt.base.kind==='morph'?'morph':'character';return isMorph(p)?'morph':p?._ct586Guest?'supporting':'character';}
function actor(p){return current(actorOriginal(p),actorType(p));}
function deficit(p,k){const max=actorOriginal(p),now=current(max,actorType(p));return Math.max(0,(Number(max[k])||0)-(Number(now[k])||0));}
const factor=(p,k)=>1-.1*deficit(p,k);
function regularCharges(max){return Math.min(max,Math.max(1,max-4)+2*stages('extra','extra2'));}
function uses(type,name){if(type==='character'&&name==='Pirate Batman')return regularCharges(5);if(type==='character'&&name==='Kanye + Yoshi')return regularCharges(3);if(type==='morph'&&name==='Bowser')return Math.min(4,morphUses());const max=Math.max(1,Math.min(5,Number(window.CTEAM_EXTRA_POWER_RATINGS?.[name])||3));if(window.__CT760_MORPHS__?.extras.some(e=>e.name===name)&&type==='morph')return Math.min(4,morphUses());return type==='morph'?morphUses():type==='supporting'?Math.min(5,window.CTEAM_SUPPORTING_EXTRA_POWER_USES||2):regularCharges(max);}
function stars(n){n=Math.max(0,Math.min(5,Number(n)||0));return '<span class="ct720Stars" role="img" aria-label="'+n+' stars">'+Array.from({length:5},(_,i)=>'<span aria-hidden="true" class="ct720Star">☆<span style="width:'+Math.max(0,Math.min(1,n-i))*100+'%">★</span></span>').join('')+'</span>';}
function canvasStars(g,n,x,y,maxWidth){n=Math.max(0,Math.min(5,Number(n)||0));g.save();g.textAlign='left';const width=g.measureText('★').width,scale=Math.min(1,(maxWidth||width*5)/(width*5));g.translate(x,y);g.scale(scale,1);for(let i=0;i<5;i++){g.fillText('☆',i*width,0);const f=Math.max(0,Math.min(1,n-i));if(f){g.save();g.beginPath();g.rect(i*width,-22,width*f,44);g.clip();g.fillText('★',i*width,0);g.restore();}}g.restore();}
function entryStats(e){if(e.type==='morph')return current(morphOriginal(e.choice),'morph');if(e.type==='supporting')return current(e.choice?.stats||{},'supporting');return current(regularOriginal(e.row));}
function available(id){const i=ids.indexOf(id);return i>=0&&!has(id)&&(!cards[i][2]||has(cards[i][2]));}
function due(){if(full())return [];const p=data();return B.levels.filter((l,i)=>((i%2===0&&i<22)||i===23)&&save().completed[l.key]&&!p.milestones[l.key]).map(l=>l.key);}
function stopAudio(){for(const a of B.liveAudio)if(/\/v720\//.test(a.src)){a.pause();a.currentTime=0;B.liveAudio.delete(a);}}
const opening=new Audio('assets/v720/power-up.mp3'),confirm=new Audio('assets/v720/bold-strategy.mp3');opening.preload=confirm.preload='auto';
function sound(a){stopAudio();a.volume=1;B.audio(a);}
function refresh(){try{window.__V461_DOSSIER_QA__?.render?.(false);window.__CT583__?.refreshSelection?.();B.hud();}catch{}}
function choose(id,key){if(full()||choiceBusy||!available(id)||!due().includes(key))return false;choiceBusy=true;const p=data(),before=JSON.parse(JSON.stringify(p));p.earned.push(id);p.milestones[key]=id;if(!persist()){save().powerUp720=before;choiceBusy=false;if(dialog)dialog.querySelector('[role=status]').textContent='Could not save this upgrade. Allow browser storage and try again.';return false;}for(const q of players())if(q&&isMorph(q)&&id.startsWith('shield'))q._v532Shield=Math.min(morphHP(),(q._v532Shield||1)+1);refresh();if(dialog){const selected=dialog.querySelector('[data-upgrade="'+id+'"]');selected?.classList.add('chosen');for(const b of dialog.querySelectorAll('[data-upgrade]')){b.disabled=true;b.setAttribute('aria-disabled','true');}dialog.querySelector('[role=status]').textContent='UPGRADE COMPLETE!';const next=dialog.querySelector('#ct720Continue');next.hidden=false;next.disabled=true;setTimeout(()=>{if(dialog?.contains(next)){next.disabled=false;next.focus();}},450);}sound(confirm);return true;}
function show(key,done){if(full()||!due().includes(key)){done?.();return false;}if(dialog)return true;continuation=done;choiceBusy=false;S.paused=true;S.keys={};const ov=document.createElement('section');ov.id='ct720Upgrade';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-labelledby','ct720Title');ov.innerHTML='<div class="ct720Panel"><h1 id="ct720Title">C-TEAM POWER UP!</h1><p>Choose one permanent upgrade for your entire team.</p><div class="ct720Grid"></div><div role="status" aria-live="polite"></div><button id="ct720Continue" class="btn" hidden>CONTINUE</button></div>';const grid=ov.querySelector('.ct720Grid');ids.forEach((id,i)=>{const b=document.createElement('button');b.type='button';b.className='ct720Card';b.dataset.upgrade=id;const ready=available(id);b.setAttribute('aria-disabled',String(!ready));b.innerHTML='<strong>'+cards[i][0]+'</strong><span>'+cards[i][1]+'</span><small>'+(has(id)?'COMPLETED':!ready?'LOCKED · Requires the previous stage':'AVAILABLE')+'</small>';b.onclick=()=>choose(id,key);grid.append(b);});ov.querySelector('#ct720Continue').onclick=()=>{if(dialog!==ov||!choiceBusy||ov.querySelector('#ct720Continue').disabled)return;stopAudio();ov.remove();dialog=null;choiceBusy=false;S.keys={};const cb=continuation;continuation=null;const pending=due()[0];if(pending)show(pending,cb);else cb?.();};document.body.append(ov);dialog=ov;padPrevious.clear();requestAnimationFrame(pollPadFrame);sound(opening);focusUpgrade([...grid.children].find(card=>available(card.dataset.upgrade)));return true;}
const padPrevious=new Map();
function upgradeControls(){
 return [...dialog.querySelectorAll('button:not(:disabled):not([hidden])')];
}
function focusUpgrade(button){
 button?.focus({preventScroll:true});
 button?.scrollIntoView({block:'nearest',inline:'nearest'});
}
function moveUpgrade(dx,dy){
 const buttons=upgradeControls(),current=document.activeElement;
 if(!buttons.includes(current)){focusUpgrade(buttons[0]);return;}
 const a=current.getBoundingClientRect();
 let next=null,best=Infinity;
 for(const button of buttons){
  if(button===current)continue;
  const b=button.getBoundingClientRect();
  const x=b.left+b.width/2-a.left-a.width/2,y=b.top+b.height/2-a.top-a.height/2;
  const forward=x*dx+y*dy,side=Math.abs(x*dy-y*dx);
  if(forward>5&&forward+side*3<best){next=button;best=forward+side*3;}
 }
 focusUpgrade(next);
}
const directions={left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]};
function gamepadPoll(pads){
 if(!dialog||document.getElementById('ct847Unlock'))return;
 let devices=pads;
 try{devices=devices||navigator.getGamepads?.()||[];}catch{return;}
 for(const pad of devices){
  if(!pad||pad.connected===false)continue;
  const pressed=Array.from(pad.buttons||[],b=>typeof b==='number'?b>.5:!!b?.pressed||b?.value>.5);
  const [x,y]=pad.axes||[];
  const direction=pressed[14]||x<-.35?'left':pressed[15]||x>.35?'right':pressed[12]||y<-.35?'up':pressed[13]||y>.35?'down':null;
  const old=padPrevious.get(pad.index);
  if(direction&&direction!==old?.direction)moveUpgrade(...directions[direction]);
  if(old&&[0,1,9].some(i=>pressed[i]&&!old.pressed[i])&&upgradeControls().includes(document.activeElement))document.activeElement.click();
  padPrevious.set(pad.index,{direction,pressed});
 }
}
function pollPadFrame(){if(!dialog||window.__CT758_PAD__)return;gamepadPoll();requestAnimationFrame(pollPadFrame);}
function afterUnlock(done){const key=due()[0];return key?show(key,done):(done(),false);}
function players(){return [S.player,S.playerCount===2?S.player2:null].filter(Boolean);}
function shield(p){if(!p)return;if(isMorph(p)){const serial=p._ct572MorphSerial||p._ct649MorphIdentity?.key||choiceFor(p)?.key||'morph';if(p._ct720MorphSerial!==serial){p._ct720MorphSerial=serial;if(!Number.isFinite(p._v532Shield))p._v532Shield=morphHP();}}else delete p._ct720MorphSerial;}
function heart(p,h){if(!p||!h||h.collected)return;if(h.gold||h._ct733Storyboard){window.__CT733__?.collect(h);return;}reward(h);h.collected=true;if(!has('red')||h._ct720Poop)return;p._ct572Red=true;const field=p===S.player2?'invulnT2':'invulnT';S[field]=Math.max(S[field]||0,.35);}
function reward(h){if(!h)return h;if(h.gold){h._ct733Storyboard=window.__CT733__?.replacementKey()||S.levelKey;delete h._ct720Poop;}else if(!has('red'))h._ct720Poop=true;return h;}
function box(box,p){if(!box||!p||full()||!Number.isFinite(box.w)||!Number.isFinite(box.h))return box;if(box._ct720Geometry)return box;const ratio=factor(p,'range');if(ratio===1)return box;const w=box.w*ratio,h=box.h*ratio;const cx=p.x+p.w/2,near=Math.abs(box.x+box.w/2-cx)<Math.max(240,box.w);return {...box,_ct720Geometry:true,x:near?cx+(box.x-cx)*ratio:box.x+(box.w-w)/2,y:box.y+(box.h-h)/2,w,h};}
// Trim travel from original projectile parameters, once per object, rather than
// repeatedly multiplying mutable velocities/range values. Hostile shots untouched.
const tracked=new WeakSet();
function projectiles(){const groups=Object.entries(S).filter(([k,v])=>Array.isArray(v)&&/shot|projectile|fireball|lobster|bolt|tooth/i.test(k)).map(([,v])=>v);for(const api of [window.__CT701__,window.__CT712__,window.__CT713__,window.__CT719__])for(const k of ['shots','projectiles','lasers']){const a=api?.[k];if(Array.isArray(a))groups.push(a);else if(typeof a==='function'){try{const v=a();if(Array.isArray(v))groups.push(v);}catch{}}}return groups;}
function trimProjectiles(){if(full())return;for(const list of projectiles())for(const q of list){if(!q||tracked.has(q)||q.hostile)continue;const p=q.owner||q.p||(q.ownerIndex===2?S.player2:q.ownerIndex===1?S.player:null);if(!players().includes(p)||q.friendly===false)continue;tracked.add(q);const r=factor(p,'range');if(r===1)continue;let tagged=Number.isFinite(q._v97PowerRow),distance=false;for(const key of ['maxTravel','maxDistance','range','max'])if(Number.isFinite(q[key])&&q[key]>30){if(!tagged)q[key]*=r;distance=true;}if(!distance&&(Math.abs(q.vx||0)>10||Math.abs(q.vy||0)>10))for(const key of ['life','maxLife','duration'])if(q[key]>.1&&q[key]<20)q[key]*=r;}}
function jumpVelocity(p,velocity,gravity=1600){if(p._ct1516RatedJump===S.time){delete p._ct1516RatedJump;return velocity;}if(window.__CT880_STATS__?.stats(p))return velocity;const loss=8*deficit(p,'jump');if(velocity>=0)return velocity;const max=actorOriginal(p).jump,now=actor(p).jump;const height=velocity*velocity/(2*gravity);if(now>max)return -Math.sqrt(2*gravity*(height+8*(now-max)));if(!(loss>0))return velocity;return -Math.sqrt(2*gravity*Math.max(height*.85,height-loss));}
// A small automatic ledge assist preserves the last few missing pixels of the
// original jump at authored platforms/required collectibles, including Waterfall.
function assist(p,previous){const loss=8*deficit(p,'jump');if(!loss||p.onGround||p.vy<0||previous.vy<0&&p.vy<0)return;const foot=p.y+p.h,targets=[...(S.platforms||[]),...(S.movingPlatforms||[])];for(const t of targets){if(t.hidden||t.invisible||t.active===false||t._v515NonSolid||t._envErased)continue;const gap=foot-t.y;const launch=p._ct720Jump,allowX=launch?.shortfall||0,held=p===S.player2?S.keys?.a||S.keys?.d:S.keys?.arrowleft||S.keys?.arrowright;const overlaps=p.x+p.w>t.x+2&&p.x<t.x+t.w-2,near=held&&launch&&launch.foot-t.y<=launch.height+2&&((p.facing>0&&t.x-p.x-p.w>=0&&t.x-p.x-p.w<=allowX)||(p.facing<0&&p.x-t.x-t.w>=0&&p.x-t.x-t.w<=allowX));if(gap>=-2&&gap<=loss+2&&(overlaps||near)){if(!overlaps)p.x=p.facing>0?t.x+2-p.w:t.x+t.w-2;p.y=t.y-p.h;p.vy=0;p.onGround=true;return;}}}
B.setStats(function(row){const original=raw(()=>originalStats(row));if(rawDepth>0)return original;const p=players().find(p=>B.row(p)===Number(row));return p&&isMorph(p)?actor(p):current(regularOriginal(row));});
B.setRows(function(){const rows=raw(()=>originalRows());return rawDepth?rows:rows.map(r=>({...r,stats:current(morphOriginal(r),'morph')}));});
B.setActorStats(function(p){return rawDepth?originalActorStats(p):actor(p);});
const recharge=B.recharge;B.setRecharge(function(row){const sec=raw(()=>recharge(row)),p=players().find(p=>B.row(p)===Number(row));if(sec<=0)return sec;const max=p?actorOriginal(p):regularOriginal(row),now=current(max,p?actorType(p):'character');return sec+4*Math.max(0,(max.recharge||0)-(now.recharge||0));});
const range=B.range;B.setRange(function(row){const base=raw(()=>range(row)),p=players().find(p=>B.row(p)===Number(row));const max=p?actorOriginal(p):regularOriginal(row),now=current(max,p&&isMorph(p)?'morph':'character');return base*(1-.1*Math.max(0,(max.range||0)-(now.range||0)));});
const mods=B.mods;B.setMods(function(p){const m=raw(()=>mods(p));if(players().includes(p)){const r=factor(p,'speed');m.accel*=r;m.maxSpeed*=r;}return m;});
const equip=B.equip;B.setEquip(function(p,r){const ok=raw(()=>equip(p,r));if(ok){delete p._ct720MorphSerial;shield(p);}return ok;});
const build=B.build;B.setBuild(function(){for(const p of players())actorLocks.delete(p);const result=raw(()=>build());for(const p of players()){actorLocks.delete(p);delete p._ct720MorphSerial;shield(p);}return result;});
const oldStep=B.step;B.setStep(function(dt){const active=S.screen==='play'&&!S.paused&&!S.questionOpen;const ps=players(),keys=S.keys||{},saved={...keys},snaps=ps.map(p=>({p,x:p.x,y:p.y,vy:p.vy,ground:p.onGround,serial:p.specialAbilitySerial||0,extra:window.__CT708__?.account(p)?.entry.used||0,unified:window.__CT681__?.cooldown.state(p)}));if(active){clock+=Math.max(0,dt);for(const p of ps){shield(p);const l=actorLocks.get(p);if(l&&l.until>clock&&!B.context(p)){if(p===S.player2)keys.v=false;else keys.f=keys.o=false;}}trimProjectiles();}
let out;try{out=raw(()=>oldStep(dt));}finally{Object.assign(keys,saved);}if(active){for(const snap of snaps){const p=snap.p;if(!players().includes(p))continue;shield(p);if(p.vy<0&&(p===S.player2?saved.c||saved.w:saved.p||saved.arrowup)&&(snap.ground||snap.vy>=0)&&!window.__CT701__.actions.has(p)&&!p._ct703Flying){const gravity=(S.levelKey==='coral'?520:1600)*(raw(()=>mods(p)).gravity||1);const v=Math.abs(p.vy),m=raw(()=>mods(p));p._ct720Jump={foot:snap.y+p.h,height:v*v/(2*gravity),shortfall:360*m.maxSpeed*(2*v/gravity)*(1-factor(p,'speed'))};p.vy=jumpVelocity(p,p.vy,gravity);}assist(p,snap);if(p.onGround)delete p._ct720Jump;
const used=window.__CT708__?.account(p)?.entry.used||0,unified=window.__CT681__?.cooldown.state(p),delta=4*deficit(p,'recharge');
if(!window.__CT681__?.cooldown&&delta&&used===snap.extra&&!p._ct708LegacyPower&&(p.specialAbilitySerial||0)!==snap.serial&&unified===snap.unified){
 let remaining=0;for(const[o,k,v]of B.cooldowns(p)){if(o===p._v97SpecialCooldowns)remaining=Math.max(remaining,v);else remaining=Math.max(remaining,v+delta);}
 const total=Math.max(delta,remaining);actorLocks.set(p,{until:clock+total,total});
}
}trimProjectiles();}return out;});
// Gate level entry too: a saved, unchosen reward cannot be skipped by reloading.
const start=B.start;B.setStart(function(){const self=this,args=arguments;return due().length&&!full()?show(due()[0],()=>start.apply(self,args)):start.apply(self,args);});
// Stop legacy keyboard shortcuts from leaving the completion screen mid-choice.
window.addEventListener('keydown',e=>{
 if(!dialog)return;
 const k=e.key.toLowerCase(),all=upgradeControls(),index=all.indexOf(document.activeElement);
 if(k==='tab'&&index>=0&&(e.shiftKey?index>0:index<all.length-1))return;
 e.preventDefault();e.stopImmediatePropagation();
 const dir={arrowleft:'left',a:'left',arrowright:'right',d:'right',arrowup:'up',w:'up',arrowdown:'down',s:'down'}[k];
 if(dir)moveUpgrade(...directions[dir]);
 else if(k==='tab')focusUpgrade(e.shiftKey?all.at(-1):all[0]);
 else if((k==='enter'||k===' ')&&!e.repeat&&index>=0)all[index].click();
},true);
const css=document.createElement('style');css.textContent=`.ct720Stars{display:inline-flex;white-space:nowrap;letter-spacing:0!important}.ct720Star{position:relative;display:inline-block;line-height:inherit}.ct720Star>span{position:absolute;left:0;top:0;overflow:hidden;white-space:nowrap}#ct720Upgrade{position:fixed;inset:0;z-index:220000;background:#000b;display:grid;place-items:center;padding:14px;box-sizing:border-box;animation:ct720Fade .2s ease-out;color:#fff;font-family:system-ui}#ct720Upgrade .ct720Panel{width:min(1100px,100%);max-height:96dvh;overflow:auto;box-sizing:border-box;background:linear-gradient(#123957,#071426);border:3px solid #ffdf62;border-radius:16px;padding:20px;box-shadow:0 22px 70px #0009}#ct720Upgrade h1{margin:0;color:#ffdf62;font:950 clamp(24px,3vw,36px)/1.1 Impact,Arial Black,system-ui;letter-spacing:.8px;animation:ct720Title .25s ease-out}#ct720Upgrade p{margin:9px 0 16px}.ct720Grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.ct720Card{font:700 15px/1.35 system-ui;text-align:left;display:flex;flex-direction:column;gap:8px;min-height:140px;background:linear-gradient(#193e6c,#07182e);color:white;padding:12px;border:2px solid #54c5ff;border-radius:9px;cursor:pointer;overflow-wrap:anywhere}.ct720Card strong{font-size:17px;color:#ffdf62}.ct720Card small{margin-top:auto;color:#a9d9fa}.ct720Card[aria-disabled=true]{opacity:.48;cursor:default}#ct720Upgrade button:focus{outline:4px solid #ffe465;outline-offset:2px}.ct720Card.chosen{opacity:1;border-color:#ffdf62;box-shadow:0 0 16px #ffdf62;animation:ct720Flash .5s ease-in-out}#ct720Upgrade [role=status]{color:#ffdf62;font-weight:950;margin-top:14px}#ct720Continue{margin-top:12px;padding:12px 24px;font:900 17px system-ui;background:#ffdf62;color:#071426;border:0;border-radius:9px}@media(max-width:700px){.ct720Grid{grid-template-columns:repeat(2,minmax(0,1fr))}.ct720Card{min-height:135px;font-size:14px}.ct720Card strong{font-size:15px}#ct720Upgrade .ct720Panel{padding:14px}}@media(max-width:340px){.ct720Grid{grid-template-columns:1fr}}@keyframes ct720Fade{from{opacity:0}to{opacity:1}}@keyframes ct720Title{from{transform:scale(.95)}to{transform:scale(1)}}@keyframes ct720Flash{50%{filter:brightness(1.5)}}@media(prefers-reduced-motion:reduce){#ct720Upgrade,#ct720Upgrade h1,.ct720Card{animation:none!important}}`;document.head.append(css);
// Authoritative per-actor ATTACK recharge, unaffected by temporary attack/boost animations.
function rechargeSeconds(p){const r=B.row(p),m=isMorph(p),choice=m?choiceFor(p):null,max=m&&choice?morphOriginal(choice):regularOriginal(r),now=current(max,actorType(p));let base;if(m){const star=Number(max.recharge);base=star===0?0:({1:11,2:8.5,3:6.5,4:4.5,5:2.5}[star]??6.5);}else{const name=B.names[r];base=name==='Clayface'?12:name==='Harley Quinn'?4.5:raw(()=>recharge(r));}return base<=0?0:base+4*Math.max(0,(max.recharge||0)-(now.recharge||0));}
function lock(p){const l=actorLocks.get(p);return l?{remaining:Math.max(0,l.until-clock),total:l.total}:null;}
function abilityBusy(p){if(!p)return false;if(p._ct690Sword||p._ct690Air||p._v437PirateCannon)return true;if(window.__V499_CHICKEN_QA__?.state().actors.some(a=>a.owner===p))return true;if((p.fireAnimT||0)>0||(p._ct586NPC?.t||0)>0||window.__CT708__?.busy(p))return true;
for(const k of Object.keys(p)){if(/(?:AttackT|SlashT|SweepT)$/.test(k)&&typeof p[k]==='number'&&p[k]>0)return true;if(/(?:Attack|Combo|Dash|Spin|Slam)$/.test(k)&&p[k]&&typeof p[k]==='object'){const a=p[k];if('actionT' in a){if(a.actionT>0)return true;}else if(!['idle','ready','done','finished'].includes(a.phase)&&!a.done)return true;}}
for(const api of ['__CT847__','__CT810__','__CT817__','__CT827__','__CT828__','__CT839__','__CT760_MORPHS__','__CT734__','__CT770__','__CT774__','__CT710__','__CT712__','__CT701__']){const a=window[api];if(!a)continue;for(const k of ['catActions','leroyActions','actions','casts','surfs','dances','families','shadows','reunions','burrows','slams','flights','forceStates','guestCasts','states'])if(a[k]?.has?.(p))return true;}return false;}
// Universal flamingo collision policy: used by P1, P2 and Rivalry on every board.
// Only an active attack phase blocks collection; cooldowns and defensive shields do not.
function collectionTouch(p,c){if(abilityBusy(p))return false;const loss=8*deficit(p,'jump');return B.overlap({x:p.x-14,y:p.y-loss-24,w:p.w+28,h:p.h+loss+28},c);}
const API={withFullRatings(fn){fullRatingsDepth++;try{return fn();}finally{fullRatingsDepth--;}},setRegularMaximum(row,stats){regularMax.set(row,Object.freeze({...stats}));},rechargeSeconds,abilityBusy,collectionTouch,gamepadPoll,lock,entryStats,isMorph,state:S,ids,cards,data,has,full,available,due,current,regularOriginal,morphOriginal,actorOriginal,actor,deficit,factor,uses,regularCharges,morphHP,morphUses,stars,canvasStars,choose,show,afterUnlock,shield,heart,reward,box,jumpVelocity,raw,trimProjectiles,locks:actorLocks,levels:B.levels,render:refresh,get dialog(){return dialog;},get rawDepth(){return rawDepth;}};
window.__CT720__=API;data();if(!full())persist();return API;
};
