/* YYT publicly displayed images edited by the owner's admin panel. */
(function(){
  const keys = ["interaktif-oyunlar","sisme-parkurlar","maskot-animasyon","sahne-gosterileri","eglenceli-yarismalar","geleneksel-etkinlikler","atolyeler-ikramlar"];
  const applyImg = (node, src) => { if(node && typeof src==="string" && src.startsWith("/assets/yyt/")) { node.src=src;node.removeAttribute("onerror"); } };
  fetch("/admin/icerik.json?version="+Date.now(),{cache:"no-store"}).then(r=>{if(!r.ok)throw Error("No config");return r.json()}).then(data=>{
    const imgs=data.images||{};
    if(location.pathname==="/" || location.pathname.endsWith("/index.html")){
      document.querySelectorAll("#hizmetler .grid>article").forEach((card,i)=>applyImg(card.querySelector("img.service-photo"),imgs["kart-"+(i+1)]));
    }
    const slug=location.pathname.split("/").pop().replace(/\.html$/,"");
    if(keys.includes(slug)){
      const main=document.querySelector("main");
      applyImg(main?.querySelector(".hero-grid .photo img"),imgs["kapak-"+slug]);
      if(slug==="interaktif-oyunlar"){
        const pics=main?.querySelectorAll(".gallery .tile img");
        applyImg(pics?.[0],imgs.sumo);
        applyImg(pics?.[1],imgs.gladyator);
      }
      if(slug==="maskot-animasyon"){
        const gallery=main?.querySelector(".yyt-mascot-gallery");
        if(gallery){
          const hidden=new Set((data.hiddenMascots||[]).map(n=>String(n).trim().toLocaleLowerCase("tr")));
          [...gallery.querySelectorAll("figure")].forEach(fig=>{const name=fig.querySelector("figcaption")?.textContent?.trim().toLocaleLowerCase("tr");if(hidden.has(name))fig.remove();});
          (data.mascots||[]).forEach(item=>{
            if(!item||typeof item.name!=="string"||typeof item.src!=="string"||!item.src.startsWith("/assets/yyt/"))return;
            const entries=[...gallery.querySelectorAll("figure")];
            const existing=entries.find(fig=>fig.querySelector("figcaption")?.textContent?.trim().toLocaleLowerCase("tr")===item.name.trim().toLocaleLowerCase("tr"));
            if(hidden.has(item.name.trim().toLocaleLowerCase("tr")))return;
            if(existing){const im=existing.querySelector("img");applyImg(im,item.src);}
            else{
              const fig=document.createElement("figure"),img=document.createElement("img"),cap=document.createElement("figcaption");
              img.src=item.src;img.alt=item.name;img.loading="lazy";cap.textContent=item.name;fig.append(img,cap);gallery.append(fig);
            }
          });
        }
      }
    }
  }).catch(e=>console.warn("YYT görsel ayarları yüklenemedi",e));
})();