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
for(const dir of ['v1511','v1523','v731','v1346','v1334','v1061','v1231','v1002','v1427','v1428','v1419','v1075','v760','v1526','v1527','v933','christmas-deadpool-v1102'])for(const name of fs.readdirSync(root+'/assets/'+dir).filter(n=>n.endsWith('.webp'))){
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


const assert=require('assert'),A=c.__CT874__,F=c.__CT1528__,S=A.STATE;
assert.equal(F.forms.length,31);assert.equal(new Set(F.forms.map(f=>f.at)).size,31);assert.equal(new Set(F.forms.map(f=>f.base.id)).size,28);
const count=n=>{for(const t of A.trophies)delete A.data.earned[t.id];for(const t of A.trophies.slice(0,n))A.data.earned[t.id]={at:1};F.sync();};
assert.equal(A.trophies.length,31);
count(4);let vader=F.forms[4];assert(!F.available(vader));assert(!F.toggle(vader.id));
count(5);assert(F.toggle(vader.id));assert.equal(F.selection(vader.base.id),vader);
count(6);assert(F.available(F.forms[5]));assert(!F.available(F.forms[6]));
count(7);assert(F.available(F.forms[6]));
count(30);assert(!F.available(F.forms[30]));assert(!F.toggle(F.forms[30].id));
count(31);assert(F.toggle(F.forms[30].id));
const coon=F.forms[0],cartman=F.forms[15];assert(F.toggle(coon.id));assert(F.toggle(cartman.id));assert.equal(F.selection(coon.base.id),cartman);assert(F.toggle(cartman.id));assert(!F.selection(cartman.base.id));
for(const f of F.forms){
 assert(f.base.id&&f.guestKey);assert(F.available(f));assert(F.selectionCatalog().every(r=>r.key!==f.guestKey));
 if(!F.selection(f.base.id)||F.selection(f.base.id).id!==f.id)assert(F.toggle(f.id));
 if(f.base.kind==='character'){S.selectedHorseRow=f.base.row;S.player={x:100,y:500,w:50,h:100,onGround:true,facing:1};assert.equal(F.actorForm(S.player)?.id,f.id,'active character '+f.name);}
 else{S.player={x:100,y:500,w:50,h:100,onGround:true,facing:1,_ct649MorphIdentity:f.base,_ct612AnyMorph:true,_v532Shield:3};assert.equal(F.actorForm(S.player)?.id,f.id,'active morph '+f.name);}
}
count(4);assert(!F.selection(vader.base.id));assert(!F.selection(F.forms[30].base.id));
assert(F.selectionCatalog().every(r=>r.key!=='ivy1036'));assert(c.__CT586__.catalog().some(r=>r.key==='ivy1036'));
count(31);A.open('alternates');
console.log('PASS thresholds, exclusivity, character/morph identity, old-save fallback, catalog, trophy tab');
