// Portraits remain independent from game frames; missing/empty portraits use native idles.
(()=>{'use strict';const A=window.__V530_QA__,old=A.portrait.bind(A),cache=new Map(),requests=new Map(),events=[];
function load(src){if(!src)return Promise.resolve(null);if(!cache.has(src))cache.set(src,new Promise(resolve=>{const im=new Image();im.onload=()=>{try{const c=document.createElement('canvas'),g=c.getContext('2d');c.width=c.height=32;g.drawImage(im,0,0,32,32);const d=g.getImageData(0,0,32,32).data;let count=0;for(let i=3;i<d.length;i+=4)if(d[i]>16)count++;resolve(count?im:null);}catch{resolve(im);}};im.onerror=()=>resolve(null);im.src=window.__CT_LOCAL_RESOLVE__?.(src)||src;}));return cache.get(src);}
// Remove a flat, edge-connected matte without changing native transparent sprites.
function transparent(im){
 const c=document.createElement('canvas');
 const scale=Math.min(1,512/Math.max(im.naturalWidth,im.naturalHeight));
 const w=c.width=Math.max(1,Math.round(im.naturalWidth*scale));
 const h=c.height=Math.max(1,Math.round(im.naturalHeight*scale));
 const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0,w,h);
 const data=g.getImageData(0,0,w,h),d=data.data,n=w*h;
 const corners=[0,w-1,n-w,n-1];
 const native=corners.filter(k=>d[k*4+3]<24).length>=3;
 if(!native){
  const near=(a,b,diff)=>Math.max(Math.abs(d[a*4]-d[b*4]),Math.abs(d[a*4+1]-d[b*4+1]),Math.abs(d[a*4+2]-d[b*4+2]))<=diff;
  const matte=corners.find(k=>d[k*4+3]>230&&corners.filter(p=>d[p*4+3]>230&&near(k,p,12)).length>=3);
  if(matte===undefined)return null;
  const c0=[d[matte*4],d[matte*4+1],d[matte*4+2]];
  const seen=new Uint8Array(n),q=new Int32Array(n);let tail=0,head=0;
  function visit(k){
   if(seen[k])return;
   seen[k]=1;
   const i=k*4;
   if(d[i+3]<24||Math.max(...c0.map((v,j)=>Math.abs(d[i+j]-v)))<=21)q[tail++]=k;
  }
  for(let x=0;x<w;x++){visit(x);visit(n-w+x);}
  for(let y=0;y<h;y++){visit(y*w);visit(y*w+w-1);}
  while(head<tail){
   const k=q[head++],x=k%w;d[k*4+3]=0;
   if(x)visit(k-1);if(x<w-1)visit(k+1);if(k>=w)visit(k-w);if(k<n-w)visit(k+w);
  }
  if(tail<n*.025||tail>n*.985)return null;
  g.putImageData(data,0,0);
 }
 let l=w,t=h,r=-1,b=-1;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>24){
  l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y);
 }
 if(r<l)return null;
 const crop=document.createElement('canvas');
 crop.width=r-l+5;crop.height=b-t+5;
 crop.getContext('2d').drawImage(c,l,t,r-l+1,b-t+1,2,2,r-l+1,b-t+1);
 return crop.toDataURL('image/webp',.96);
}
const updatedPortraits={Ganon:'assets/v1313/ganon-cast-1.webp',Minion:'assets/v1304/minion/throw-1.webp','Ralph Wiggum':'assets/v1298/ralph-paste-3.webp','Mulan & Mushu':'assets/v1248/mulan-mushu.webp','Clayface':'assets/v1248/clayface.webp','Donkey + Dragon':'assets/v1248/donkey-dragon.webp','Groundskeeper Willie':'assets/v1257/willie-portrait.webp','Granny':'assets/v1257/granny-portrait.webp'};
function resolve(name){
 if(!requests.has(name))requests.set(name,(async()=>{
  if(Object.hasOwn(updatedPortraits,name)){
   const im=await load(updatedPortraits[name]);
   if(im)return {src:im.src,im};
  }
  const fixed=/sebastian/i.test(name)?'assets/v1302/sebastian/idle-0.webp':null;
  const portrait=fixed||await old(name).catch(()=>null);
  const alternates=window.__CT821_PORTRAIT_SOURCE__?.(name)||[];
  const native=window.__CT832__?.idleSource(name);
  for(const src of new Set([portrait,...alternates,native].filter(Boolean))){
   const im=await load(src);if(!im)continue;
   try{
    const cleaned=transparent(im);
    if(cleaned?.startsWith('data:image/webp'))return {src:cleaned,im:await load(cleaned)};
   }catch{}
  }
  // Failed matting still shows the character, rather than replacing it with an empty card.
  const im=await load(portrait)||await load(native);
  return {src:im?.src,im};
 })());
 return requests.get(name);
}
function get(name){return resolve(name).then(r=>r.src);}
function apply(name,im){if(!im)return;im.alt=name;im.dataset.ct832Portrait=name;im.style.objectFit='contain';im.style.background='transparent';resolve(name).then(r=>{if(r.src&&im.dataset.ct832Portrait===name)im.src=r.src;});}
function paint(c,name){if(!c||c.id==='game')return false;c.dataset.ct832Portrait=name;c.style.background='#000';const g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);resolve(name).then(({im})=>{if(!im||c.dataset.ct832Portrait!==name)return;const z=Math.min(c.width/im.naturalWidth,c.height/im.naturalHeight);g.clearRect(0,0,c.width,c.height);g.save();g.globalAlpha=1;g.filter='none';g.drawImage(im,(c.width-im.naturalWidth*z)/2,(c.height-im.naturalHeight*z)/2,im.naturalWidth*z,im.naturalHeight*z);g.restore();});return true;}
const teamImages=new Map();
function region(name,x,y,w,h,g){
 if(!name||w<=0||h<=0)return false;
 if(!teamImages.has(name)){
  teamImages.set(name,null);
  resolve(name).then(({im})=>teamImages.set(name,im||null)).catch(()=>{});
 }
 g.save();
 g.fillStyle='#000';
 g.fillRect(x,y,w,h);
 const im=teamImages.get(name);
 if(im?.naturalWidth){
  const scale=Math.min(Math.max(1,w-4)/im.naturalWidth,Math.max(1,h-4)/im.naturalHeight);
  const width=im.naturalWidth*scale,height=im.naturalHeight*scale;
  g.drawImage(im,x+(w-width)/2,y+(h-height)/2,width,height);
 }
 g.restore();
 return true;
}
const css=document.createElement('style');
css.textContent='#v461Dossier .v461Art,#v461Dossier #v461Portrait,.ct553Card canvas,#ct586Grid canvas{background:#000!important;background-image:none!important}';
document.head.append(css);
A.portrait=get;A.applyPortrait=apply;A.drawPortrait=paint;window.__CT821_PORTRAITS__={get,apply,paint};window.__CT832_PORTRAITS__={get,resolve,region,events,requests};
})();
