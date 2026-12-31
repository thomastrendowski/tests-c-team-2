const fs=require('fs'),vm=require('vm'),path=require('path');const root=path.resolve(__dirname,'../Game_Files/Game');
const noop=()=>{},nodes=new Map();let doc;
class Element{constructor(tag='div'){this.tagName=tag.toUpperCase();this.style={setProperty(k,v){this[k]=v},removeProperty(k){delete this[k]},getPropertyValue(k){return this[k]||''}};this.dataset={};this.children=[];this.childNodes=this.children;this.classList={add:noop,remove:noop,toggle:noop,contains:()=>false};this.width=1280;this.height=720;this.offsetWidth=1280;this.offsetHeight=720;this.scrollHeight=720;this.value='';this.textContent='';this.parentNode=null;this.attributes=[];this.readyState=4;this.paused=true;this.complete=false;this.naturalWidth=0;this.naturalHeight=0;this.options=[];}getContext(){return ctx}setAttribute(k,v){this[k]=v}getAttribute(k){return this[k]??null}toggleAttribute(k,v){if(v)this[k]="";else delete this[k];return !!v}hasAttribute(k){return this[k]!=null}removeAttribute(k){delete this[k]}addEventListener(){}removeEventListener(){}append(...ns){for(let n of ns){if(typeof n==='string')n={textContent:n};if(n){n.parentNode=this;this.children.push(n);}}}appendChild(n){this.append(n);return n}insertAdjacentElement(p,n){this.append(n);return n}insertBefore(n){return this.appendChild(n)}replaceChildren(...ns){this.children=[];this.append(...ns)}remove(){}before(){}after(){}prepend(...ns){this.children.unshift(...ns)}querySelector(sel){if(sel.startsWith('#'))return doc.getElementById(sel.slice(1));return null}querySelectorAll(){return []}closest(){return null}getBoundingClientRect(){return {x:0,y:0,left:0,top:0,width:1280,height:720,right:1280,bottom:720}}cloneNode(){return new Element(this.tagName)}focus(){}pause(){this.paused=true}play(){this.paused=false;return Promise.resolve()}load(){}canPlayType(){return ''}getElementsByTagName(){return []}toDataURL(){return 'data:image/png;base64,'}contains(){return false}get firstChild(){return this.children[0]||null}get lastChild(){return this.children.at(-1)||null}get firstElementChild(){return this.firstChild}get lastElementChild(){return this.lastChild}get parentElement(){return this.parentNode}set innerHTML(s){this._html=s}get innerHTML(){return this._html||''} }
const base={measureText:()=>({width:100}),getImageData:(x,y,w,h)=>({width:w,height:h,data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop}),getTransform:()=>({a:1,d:1,e:0,f:0})};const ctx=new Proxy(base,{get(t,k){return k in t?t[k]:noop},set(t,k,v){t[k]=v;return true}});
const dimensions=JSON.parse(fs.readFileSync(path.join(__dirname,'dimensions_v884.json'),'utf8'));class Image extends Element{constructor(){super('img')}set src(v){this._src=v;const d=dimensions[String(v)]||dimensions[String(v).replace('http://localhost/','')];if(d){this.naturalWidth=d[0];this.naturalHeight=d[1];this.complete=true;}}get src(){return this._src||''}}class Audio extends Element{constructor(src){super('audio');this.src=src;this.volume=1;this.currentTime=0}}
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
const c={AudioContext:TestAudioContext,console:{log(){},info(){},warn(){},error(...a){console.error(...a.map(x=>x?.stack?x.message:x))}},Path2D:class{constructor(){return new Proxy(this,{get:()=>noop})}},TextDecoder,TextEncoder,queueMicrotask:()=>{},document:doc,Image,Audio,HTMLMediaElement:Audio,HTMLImageElement:Image,HTMLCanvasElement:Element,HTMLElement:Element,Element,CanvasRenderingContext2D:function(){},localStorage,sessionStorage:localStorage,navigator:{userAgent:'Node unit test',getGamepads:()=>[]},location:{toString(){return this.href},search:'?localtest=1',href:'http://localhost/index.html',protocol:'http:',pathname:'/index.html'},URL,URLSearchParams,Blob,performance:{now:()=>0},innerWidth:1280,innerHeight:720,devicePixelRatio:1,setTimeout:()=>1,setInterval:()=>1,clearTimeout:noop,clearInterval:noop,requestAnimationFrame:()=>1,cancelAnimationFrame:noop,addEventListener:noop,removeEventListener:noop,dispatchEvent:noop,MutationObserver:class{observe(){}disconnect(){}},ResizeObserver:class{observe(){}disconnect(){}},matchMedia:()=>({matches:false,addEventListener:noop}),getComputedStyle:()=>({display:'block',position:'relative',getPropertyValue:()=>''}),atob:s=>Buffer.from(s,'base64').toString('binary'),btoa:s=>Buffer.from(s,'binary').toString('base64'),fetch:()=>Promise.resolve({ok:false,json:()=>Promise.resolve({})}),confirm:()=>false,alert:noop,__CT_LOCAL_ASSET_MAP__:x=>x,__CTEAM_ASSETS:new Proxy({},{get:(t,k)=>t[k]??String(k)}),__CT853_IMAGES__:{},__CT867_PAYLOADS__:{},__CT853_BLOB__:()=>'',__CT624_IMAGES__:[],__CT648_DATA__:new Proxy([],{get:(t,k)=>'asset:'+String(k)}),__CT_LOCAL_BLOBS__:{},__CT580_LOCAL__:true,CTEAM_LOCAL_TEST:true};c.CanvasRenderingContext2D.prototype=new Proxy({drawImage(...args){c.__drawCalls.push(args)}},{get(t,k){return t[k]||noop}});c.__drawCalls=[];c.window=c;c.self=c;c.globalThis=c;vm.createContext(c);
const html=fs.readFileSync(root+'/index.html','utf8');const scripts=[...html.matchAll(/<script[^>]+src="([^"?]+)/g)].map(m=>m[1]).filter(s=>!s.includes('offline853')&&!s.includes('image-data')&&!s.includes('shared-data')&&!s.includes('local-loader')&&!s.includes('portraits'));
for(const file of scripts){try{vm.runInContext(fs.readFileSync(root+'/'+file,'utf8'),c,{filename:file,timeout:60000});}catch(e){console.error('FAILED',file,e.message,e.stack.split('\n').filter(l=>l.trim().startsWith('at ')).slice(0,3).join('\n'));process.exit(1)}}
console.log('INITIALIZED',c.__CTEAM_BUILD__);globalThis.c=c;

console.log('CATALOG',c.__CT586__.catalog().length);
module.exports=c;
const assert=require('assert'),A=c.__CT874__,P=c.__CT611_PIPE__,E=c.__CT731__,N=c.__CT1521_NATIVE__,S=A.STATE;
for(const level of ['space','spooky','meadow','lava']){
 try{
 A.build(level);S.screen='play';S.paused=false;S.questionOpen=false;
 console.log('CANDIDATES',level,A.enabled('pick'),S.platforms.filter(p=>p.w>=150&&p.y<S.groundY-45&&p.x>S.worldW*.5&&p.x+p.w<S.worldW*.92).map(p=>[p.x,p.w,p.y]),c.__CT586__.catalog().filter(r=>r.name==='Superman').map(r=>r.key));console.log('BUILD',level,S.worldW,S.player&&S.player.x,'wolves',E.patrols.filter(e=>e._ct1521Wolf).length,'superman',A.custom().filter(e=>e._ct1521SupermanPlatform).length);
 A.render();A.step(.016);console.log('STEP',level);
 }catch(e){console.error('FAIL',level,e.stack);process.exitCode=1;}
}
for(const [kind,level] of [['temple','lava'],['bridge','spooky']]){
 try{
 A.build(level);S.screen='play';S.paused=false;S.questionOpen=false;S.keys={};
 let finished=false;S.player._ct572Red=true;
 assert(N.start({kind,level},()=>finished=true));assert(S.player._ct572Red);const q=N.active();assert(q);A.render();A.step(.016);
 console.log('NATIVE',kind,'room',q.room.enemies.map(e=>e.name+':'+e.hp),'platforms',q.decks.length,'route',P.route.mode);
 if(kind==='temple'){const p=S.player,b=q.blocks[0];b.x=b.switchX;p.x=500;p.y=q.floor-p.h;A.step(.016);assert(q.link.active);for(let i=0;i<3;i++){q.link.hit=q.link.hitCooldown=0;assert(c.__CT741__.damage(q.link,p,'test'+i,'stomp'));}assert(q.link.defeated);q.blocks[1].x=q.blocks[1].switchX;p.x=2100;p.y=q.floor-p.h;A.step(.016);assert(q.mounted.active);for(let i=0;i<3;i++){q.mounted.hit=q.mounted.hitCooldown=0;assert(c.__CT741__.damage(q.mounted,p,'mounted'+i,'special'));}assert(q.mounted.defeated);A.step(.016);assert(q.cleared);}
 else {assert(!c.__CT741__.damage(q.freddy,S.player,'axe-test','special'));S.player.x=q.axe-S.player.w/2;S.player.y=q.floor-S.player.h;A.step(.016);assert(q.cleared);assert(q.room.enemies.find(e=>e.name==='Ghostface').hp>0);}
 N.leave();assert(finished);assert.equal(P.route.mode,'outdoor');console.log('EXIT',kind);
 }catch(e){console.error('FAIL',kind,e.stack);process.exitCode=1;}
}
try{
 A.build('spooky');S.screen='play';S.paused=false;S.questionOpen=false;S.keys={};
 const wolf=E.patrols.find(e=>e._ct1521Wolf);assert(wolf);const x=wolf.x;N.enemyTick(wolf,.05,new Map());assert(wolf.x!==x);
 S.player.x=wolf.x;S.player.y=wolf.y-S.player.h+3;S.player.vy=50;
 N.enemyTick(wolf,.01,new Map([[S.player,wolf.y-10]]));assert(wolf.defeated);console.log('WOLF patrol and stomp');
 A.build('lava');S.screen='play';S.paused=false;S.questionOpen=false;S.keys={};
 N.start({kind:'temple',level:'lava'},()=>{});const q=N.active(),p=S.player;
 q.blocks[0].open=true;q.link.active=true;q.link.hidden=false;p.x=q.link.x-55;p.y=q.link.y;
 const engine=c.__V389_FINAL6_ENGINE__;p._v393Power='snoopy';p._v393Cooldown=0;delete p._v393Attack;
 assert(engine.start(p,'snoopy'));for(let i=0;i<20;i++){engine.updateAttack(p,.05);engine.updateBirds(.05);}
 assert(q.link._ct1521SnoopyOwner===p);assert(q.link.freezeT>0);assert(q.mounted._ct1521SnoopyOwner!==p);console.log('SNOOPY one boss target in portal');N.leave();
}catch(e){console.error('FAIL targeted checks',e.stack);process.exitCode=1;}
A.build('lava');console.log('LAVA WALL',c.__CT1444__.gate());console.log('LAVA CAST',[...new Set([...A.entries().map(q=>q.e),...S.v374MordorEnemies||[],...S._ct611Actors||[]])].filter(e=>/gandalf|legolas/i.test([e?.name,e?.kind,e?.type,e?._ct611Kind].join(' '))).map(e=>({name:e.name,type:e.type,x:e.x,min:e.minX,max:e.maxX,y:e.y})));
