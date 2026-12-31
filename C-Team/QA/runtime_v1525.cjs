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
for(const dir of ['v1511','v1523','v731','v1346','v1334','v1061','v1231','v1002'])for(const name of fs.readdirSync(root+'/assets/'+dir).filter(n=>n.endsWith('.webp'))){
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
const assert=require('assert'),A=c.__CT874__,P=c.__CT611_PIPE__,E=c.__CT731__,N=c.__CT1521_NATIVE__,S=A.STATE;
const temple=c.__CT1444__, yoda=c.__CT1410__, bossHud=c.__CT801_ARCADE__;
const labels=[];ctx.fillText=(...a)=>labels.push(a);
A.build('lava');S.screen='play';S.paused=false;S.questionOpen=false;
const gate=temple.gate();const p=S.player;
p.x=gate.entry-p.w/2;p.y=gate.foot-p.h;p.onGround=true;p.vy=0;
S.keys={o:true};A.step(.016);
assert(N.active(),'real portal entry');

const q=N.active();assert.equal(q.room.enemies.length,8);assert.equal(yoda.actors().length,0);
assert.equal(q.blocks.length,3);assert.equal(q.decks.length,9);
const advance=(keys={},n=1)=>{for(let i=0;i<n;i++){S.keys={...keys};mockTime+=16;A.step(.016);assert.equal(S.worldW,4540);assert.equal(S.platforms.length,9);
for(const r of q.rounds)for(const e of r.enemies)if(!e.defeated){assert(e.x>=e._ct1524Home.left-0.001&&e.x<=e._ct1524Home.right+0.001,e.name+' out of lane: '+e.x);assert(Math.abs(e.y+e.h-r.deck.y)<.001,e.name+' wrong floor');}}};
const guest=c.__CT1523_CAST__;assert(guest.entries.every(e=>e.unlockLevel==='lava'&&e.stats.range===1&&e.stats.power===5));
assert(c.__CT586__.catalog().some(e=>e.key==='zelda1523'));assert(c.__CT619__.rows().some(e=>e.key==='darunia1523'));
const oldPatrol=q.rounds.flatMap(r=>r.enemies).map(e=>e.x);advance({},10);assert(q.rounds.flatMap(r=>r.enemies).every((e,i)=>e.x!==oldPatrol[i]),'pre-gate patrols');A.render();assert(Math.abs(p.y+p.h-q.floor)<3);
const defeat=(e)=>{for(let i=0;i<e.maxHp;i++){e.hit=e.hitCooldown=0;assert(e.maxHp===1?E.hit(e,p,'regular'+i):c.__CT741__.damage(e,p,'boss'+i,'attack'));}assert(e.defeated)};
for(let i=0;i<3;i++){
 const b=q.blocks[i],round=q.rounds[i];p.x=b.x-p.w/2;p.y=b.y-b.size-p.h-25;p.vx=0;p.vy=80;p.onGround=false;advance({},30);assert(Math.abs(p.y+p.h-(b.y-b.size))<3,'box landing '+i);p.x=b.x-b.size/2-p.w-5;p.y=b.y-p.h;p.vx=p.vy=0;p.onGround=true;
 advance({arrowright:true},125);assert(b.open,'switch '+i);assert(round.started);assert(round.enemies.every(e=>e.active));assert.equal(sounds.filter(a=>a?.includes('link-select.mp3')).length,i+1,'one exact switch cue per gate');
 S.invulnT=999;advance({},180);
 for(const e of round.enemies){e.x=round.deck.x-120;e.y=q.floor+200;}advance({},1);
 assert(round.enemies.every(e=>e.x>q.blocks[i].gate&&e.x+e.w<round.deck.x+round.deck.w));assert(q.rounds.slice(i+1).every(r=>!r.started));
 labels.length=0;c.__drawCalls.length=0;sprites.length=0;A.render();
 const names=labels.map(a=>a[0]);console.log('round',i+1,round.enemies.map(e=>e.name),names.filter(a=>/HP|☠/.test(a)));
 assert(!names.some(a=>/☠.*(DARUNIA|ZELDA)/i.test(a)));
 if(i>0)assert(names.some(a=>String(a).includes(i===1?'☠ LINK':'☠ LINK & EPONA')));
 assert(c.__drawCalls.some(a=>a[0]?.src?.includes('v1523/zelda-')));assert(c.__drawCalls.some(a=>a[0]?.src?.includes('v1523/darunia-')));
 if(i===0){const d=round.enemies.find(e=>e.name==='Darunia');guest.casts.delete(d);guest.effects.length=0;assert(guest.start(d,false,true));guest.advance(3/7-.001);assert(!guest.effects.some(e=>e.type==='wave'));guest.advance(.002);assert(guest.effects.some(e=>e.type==='wave'));c.__drawCalls.length=0;guest.draw(d);assert(c.__drawCalls.at(-1)[0].src.endsWith('darunia-attack-3.webp'));guest.casts.delete(d);guest.effects.length=0;}
 if(i===2){const z=round.enemies.find(e=>e.name==='Zelda');assert(z._ct1523Magic);guest.casts.delete(z);assert(guest.start(z,true,true));guest.advance(.27);assert(!guest.effects.some(e=>e.type==='magic'));guest.advance(.02);assert(guest.effects.some(e=>e.type==='magic'));assert(sounds.some(a=>a?.includes('riddler-v679/magic.wav')));}
 for(const e of round.enemies)defeat(e);
 advance({},2);
 if(i<2){const movers=q.decks.filter(d=>d._ct1521Moving).slice(i*3,i*3+3),initial=movers.map(d=>d.y);advance({},40);assert((movers[0].y-initial[0])*(movers[1].y-initial[1])<0);
 for(const d of movers){p.x=d.x+d.w/2-p.w/2;p.y=d.y-p.h-35;p.vx=0;p.vy=90;p.onGround=false;S.invulnT=99;advance({},40);console.log('landed?',p.x,p.y+p.h,d.x,d.y,p.vy);assert(Math.abs(p.y+p.h-d.y)<8,'mover landing');}}
}
assert(q.cleared);assert(sounds.filter(a=>a?.includes('link-select.mp3')).length===3);
p.x=q.exit-p.w/2;p.y=q.floor-p.h;p.vx=p.vy=0;S.keys={o:true};A.step(.016);assert(!N.active());assert.equal(P.route.mode,'outdoor');assert(temple.completed());
console.log('outdoor replacements',E.patrols.filter(e=>['zelda','darunia'].includes(e._ct1521Native)).map(e=>e.name));assert(yoda.fields().length===0);assert(E.patrols.filter(e=>['zelda','darunia'].includes(e._ct1521Native)).length>=2);
console.log('PASS three switches, six regular enemies, two bosses, magic release, moving platform landings, exit');
yoda.createRoom();const arena=yoda.rooms(),D=c.__CT1459_DROID__;for(const b of arena.bosses)arena.droidBossHp.set(b,b.hp+1);
for(let i=0;i<150;i++)D.tickRoom(arena,.016);
assert.equal(arena.droids.length,2);
for(const d of arena.droids){assert(d.onGround);assert(Math.abs(d.y+d.h-arena.platforms[0].y)<.001);d.y+=200;D.tickRoom(arena,.016);assert(Math.abs(d.y+d.h-arena.platforms[0].y)<.001);}
console.log('PASS droid landing and floor correction');
for(const k of ['zelda','darunia']){
 const p={x:100,y:100,w:50,h:90,vx:30,facing:1,_ct586NPC:{key:k+'1523',cooldown:0},alive:true};
 for(let j=0;j<4;j++){mockTime=(j+.2)*1000/7;c.__drawCalls.length=0;guest.draw(p);assert(c.__drawCalls.at(-1)[0].src.endsWith(k+'-walk-'+j+'.webp'));}
}
console.log('PASS 7fps shared cast renderer, penultimate hammer frame, 3 one-shot puzzle cues, continuous deck anchoring');
A.build('tokoyo');S.screen='play';S.paused=false;S.questionOpen=false;
const actorList=()=>[...new Set([...A.entries().map(q=>q.e),...E.entities(),...(S.v272Enemies||[]),...(S.enemies||[])])].filter(e=>e&&e.alive!==false&&!e.defeated);
const moved=()=>actorList().filter(e=>e._ctTokyoSnowman||e._ct1524SnowmanReplacement).sort((a,b)=>a.x-b.x);
assert.deepEqual(moved().map(e=>e.name),['Sully','Abominable Snowman','Sully']);
assert(!actorList().some(e=>['transformer','machine'].includes(e._v272Type)));
for(let i=0;i<90;i++){mockTime+=16;S.keys={};A.step(.016);assert.equal(moved().length,3);assert(!actorList().some(e=>['transformer','machine'].includes(e._v272Type)));}
A.build('lava');assert(!actorList().some(e=>e._ct1037Sully));assert.equal(c.__CT1037__.entry.unlockLevel,'tokoyo');
console.log('PASS Tokyo alternating Sully replacements, no population growth, legacy transformers removed, lava Sully removed');
