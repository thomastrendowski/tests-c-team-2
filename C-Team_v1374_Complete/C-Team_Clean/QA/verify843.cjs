const fs=require('fs'),vm=require('vm'),assert=require('assert');
const file=require('path').resolve(__dirname,'../Game_Files/Game/js/cteam-v664.js'),src=fs.readFileSync(file,'utf8'),reports=[];
function section(marker){let i=src.indexOf(marker);assert(i>=0,marker);return src.slice(i);}
function oneLineFunction(marker,name){return section(marker).split('\n').find(l=>l.startsWith('function '+name+'('));}
const overlap=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
const S={worldW:12000,screen:'play',time:10,playerCount:1,player:{x:400,y:200,w:40,h:70,vy:0,specialAbilitySerial:1},levelKey:'lateA',platforms:[],movingPlatforms:[]};
const E={patrols:[],rooms:[]},P={route:{mode:'outdoor'}},H={},Q={};let minis=[],texts=[],damageToPlayer=0;
const ctx={fillText:t=>texts.push(t),strokeText:t=>texts.push(t)};
const window={__CT639__:Q,__CT630__:H,__CT611_PIPE__:P,__CT731__:E,__CT741__:{minis:()=>minis},__CT801_ARCADE__:{bosses:()=>[S.boss,...minis].filter(Boolean)},__CT841_VISIBLE__:e=>e.x>=0&&e.x<1280,__CT751__:{fire:()=>true}};
const LEVELS=['early','middle','lateA','lateB','lateC','office'].map(key=>({key}));
const c={STATE:S,S,window,ctx,LEVELS,E,H,Q,T:H,health:new WeakMap(),bossHits:new WeakMap(),lastBossHit:new WeakMap(),events:[],specialOnly:b=>!!b._v473SpecialOnly,token:p=>'p:'+p.specialAbilitySerial,rectsOverlap:overlap,basicEnemyBox:b=>b,getAllBasicEnemyEntries:()=>[...minis.map(e=>({e,boss:true}))],v70ProfileDemoActive:false,hurtPlayer:()=>damageToPlayer++,hurtPlayer2:()=>damageToPlayer++,drawPlay:()=>{ctx.fillText('HOBGOBLIN · JUMP · 4/4');ctx.fillText('3 HP');ctx._ct843HUD=true;ctx.fillText('3/4 HP');ctx.fillText('JUMP ONLY');ctx._ct843HUD=false;},step:dt=>{S.time+=dt;for(const b of[S.boss,S.sideBoss].filter(Boolean))b.hitCooldown=Math.max(0,(b.hitCooldown||0)-dt);if(c.afterMotion)c.afterMotion(dt);},buildWorld:()=>{S.v471BossFight={wave:0,started:true};S.boss={name:'Test Boss',type:'normal',hp:4,maxHp:4,active:true,alive:true,x:400,y:300,w:70,h:100};S.sideBoss={name:'TNT Boss',type:'tnt',_v514Rule:{kind:'tnt'},hp:4,maxHp:4,active:true,alive:true,x:650,y:300,w:70,h:100};}};
c.CanvasRenderingContext2D={prototype:{drawImage(){}}};vm.createContext(c);
vm.runInContext(oneLineFunction('// v630 final level','protect')+'\n'+oneLineFunction('// v630 final level','forceHp'),c);H.protect=c.protect;H.forceHp=c.forceHp;H.specialOnly=c.specialOnly;
let bossFn=section('function bossHit(b,p,id=token(p)').split('\nfunction killRegular')[0];vm.runInContext(bossFn,c);Q.bossHit=c.bossHit;
let patch=section('// v843: focused debugging').split('\n// v844:')[0].split('\nwindow.__CT702__=')[0];vm.runInContext(patch,c);const A=window.__CT843__;
for(const level of LEVELS.slice(-4)){
 S.levelKey=level.key;c.buildWorld();A.prepare();const b=S.boss;
 assert(b._ct843Alternating,level.key);assert(!S.sideBoss._ct843Alternating);assert.equal(A.mode(b),'JUMP');
 assert.equal(Q.bossHit(b,S.player,'wrong','special'),false);assert.equal(b.hp,4);
 H.forceHp(b,0);assert.equal(b.hp,4,'legacy mutation must not bypass rule');
 for(const[kind,id,hp]of[['JUMP','j1',3],['SPECIAL','f1',2],['JUMP','j2',1],['SPECIAL','f2',0]]){
  S.time+=1;b.hitCooldown=0;assert(A.alternatingHit(b,S.player,id,kind,kind));assert.equal(b.hp,hp);assert.equal(A.alternatingHit(b,S.player,id,kind,kind),false);
 }
 assert(b.defeated&&!b.active);
}
reports.push({check:'One alternating end boss per final four levels; TNT preserved; sequence JUMP/SPECIAL/JUMP/SPECIAL; legacy health bypass blocked',passed:true});
S.levelKey='lateA';c.buildWorld();S.player.x=405;S.player.y=220;S.player.vy=120;damageToPlayer=0;c.afterMotion=()=>{S.player.y+=15;c.hurtPlayer(S.boss.x);};c.step(.05);delete c.afterMotion;assert.equal(S.boss.hp,3);assert.equal(A.mode(S.boss),'SPECIAL');assert.equal(damageToPlayer,0);assert(S.player.vy<0);reports.push({check:'Landing on JUMP-phase end boss bounces player, damages once, and blocks legacy contact damage',passed:true});
vm.runInContext(oneLineFunction('// v630 final level','queueHit'),c);S.time+=1;S.boss.hitCooldown=0;assert(c.queueHit(S.boss,S.player,'native-special-test','native special'));assert.equal(S.boss.hp,2);assert.equal(A.mode(S.boss),'JUMP');reports.push({check:'Legacy native special damage follows the alternating boss rule',passed:true});

S.levelKey='early';c.buildWorld();assert(!S.boss._ct843Alternating);reports.push({check:'Earlier levels retain their existing boss rules',passed:true});
S.boss._v473SpecialOnly=true;H.protect(S.boss);let sh={owner:S.player,id:'hot1',bossSeen:new Set()};assert(A.hotdogBossHit(sh,{x:405,y:320,w:20,h:20}));assert.equal(S.boss.hp,3);assert(!A.hotdogBossHit(sh,{x:405,y:320,w:20,h:20}));
assert(!A.hotdogBossHit({owner:S.player,id:'tnt'}, {x:655,y:320,w:20,h:20}));assert.equal(S.sideBoss.hp,4);
S.boss.shieldActive=true;S.boss.hitCooldown=0;S.time+=1;assert(!A.hotdogBossHit({owner:S.player,id:'shield'}, {x:405,y:320,w:20,h:20}));
reports.push({check:'Hot Dog F damages special-only boss exactly once per shot, preserves TNT and shields',passed:true});
S.platforms=[{x:300,y:340,w:400,h:20}];let enemy={x:450,y:324,w:58,h:76};assert(A.whipBlocked(enemy,{x:500,y:270,w:40,h:70},{}));assert(!A.whipBlocked(enemy,{x:500,y:330,w:40,h:70},{}));reports.push({check:'Carnage whip cannot hit player standing on raised platform; same-floor targets remain eligible',passed:true});
c.drawPlay();assert.deepEqual(texts,['3/4 HP','JUMP ONLY']);reports.push({check:'World labels hidden; HUD health and attack instructions preserved',passed:true});
// Actual source heart loop, not a copy of its condition.
let heartStart=src.indexOf('for (const ht of STATE.hearts)'),heartEnd=src.indexOf('\n    // Update fireballs',heartStart),oneup=0,pickups=0;c.SFX={oneup:()=>oneup++};c.p={x:0,y:0,w:40,h:70};c.updateHUD=()=>{};window.__CT572__={collectHeart:(p,h)=>{h.collected=true;pickups++;}};
for(const gold of[false,true]){S.hearts=[{x:0,y:0,w:32,h:32,popped:true,gold,_ct733Storyboard:gold?'test':undefined}];vm.runInContext(src.slice(heartStart,heartEnd),c);}
assert.equal(oneup,1);assert.equal(pickups,2);reports.push({check:'Ordinary heart keeps extra-life sound; storyboard skips it',passed:true});
// Actual NYC cave creator: ordinary Doom actor replaced, separate boss builder left intact.
const createSrc=section('function create(world){const d=decks();').split('\nfunction held(e)')[0];c.decks=()=>Array.from({length:6},(_,index)=>({index,x:index*500,w:440,y:500}));c.ports=()=>[];c.gaps=()=>[];c.canvas={height:720};vm.runInContext(createSrc,c);let world=c.create({});assert(!world._ct611Actors.some(e=>e._ct611Kind==='doom616'));let orko=world._ct611Actors.find(e=>e._ct843CaveOrko);assert(orko&&orko.name==='Orko & Battle Cat'&&orko._ct751Rider==='orko');assert(src.includes("enemy(h.room,'Dr. Doom','doom811'"));reports.push({check:'NYC cave regular Doom replaced with Orko & Battle Cat; Doom midboss creator retained',passed:true});
// Retired pickup update and renderer now return before touching the old image/ability.
assert(src.includes('STATE.v396GoblinPickup=null;'));assert(!src.includes("STATE.v396GoblinPickup=STATE.levelKey==='meadow'?"));vm.runInContext(oneLineFunction('function updateGoblinPickup396','updateGoblinPickup396')+'\n'+oneLineFunction('function drawGoblinPickup396','drawGoblinPickup396'),c);S.v396GoblinPickup={collected:false,x:0,y:0,w:60,h:72};c.updateGoblinPickup396({x:0,y:0,w:40,h:70});c.drawGoblinPickup396();assert.equal(S.v396GoblinPickup.collected,false);reports.push({check:'Legacy Goblin pickup is neither drawn nor collectible',passed:true});
// Venom setup and Carnage animation tested using their production functions.
const v839=section('// v839: authored');let setup=v839.slice(v839.indexOf('function setup(){'),v839.indexOf('\nfunction tickEnemy'));c.actions=new Map();c.shots=[];c.serial=0;c.clamp=(x,a,b)=>Math.max(a,Math.min(x,b));c.cy=()=>0;c.roof=()=>600;c.swingState=(e,dir,duration)=>({move:'swing',t:0,dir,duration});c.swingMotion=()=>{};E.enemy=(room,name,kind,x,h,hp,extra)=>({room,name,kind,x,y:room.floor-h,h,hp,...extra});vm.runInContext(setup,c);
for(const key of ['office','meadow']){S.levelKey=key;E.patrols=[];S.enemies=[];S.v471BossFight={left:10000};c.setup();assert.equal(E.patrols.filter(e=>e._ct839Kind==='venom').length,4);assert.equal(E.patrols.filter(e=>e._ct839Kind==='bear').length,key==='meadow'?3:0);}
reports.push({check:'Four Venom patrols in Office Hours and NYC; Super Bear remains NYC-only',passed:true});
const v838=section('// v838: supplied');let body=v838.slice(v838.indexOf('function body('),v838.indexOf('\nfunction melee('));let metadata=v838.match(/metadata838=(\{[\s\S]*?\n\});/); // production metadata below uses a comma terminator; load JSON via balanced delimiters.
let start=v838.indexOf('metadata838=')+'metadata838='.length,depth=0,end;for(let i=start;i<v838.length;i++){if(v838[i]==='{')depth++;if(v838[i]==='}'&&--depth===0){end=i+1;break;}}c.metadata838=JSON.parse(v838.slice(start,end));c.art=new Proxy({},{get:()=>({naturalWidth:1})});c.FPS=9;c.kind=()=> 'carnage';c.enemyActions=new Map();c.actions=new Map();c.ctx={save(){},restore(){},translate(){},scale(){},drawImage(){}};c.S=S;S.cameraX=0;vm.runInContext(body,c);let actor={x:0,y:0,w:58,h:76,vx:52,animT:1/12+.001,kind:'carnage836',facing:1};assert.equal(c.body(actor,true).index,1);actor.animT=.5;assert.equal(c.body(actor,true).index,6);reports.push({check:'Carnage walk frames advance at 12fps',passed:true});
const whip=v838.slice(v838.indexOf('function whipBox('),v838.indexOf('\nfunction tick('));vm.runInContext(whip,c);const box=c.whipBox(actor,{t:2/9,dir:1});assert.equal(box.h,22);assert(box.w>0);assert.equal(c.whipBox(actor,{t:0,dir:1}),null);reports.push({check:'Carnage whip uses narrow active-frame geometry only',passed:true});
const pose=v839.slice(v839.indexOf('function pose('),v839.indexOf('\nfunction body('));vm.runInContext(pose,c);c.kind=()=> 'venom';c.actions=new Map();assert.equal(c.pose({x:0,y:0,w:58,h:72,vx:0,onGround:true}).key,'venom-walk-0');reports.push({check:'Venom damaged idle sprite replaced with existing walk pose',passed:true});
console.log(JSON.stringify({build:843,checks:reports},null,2));
