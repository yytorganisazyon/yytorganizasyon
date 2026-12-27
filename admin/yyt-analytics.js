/* YYT anonymous traffic measurement; public pages only. */
(function(){
  if(window.__yytAnalyticsLoaded)return;window.__yytAnalyticsLoaded=true;
  const optKey="yyt.analytics.optout.v1", visitorKey="yyt.analytics.day.v1", sessionKey="yyt.analytics.session.v1";
  const path=location.pathname==="/index.html"?"/":location.pathname;
  if(!(/^\/(?:$|hakkimizda\.html$|nasil-calisiyoruz\.html$|hizmetler\/[a-z-]+\.html$)/.test(path)))return;
  if(navigator.globalPrivacyControl||navigator.doNotTrack==="1"||window.doNotTrack==="1")return;
  const today=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Istanbul",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
  function id(){return Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,"0")).join("")}
  function get(store,key){try{return JSON.parse(store.getItem(key)||"null")}catch{return null}}
  function set(store,key,value){try{store.setItem(key,JSON.stringify(value))}catch{}}
  let visitor, session, page=id(), activeMs=0, last=performance.now(), visible=document.visibilityState==="visible", sent=-1, disabled=false, unavailable=false, timer;
  try{disabled=localStorage.getItem(optKey)==="1"}catch{}
  function start(){
    if(disabled)return;
    const raw=get(localStorage,visitorKey);
    visitor=raw?.day===today&&/^[a-f0-9]{32}$/.test(raw.id)?raw.id:id();set(localStorage,visitorKey,{day:today,id:visitor});
    const prior=get(sessionStorage,sessionKey);
    session=prior?.day===today&&Date.now()-prior.last<1800000&&/^[a-f0-9]{32}$/.test(prior.id)?prior.id:id();
    set(sessionStorage,sessionKey,{day:today,id:session,last:Date.now()});
    last=performance.now();send(false);timer=setInterval(()=>send(false),20000);
  }
  function tick(){const next=performance.now();if(visible)activeMs+=Math.max(0,Math.min(next-last,30000));last=next}
  function send(unload){
    if(disabled||unavailable||!visitor)return;
    tick();const seconds=Math.min(14400,Math.floor(activeMs/1000));
    if(seconds===sent)return;
    const body=JSON.stringify({visitor,session,page,path,seconds});
    set(sessionStorage,sessionKey,{day:today,id:session,last:Date.now()});
    if(unload&&navigator.sendBeacon){if(navigator.sendBeacon("/api/analytics",new Blob([body],{type:"application/json"}))){sent=seconds;return}}
    sent=seconds;fetch("/api/analytics",{method:"POST",headers:{"Content-Type":"application/json"},body,keepalive:true,credentials:"omit"}).then(r=>{if(r.status===503){unavailable=true;clearInterval(timer)}else if(!r.ok)sent=-1}).catch(()=>{sent=-1});
  }
  document.addEventListener("visibilitychange",()=>{tick();visible=document.visibilityState==="visible";if(!visible)send(true);else{last=performance.now();send(false)}});
  window.addEventListener("pagehide",()=>send(true));
  const footer=document.querySelector("footer");
  if(footer){const note=document.createElement("div");note.style.cssText="font:12px/1.5 system-ui;color:inherit;opacity:.85;margin:7px 0 0";const label=document.createElement("span");label.textContent="Anonim ziyaret istatistikleri · ";const btn=document.createElement("button");btn.type="button";btn.style.cssText="background:none;border:0;color:inherit;text-decoration:underline;cursor:pointer;padding:3px;font:inherit";btn.textContent=disabled?"Ölçüme izin ver":"Ölçümü kapat";btn.onclick=()=>{disabled=!disabled;try{localStorage.setItem(optKey,disabled?"1":"0");if(disabled){localStorage.removeItem(visitorKey);sessionStorage.removeItem(sessionKey)}}catch{};clearInterval(timer);btn.textContent=disabled?"Ölçüme izin ver":"Ölçümü kapat";if(!disabled){activeMs=0;sent=-1;page=id();unavailable=false;start()}};note.append(label,btn);footer.append(note)}
  start();
})();
