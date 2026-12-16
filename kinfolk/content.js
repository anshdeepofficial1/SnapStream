(() => {
 if (window.__kinfolkLoaded) return;
 window.__kinfolkLoaded=true;
 const KEY='kinfolk-review-v1'; let state={page:'home',active:false,photos:[],index:0,records:{},names:[],showHelp:false,scanning:false,history:[],focusPerson:'',correctionOpen:false,swipeBusy:false,sourceGroupUrl:'',sourceGroupName:'',autoScanning:false,scanStep:0,scanStatus:'Idle',scanMode:'careful'};
 const host=document.createElement('div');host.id='kinfolk-overlay-host';host.style.display='none';document.documentElement.appendChild(host);
 const root=host.attachShadow({mode:'open'});
 const style=document.createElement('style');style.textContent=":host{all:initial;color-scheme:light}*{box-sizing:border-box}#app{--ink:#1b2623;--muted:#62716c;--primary:#2f6957;--pale:#edf4eb;--surface:#fff;--line:#dae5dd;position:fixed;inset:0;background:#f6f8f3;color:var(--ink);z-index:2147483647;font-family:Inter,Roboto,'Segoe UI',Arial,sans-serif;overflow:auto;font-size:15px;line-height:1.45}button,input{font:inherit}button{cursor:pointer}.shell{display:grid;grid-template-columns:242px minmax(0,1fr);min-height:100vh}.side{background:#eaf0e8;padding:30px 17px;display:flex;flex-direction:column;gap:10px;border-right:1px solid var(--line)}.brand{font-weight:850;font-size:23px;letter-spacing:-.8px;display:flex;align-items:center;gap:12px;padding:8px 12px 28px}.brand i{font-style:normal;background:var(--primary);color:#fff;border-radius:16px;width:39px;height:39px;display:grid;place-items:center}.nav{border:0;background:transparent;color:#455d53;padding:14px 17px;text-align:left;border-radius:18px;font-weight:650}.nav.on{background:#d0e9da;color:#164a37}.sidefoot{margin-top:auto;font-size:12px;color:var(--muted);padding:18px}.main{padding:35px clamp(20px,5vw,75px);max-width:1550px;width:100%;margin:0 auto}.top{display:flex;justify-content:space-between;gap:20px;align-items:center}.eyebrow{font-size:12px;text-transform:uppercase;letter-spacing:2px;font-weight:800;color:var(--primary)}h1{font-size:clamp(29px,4vw,49px);letter-spacing:-1.8px;line-height:1.12;margin:8px 0 10px}h2{font-size:22px;letter-spacing:-.5px;margin:0 0 7px}p{color:var(--muted);margin:5px 0 20px}.pill{border:1px solid var(--line);background:#fff;padding:11px 16px;border-radius:99px;color:var(--ink);font-weight:650}.primary{background:var(--primary);border:0;color:white;padding:13px 19px;border-radius:16px;font-weight:700}.primary:disabled{opacity:.5;cursor:not-allowed}.muted{color:var(--muted)}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px;margin:28px 0}.stat,.panel,.review{background:var(--surface);border:1px solid var(--line);border-radius:26px;padding:24px}.stat span{display:block;color:var(--muted);font-size:13px}.stat strong{font-size:30px;letter-spacing:-1px}.bar{height:9px;background:#e3ece5;border-radius:20px;overflow:hidden;margin:16px 0}.bar>b{display:block;height:100%;background:var(--primary);border-radius:20px}.columns{display:grid;grid-template-columns:1.3fr .7fr;gap:19px}.photos{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:18px}.thumb{border:2px solid transparent;border-radius:14px;overflow:hidden;padding:0;background:#edf0ec;aspect-ratio:1}.thumb img{width:100%;height:100%;object-fit:cover}.thumb.selected{border-color:#276a51;outline:2px solid #b7e1cc}.empty{border:2px dashed var(--line);background:#f7faf6;border-radius:20px;padding:35px;text-align:center;color:var(--muted)}.review{max-width:760px;margin:24px auto;text-align:center}.heroPhoto{height:min(48vh,430px);background:#e9eeeb;border-radius:20px;overflow:hidden;display:grid;place-items:center}.heroPhoto img{width:100%;height:100%;object-fit:contain}.actions{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin:20px 0}.actions button{padding:12px 17px;border:1px solid var(--line);border-radius:16px;background:white;font-weight:700}.actions button.primary{background:var(--primary);color:#fff}.input{border:1px solid #b9cbbf;border-radius:14px;padding:13px;width:100%;max-width:380px;outline-color:var(--primary)}.tag{display:inline-flex;background:#e7f2e8;padding:8px 13px;border-radius:30px;color:#245944;font-size:13px;font-weight:700}.notice{font-size:13px;color:#5f6e62;background:#eef3e9;padding:15px;border-radius:16px;margin-top:16px}.footer-actions{margin-top:18px;display:flex;gap:8px;flex-wrap:wrap}.people{display:flex;gap:10px;flex-wrap:wrap;margin-top:20px}.person{background:#e7f2e8;padding:12px 16px;border-radius:17px;font-weight:650}.mobilebar{display:none}@media(max-width:800px){.shell{display:block}.side{display:none}.main{padding:22px 17px 90px}.grid{grid-template-columns:repeat(3,1fr);gap:8px}.stat{padding:15px 10px;border-radius:18px}.stat strong{font-size:21px}.columns{grid-template-columns:1fr}.photos{grid-template-columns:repeat(3,1fr)}.top{align-items:flex-start}.mobilebar{display:flex;position:fixed;bottom:0;left:0;right:0;background:#eaf0e8;z-index:2;justify-content:space-around;padding:10px 0;border-top:1px solid var(--line)}.mobilebar .nav{padding:10px 13px;font-size:12px}.review{padding:15px}.heroPhoto{height:38vh}}";style.textContent+=".swipe-layout{max-width:800px}.swipe-status{display:flex;justify-content:space-between;gap:10px;margin-bottom:18px}.focus-row{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;margin:0 0 18px}.focus-row label{font-size:13px;font-weight:700}.focus-row .input{max-width:230px}.swipe-stack{position:relative;width:min(100%,420px);height:min(53vh,510px);min-height:300px;margin:auto;touch-action:none;user-select:none}.swipe-shadow{position:absolute;inset:12px -4px -9px;border-radius:26px;background:#e0eee4;transform:rotate(-3deg)}.swipe-card{position:absolute;inset:0;border-radius:25px;background:#f2f5f2;overflow:hidden;box-shadow:0 18px 40px #173e3226;cursor:grab;transition:box-shadow .18s}.swipe-card img{width:100%;height:100%;object-fit:contain;pointer-events:none}.swipe-stamp{position:absolute;top:25px;border:5px solid;border-radius:15px;padding:5px 13px;font-size:24px;font-weight:900;letter-spacing:3px;display:none;background:#fff9}.stamp-wrong{color:#a8253c;left:18px;transform:rotate(-15deg)}.stamp-right{color:#237d54;right:18px;transform:rotate(15deg)}.stamp-later{color:#9b6a15;left:50%;top:40%;transform:translateX(-50%)}.swipe-card[data-direction=left] .stamp-wrong,.swipe-card[data-direction=right] .stamp-right,.swipe-card[data-direction=up] .stamp-later{display:block}.swipe-actions{display:flex;justify-content:center;gap:clamp(10px,4vw,35px);margin:23px 0}.swipe-action{height:76px;min-width:88px;border-radius:22px;background:#fff;border:1px solid #d5e2da;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:26px;font-weight:800}.swipe-action span{font-size:12px}.swipe-action.wrong{color:#b03651}.swipe-action.later{color:#88621b}.swipe-action.correct{color:#247d57}.correction{padding:20px;background:#eff5ef;border-radius:18px;margin:20px 0;text-align:left}.correction .footer-actions{justify-content:flex-start}";root.appendChild(style);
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
 const save=()=>chrome.storage.local.set({[KEY]:{records:state.records,names:state.names,sourceGroupUrl:state.sourceGroupUrl,sourceGroupName:state.sourceGroupName}});
 const isPeopleContext=()=>location.origin==='https://photos.google.com' && /\/(people\/[^/?#]+|search\/[^?#]+)/.test(location.pathname);
 const captureGroup=()=>{
   if(!isPeopleContext())return false;
   // An exact group URL must be captured while the user is viewing that group.
   state.sourceGroupUrl=location.href;
   state.sourceGroupName=(document.querySelector('h1')?.textContent||'').trim().slice(0,100);
   if(state.sourceGroupName&&!state.focusPerson)state.focusPerson=state.sourceGroupName;
   save();return true;
 };
 const openSourceGroup=()=>{
   const target=state.sourceGroupUrl;
   state.active=false;render();
   if(target&&new URL(target).origin==='https://photos.google.com')location.assign(target);
   else location.assign('https://photos.google.com/people');
 };

 const pct=()=>state.photos.length?Math.min(100,Math.round(100*state.photos.filter(p=>state.records[p.id]).length/state.photos.length)):0;
 const nav=[['home','⌂ Overview'],['review','✓ Review Quest'],['people','♧ People'],['native-people','↗ Google People'],['corrections','⚑ Corrections'],['help','? How it works']];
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
   // Native links are optional. Do not derive undocumented media IDs from image URLs.
   const anchor=el.closest('a[href]');
   let photoUrl='';
   if(anchor){
     try{
       const url=new URL(anchor.href,location.href);
       if(url.origin==='https://photos.google.com'&&(/\/photo\/|\/search\/|\/people\//.test(url.pathname)))photoUrl=url.href;
     }catch(_){}
   }
   used.add(id);state.photos.push({id,src,photoUrl,groupUrl:isPeopleContext()?location.href:''});
  }
  state.index=Math.min(state.index,Math.max(0,state.photos.length-1));
 }
 const photo=()=>state.photos[state.index];
 const pendingCount=()=>state.photos.filter(p=>!state.records[p.id]).length;
 const reviewFor=(p)=>p?state.records[p.id]:null;
 const currentPerson=()=>state.focusPerson||state.names[0]||'';
 function nextUnreviewed(){
   if(!state.photos.length){render();return;}
   const origin=state.index;
   for(let delta=1;delta<=state.photos.length;delta++){
     const i=(origin+delta)%state.photos.length;
     if(!state.records[state.photos[i].id]){state.index=i;render();return;}
   }
   state.index=(origin+1)%state.photos.length;render();
 }
 function decide(kind){
   const p=photo();if(!p||state.swipeBusy)return;
   if(kind==='wrong'){state.correctionOpen=true;render();return;}
   state.history.push({id:p.id,before:state.records[p.id]||null,index:state.index});
   if(state.history.length>100)state.history.shift();
   state.records[p.id]={kind,name:currentPerson(),reviewedAt:Date.now(),sync:'local-only',sourceGroupUrl:p.groupUrl||state.sourceGroupUrl||'',photoUrl:p.photoUrl||''};
   save();state.correctionOpen=false;nextUnreviewed();
 }
 function saveCorrection(){
   const p=photo();if(!p)return;
   const choice=view.querySelector('#correct-person')?.value?.trim()||'';
   if(!choice){view.querySelector('#correct-person')?.focus();return;}
   state.history.push({id:p.id,before:state.records[p.id]||null,index:state.index});
   state.records[p.id]={kind:'wrong',name:currentPerson(),correctPerson:choice,reviewedAt:Date.now(),sync:'needs-google-correction',sourceGroupUrl:p.groupUrl||state.sourceGroupUrl||'',photoUrl:p.photoUrl||''};
   if(choice!=='Unknown'&&!state.names.includes(choice))state.names.push(choice);
   save();state.correctionOpen=false;nextUnreviewed();
 }
 function undoSwipe(){
   const previous=state.history.pop();if(!previous)return;
   if(previous.before)state.records[previous.id]=previous.before;
   else delete state.records[previous.id];
   const i=state.photos.findIndex(p=>p.id===previous.id);
   if(i>=0)state.index=i;
   state.correctionOpen=false;save();render();
 }
 const renderSwipe=()=>{
   const p=photo(),entry=reviewFor(p),person=currentPerson();
   return '<div class="eyebrow">People verification · Swipe Quest</div>'+
     '<h1>Is this '+esc(person||'the right person')+'?</h1>'+
     '<p>Swipe right to confirm, left to flag an incorrect group, or up to review later. Keyboard: ← / → / ↑, Z to undo.</p>'+
 '<div class="notice">'+(state.sourceGroupUrl?'Source group: '+esc(state.sourceGroupName||'Google Photos People group'):'No native People group linked. Open a person in Google Photos first, then capture its group before reviewing.')+'</div>'+
 '<div class="footer-actions"><button class="pill" data-act="capture-group">Link current People group</button><button class="pill" data-act="open-source-group">Open native group ↗</button></div>'+
     '<section class="review swipe-layout">'+
     '<div class="swipe-status"><span class="tag">'+(state.photos.length?state.index+1:0)+' / '+state.photos.length+' candidates</span><span class="tag">'+pendingCount()+' unreviewed</span></div>'+
     '<div class="focus-row"><label for="focus-person">Reviewing person</label><input id="focus-person" class="input" list="people-options" placeholder="Enter existing person name" value="'+esc(person)+'"><datalist id="people-options">'+state.names.map(n=>'<option value="'+esc(n)+'"></option>').join('')+'</datalist><button data-act="set-person" class="pill">Set name</button></div>'+
     (p?'<div class="swipe-stack"><div class="swipe-shadow"></div><div id="swipe-card" class="swipe-card" tabindex="0" aria-label="Review current photo">'+
       '<img draggable="false" src="'+esc(p.src)+'" alt="Photo being verified"><div class="swipe-stamp stamp-wrong">WRONG</div><div class="swipe-stamp stamp-right">CORRECT</div><div class="swipe-stamp stamp-later">LATER</div></div></div>'+
       '<div class="swipe-actions"><button class="swipe-action wrong" data-act="wrong" aria-label="Wrong person">✕ <span>Wrong</span></button>'+
       '<button class="swipe-action later" data-act="later" aria-label="Review later">↑ <span>Later</span></button>'+
       '<button class="swipe-action correct" data-act="correct" aria-label="Correct person">✓ <span>Correct</span></button></div>'+
       '<div class="footer-actions"><button class="pill" data-act="undo" '+(!state.history.length?'disabled':'')+'>↶ Undo</button><button class="pill" data-act="previous">← Previous</button><button class="pill" data-act="next">Next →</button></div>'+
       (entry?'<div class="notice">Previous review: '+esc(entry.kind)+(entry.correctPerson?' → '+esc(entry.correctPerson):'')+' · '+esc(entry.sync||'local only')+'</div>':'')+
       (state.correctionOpen?'<div class="correction"><h2>Who does this photo belong to?</h2><p>Record the correct name here. This flags a correction; it does not edit Google Photos automatically.</p><input class="input" id="correct-person" list="people-options" placeholder="Correct name or Unknown"><div class="footer-actions"><button class="primary" data-act="save-correction">Queue correction (not synced)</button><button class="pill" data-act="cancel-correction">Cancel</button></div></div>':'')
       :'<div class="empty">No photos collected. Start an auto-scan, then return here to swipe.</div>')+
       '<div class="notice">Corrections are queued LOCALLY. To actually fix the Google Photos face assignment, open the native group and use the original photo’s People → Edit controls. Kinfolk cannot sync face groups through the official API.</div>'+
 '<div class="footer-actions">'+(p?.photoUrl?'<button class="primary" data-act="open-photo">Open original photo ↗</button>':'')+'<button class="pill" data-act="open-source-group">Open Google Photos group ↗</button></div>'+
       '<div class="footer-actions"><button class="pill" data-act="auto">Careful auto-scan</button><button class="pill" data-act="native-people">Open Google People ↗</button></div></section>';
 };

 const menu=()=>nav.map(([id,label])=>'<button data-page="'+id+'" class="nav '+(state.page===id?'on':'')+'">'+label+'</button>').join('');
 function render(){
   host.style.display=(state.active||state.scanning)?'block':'none';dock.style.display=state.scanning?'block':'none';view.style.display=state.active?'block':'none';if(!state.active)return;
   const total=state.photos.length;const done=state.photos.filter(p=>state.records[p.id]).length;
   let body='';
   if(state.page==='home')body='<div class="eyebrow">Your Google Photos companion</div><h1>Make memories make sense.</h1><p>A calm little game for reviewing visible photos. You are always in control of your real Google Photos library.</p><div class="grid"><div class="stat"><span>Photos discovered</span><strong>'+total+'</strong></div><div class="stat"><span>Reviewed this session</span><strong>'+done+'</strong></div><div class="stat"><span>Quest XP</span><strong>'+reviewed()*10+'</strong></div></div><section class="columns"><div class="panel"><h2>Photo Quest</h2><p>Review the photos currently loaded on this Google Photos page.</p><div class="bar"><b style="width:'+pct()+'%"></b></div><span class="muted">'+pct()+'% of the currently discovered photos reviewed</span><div class="footer-actions"><button class="primary" data-page="review">Start reviewing →</button><button class="pill" data-act="auto">Careful auto-scan</button><button class="pill" data-act="thorough">Thorough scan (slower)</button></div><div class="photos">'+state.photos.slice(0,8).map(p=>'<button class="thumb" data-jump="'+esc(p.id)+'"><img src="'+esc(p.src)+'" alt="Photo preview"></button>').join('')+'</div>'+(total?'':'<div class="empty">No images collected yet. Click Scan library automatically to load images without manual scrolling.</div>')+'</div><div class="panel"><h2>Your rules</h2><p>Review each image, confirm a person or create a label. Labels and XP are stored locally by the extension.</p><span class="tag">Privacy-first · No image uploads</span><div class="notice">Creating albums and changing Google Photos face groups is not automated. Switch back to native Google Photos to make those edits.</div></div></section>';
   if(state.page==='review')body=renderSwipe();
   if(state.page==='people')body='<div class="eyebrow">Your local labels</div><h1>People you have verified.</h1><p>These are labels created in Kinfolk, not Google Photos People & Pets groups.</p><div class="panel"><h2>Verified names</h2><div class="people">'+(state.names.length?state.names.map(n=>'<span class="person">'+esc(n)+'</span>').join(''):'<div class="empty">No verified names yet. Start the Photo Quest to add people.</div>')+'</div><div class="notice">Google Photos People & Pets names are not available through the official API. This extension does not claim to read them.</div></div>';
   if(state.page==='native-people')body='<div class="eyebrow">Real Google Photos organization</div><h1>Names that actually save.</h1><p>Review and edit Google Photos\' own People &amp; Pets groups. Kinfolk\'s local review labels do not change your Google account.</p><section class="columns"><div class="panel"><h2>Native People &amp; Pets</h2><p>Google Photos already detects groups of faces. Name them, verify duplicates, and correct wrong groups using Google\'s own controls.</p><div class="footer-actions"><button class="primary" data-act="native-people">Open People &amp; Pets ↗</button><button class="pill" data-act="native">Return to Google Photos</button></div><div class="notice">Names changed inside Google Photos are saved to your Google account. Google may not detect every face, and the extension cannot create missing native face detections.</div></div><div class="panel"><h2>Review checklist</h2><p><b>1.</b> Open a face group and click Add a name or Edit name label.</p><p><b>2.</b> For two groups of the same person, assign the same existing name and confirm Google\'s merge prompt only after checking.</p><p><b>3.</b> To fix a photo, open it, select Info → People → Edit, choose the correct face label and click Done.</p><p><b>4.</b> Reopen the face group to verify the changes saved.</p><span class="tag">No deleting or risky bulk edits</span></div></section>';
   if(state.page==='corrections'){
     const pending=state.photos.filter(p=>state.records[p.id]?.kind==='wrong');
     body='<div class="eyebrow">Action queue · Local only</div><h1>Wrong-person corrections</h1>'+
       '<p>These are flagged for correction, NOT saved into Google Photos. Open the original People group to make each change using Google Photos\' own controls.</p>'+
       '<div class="panel"><h2>'+pending.length+' corrections queued</h2>'+
       (pending.length?'<div class="photos">'+pending.map(p=>'<button class="thumb" title="Review queued correction" data-jump="'+esc(p.id)+'"><img src="'+esc(p.src)+'" alt="Pending correction"></button>').join('')+'</div>':'<div class="empty">No wrong-person corrections queued yet.</div>')+
       '<div class="footer-actions"><button class="primary" data-act="open-source-group">Open original Google Photos group ↗</button></div>'+
       '<div class="notice">A queued record is not proof of a Google Photos change. We cannot automatically mark these synced through its face-group API.</div></div>';
   }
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
  if(act==='capture-group'){if(!captureGroup())alert('Open an individual People & Pets face group in Google Photos first, then activate Kinfolk to link it.');render();return;}
  if(act==='open-source-group'){openSourceGroup();return;}
  if(act==='open-photo'){const p=photo();const dest=p?.photoUrl||'';if(dest.startsWith('https://photos.google.com/')){state.active=false;render();location.assign(dest);}else alert('No verified native photo link was available. Use Open Google Photos group instead.');return;}
  if(act==='correct'){decide('correct');return;}
  if(act==='later'){decide('later');return;}
  if(act==='wrong'){decide('wrong');return;}
  if(act==='undo'){undoSwipe();return;}
  if(act==='cancel-correction'){state.correctionOpen=false;render();return;}
  if(act==='save-correction'){saveCorrection();return;}
  if(act==='set-person'){state.focusPerson=view.querySelector('#focus-person')?.value.trim()||'';if(state.focusPerson&&!state.names.includes(state.focusPerson))state.names.push(state.focusPerson);save();render();return;}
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
 chrome.storage.local.get(KEY,raw=>{const data=raw[KEY]||{};state.records=data.records||{};state.names=data.names||[];state.sourceGroupUrl=data.sourceGroupUrl||'';state.sourceGroupName=data.sourceGroupName||'';render();});
 let drag=null;
 view.addEventListener('pointerdown',e=>{
  const card=e.target.closest('#swipe-card');if(!card||!state.active||state.page!=='review'||state.correctionOpen)return;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,card};
  card.setPointerCapture(e.pointerId);
 });
 view.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  drag.card.style.transform='translate('+dx+'px,'+dy+'px) rotate('+(dx/24)+'deg)';
  drag.card.dataset.direction=Math.abs(dx)>55?(dx>0?'right':'left'):(dy< -75?'up':'');
 });
 view.addEventListener('pointerup',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  const card=drag.card;drag=null;card.style.transform='';card.dataset.direction='';
  if(dx>100)decide('correct');
  else if(dx< -100)decide('wrong');
  else if(dy< -110)decide('later');
 });
 view.addEventListener('pointercancel',()=>{if(drag){drag.card.style.transform='';drag=null;}});
 document.addEventListener('keydown',e=>{
  if(!state.active)return;
  if(e.key==='Escape'){if(state.correctionOpen){state.correctionOpen=false;render();}else{state.active=false;render();}return;}
  if(state.page!=='review'||state.correctionOpen||['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName))return;
  if(e.key==='ArrowRight'){e.preventDefault();decide('correct');}
  if(e.key==='ArrowLeft'){e.preventDefault();decide('wrong');}
  if(e.key==='ArrowUp'){e.preventDefault();decide('later');}
  if(e.key.toLowerCase()==='z'){e.preventDefault();undoSwipe();}
 });

})();