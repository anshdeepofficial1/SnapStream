(() => {
 if (window.__kinfolkLoaded) return;
 window.__kinfolkLoaded=true;
 const KEY='kinfolk-review-v1'; let state={page:'home',active:false,photos:[],index:0,records:{},names:[],showHelp:false,scanning:false,autoScanning:false,scanStep:0,scanStatus:'Idle',scanMode:'careful'};
 const host=document.createElement('div');host.id='kinfolk-overlay-host';host.style.display='none';document.documentElement.appendChild(host);
 const root=host.attachShadow({mode:'open'});
 const style=document.createElement('style');style.textContent=":host{all:initial;color-scheme:light}*{box-sizing:border-box}#app{--ink:#1b2623;--muted:#62716c;--primary:#2f6957;--pale:#edf4eb;--surface:#fff;--line:#dae5dd;position:fixed;inset:0;background:#f6f8f3;color:var(--ink);z-index:2147483647;font-family:Inter,Roboto,'Segoe UI',Arial,sans-serif;overflow:auto;font-size:15px;line-height:1.45}button,input{font:inherit}button{cursor:pointer}.shell{display:grid;grid-template-columns:242px minmax(0,1fr);min-height:100vh}.side{background:#eaf0e8;padding:30px 17px;display:flex;flex-direction:column;gap:10px;border-right:1px solid var(--line)}.brand{font-weight:850;font-size:23px;letter-spacing:-.8px;display:flex;align-items:center;gap:12px;padding:8px 12px 28px}.brand i{font-style:normal;background:var(--primary);color:#fff;border-radius:16px;width:39px;height:39px;display:grid;place-items:center}.nav{border:0;background:transparent;color:#455d53;padding:14px 17px;text-align:left;border-radius:18px;font-weight:650}.nav.on{background:#d0e9da;color:#164a37}.sidefoot{margin-top:auto;font-size:12px;color:var(--muted);padding:18px}.main{padding:35px clamp(20px,5vw,75px);max-width:1550px;width:100%;margin:0 auto}.top{display:flex;justify-content:space-between;gap:20px;align-items:center}.eyebrow{font-size:12px;text-transform:uppercase;letter-spacing:2px;font-weight:800;color:var(--primary)}h1{font-size:clamp(29px,4vw,49px);letter-spacing:-1.8px;line-height:1.12;margin:8px 0 10px}h2{font-size:22px;letter-spacing:-.5px;margin:0 0 7px}p{color:var(--muted);margin:5px 0 20px}.pill{border:1px solid var(--line);background:#fff;padding:11px 16px;border-radius:99px;color:var(--ink);font-weight:650}.primary{background:var(--primary);border:0;color:white;padding:13px 19px;border-radius:16px;font-weight:700}.primary:disabled{opacity:.5;cursor:not-allowed}.muted{color:var(--muted)}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px;margin:28px 0}.stat,.panel,.review{background:var(--surface);border:1px solid var(--line);border-radius:26px;padding:24px}.stat span{display:block;color:var(--muted);font-size:13px}.stat strong{font-size:30px;letter-spacing:-1px}.bar{height:9px;background:#e3ece5;border-radius:20px;overflow:hidden;margin:16px 0}.bar>b{display:block;height:100%;background:var(--primary);border-radius:20px}.columns{display:grid;grid-template-columns:1.3fr .7fr;gap:19px}.photos{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:18px}.thumb{border:2px solid transparent;border-radius:14px;overflow:hidden;padding:0;background:#edf0ec;aspect-ratio:1}.thumb img{width:100%;height:100%;object-fit:cover}.thumb.selected{border-color:#276a51;outline:2px solid #b7e1cc}.empty{border:2px dashed var(--line);background:#f7faf6;border-radius:20px;padding:35px;text-align:center;color:var(--muted)}.review{max-width:760px;margin:24px auto;text-align:center}.heroPhoto{height:min(48vh,430px);background:#e9eeeb;border-radius:20px;overflow:hidden;display:grid;place-items:center}.heroPhoto img{width:100%;height:100%;object-fit:contain}.actions{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin:20px 0}.actions button{padding:12px 17px;border:1px solid var(--line);border-radius:16px;background:white;font-weight:700}.actions button.primary{background:var(--primary);color:#fff}.input{border:1px solid #b9cbbf;border-radius:14px;padding:13px;width:100%;max-width:380px;outline-color:var(--primary)}.tag{display:inline-flex;background:#e7f2e8;padding:8px 13px;border-radius:30px;color:#245944;font-size:13px;font-weight:700}.notice{font-size:13px;color:#5f6e62;background:#eef3e9;padding:15px;border-radius:16px;margin-top:16px}.footer-actions{margin-top:18px;display:flex;gap:8px;flex-wrap:wrap}.people{display:flex;gap:10px;flex-wrap:wrap;margin-top:20px}.person{background:#e7f2e8;padding:12px 16px;border-radius:17px;font-weight:650}.mobilebar{display:none}@media(max-width:800px){.shell{display:block}.side{display:none}.main{padding:22px 17px 90px}.grid{grid-template-columns:repeat(3,1fr);gap:8px}.stat{padding:15px 10px;border-radius:18px}.stat strong{font-size:21px}.columns{grid-template-columns:1fr}.photos{grid-template-columns:repeat(3,1fr)}.top{align-items:flex-start}.mobilebar{display:flex;position:fixed;bottom:0;left:0;right:0;background:#eaf0e8;z-index:2;justify-content:space-around;padding:10px 0;border-top:1px solid var(--line)}.mobilebar .nav{padding:10px 13px;font-size:12px}.review{padding:15px}.heroPhoto{height:38vh}}";root.appendChild(style);
 const view=document.createElement('div');view.id='app';root.appendChild(view);
 const dock=document.createElement('div');root.appendChild(dock);
 dock.style.cssText='display:none;position:fixed;right:20px;bottom:20px;z-index:2147483647;background:white;border:2px solid #9dc9b0;border-radius:22px;box-shadow:0 8px 35px #0003;padding:20px;font:600 14px Arial;color:#1a4c39;max-width:340px';
 let watcher=null;let timer=0;let cancelScan=false;
 function updateDock(){
  dock.style.display=state.scanning?'block':'none';if(!state.scanning)return;
  dock.innerHTML='<b style="font-size:17px">Kinfolk · '+(state.autoScanning?'Auto-scanning':'Collecting')+'</b>'+
  '<p>'+(state.autoScanning?'Automatically traversing the photo timeline. Do not navigate away.':'Scroll the Google Photos timeline to collect loaded photos.')+'</p>'+
  '<p><b>'+state.photos.length+' candidate images found</b></p>'+
  '<p style="font-size:12px;color:#597366">'+state.scanStatus+'</p>'+
  '<label style="display:block;margin:10px 0 12px;font-size:12px">Scan mode <select id="scan-mode" '+(state.autoScanning?'disabled':'')+' style="padding:8px;border:1px solid #9dc9b0;border-radius:9px"><option value="careful" '+(state.scanMode==='careful'?'selected':'')+'>Careful</option><option value="thorough" '+(state.scanMode==='thorough'?'selected':'')+'>Thorough (slower)</option></select></label>'+
  '<button id="finish" style="padding:13px;background:#2f6957;color:white;border:0;border-radius:12px;cursor:pointer">'+(state.autoScanning?'Stop & review':'Finish & review')+'</button>';
  dock.querySelector('#finish').onclick=finishBrowse;
  dock.querySelector('#scan-mode').onchange=e=>{state.scanMode=e.target.value;updateDock();};
 }
 const scheduleCollect=()=>{if(timer)return;timer=setTimeout(()=>{timer=0;if(state.scanning){collect();updateDock();}},240)};
 function getGalleryScroller(){
  const main=document.querySelector('c-wiz[role="main"],[role="main"],main')||document.body;
  const candidates=[...main.querySelectorAll('*'),main,document.scrollingElement].filter(Boolean)
   .filter(el=>el!==host&&!host.contains(el)&&el.scrollHeight>el.clientHeight+160&&el.clientHeight>180)
   .filter(el=>{
     const r=el.getBoundingClientRect();
     return el===document.scrollingElement||r.width>=window.innerWidth*.4;
   });
  candidates.sort((a,b)=>{
   const ar=a.getBoundingClientRect(),br=b.getBoundingClientRect();
   const score=(el,r)=>((r.width>window.innerWidth*.45)?100000:0)+Math.min(100000,el.scrollHeight-el.clientHeight)+Math.min(2000,r.width);
   return score(b,br)-score(a,ar);
  });
  return candidates[0]||document.scrollingElement;
 }
 const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
 // Default careful scanning: multiple overlapping viewports and wait-for-settle per batch.
 // A 70MB original is not needed for thumbnail discovery; allow for delayed thumbnails.
 const scanSettings=()=>state.scanMode==='thorough'
   ? {step:.30,minWait:1800,quietWait:950,maxWait:11000,checks:3,maxSteps:3500}
   : {step:.40,minWait:1100,quietWait:650,maxWait:6500,checks:2,maxSteps:2500};
 function pendingThumbnails(){
  let pending=0;
  for(const img of document.querySelectorAll('img')){
   if(host.contains(img))continue;
   const r=img.getBoundingClientRect();
   if(r.width<75||r.height<75||r.bottom<0||r.top>innerHeight)continue;
   if(!img.complete||!img.naturalWidth)pending++;
  }
  return pending;
 }
 async function settleBatch(config,step){
  const began=Date.now();let lastCount=state.photos.length,stable=0,checks=0;
  // Wait long enough for the gallery to request thumbnails before checking stability.
  await wait(config.minWait);
  while(!cancelScan){
   collect();
   const count=state.photos.length, pending=pendingThumbnails();
   stable=(count===lastCount&&pending===0)?stable+1:0;
   lastCount=count;checks++;
   state.scanStatus='Batch '+step+' · '+count+' candidates · '+pending+' thumbnails loading';
   if(checks%2===0)updateDock();
   if(stable>=config.checks || Date.now()-began>=config.maxWait)break;
   await wait(config.quietWait);
  }
  collect();updateDock();
 }
 async function startAutoScan(){
  if(state.autoScanning)return;
  beginBrowse();state.autoScanning=true;cancelScan=false;
  const config=scanSettings();
  state.scanStatus='Starting careful scan...';updateDock();
  const scroller=getGalleryScroller();
  if(!scroller){state.scanStatus='Gallery scroller not found';state.autoScanning=false;updateDock();return;}
  const startPos=scroller.scrollTop;
  let steps=0,stalled=0;
  try{
   scroller.scrollTop=0;
   if(scroller===document.scrollingElement)window.scrollTo(0,0);
   await settleBatch(config,'initial');
   while(!cancelScan&&steps<config.maxSteps){
    const visible=Math.max(200,scroller.clientHeight||innerHeight);
    const max=Math.max(0,scroller.scrollHeight-scroller.clientHeight);
    const before=scroller.scrollTop;
    const target=Math.min(max,before+Math.max(110,Math.round(visible*config.step)));
    scroller.scrollTop=target;
    if(scroller===document.scrollingElement)window.scrollTo(0,target);
    steps++;state.scanStep=steps;
    await settleBatch(config,steps);
    const after=scroller.scrollTop;
    const atEnd=after>=Math.max(0,scroller.scrollHeight-scroller.clientHeight-5);
    stalled=(after<=before+2)?stalled+1:0;
    state.scanStatus='Batch '+steps+' · '+state.photos.length+' candidates collected'+(atEnd?' · checking end':'');
    updateDock();
    if(atEnd){
     // Photos may add more rows after loading; require two independent settled checks.
     await settleBatch(config,'end verification');
     await wait(config.minWait);
     collect();
     const stillAtEnd=scroller.scrollTop>=scroller.scrollHeight-scroller.clientHeight-5;
     if(stillAtEnd)break;
    }
    if(stalled>=4)break;
   }
   if(cancelScan)state.scanStatus='Stopped by user · partial collection';
   else if(steps>=config.maxSteps)state.scanStatus='Safety limit reached · partial collection';
   else state.scanStatus='Timeline traversal finished · completeness not guaranteed';
  }catch(err){state.scanStatus='Scan error: '+String(err?.message||err);}
  finally{
   state.autoScanning=false;
   if(!cancelScan){scroller.scrollTop=startPos;finishBrowse();}
   else updateDock();
  }
 }
 function beginBrowse(){
  state.active=false;state.scanning=true;collect();
  watcher=new MutationObserver(scheduleCollect);
  watcher.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['src','style','class']});
  document.addEventListener('scroll',scheduleCollect,true);render();updateDock();
 }
 function finishBrowse(){
  cancelScan=true;state.autoScanning=false;state.scanning=false;watcher?.disconnect();watcher=null;
  document.removeEventListener('scroll',scheduleCollect,true);
  if(timer)clearTimeout(timer);timer=0;collect();state.active=true;render();updateDock();
 }
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const reviewed=()=>Object.keys(state.records).length;
 const save=()=>chrome.storage.local.set({[KEY]:{records:state.records,names:state.names}});
 const pct=()=>state.photos.length?Math.min(100,Math.round(100*state.photos.filter(p=>state.records[p.id]).length/state.photos.length)):0;
 const nav=[['home','⌂ Overview'],['review','✓ Review Quest'],['people','♧ People'],['native-people','↗ Google People'],['help','? How it works']];
 function collect(){
  const nodes=document.querySelectorAll('img,[style],[role="img"]');
  const used=new Set(state.photos.map(p=>p.id));
  for(const el of nodes){
   if(host.contains(el))continue;
   const rect=el.getBoundingClientRect();
   if(rect.width<75||rect.height<75)continue;
   let src='';
   if(el.tagName==='IMG'){
    if(el.naturalWidth&&el.naturalWidth<75)continue;
    src=el.currentSrc||el.src||'';
   }else{
    const bg=getComputedStyle(el).backgroundImage||'';
    const match=/^url\((?:"([^"]+)"|'([^']+)'|([^)]*))\)$/.exec(bg);
    if(match)src=match[1]||match[2]||match[3]||'';
   }
   if(!src||(!src.startsWith('https://')&&!src.startsWith('blob:')&&!src.startsWith('data:image/')))continue;
   const id=src.split('?')[0].slice(0,800);
   if(!id||used.has(id))continue;
   used.add(id);state.photos.push({id,src});
  }
  state.index=Math.min(state.index,Math.max(0,state.photos.length-1));
 }
 const photo=()=>state.photos[state.index];
 const menu=()=>nav.map(([id,label])=>'<button data-page="'+id+'" class="nav '+(state.page===id?'on':'')+'">'+label+'</button>').join('');
 function render(){
   host.style.display=(state.active||state.scanning)?'block':'none';dock.style.display=state.scanning?'block':'none';view.style.display=state.active?'block':'none';if(!state.active)return;
   const total=state.photos.length;const done=state.photos.filter(p=>state.records[p.id]).length;
   let body='';
   if(state.page==='home')body='<div class="eyebrow">Your Google Photos companion</div><h1>Make memories make sense.</h1><p>A calm little game for reviewing visible photos. You are always in control of your real Google Photos library.</p><div class="grid"><div class="stat"><span>Photos discovered</span><strong>'+total+'</strong></div><div class="stat"><span>Reviewed this session</span><strong>'+done+'</strong></div><div class="stat"><span>Quest XP</span><strong>'+reviewed()*10+'</strong></div></div><section class="columns"><div class="panel"><h2>Photo Quest</h2><p>Review the photos currently loaded on this Google Photos page.</p><div class="bar"><b style="width:'+pct()+'%"></b></div><span class="muted">'+pct()+'% of the currently discovered photos reviewed</span><div class="footer-actions"><button class="primary" data-page="review">Start reviewing →</button><button class="pill" data-act="auto">Careful auto-scan</button><button class="pill" data-act="thorough">Thorough scan (slower)</button></div><div class="photos">'+state.photos.slice(0,8).map(p=>'<button class="thumb" data-jump="'+esc(p.id)+'"><img src="'+esc(p.src)+'" alt="Photo preview"></button>').join('')+'</div>'+(total?'':'<div class="empty">No images collected yet. Click Scan library automatically to load images without manual scrolling.</div>')+'</div><div class="panel"><h2>Your rules</h2><p>Review each image, confirm a person or create a label. Labels and XP are stored locally by the extension.</p><span class="tag">Privacy-first · No image uploads</span><div class="notice">Creating albums and changing Google Photos face groups is not automated. Switch back to native Google Photos to make those edits.</div></div></section>';
   if(state.page==='review'){
    const p=photo();const entry=p&&state.records[p.id];body='<div class="eyebrow">Photo Quest · '+(total?state.index+1:0)+' of '+total+'</div><h1>One photo at a time.</h1><p>Confirm who is in each photo. Review outcomes save locally.</p><section class="review">'+(p?'<div class="heroPhoto"><img src="'+esc(p.src)+'" alt="Current photo"></div><div class="actions"><button data-act="previous">← Previous</button><button data-act="skip">Skip</button><button data-act="next">Next →</button></div><h2>Who appears here?</h2><input id="person-name" class="input" placeholder="Type a name (e.g. Rahul)" value="'+esc(entry?.name||'')+'"><div class="actions"><button class="primary" data-act="confirm">✓ Confirm person</button><button data-act="none">No person</button><button data-act="different">Needs correction</button></div>'+(entry?'<span class="tag">Reviewed: '+esc(entry.kind)+(entry.name?' · '+esc(entry.name):'')+'</span>':'<span class="muted">Not reviewed yet</span>'):'<div class="empty">No images collected yet. Use Auto-scan more photos to traverse the timeline automatically.</div>')+'<div class="footer-actions"><button class="pill" data-act="auto">Auto-scan more photos</button><button class="pill" data-act="native">Open native Google Photos view</button></div></section>';
   }
   if(state.page==='people')body='<div class="eyebrow">Your local labels</div><h1>People you have verified.</h1><p>These are labels created in Kinfolk, not Google Photos People & Pets groups.</p><div class="panel"><h2>Verified names</h2><div class="people">'+(state.names.length?state.names.map(n=>'<span class="person">'+esc(n)+'</span>').join(''):'<div class="empty">No verified names yet. Start the Photo Quest to add people.</div>')+'</div><div class="notice">Google Photos People & Pets names are not available through the official API. This extension does not claim to read them.</div></div>';
   if(state.page==='native-people')body='<div class="eyebrow">Real Google Photos organization</div><h1>Names that actually save.</h1><p>Review and edit Google Photos\' own People &amp; Pets groups. Kinfolk\'s local review labels do not change your Google account.</p><section class="columns"><div class="panel"><h2>Native People &amp; Pets</h2><p>Google Photos already detects groups of faces. Name them, verify duplicates, and correct wrong groups using Google\'s own controls.</p><div class="footer-actions"><button class="primary" data-act="native-people">Open People &amp; Pets ↗</button><button class="pill" data-act="native">Return to Google Photos</button></div><div class="notice">Names changed inside Google Photos are saved to your Google account. Google may not detect every face, and the extension cannot create missing native face detections.</div></div><div class="panel"><h2>Review checklist</h2><p><b>1.</b> Open a face group and click Add a name or Edit name label.</p><p><b>2.</b> For two groups of the same person, assign the same existing name and confirm Google\'s merge prompt only after checking.</p><p><b>3.</b> To fix a photo, open it, select Info → People → Edit, choose the correct face label and click Done.</p><p><b>4.</b> Reopen the face group to verify the changes saved.</p><span class="tag">No deleting or risky bulk edits</span></div></section>';
   if(state.page==='help')body='<div class="eyebrow">How it works</div><h1>Play safely inside Google Photos.</h1><div class="panel"><h2>1. Scan what is visible</h2><p>Only image tiles currently rendered in your browser are found. This is not a full Google Photos library scan.</p><h2>2. Confirm or skip</h2><p>Review photos and store your choices in this browser. No photo or face biometric data is uploaded to our servers.</p><h2>3. Organize originals in Google Photos</h2><p>Use the native Google Photos UI to create albums or correct People & Pets. Kinfolk cannot guarantee bulk write access or automatic face grouping.</p><h2>4. Resume anytime</h2><p>Review choices are saved locally and can be cleared below.</p><div class="footer-actions"><button class="pill" data-act="clear">Clear local quest progress</button><button class="primary" data-act="native">Return to Google Photos</button></div></div>';
   view.innerHTML='<div class="shell"><aside class="side"><div class="brand"><i>✿</i>Kinfolk</div>'+menu()+'<div class="sidefoot">Designed for Google Photos · Private beta<br>Only photos visible in the browser are scanned.</div></aside><main class="main"><div class="top"><div class="eyebrow">Material-inspired · Photo Quest</div><button class="pill" data-act="native">✕ Exit Kinfolk Mode</button></div>'+body+'</main></div><div class="mobilebar">'+menu().replace(/⌂ Overview/g,'Home').replace(/✓ Review Quest/g,'Review').replace(/♧ People/g,'People').replace(/\? How it works/g,'Help')+'</div>';
 }
 function next(){if(state.photos.length)state.index=(state.index+1)%state.photos.length;render();}
 function record(kind){
  const p=photo();if(!p)return;const name=(view.querySelector('#person-name')?.value||'').trim();
  if(kind==='person'&&!name){view.querySelector('#person-name')?.focus();return;}
  state.records[p.id]={kind,name:kind==='person'?name:'',reviewedAt:Date.now()};
  if(kind==='person'&&!state.names.includes(name))state.names.push(name);
  save();next();
 }
 view.addEventListener('click',e=>{
  const btn=e.target.closest('button');if(!btn)return;
  const page=btn.dataset.page,act=btn.dataset.act,jump=btn.dataset.jump;
  if(page){state.page=page;render();return;}
  if(jump){let i=state.photos.findIndex(p=>p.id===jump);if(i>=0)state.index=i;state.page='review';render();return;}
  if(act==='native'){state.active=false;render();return;}
  if(act==='native-people'){state.active=false;render();window.location.assign('https://photos.google.com/people');return;}
  if(act==='thorough'){state.scanMode='thorough';startAutoScan();return;}
  if(act==='auto'){state.scanMode='careful';startAutoScan();return;}
  if(act==='browse'){beginBrowse();return;}
  if(act==='scan'){collect();render();return;}
  if(act==='previous'){state.index=(state.index-1+state.photos.length)%Math.max(1,state.photos.length);render();return;}
  if(act==='next'||act==='skip'){next();return;}
  if(act==='confirm'){record('person');return;}
  if(act==='none'){record('no person');return;}
  if(act==='different'){record('needs correction');return;}
  if(act==='clear'&&confirm('Clear all Kinfolk review labels and XP stored in this browser?')){state.records={};state.names=[];save();render();}
 });
 chrome.runtime.onMessage.addListener(msg=>{if(msg.type==='KIN_FOLK_TOGGLE'){if(state.scanning){finishBrowse();return;}state.active=!state.active;if(state.active)collect();render();}});
 chrome.storage.local.get(KEY,raw=>{const data=raw[KEY]||{};state.records=data.records||{};state.names=data.names||[];});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&state.active){state.active=false;render();}});
})();