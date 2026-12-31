/* Keyboard binding router. Loaded before legacy keyboard listeners. */
(()=>{'use strict';if(window.__CT734_CONTROLS__)return;
const defaults=[{left:'arrowleft',right:'arrowright',up:'arrowup',down:'arrowdown',jump:'p',power:'o',special:'[',swap:'i',swapBack:'u',duo:'j'},{left:'a',right:'d',up:'w',down:'s',jump:'c',power:'v',special:'x',swap:'b',swapBack:'z',duo:'n'}],actions={left:'Move left',right:'Move right',up:'Move up',down:'Move down',jump:'Jump',power:'Power',special:'Special / Extra Power',swap:'Swap',swapBack:'Previous character',duo:'Duo character switch'},copy=x=>JSON.parse(JSON.stringify(x)),storage='cteam_controls_v734';
let bindings=copy(defaults),draft=null,waiting=null,dialog=null,priorPaused=false;const held=new Map(),S=()=>window.__CT733__?.STATE;
const normalize=k=>String(k||'').toLowerCase(),label=k=>({arrowleft:'←',arrowright:'→',arrowup:'↑',arrowdown:'↓',' ':'Space',escape:'Esc'}[k]||k.toUpperCase());
function valid(b){if(!Array.isArray(b)||b.length!==2)return false;const keys=[];for(const p of b)for(const a of Object.keys(actions)){if(typeof p[a]!=='string'||!p[a]||['escape','enter','tab'].includes(p[a]))return false;keys.push(p[a]);}return new Set(keys).size===keys.length;}
try{const b=JSON.parse(localStorage.getItem(storage));if(Array.isArray(b)&&b.length===2){const used=new Set(b.flatMap(p=>Object.values(p)));for(let i=0;i<2;i++)if(!b[i].swapBack){b[i].swapBack=[i?'z':'u','j','n','m','k'].find(k=>!used.has(k));used.add(b[i].swapBack);}for(let i=0;i<2;i++)if(!b[i].duo){const taken=new Set(b.flatMap(p=>Object.values(p)));b[i].duo=[i?'n':'j','k','m','h'].find(k=>!taken.has(k));}if(valid(b))bindings=b;}}catch{}
function canonical(p,a){return defaults[p][a];}
const legacy=new Set([...defaults.flatMap(p=>Object.values(p)),'f','z']);
function dispatch(type,key,original){const e=new KeyboardEvent(type,{key:key.startsWith('arrow')?'Arrow'+key.slice(5,6).toUpperCase()+key.slice(6):key,bubbles:true,cancelable:true,repeat:!!original?.repeat,ctrlKey:!!original?.ctrlKey,shiftKey:!!original?.shiftKey,altKey:!!original?.altKey});Object.defineProperty(e,'_ct734Mapped',{value:true});window.dispatchEvent(e);}
function release(){for(const keys of held.values())for(const k of keys)dispatch('keyup',k);held.clear();if(S())S().keys={};}
function capture(e){const key=normalize(e.key);if(e._ct734Mapped){if(key==='j'||key==='n'){if(S()?.screen==='play'){e.preventDefault();e.stopImmediatePropagation();if(e.type==='keydown'&&!e.repeat)window.__CT772__?.switch(key==='j'?1:2);}return;}if(key==='u'||key==='z'){e.preventDefault();e.stopImmediatePropagation();if(e.type==='keydown'&&!e.repeat)window.__CT764_SWAP__?.cycle(key==='u'?1:2,-1);}return;}if(e.isComposing)return;
 if(dialog){if(waiting&&e.type==='keydown'){e.preventDefault();e.stopImmediatePropagation();if(key==='escape'){waiting=null;render();return;}if(['enter','tab'].includes(key)){notice('Choose a key other than Enter, Tab, or Escape.');return;}const[p,a]=waiting,duplicate=draft.some((row,i)=>Object.entries(row).some(([name,k])=>k===key&&(i!==p||name!==a)));if(duplicate){notice(label(key)+' is already assigned. Choose another key.');return;}draft[p][a]=key;waiting=null;render();return;}e.stopImmediatePropagation();if(e.type==='keydown'&&!['tab','enter','escape'].includes(key))e.preventDefault();if(key==='escape'&&e.type==='keydown'){e.preventDefault();e.stopImmediatePropagation();close(false);}return;}
 const s=S();if(e.type==='keydown'&&!e.repeat&&(key==='enter'||key===' '&&s?.playerCount===2)&&s?.screen==='play'&&!s.questionOpen&&!window.__CT720__?.dialog&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!/INPUT|TEXTAREA|SELECT/.test(e.target?.tagName||'')){e.preventDefault();e.stopImmediatePropagation();release();window.__CT758_PAD__?.pause();return;}if(e.type==='keyup'&&held.has(key)){e.preventDefault();e.stopImmediatePropagation();for(const k of held.get(key))dispatch('keyup',k,e);held.delete(key);return;}
 if(!s||s.screen!=='play'||s.paused||s.questionOpen||e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test(e.target?.tagName||''))return;
 const mapped=[];for(let p=0;p<2;p++)for(const[a,k]of Object.entries(bindings[p]))if(k===key)mapped.push(canonical(p,a));
 if(!mapped.length&&key==='f'&&bindings[0].power==='o')mapped.push('o');
 if(mapped.length){e.preventDefault();e.stopImmediatePropagation();if(e.type==='keydown'){
  const previous=held.get(key);
  if(e.repeat&&previous?.length===0)return;
  const input=mapped.filter(k=>e.repeat||!['o','v'].includes(k)||
   !window.__CT632__?.zoidbergAction(k==='v'?2:1));
  held.set(key,input);
  for(const k of input)dispatch(e.type,k,e);
 }else for(const k of mapped)dispatch(e.type,k,e);}else if(legacy.has(key)){e.preventDefault();e.stopImmediatePropagation();}
}
window.addEventListener('keydown',capture,true);window.addEventListener('keyup',capture,true);window.addEventListener('blur',release);
function notice(text){const el=dialog?.querySelector('[role=status]');if(el)el.textContent=text;}
function render(){if(!dialog)return;const grid=dialog.querySelector('.ct734Bindings');grid.replaceChildren();for(let p=0;p<2;p++){const col=document.createElement('section'),h=document.createElement('h2');h.textContent='Player '+(p+1);col.append(h);for(const[a,name]of Object.entries(actions)){const row=document.createElement('div');row.className='ct734Binding';const span=document.createElement('span');span.textContent=name;const b=document.createElement('button');b.type='button';b.dataset.player=p;b.dataset.action=a;b.textContent=waiting?.[0]===p&&waiting?.[1]===a?'Press a key…':label(draft[p][a]);b.setAttribute('aria-label','Player '+(p+1)+' '+name+': '+label(draft[p][a]));b.onclick=()=>{waiting=[p,a];render();notice('Press the key you want for Player '+(p+1)+' '+name+'. Escape cancels.');dialog.querySelector('[data-player="'+p+'"][data-action="'+a+'"]').focus();};row.append(span,b);col.append(row);}grid.append(col);}notice(waiting?'Press a key. Escape cancels.':'Click a key to change it. Each key can have one action across both players.');}
function save(b){if(!valid(b))return false;try{localStorage.setItem(storage,JSON.stringify(b));}catch{return false;}bindings=copy(b);release();window.__CT734__?.ui();return true;}
function close(apply){if(apply&&!save(draft)){notice('Could not save controls. Check for duplicate keys and allow browser storage.');return false;}dialog?.remove();dialog=null;waiting=null;draft=null;release();if(S())S().paused=priorPaused;window.__CT734__?.ui();return true;}
function open(){
  if(dialog||!window.__CT736__?.isHome())return;
  release();draft=copy(bindings);waiting=null;priorPaused=!!S()?.paused;
  if(S())S().paused=true;
  dialog=document.createElement('section');dialog.id='ct734ControlsDialog';dialog.setAttribute('role','dialog');dialog.setAttribute('aria-modal','true');dialog.setAttribute('aria-labelledby','ct734ControlsTitle');
  dialog.innerHTML=`<div class="ct734ControlsPanel">
    <h1 id="ct734ControlsTitle">Change Controls</h1>
    <div class="ct763PageTabs" role="tablist" aria-label="Control layouts">
      <button type="button" role="tab" data-page="keyboard" aria-selected="true">1. Keyboard</button>
      <button type="button" role="tab" data-page="controller" aria-selected="false">2. Controller</button>
    </div>
    <section data-control-page="keyboard">
      <p>Choose your keyboard controls for each player. Enter = P1 Start/Pause; Space = P2 Start/Pause.</p>
      <div class="ct734Bindings"></div>
      <p role="status" aria-live="polite"></p>
      <footer><button data-reset>Reset defaults</button><button data-cancel>Cancel</button><button data-save>Save controls</button></footer>
    </section>
    <section data-control-page="controller" hidden>
      <p>Controller guide — the same button layout works for Player 1 and Player 2.</p>
      <div class="ct763ControllerArt" role="img" aria-label="Game controller with left and right shoulder buttons, direction pad, thumbstick, and A B X Y face buttons">
        <svg viewBox="-150 -92 1060 520" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs><linearGradient id="ct763Case" x2="0" y2="1"><stop stop-color="#294969"/><stop offset="1" stop-color="#142b45"/></linearGradient></defs>
          <g fill="#263c56" stroke="#8ac3f0" stroke-width="3">
            <rect x="155" y="38" width="150" height="25" rx="10"/><rect x="455" y="38" width="150" height="25" rx="10"/>
            <rect x="190" y="11" width="100" height="23" rx="7"/><rect x="470" y="11" width="100" height="23" rx="7"/>
          </g>
          <path d="M155 71 Q204 53 253 73 Q380 96 507 73 Q559 53 608 71 Q647 86 685 161 L718 246 Q723 284 686 292 Q653 300 622 281 L532 224 Q458 250 380 250 Q302 250 228 224 L138 281 Q107 300 74 292 Q37 284 42 246 L75 161 Q113 86 155 71Z" fill="url(#ct763Case)" stroke="#a2c8e8" stroke-width="5"/>
          <g font-size="15" font-weight="900" fill="#eef7ff" text-anchor="middle" font-family="system-ui"><text x="240" y="28">LT</text><text x="520" y="28">RT</text><text x="230" y="56">LB</text><text x="530" y="56">RB</text></g>
          <g fill="#0b1c31" stroke="#84aac9" stroke-width="4"><circle cx="248" cy="153" r="42"/><circle cx="494" cy="205" r="38"/></g>
          <g fill="#203c5b" stroke="#7ca8cc" stroke-width="3"><circle cx="248" cy="153" r="27"/><circle cx="494" cy="205" r="23"/></g>
          <path d="M169 178 h-20 v22 h-25 v22 h25 v23 h20 v-23 h24 v-22 h-24Z" fill="#9dbad4" stroke="#0b1b2c" stroke-width="3"/>
          <g font-size="18" font-weight="1000" text-anchor="middle" font-family="system-ui">
            <circle cx="581" cy="115" r="22" fill="#d7b547"/><text x="581" y="121" fill="#17283b">Y</text>
            <circle cx="618" cy="150" r="22" fill="#ca5260"/><text x="618" y="156" fill="white">B</text>
            <circle cx="544" cy="150" r="22" fill="#537cb4"/><text x="544" y="156" fill="white">X</text>
            <circle cx="581" cy="186" r="22" fill="#429878"/><text x="581" y="192" fill="white">A</text>
          </g>
          <g font-size="13" font-weight="800" fill="#d7efff" text-anchor="middle" font-family="system-ui"><text x="380" y="152">START</text><rect x="371" y="168" width="18" height="12" rx="3" fill="#ccdef0"/></g>
<defs><marker id="ct764Arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="#ffe58f"/></marker></defs>
          <g fill="none" stroke="#ffe58f" stroke-width="2" marker-end="url(#ct764Arrow)">
           <path d="M160 -45 L210 -45 L240 12"/><path d="M600 -45 L550 -45 L520 12"/>
           <path d="M-110 115 L120 115 L205 143"/><path d="M-110 218 L95 218 L145 212"/>
           <path d="M865 94 L680 94 L600 114"/><path d="M865 155 L680 155 L641 150"/>
           <path d="M865 253 L660 253 L589 207"/><path d="M395 380 L540 295 L543 173"/>
           <path d="M160 380 L320 290 L380 181"/>
          </g>
          <g fill="#fff0b0" font-family="system-ui" font-size="17" font-weight="800">
           <text x="-110" y="-62">PREVIOUS CHARACTER</text><text x="-110" y="-39">LB/L1 · LT/L2</text>
           <text x="590" y="-62">NEXT CHARACTER</text><text x="590" y="-39">RB/R1 · RT/R2</text>
           <text x="-140" y="91">MOVE</text><text x="-140" y="201">MOVE / PIPES</text>
           <text x="720" y="76">EXTRA POWER</text><text x="720" y="137">ATTACK</text>
           <text x="720" y="235">JUMP / SELECT</text><text x="-90" y="403">START / OPTIONS: PAUSE</text>
           <text x="355" y="403">X / SQUARE: NEXT CHARACTER</text>
          </g>        </svg>
      </div>
      <div class="ct763PadLegend">
        <div><b>Left stick / D-pad</b><span>Move / navigate menus</span></div>
        <div><b>A / Cross</b><span>Jump / select</span></div>
        <div><b>B / Circle</b><span>Attack</span></div>
        <div><b>Y / Triangle</b><span>Extra Power</span></div>
        <div><b>LB / L1 or LT / L2</b><span>Previous character</span></div>
        <div><b>RB / R1 or RT / R2</b><span>Next character</span></div>
        <div><b>X / Square</b><span>Next-character shortcut</span></div>
        <div><b>Start / Options</b><span>Pause</span></div><div><b>Morph Up</b><span>Hit a Morph Up box, then collect its pickup to transform automatically. No separate controller button.</span></div><div><b>R3 / right-stick click</b><span>Switch Bluey / Bingo inside their Morph Up. Configurable below.</span></div>
      </div>
      <p class="ct763Tip">In two-player Content Review, both players discuss each question and either player can submit the team's one answer.</p>
      <footer><button type="button" data-pad-close>Close controls</button></footer>
    </section>
  </div>`;
  document.body.append(dialog);
  dialog.querySelector('[data-save]').onclick=()=>close(true);
  dialog.querySelector('[data-cancel]').onclick=()=>close(false);
  dialog.querySelector('[data-reset]').onclick=()=>{draft=copy(defaults);waiting=null;render();};
  dialog.querySelector('[data-pad-close]').onclick=()=>close(false);
  const pages=[...dialog.querySelectorAll('[data-control-page]')];
  for(const tab of dialog.querySelectorAll('[data-page]'))tab.onclick=()=>{
    if(waiting){waiting=null;render();}
    const next=tab.dataset.page;
    for(const el of pages)el.hidden=el.dataset.controlPage!==next;
    for(const t of dialog.querySelectorAll('[data-page]'))t.setAttribute('aria-selected',t.dataset.page===next?'true':'false');
  };
  render();dialog.querySelector('[data-player]')?.focus();window.__CT734__?.ui();
}

function install(){const style=document.createElement('style');style.textContent=`#ct732Controls{display:none!important}body.ct734TutorialActive #ct732Controls{display:block!important}#ct734ControlsDialog{position:fixed;inset:0;z-index:2147483000;background:#030c19e8;color:white;display:grid;place-items:center;padding:16px;font-family:system-ui;box-sizing:border-box}#ct734ControlsDialog .ct734ControlsPanel{width:min(860px,100%);max-height:92vh;overflow:auto;background:#0e2036;border:2px solid #ffd86b;border-radius:15px;padding:20px;box-sizing:border-box}#ct734ControlsDialog h1{margin:0;color:#ffe58f}#ct734ControlsDialog h2{font-size:18px;color:#b7e6ff}.ct734Bindings{display:grid;grid-template-columns:1fr 1fr;gap:30px}.ct734Binding{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:7px 0}.ct734Binding button{min-width:85px}#ct734ControlsDialog button{padding:9px 13px;border:1px solid #8ac3f0;border-radius:7px;background:#21436c;color:white;font:800 14px system-ui;cursor:pointer}#ct734ControlsDialog footer{display:flex;justify-content:flex-end;gap:10px;flex-wrap:wrap}#ct734ControlsDialog [data-save]{background:#f4d475;color:#15233c}#ct734ControlsDialog [role=status]{min-height:38px;color:#ffde8b;font-size:13px}@media(max-width:600px){.ct734Bindings{grid-template-columns:1fr;gap:10px}.ct734Binding{font-size:13px}}`;style.textContent += '\n#ct734ControlsDialog [hidden]{display:none!important}\n#ct734ControlsDialog .ct763PageTabs{display:flex;gap:8px;margin:14px 0}\n#ct734ControlsDialog .ct763PageTabs button{flex:1;background:#182d48;border-color:#4f83ae}\n#ct734ControlsDialog .ct763PageTabs button[aria-selected="true"]{background:#f4d475;color:#15233c;border-color:#ffe7a2}\n#ct734ControlsDialog .ct763ControllerArt{max-width:700px;margin:3px auto 10px}\n#ct734ControlsDialog .ct763ControllerArt svg{width:100%;height:auto;display:block}\n#ct734ControlsDialog .ct763PadLegend{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}\n#ct734ControlsDialog .ct763PadLegend>div{background:#182f4a;border:1px solid #426889;border-radius:8px;padding:9px 12px;display:grid;gap:4px}\n#ct734ControlsDialog .ct763PadLegend b{color:#ffdf83;font-size:14px}\n#ct734ControlsDialog .ct763PadLegend span{font-size:13px;color:#cce5fa}\n#ct734ControlsDialog .ct763Tip{font-size:13px;color:#cce5fa;margin-top:14px}\n@media(max-width:600px){#ct734ControlsDialog .ct763PadLegend{grid-template-columns:1fr}}\n';document.head.append(style);const b=document.createElement('button');b.id='ct734ChangeControls';b.textContent='Change Controls';b.type='button';b.onclick=open;const place=()=>{const a=document.getElementById('ct553ReplayBtn');if(a){if(a.parentElement?.classList.contains('ct880SettingsRow')){if(b.nextElementSibling!==a)a.before(b);return;}if(b.className!==a.className)b.className=a.className;if(b.previousElementSibling!==a)a.after(b);}};document.body.append(b);place();new MutationObserver(place).observe(document.body,{childList:true,subtree:true});}
window.__CT734_CONTROLS__={get bindings(){return copy(bindings)},get dialog(){return dialog},defaults:copy(defaults),open,close,save,valid,release,label};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();
})();
