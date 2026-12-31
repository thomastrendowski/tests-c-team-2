/* Optional startup spotlight. Remove this script tag for the original loader. */
(()=>{
 const loader=document.getElementById('v165BootLoading'),progress=loader?.querySelector('.v165LoadCard');if(!progress)return;
 const style=document.createElement('style');
 style.textContent=`
 #ct1549Spot{position:absolute;inset:auto 0 0;z-index:4;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr) minmax(0,1fr);align-items:center;gap:clamp(8px,1.5vw,26px);padding:clamp(12px,1.5vw,24px) clamp(12px,2vw,34px);box-sizing:border-box;background:linear-gradient(180deg,rgba(5,13,28,.83),rgba(5,10,23,.96));border-top:2px solid #ffffff44;box-shadow:0 -6px 28px #0006;backdrop-filter:blur(7px);color:#fff}
 #v165BootLoading #ct1549Spot .v165LoadCard{width:100%!important;max-width:none!important;min-width:0!important;padding:5px 0!important;margin:0!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;backdrop-filter:none!important;box-sizing:border-box}
 #v165BootLoading #ct1549Spot .v165LoadSub{font-size:clamp(16px,2vw,27px)!important;margin-bottom:12px!important}
 #v165BootLoading #ct1549Spot .v165LoadHint{display:none!important}
 #ct1549Spot .spotlight{display:flex;align-items:center;gap:12px;min-width:0}
 #ct1549Spot .spotlight.right{flex-direction:row-reverse}
 #ct1549Spot .spotlight img{width:clamp(52px,7vw,122px);height:clamp(68px,9vw,146px);object-fit:contain;filter:drop-shadow(0 3px 6px #000) drop-shadow(0 0 8px #ffffff55);flex:none}
 #ct1549Spot .speech{position:relative;flex:1;min-width:0;background:#fff4d7;border:2px solid #e9c560;border-radius:14px;padding:10px 12px;color:#122039;text-align:left;font:700 clamp(10px,1vw,15px)/1.25 system-ui;overflow-wrap:anywhere}
 #ct1549Spot .speech:before{content:"";position:absolute;top:45%;left:-10px;border-top:8px solid transparent;border-bottom:8px solid transparent;border-right:10px solid #e9c560}
 #ct1549Spot .right .speech:before{left:auto;right:-10px;border-right:0;border-left:10px solid #e9c560}
 #ct1549Spot .right img{transform:scaleX(-1)}
 #ct1549Spot strong{display:block;font-size:clamp(12px,1.2vw,19px);margin-bottom:4px;line-height:1.1}
 #ct1549Spot small{display:block;font:850 clamp(8px,.75vw,11px)/1.15 system-ui;text-transform:uppercase;color:#685323;margin-top:6px}
 @media(max-width:700px){#ct1549Spot{grid-template-columns:1fr 1fr;gap:10px;padding:9px}#ct1549Spot .v165LoadCard{grid-row:1;grid-column:1/-1}#ct1549Spot .spotlight{grid-row:2;gap:6px}#ct1549Spot .speech{padding:6px}#ct1549Spot .spotlight img{width:42px;height:55px}}
 `;
 document.head.append(style);
 const strip=document.createElement('div');strip.id='ct1549Spot';
 function make(side){const el=document.createElement('div');el.className='spotlight '+side;el.setAttribute('aria-hidden','true');const img=document.createElement('img');img.alt='';img.style.visibility='hidden';const speech=document.createElement('div');speech.className='speech';const title=document.createElement('strong'),quote=document.createElement('span'),kind=document.createElement('small');speech.append(title,quote,kind);el.append(img,speech);img.onerror=()=>{img.removeAttribute('src');};return {el,img,title,quote,kind};}
 const left=make('left'),right=make('right');strip.append(left.el,progress,right.el);loader.append(strip);
 let pool=[["Randy Marsh","Playable Character","assets/v913/randy-0.webp","This is character development."],["Cookie Monster (Astronaut)", "Wardrobe Malfunction", "assets/v1545/astro-idle-0.webp", "Houston, me ate the emergency rations. Also the backup rations."], ["Skeletor (Vacation)", "Wardrobe Malfunction", "assets/v1545/vacation-idle-0.webp", "He-Man can wait. My evil plans are out of office."], ["Dr. Robotnik (Bad Cosplay)", "Wardrobe Malfunction", "assets/v1545/cosplay-idle-0.webp", "The Bat-Signal was too expensive, so I bought a night-light."], ["Lara Croft (Bath Time)", "Wardrobe Malfunction", "assets/v1545/bath-idle-0.webp", "I raid tombs all week. This rubber duck has more vacation days than I do."], ["T-101 (Endoskeleton)", "Wardrobe Malfunction", "assets/v1545/endo-idle-0.webp", "I asked for a software update. They removed my skin."], ["The Coon", "Wardrobe Malfunction", "assets/v1526/coon-walk-0.webp", "I put the 'me' in team. The spelling committee has been fired."], ["Samus (Low Gravity)", "Wardrobe Malfunction", "assets/v1537/samus-idle-0.webp", "Gravity and I have agreed to see other people."], ["Link (Fire Tunic)", "Wardrobe Malfunction", "assets/v1548/link-idle-0.webp", "Finally, a tunic that passes the fire inspection."], ["Maggie (Raygun)", "Wardrobe Malfunction", "assets/v1537/maggie-idle-0.webp", "The pacifier is a safety device. The raygun is not."], ["Butters (Pirate)", "Wardrobe Malfunction", "assets/v1421/butters-idle.webp", "Aw, hamburgers. I put the treasure map in my homework folder."], ["Grimace", "Playable Character", "assets/v1545/grimace-idle-0.webp", "Everyone asks about the shake. Nobody asks why the fries have backup."], ["Butters", "Playable Character", "assets/v1320/butters-idle.webp", "Oh hamburgers. I think I just became the problem."], ["Share Bear", "Playable Character", "assets/v1320/share-idle.webp", "Sharing is caring. This heart has a generous blast radius."], ["Stay Puft", "Playable Character", "assets/v1320/puft-idle.webp", "I am soft, fluffy, and a municipal disaster."], ["Darth Vader", "Playable Character", "assets/v1154/vader-idle-0.webp", "Your lack of jumping is disturbing."]];let last=new Set(),seen=[];
 function unique(rows){return [...new Map(rows.filter(x=>x?.[0]&&x[2]&&x[3]).map(x=>[x[0],x])).values()];}
 function refill(){seen=unique(pool);for(let i=seen.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[seen[i],seen[j]]=[seen[j],seen[i]];}}
 function choose(exclude){if(!seen.length)refill();let i=seen.findIndex(x=>!exclude.has(x[0])&&!last.has(x[0]));if(i<0){refill();i=seen.findIndex(x=>!exclude.has(x[0])&&!last.has(x[0]));}if(i<0)i=seen.findIndex(x=>!exclude.has(x[0]));return i<0?null:seen.splice(i,1)[0];}
 const holdMs=5000;
 let frameId=0, shownAt=null, pending=null, finished=false;
 function prepare(item){
  if(!item)return {item,ready:true};
  let raw;
  try{raw=typeof item[2]==='function'?item[2]():item[2];}catch{raw=[];}
  const sources=[...new Set((Array.isArray(raw)?raw:[raw]).filter(Boolean))];
  const card={item,ready:false};
  const image=new Image();
  function load(index){
   if(index>=sources.length){card.ready=true;return;}
   image.onerror=()=>load(index+1);
   image.onload=()=>{
    if(image.naturalWidth<2||image.naturalHeight<2){load(index+1);return;}
    card.image=image;
    card.ready=true;
   };
   image.src=sources[index];
  }
  load(0);
  return card;
 }
 function show(slot,card){
  const item=card.item;
  slot.el.style.visibility=item?'visible':'hidden';
  if(!item)return;
  slot.title.textContent=item[0];
  slot.kind.textContent=item[1];
  slot.quote.textContent='“'+String(item[3]).replace(/^[“"]|[”"]$/g,'')+'”';
  const image=card.image||document.createElement('img');
  image.alt='';
  image.style.visibility=card.image?'visible':'hidden';
  slot.img.replaceWith(image);
  slot.img=image;
 }
 function preparePair(){
  const a=choose(new Set()),b=choose(new Set(a?[a[0]]:[]));
  last=new Set([a?.[0],b?.[0]]);
  return [prepare(a),prepare(b)];
 }
 function tick(now){
  if(finished||!loader.isConnected||loader.classList.contains('v165Done'))return;
  if(pending.every(card=>card.ready)&&(shownAt===null||now-shownAt>=holdMs)){
   show(left,pending[0]);show(right,pending[1]);
   shownAt=now;
   pending=preparePair();
  }
  frameId=requestAnimationFrame(tick);
 }
 function finish(){finished=true;cancelAnimationFrame(frameId);pending=null;}
 left.el.style.visibility=right.el.style.visibility='hidden';
 pending=preparePair();
 frameId=requestAnimationFrame(tick);
 window.__CT1549_SPOTLIGHT__={
  setPool(next){if(next?.length&&!finished){pool=next;seen=[];pending=preparePair();}},
  finish,
  stop(){finish();loader.append(progress);strip.remove();style.remove();}
 };
})();
