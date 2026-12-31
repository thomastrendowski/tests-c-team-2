const fs=require('fs'),vm=require('vm'),path=require('path');const root=path.resolve(__dirname,'../Game_Files/Game');
const noop=()=>{},nodes=new Map();let doc;
class Element{constructor(tag='div'){this.tagName=tag.toUpperCase();this.style={setProperty(k,v){this[k]=v},removeProperty(k){delete this[k]},getPropertyValue(k){return this[k]||''}};this.dataset={};this.children=[];this.childNodes=this.children;this.classList={add:noop,remove:noop,toggle:noop,contains:()=>false};this.width=1280;this.height=720;this.offsetWidth=1280;this.offsetHeight=720;this.scrollHeight=720;this.value='';this.textContent='';this.parentNode=null;this.attributes=[];this.readyState=4;this.paused=true;this.complete=false;this.naturalWidth=0;this.naturalHeight=0;this.options=[];}getContext(){return ctx}setAttribute(k,v){this[k]=v}getAttribute(k){return this[k]??null}toggleAttribute(k,v){if(v)this[k]="";else delete this[k];return !!v}hasAttribute(k){return this[k]!=null}removeAttribute(k){delete this[k]}addEventListener(){}removeEventListener(){}append(...ns){for(let n of ns){if(typeof n==='string')n={textContent:n};if(n){n.parentNode=this;this.children.push(n);}}}appendChild(n){this.append(n);return n}insertAdjacentElement(p,n){this.append(n);return n}insertBefore(n){return this.appendChild(n)}replaceChildren(...ns){this.children=[];this.append(...ns)}remove(){}before(){}after(){}prepend(...ns){this.children.unshift(...ns)}querySelector(sel){if(sel.startsWith('#'))return doc.getElementById(sel.slice(1));return null}querySelectorAll(){return []}closest(){return null}getBoundingClientRect(){return {x:0,y:0,left:0,top:0,width:1280,height:720,right:1280,bottom:720}}cloneNode(){return new Element(this.tagName)}focus(){}pause(){this.paused=true}play(){this.paused=false;return Promise.resolve()}load(){}canPlayType(){return ''}getElementsByTagName(){return []}toDataURL(){return 'data:image/png;base64,'}contains(){return false}get firstChild(){return this.children[0]||null}get lastChild(){return this.children.at(-1)||null}get firstElementChild(){return this.firstChild}get lastElementChild(){return this.lastChild}get parentElement(){return this.parentNode}set innerHTML(s){this._html=s}get innerHTML(){return this._html||''} }
const sprites=[];const base={drawImage:(im,...args)=>sprites.push(im?.src||''),measureText:()=>({width:100}),getImageData:(x,y,w,h)=>({width:w,height:h,data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop}),getTransform:()=>({a:1,d:1,e:0,f:0})};const ctx=new Proxy(base,{get(t,k){return k in t?t[k]:noop},set(t,k,v){t[k]=v;return true}});
const dimensions=JSON.parse(fs.readFileSync(path.join(__dirname,'dimensions_v884.json'),'utf8'));class Image extends Element{constructor(){super('img')}set src(v){this._src=v;const d=dimensions[String(v)]||dimensions[String(v).replace('http://localhost/','')];if(d){this.naturalWidth=d[0];this.naturalHeight=d[1];this.complete=true;}}get src(){return this._src||''}}const sounds=[];class Audio extends Element{constructor(src){super('audio');this.src=src;this.volume=1;this.currentTime=0}play(){sounds.push(this.src);return super.play()}}
doc={baseURI:'http://localhost/',getElementById(id){if(!nodes.has(id)){const e=new Element(id==='game'?'canvas':'div');e.id=id;e.parentNode=doc?.body;nodes.set(id,e)}return nodes.get(id)},createElement:t=>new Element(t),querySelector:s=>s.startsWith('#')?doc.getElementById(s.slice(1)):null,querySelectorAll:()=>[],addEventListener:noop,removeEventListener:noop,head:new Element('head'),body:new Element('body'),documentElement:new Element('html'),readyState:'complete',createTextNode:text=>({textContent:text}),createDocumentFragment:()=>new Element('fragment'),fonts:{ready:Promise.resolve(),load:()=>Promise.resolve()}};
const storage=new Map(),localStorage={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,String(v)),removeItem:k=>storage.delete(k)};
class TestAudioContext {
  constructor(){this.currentTime=0;this.sampleRate=8000;this.state='running';this.destination={};}
  createGain(){return this.node();}
  createOscillator(){return this.node();}
  createBufferSource(){return this.node();}
  createBiquadFilter(){return this.node();}
  createBuffer(channels,length){return {getChannelData:()=>new Float32Array(length)};}
  node(){const param={value:0,setValueAtTime:noop,exponentialRampToValueAtTime:noop,linearRampToValueAtTime:noop};return {gain:param,frequency:param,Q:param,connect(){return this;},start:noop,stop:noop};}
  resume(){return Promise.resolve();}
}
let mockTime=0;const c={AudioContext:TestAudioContext,console:{log(){},info(){},warn(){},error(...a){console.error(...a.map(x=>x?.stack?x.message:x))}},Path2D:class{constructor(){return new Proxy(this,{get:()=>noop})}},TextDecoder,TextEncoder,queueMicrotask:()=>{},document:doc,Image,Audio,HTMLMediaElement:Audio,HTMLImageElement:Image,HTMLCanvasElement:Element,HTMLElement:Element,Element,CanvasRenderingContext2D:function(){},localStorage,sessionStorage:localStorage,navigator:{userAgent:'Node unit test',getGamepads:()=>[]},location:{toString(){return this.href},search:'?localtest=1',href:'http://localhost/index.html',protocol:'http:',pathname:'/index.html'},URL,URLSearchParams,Blob,performance:{now:()=>mockTime},innerWidth:1280,innerHeight:720,devicePixelRatio:1,setTimeout:()=>1,setInterval:()=>1,clearTimeout:noop,clearInterval:noop,requestAnimationFrame:()=>1,cancelAnimationFrame:noop,addEventListener:noop,removeEventListener:noop,dispatchEvent:noop,MutationObserver:class{observe(){}disconnect(){}},ResizeObserver:class{observe(){}disconnect(){}},matchMedia:()=>({matches:false,addEventListener:noop}),getComputedStyle:()=>({display:'block',position:'relative',getPropertyValue:()=>''}),atob:s=>Buffer.from(s,'base64').toString('binary'),btoa:s=>Buffer.from(s,'binary').toString('base64'),fetch:()=>Promise.resolve({ok:false,json:()=>Promise.resolve({})}),confirm:()=>false,alert:noop,__CT_LOCAL_ASSET_MAP__:x=>x,__CTEAM_ASSETS:new Proxy({},{get:(t,k)=>t[k]??String(k)}),__CT853_IMAGES__:{},__CT867_PAYLOADS__:{},__CT853_BLOB__:()=>'',__CT624_IMAGES__:[],__CT648_DATA__:new Proxy([],{get:(t,k)=>'asset:'+String(k)}),__CT_LOCAL_BLOBS__:{},__CT580_LOCAL__:true,CTEAM_LOCAL_TEST:true};c.CanvasRenderingContext2D.prototype=new Proxy({drawImage(...args){c.__drawCalls.push(args)}},{get(t,k){return t[k]||noop}});c.__drawCalls=[];c.window=c;c.self=c;c.globalThis=c;vm.createContext(c);
// Older dimensions fixture predates the Link art. Populate exact file dimensions from WebP headers.
for(const dir of ['v1511','v1523','v731','v1346','v1334','v1061','v1231','v1002','v1604','v1605','v1526','v1501'])for(const name of fs.readdirSync(root+'/assets/'+dir).filter(n=>n.endsWith('.webp'))){
 const rel='assets/'+dir+'/'+name,b=fs.readFileSync(root+'/'+rel);let w,h;
 if(b.toString('ascii',12,16)==='VP8X'){w=1+b.readUIntLE(24,3);h=1+b.readUIntLE(27,3);}
 else if(b.toString('ascii',12,16)==='VP8L'){const n=b.readUInt32LE(21);w=(n&16383)+1;h=((n>>>14)&16383)+1;}
 else if(b.toString('ascii',12,16)==='VP8 '){w=b.readUInt16LE(26)&16383;h=b.readUInt16LE(28)&16383;}
 if(w&&h)dimensions[rel]=[w,h];
}

// Packed Epona assets: decode RIFF headers from the existing offline payloads.
const aliases=fs.readFileSync(root+'/js/offline853/aliases.js','utf8');
const mountedAliases=[...aliases.matchAll(/"(assets\/v724\/[^"]+)"\]=window\.__CT867_PAYLOADS__\["([^"]+)"\]/g)];
const mountedHashes=new Map(mountedAliases.map(a=>[a[2],a[1]]));
for(const name of fs.readdirSync(root+'/js/offline853').filter(n=>/^images-/.test(n))){
 const data=fs.readFileSync(root+'/js/offline853/'+name,'utf8');
 for(const [hash,rel] of mountedHashes){const i=data.indexOf(hash+'"]');if(i<0)continue;const start=data.indexOf('("' ,i)+2;const b=Buffer.from(data.slice(start,start+48),'base64');
  if(b.toString('ascii',12,16)==='VP8X')dimensions[rel]=[1+b.readUIntLE(24,3),1+b.readUIntLE(27,3)];
 }
}
const html=fs.readFileSync(root+'/index.html','utf8');const scripts=[...html.matchAll(/<script[^>]+src="([^"?]+)/g)].map(m=>m[1]).filter(s=>!s.includes('offline853')&&!s.includes('image-data')&&!s.includes('shared-data')&&!s.includes('local-loader')&&!s.includes('portraits'));
for(const file of scripts){try{vm.runInContext(fs.readFileSync(root+'/'+file,'utf8'),c,{filename:file,timeout:60000});}catch(e){console.error('FAILED',file,e.message,e.stack.split('\n').filter(l=>l.trim().startsWith('at ')).slice(0,3).join('\n'));process.exit(1)}}
console.log('INITIALIZED',c.__CTEAM_BUILD__);globalThis.c=c;

console.log('CATALOG',c.__CT586__.catalog().length);
module.exports=c;
const assert=require('node:assert/strict'),A=c.__CT874__,S=A.STATE,E=c.__CT731__,P=c.__CT611_PIPE__,I=c.__CT1604_IRON__;
assert.equal(c.__CTEAM_BUILD__,1607);
const entries=c.__CT586__.catalog();
assert(entries.some(e=>e.name==='The Iron Giant'&&e.key==='ironGiant1604'&&e.stats.range===1));
assert(entries.some(e=>e.name==='Sully'&&e.key==='sully1037'&&e.unlockLevel==='spooky'));
A.build('tokoyo');S.screen='play';S.paused=false;S.questionOpen=false;
const replacements=E.patrols.filter(e=>e._ct1524SnowmanReplacement);
assert.equal(replacements.length,2);assert(replacements.every(e=>e.name==='The Iron Giant'&&e._ct1604Iron));
assert(!E.patrols.some(e=>e.name==='Sully'));
console.log('PASS Tokyo replacement roster and two Iron Giant patrols');
A.build('spooky');S.screen='play';S.paused=false;S.questionOpen=false;
const sully=E.patrols.filter(e=>e.name==='Sully');
assert.equal(sully.length,1);assert(sully[0]._ct1604PatrolOnly&&sully[0].h===62);
assert(!c.__CT1037__.start(sully[0],true));
console.log('PASS Haunted Hollow one small patrol-only Sully');
const p=S.player; S.playerCount=1;p._ct586NPC={key:I.entry.key,cooldown:0};p.hp=24;p.active=true;p.alive=true;p._ct684Out=false;p.onGround=true;p.vx=0;p.facing=1;
assert(I.start(p));let waves=0;const before=c.__CT712__.damage;c.__CT712__.damage=(p,id,box,seen)=>{waves++;assert.equal(box.w,c.__CT880_STATS__.range(1));seen.add({});};
I.tick(.28);assert.equal(waves,1);assert.equal(I.effects.length,1);I.tick(.45);assert.equal(I.acts.has(p),false);c.__CT712__.damage=before;
assert(I.start(p,true));assert(p.vy<0&&!p.onGround);I.tick(.18);p.onGround=true;c.__CT712__.damage=(p,id,box,seen)=>{waves++;assert.equal(box.w,c.__CT880_STATS__.range(3)*2);};I.tick(.01);assert.equal(I.acts.get(p).phase,'land');I.tick(.4);assert(!I.acts.has(p));c.__CT712__.damage=before;
console.log('PASS Iron Giant punch release, range, one-shot shockwave, jump and landing');
S.keys={f:true};assert(c.__CT1604__.rawEnvironment(p).action);S.keys={arrowdown:true};assert(c.__CT1604__.environmentAction(p,true));assert(!c.__CT1604__.environmentAction(p,false));
console.log('PASS shared raw Action and Down inputs');
// All controllable roster identities exercise the same environmental switch handler.
A.build('tokoyo');S.screen='play';S.paused=false;S.questionOpen=false;S.playerCount=2;
const room={w:1000,enemies:[],entered:new Set(),art:'space1424'};
const setup=c.__CT1424_SPACE__.createBarrelRoom(room);Object.assign(S,setup);
P.route.mode='underground';E.setPortalState({key:'tokoyo',room});
const p1=S.player,p2=S.player2||{x:0,y:0,w:48,h:84};S.player2=p2;
for(const q of [p1,p2]){q._ct684Out=false;q.w=48;q.h=84;q.hp=24;q.active=true;}
const sw=room.dk.switchPad;let checks=0;
for(const form of entries){
 for(const [i,q] of [p1,p2].entries()){
  q.x=sw.x+sw.w*room.dk.switchF-q.w/2;q.y=sw.y-q.h;
  const other=i?p1:p2;other.x=0;other.y=0;
  q._ct586NPC=form.engine==='npc'?{key:form.key,cooldown:0}:null;
  if(Number.isInteger(form.row))S[i?'selectedHorseRow2':'selectedHorseRow']=form.row;
  room.dk.shield=true;room.dk.held=new WeakMap();
  S.keys=i?{v:true}:{f:true};c.__CT1440__.tickBarrel(room,0);
  assert(!room.dk.shield,form.name+' P'+(i+1));
  checks++;
 }
}
console.log('PASS asteroid switch with '+checks+' roster/player combinations (shared handler)');
// Enemy Tigger uses all five images and a fixed hostile arc, independent of target movement.
P.route.mode='outdoor';E.setPortalState({key:null,room:null});
A.build('mountain');S.screen='play';S.paused=false;S.questionOpen=false;S.playerCount=1;
const T=c.__CT1604_TIGGER__,t=E.patrols.find(e=>e.name==='Tigger');
assert(t,'Tigger actual patrol');assert.equal(T.art.walk.length,4);
assert(T.fire(t));T.tick(.25);const pot=T.shots().find(q=>q.p===t);assert(pot&&pot.hostile);
const vx=pot.vx,vy=pot.vy;S.player.x+=400;S.player.y-=200;T.tick(.02);
assert.equal(pot.vx,vx);assert(Math.abs(pot.vy-(vy+470*.02))<1e-6);
console.log('PASS hostile Tigger toss is ballistic and player movement cannot change it');

const C=c.__CT1501_CAT__;
assert(!E.patrols.some(e=>/^Thing [12]$/.test(e.name)));
assert.equal(C.ensureThings().length,0);
const f=S.v471BossFight;
console.log('painting boss assignment',f.names);
const wave=Math.floor(f.names.indexOf('The Cat in the Hat')/2);assert(wave>=0);
f.started=true;c.__V471_QA__.setWave(wave);f.started=true;f.done=false;
S.cameraX=f.left;f.cameraX=f.left;
const things=C.ensureThings();
assert.equal(things.length,2);assert.deepEqual([...things.map(e=>e.name)],['Thing 1','Thing 2']);
assert(C.blocksWave(f));
for(const e of things){
 assert.equal(e.hp,2);assert.equal(e.maxHp,2);assert(E.entities().includes(e));
 assert(c.__CT741__.minis().includes(e));assert.equal(c.__CT741__.phase(e),'ANY ATTACK');
 assert(e.x>=f.left&&e.x+e.w<=f.right);
 const n=sprites.length;C.body(e);assert(sprites.length>n,'actual Thing sprite draw '+e.name);
 assert(sprites.at(-1).includes('thing'+(e.name.endsWith('1')?'1':'2')+'-'));
 const seen=new Set();c.__CT712__.damage(S.player,'qa regular '+e.name,{x:e.x-2,y:e.y-2,w:e.w+4,h:e.h+4,_ct720Geometry:true},seen);
 assert.equal(e.hp,1,'shared damage '+e.name);e.hit=e.hitCooldown=0;
 assert(c.__CT741__.damage(e,S.player,'qa jump '+e.name,'stomp'));
 assert.equal(e.hp,0);
 if(e===things[0])assert(C.blocksWave(f));
}
assert(!C.blocksWave(f));
assert.equal(C.ensureThings().length,2,'no respawn within same wave');
console.log('PASS both Thing bosses visible, shared regular damage, stomp, wave gate and no respawn');
const boss=[S.boss,S.sideBoss].find(e=>e?.name==='The Cat in the Hat');
assert(boss);boss.dropping=false;boss.active=true;boss.alive=true;
assert(!C.fire(boss,true,true));assert(C.fire(boss,false,true));assert.equal(C.casts.get(boss).kind,'fish');
console.log('PASS Cat fish only');
const B=c.__CT774__,a=B.art;
assert.equal(a.idle.naturalHeight,260);
assert.equal(a.jump.naturalHeight,307);
assert.equal(a.fall,a.jump);assert.equal(a.crouch,a.idle);assert.equal(a.land,a.idle);
for(const i of [0,2,1,4])assert.equal(a["walk-"+i].naturalHeight,260);
assert.equal(a.fireball.src,'assets/v1605/shared-fireball.webp');
assert(Object.values(a).every(im=>im.src.startsWith('assets/v1605/')));
console.log('PASS exact approved Bowser frames and single enlarged jump, shared projectile retained');
c.__V471_QA__.setWave(wave+1);f.started=true;f.done=false;
assert.equal(C.arenaThings().length,0);assert(!C.blocksWave(f));
console.log('PASS Things do not appear in other final wave');
const idle=c.__CT586_IDLE1606__,choices=c.__CT586__.selectionCatalog();
const report=entries.map(r=>({name:r.name,id:r.id,kind:r.kind,key:r.key,candidates:idle.candidates(r)}));
assert.equal(idle.candidates(entries.find(r=>r.name==='Bowser'))[0],'assets/v1605/bowser-idle.webp');
for(const r of report)if(r.name!=='Grinch + Max')assert(!r.candidates[0]?.includes('/grinch-0.webp'),r.name+' uses wrong Grinch placeholder');
assert.deepEqual([...Array(4)].map((_,i)=>T.walkFrame(i)),[...T.art.walk].reverse());
assert.equal(c.__CT1526__.spideyScale,100/184);
console.log('PASS four Tigger walking frames reversed, shared Symbiote scale and correct Bowser idle source');
fs.writeFileSync('/tmp/idle1607.json',JSON.stringify(report,null,2));
console.log('Catalog portrait resolver exercised for '+report.length+' rows, selectable '+choices.length);
assert.equal(T.art.idle,'v1575/tigger-walk-0.webp');
assert(!T.art.walk.includes(T.art.idle));
assert.deepEqual([...Array(8)].map((_,i)=>T.walkFrame(i)),[4,3,2,1,4,3,2,1].map(i=>'v1575/tigger-walk-'+i+'.webp'));
assert.deepEqual([...B.walkOrder],[0,2,1,4]);
assert.deepEqual([...Array(8)].map((_,i)=>B.walkFrame(i).src),[0,2,1,4,0,2,1,4].map(i=>'assets/v1605/bowser-walk-'+i+'.webp'));
assert(!B.art['walk-3']);
console.log('PASS Tigger idle-only frame separated; Bowser restored long stride and four distinct looping poses');
