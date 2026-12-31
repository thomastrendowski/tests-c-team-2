/* Standard browser gamepads: Bluetooth and USB share the same game input path. */
(()=>{'use strict';const defaults=[{left:'arrowleft',right:'arrowright',up:'arrowup',down:'arrowdown',jump:'p',attack:'o',extra:'[',swap:'i'},{left:'a',right:'d',up:'w',down:'s',jump:'c',attack:'v',extra:'x',swap:'b'}],held=new Set(),physical=new Set(),previous=new Map();let scene='',lastDirection='',nextRepeat=0,connected=0,pausePanel=null,dossierMenu=false,padFocus=null;
const state=()=>window.__CT758__?.STATE||window.__CT553__?.STATE||window.__CT733__?.STATE;
function emit(key,down){const names={arrowleft:'ArrowLeft',arrowright:'ArrowRight',arrowup:'ArrowUp',arrowdown:'ArrowDown',enter:'Enter',escape:'Escape'},e=new KeyboardEvent(down?'keydown':'keyup',{key:names[key]||key,code:key==='['?'BracketLeft':key==='enter'?'Enter':key==='escape'?'Escape':names[key]||'Key'+key.toUpperCase(),bubbles:true,cancelable:true});Object.defineProperty(e,'_ct734Mapped',{value:true});Object.defineProperty(e,'_ct758Pad',{value:true});window.dispatchEvent(e);}
function keyboardOwns(key){const b=window.__CT734_CONTROLS__?.bindings;for(const v of physical){if(v===key)return true;if(b)for(let i=0;i<2;i++)for(const[a,k]of Object.entries(b[i])){const alias=a==='power'?'attack':a==='special'?'extra':a;if(v===k&&defaults[i][alias]===key)return true;}}return false;}
const contextHeld=new Set();
function apply(wanted){
 const s=state();
 for(const k of held)if(!wanted.has(k)){
  if(!contextHeld.delete(k)&&!keyboardOwns(k)){emit(k,false);if(s?.keys)s.keys[k]=false;}
  held.delete(k);
 }
 for(const k of wanted){
  if(!held.has(k)){
   if(['o','v'].includes(k)&&window.__CT632__?.zoidbergAction(k==='v'?2:1))contextHeld.add(k);
   else emit(k,true);
   held.add(k);
  }else if(!contextHeld.has(k)&&s?.keys&&!s.keys[k])s.keys[k]=true;
 }
}
function clearFocus(){
 padFocus?.classList.remove('ct760PadFocus');
 padFocus=null;
}
function focusControl(control){
 clearFocus();
 padFocus=control;
 control.classList.add('ct760PadFocus');
 if(!control.matches(':disabled'))control.focus({preventScroll:true});
 control.scrollIntoView({block:'nearest',inline:'nearest'});
}
function release(){apply(new Set());previous.clear();lastDirection='';clearFocus();}
window.addEventListener('pointerdown',clearFocus,true);
window.addEventListener('focusin',event=>{if(padFocus&&event.target!==padFocus)clearFocus();},true);
window.addEventListener('keydown',e=>{if(!e._ct758Pad)physical.add(e.key.toLowerCase());},true);window.addEventListener('keyup',e=>{if(!e._ct758Pad)physical.delete(e.key.toLowerCase());},true);window.addEventListener('blur',()=>{physical.clear();release();});window.addEventListener('gamepaddisconnected',release);
function pause(){const s=state();if(!s||s.screen!=='play'||s.questionOpen)return;if(pausePanel){pausePanel.remove();pausePanel=null;s.paused=false;release();return;}s.paused=true;release();pausePanel=document.createElement('section');pausePanel.id='ct758PadPause';pausePanel.setAttribute('role','dialog');pausePanel.style.cssText='position:fixed;inset:0;background:#071323dd;z-index:2147483000;display:grid;place-items:center;color:white;font:800 22px system-ui';pausePanel.innerHTML='<div style="text-align:center;max-width:430px;padding:24px"><p>PAUSED</p><div style="display:grid;gap:14px"><button data-resume style="font:800 20px system-ui;padding:15px 30px">Return to Game</button><button data-exit style="font:800 20px system-ui;padding:15px 30px">Exit Board</button></div><p style="font:14px/1.5 system-ui;color:#c2d9e9">Exit returns to the main menu without completing this board.</p></div>';pausePanel.querySelector('[data-resume]').onclick=pause;pausePanel.querySelector('[data-exit]').onclick=exitBoard;document.body.append(pausePanel);pausePanel.querySelector('[data-resume]').focus();}
function exitBoard(){if(!pausePanel)return;pausePanel.remove();pausePanel=null;release();const survival=window.__CT936_SURVIVAL__;if(survival?.run())survival.home();else window.__CT758__?.exitBoard();scene='';focusHome();}
window.addEventListener('keydown',e=>{if(pausePanel&&e.key==='Escape'){e.preventDefault();pause();}},true);
function survivalMenu(){
 const picker=document.getElementById('ct586Secret');
 if(picker?.hasAttribute('data-survival')&&picker.getClientRects().length)return picker;
 return ['survivalResult','survivalStats'].includes(state()?.screen)?document.getElementById('ct936Results'):null;
}
function homeRoot(){
 const overlay=document.getElementById('introOverlay');
 return overlay?.getClientRects().length?overlay.querySelector('[data-ct880]'):null;
}
function focusHome(){
 const root=homeRoot();
 if(!root)return;
 lastDirection='';nextRepeat=0;
 const button=root.querySelector('.ct880ModesRow button:not([hidden]):not(:disabled)');
 if(button?.getClientRects().length)focusControl(button);
}
function videoMenu(){
 const overlay=document.getElementById('ct553Video');
 return overlay?.getClientRects().length?overlay:null;
}
function menuRoot(){const presets=document.getElementById('ctTrophyPresets');if(presets?.open)return presets;if(pausePanel)return pausePanel;const video=videoMenu();if(video)return video;
const dossier=document.getElementById('v461Dossier');
if(dossier?.getClientRects().length)return dossier;
const controls=window.__CT734_CONTROLS__?.dialog;
if(controls?.getClientRects?.().length)return controls;
const upgrade=window.__CT720__?.dialog;
if(upgrade?.getClientRects().length)return upgrade;
const startupId=({pick6:'ct553Pick6',pickMorph3:'ct572PickMorph'})[state()?.screen];
const startup=startupId&&document.getElementById(startupId);
if(startup?.getClientRects().length)return startup;const survival=survivalMenu();if(survival)return survival;const picker=document.getElementById('ct586Secret');if(picker?.getClientRects().length)return picker;const home=homeRoot();if(home&&!state()?.questionOpen&&['intro','loading'].includes(state()?.screen))return home;return [...document.querySelectorAll('[role=dialog],.ct553Overlay,div[id],section[id]')].filter(e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return r.width>250&&r.height>80&&c.display!=='none'&&c.visibility!=='hidden'&&e.querySelector('button')&&(c.position==='fixed'||c.position==='absolute'||e.classList.contains('ct553Overlay'));}).map((e,i)=>({e,i,z:Number(getComputedStyle(e).zIndex)||0})).sort((a,b)=>b.z-a.z||b.i-a.i)[0]?.e||null;}
function visibleButtons(root=menuRoot()){return root?[...root.querySelectorAll('button,input[type=button],input[type=submit],[role=button],select')].filter(e=>!e.hidden&&!e.matches('#ct572Reset,[data-pointer-only]')&&e.getClientRects().length&&getComputedStyle(e).visibility==='visible'):[];}
function homeNeighbor(root,buttons,current,key){
 const selectors=['.ct880Pager','.ct880SelectedRow','.ct880ModesRow','.ct880ExtrasRow','.ct880SettingsRow'];
 const rows=selectors.map(selector=>buttons.filter(button=>root.querySelector(selector)?.contains(button))).filter(row=>row.length);
 const rowIndex=rows.findIndex(row=>row.includes(current));
 if(rowIndex<0)return null;
 const row=rows[rowIndex],column=row.indexOf(current);
 if(key==='arrowleft'||key==='arrowright')return row[column+(key==='arrowleft'?-1:1)]||current;
 const adjacent=rows[rowIndex+(key==='arrowup'?-1:1)];
 if(!adjacent)return current;
 const center=button=>{const r=button.getBoundingClientRect();return r.x+r.width/2;};
 return adjacent.reduce((best,button)=>Math.abs(center(button)-center(current))<Math.abs(center(best)-center(current))?button:best);
}
function ui(key){
 const root=menuRoot(),inVideo=root?.id==='ct553Video',survival=survivalMenu(),atHome=!!root&&root===homeRoot();
 if(!inVideo&&!survival&&!pausePanel&&!root?.matches('#ct720Upgrade,#v461Dossier,#ctTrophyPresets')){
  if(window.__CT_LEVEL_SELECT_PAD__?.(key))return;
  if(state()?.screen==='select'&&(!root||!root.matches('[role=dialog],.ct553Overlay'))){
   if(!window.__CT847__?.menuAction(key)){emit(key,true);emit(key,false);}
   return;
  }
 }
 const buttons=visibleButtons(root);
 const focused=buttons.find(button=>button===document.activeElement);
 const current=buttons.includes(padFocus)?padFocus:focused||survival?.querySelector('#ct586Grid button')||buttons.find(button=>!button.disabled)||buttons[0];
 if(key==='escape'){
   if(pausePanel){pause();return;}
   if(inVideo){root.querySelector('[data-controller-back]')?.click();return;}
   if(survival?.id==='ct586Secret'){
     if(document.activeElement===survival.querySelector('#ct586Play')){
       (survival.querySelector('#ct586Grid [aria-pressed="true"]')||survival.querySelector('#ct586Grid button'))?.focus();
     }else survival.querySelector('#ct586Close')?.click();
     return;
   }
   const back=buttons.filter(button=>!button.disabled).find(button=>button.matches('[data-controller-back],#v461Close')||
     /^(?:[✕✖×◀←‹]\s*)?(?:back|close|cancel|main menu|back to menu)(?:\s*[✕✖×◀←‹])?$/i.test(button.textContent.trim()));
   if(back){back.click();return;}
   if(window.__CT734_CONTROLS__?.dialog&&root?.contains(window.__CT734_CONTROLS__.dialog)){
     window.__CT734_CONTROLS__.close(false);return;
   }
 }
 if(!current&&!survival&&!atHome&&!inVideo&&window.__CT847__?.menuAction(key))return;
 if((!focused||key.startsWith('arrow'))&&state()?.screen==='levelSelect'&&!inVideo){
   emit(key,true);emit(key,false);return;
 }
 if(!current){emit(key,true);emit(key,false);return;}
 if(key==='enter'){
   const stage=survival?.dataset.survivalStage;
   const proceed=survival?.querySelector('#ct586Play');
   focusControl(current);
   if(current.matches(':disabled,[aria-disabled="true"]'))return;
   if(current.tagName==='SELECT'){
     const option=current.selectedOptions[0];
     if(option&&!option.disabled)current.dispatchEvent(new Event('change',{bubbles:true}));
     return;
   }
   current.click();
   if((stage==='characters'||stage==='morph')&&current.dataset.survivalChoice&&proceed&&!proceed.disabled){
     proceed.focus({preventScroll:true});
   }
   return;
 }
 if(!key.startsWith('arrow')){emit(key,true);emit(key,false);return;}
 if(current.tagName==='SELECT'&&['arrowleft','arrowright'].includes(key)){current.selectedIndex=Math.max(0,Math.min(current.options.length-1,current.selectedIndex+(key==='arrowleft'?-1:1)));focusControl(current);if(root?.id!=='v461Dossier'&&!current.selectedOptions[0]?.disabled)current.dispatchEvent(new Event('change',{bubbles:true}));return;}const cards=survival?.querySelector('#ct586Grid');
 const candidates=cards?.contains(current)?buttons.filter(button=>cards.contains(button)):buttons;
 const a=current.getBoundingClientRect(),ax=a.x+a.width/2,ay=a.y+a.height/2,dir=key==='arrowleft'?[-1,0]:key==='arrowright'?[1,0]:key==='arrowup'?[0,-1]:[0,1],next=candidates.filter(e=>e!==current).map(e=>{const b=e.getBoundingClientRect(),x=b.x+b.width/2-ax,y=b.y+b.height/2-ay,forward=x*dir[0]+y*dir[1],side=Math.abs(x*dir[1]-y*dir[0]);return{e,forward,score:forward+side*3};}).filter(q=>q.forward>5).sort((a,b)=>a.score-b.score)[0],target=(atHome&&homeNeighbor(root,buttons,current,key))||next?.e||current;focusControl(target);}
const confirmButtons=[0,1,9],backButtons=[2,3,8];
function tapped(buttons,pressed,old){return buttons.some(index=>pressed[index]&&!old[index]);}
function menuPress(pressed,old){
 if(tapped(confirmButtons,pressed,old)){
  ui('enter');
 }
 else if(tapped(backButtons,pressed,old))ui('escape');
}
function poll(devices,now=performance.now()){const s=state()||{screen:'loading',paused:true};let pads=devices;try{pads=pads||navigator.getGamepads?.()||[];}catch{release();return;}pads=Array.from(pads).filter(p=>p?.connected!==false&&p).sort((a,b)=>a.index-b.index).slice(0,2);connected=pads.length;
const unlock=['ct1342TrophyContinue','ct847UnlockContinue','unlockCharacterContinue']
 .map(id=>document.getElementById(id)).find(button=>button?.getClientRects().length&&getComputedStyle(button).visibility==='visible');
if(unlock){
 apply(new Set());
 let confirm=false;
 for(const [i,pad] of pads.entries()){
  const pressed=(pad.buttons||[]).map(b=>typeof b==='number'?b>.5:!!b?.pressed||b?.value>.5);
  if(i===0&&tapped(confirmButtons,pressed,previous.get(pad.index)||[]))confirm=true;
  previous.set(pad.index,pressed);
 }
 if(confirm&&!unlock.disabled)unlock.click();
 return;
}
const newScene=s.screen+':'+!!s.paused+':'+!!s.questionOpen;if(newScene!==scene){apply(new Set());scene=newScene;lastDirection='';clearFocus();}if(!pads.length){release();return;}const dossier=document.getElementById('v461Dossier'),dossierActive=!!(dossier&&dossier.style.display!=='none'&&dossier.getClientRects().length);if(!dossierActive)dossierMenu=false;let practicing=dossierActive&&!dossierMenu;const wanted=new Set(),root=dossierActive?dossier:menuRoot(),playing=s.screen==='play'&&!s.paused&&!s.questionOpen&&!survivalMenu()&&!dossierActive;if(!pads.length){release();return;}
for(let i=0;i<pads.length;i++){const p=pads[i],pressed=(p.buttons||[]).map(b=>typeof b==='number'?b>.5:!!b?.pressed||b?.value>.5),old=previous.get(p.index)||[],axis=p.axes||[],x=Math.abs(axis[0]||0)>.25?axis[0]:0,y=Math.abs(axis[1]||0)>.25?axis[1]:0,left=pressed[14]||x<-.35,right=pressed[15]||x>.35,up=pressed[12]||y<-.35,down=pressed[13]||y>.35;
if(dossierActive&&!survivalMenu()&&i===0){
 const click=id=>document.getElementById(id)?.click();
 if(pressed[6]&&!old[6]){apply(new Set());click('v461Prev');}
 if(pressed[7]&&!old[7]){apply(new Set());click('v461Next');}
 if((pressed[4]&&!old[4])||(pressed[5]&&!old[5])){apply(new Set());const tabs=['v461TabPlayable','v461TabMorph','v461TabSupporting'],index=tabs.findIndex(id=>document.getElementById(id)?.classList.contains('active'));click(tabs[(Math.max(0,index)+(pressed[4]?2:1))%3]);}
 const openingDossierMenu=!dossierMenu&&pressed[9]&&!old[9];
 if(openingDossierMenu){dossierMenu=true;apply(new Set());document.getElementById('v461Select')?.focus();}
 if(dossierMenu&&pressed[11]&&!old[11]){dossierMenu=false;previous.set(p.index,pressed);continue;}
 practicing=!dossierMenu;
 if(practicing&&pressed[8]&&!old[8]){apply(new Set());click('v461Close');dossierMenu=false;practicing=false;}
 else if(practicing){const map=defaults[0];for(const[a,on]of Object.entries({left,right,up,down,jump:pressed[0],attack:pressed[1],extra:pressed[3]}))if(on)wanted.add(map[a]);if(pressed[10]&&!old[10])click('v461Reset');if(pressed[11]&&!old[11])window.__CT772__?.switch(1);}
 else {const d=left?'arrowleft':right?'arrowright':up?'arrowup':down?'arrowdown':'';if(d&&(d!==lastDirection||now>=nextRepeat)){ui(d);nextRepeat=now+180;}lastDirection=d;if(!openingDossierMenu)menuPress(pressed,old);}
 const hint=dossier.querySelector('.v461Hint');if(hint)hint.textContent='LT / RT: previous / next character. LB / RB: dossier section. Start: '+(dossierMenu?'select. R3: return to practice':'focus menu')+'. Stick / D-pad: '+(dossierMenu?'menu navigation':'move')+'. A: jump. B: attack. Y: special. View: close. L3: reset target.';
 previous.set(p.index,pressed);continue;
}
if(i===0&&playing&&pressed[9]&&!old[9]){
 pause();previous.set(p.index,pressed);wanted.clear();continue;
}
if(playing&&!pausePanel&&(i===0||s.playerCount===2)){
  const map=defaults[i],duoButton=window.__CT772__?.controllerButton(i)??11;if(pressed[duoButton]&&!old[duoButton])window.__CT772__?.switch(i+1);
  // LB/LT cycle backward, RB/RT cycle forward. X is a forward-swap shortcut.
  if((pressed[4]&&!old[4])||(pressed[6]&&!old[6]))window.__CT763_SWAP__?.back(i+1);
  for(const[a,on]of Object.entries({left,right,up,down,jump:pressed[0],attack:pressed[1],extra:pressed[3],swap:pressed[2]||pressed[5]||pressed[7]}))if(on)wanted.add(map[a]);
}
else if(i===0&&(s.screen==='levelSelect'||root||!window.__CT720__?.dialog||document.getElementById('ct847Unlock'))){
  const direction=left?'arrowleft':right?'arrowright':up?'arrowup':down?'arrowdown':'';
  if(direction&&(direction!==lastDirection||now>=nextRepeat)){
    ui(direction);
    nextRepeat=now+(direction!==lastDirection?340:130);
  }else if(!direction&&s.screen==='levelSelect'){
    if(tapped([5,7],pressed,old))ui('arrowright');
    else if(tapped([4,6],pressed,old))ui('arrowleft');
  }
  lastDirection=direction;
  menuPress(pressed,old);
}
previous.set(p.index,pressed);}
if((!playing&&!practicing)||pausePanel)wanted.clear();apply(wanted);}
window.addEventListener('keydown',event=>{
 if(event._ct758Pad||!survivalMenu()?.dataset.survivalStage||!/^Arrow(Left|Right|Up|Down)$/.test(event.key))return;
 if(event.target?.matches?.('input,textarea,[contenteditable]'))return;
 event.preventDefault();event.stopImmediatePropagation();ui(event.key.toLowerCase());
},true);
function frame(t){
 try{poll(undefined,t);}catch(error){release();if(frame.lastError!==String(error)){frame.lastError=String(error);console.warn('C-Team controller poll:',error);}}
 finally{requestAnimationFrame(frame);}
}requestAnimationFrame(frame);
window.__CT758_PAD__={poll,release,pause,exitBoard,focusHome,menuRoot,visibleButtons,ui,mapping:defaults,get dossierMenu(){return dossierMenu;},get connected(){return connected;},get held(){return [...held];}};
const css=document.createElement('style');css.textContent='.ct760PadFocus{outline:4px solid #ffe465!important;outline-offset:1px;box-shadow:inset 0 0 0 2px #ffe465!important}button:focus-visible{outline:4px solid #ffe465!important;outline-offset:2px}';document.head.append(css);new MutationObserver(()=>{const d=window.__CT734_CONTROLS__?.dialog;if(!d||d.querySelector('[data-pad758]'))return;const p=document.createElement('p');p.dataset.pad758='true';p.textContent='Controller: stick / D-pad move · Menus: Cross / A, Circle / B, or Start selects. Square / X, Triangle / Y, or Select goes back. In play: bottom jumps, right attacks, top uses Extra Power, left cycles characters, and Start pauses. Pair through Bluetooth settings, click the game once, then press a controller button.';p.style.cssText='padding:10px;border:1px solid #67a6cc;background:#102c46;color:#d8f3ff;font:700 13px/1.5 system-ui';d.querySelector('footer')?.before(p);}).observe(document.body||document.documentElement,{childList:true,subtree:true});
})();
