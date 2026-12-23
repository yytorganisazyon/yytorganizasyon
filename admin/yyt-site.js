/* YYT publicly displayed images edited by the owner's admin panel. */
(function(){
  const keys = ["interaktif-oyunlar","sisme-parkurlar","maskot-animasyon","sahne-gosterileri","eglenceli-yarismalar","geleneksel-etkinlikler","atolyeler-ikramlar"];
  const applyImg = (node, src) => { if(node && typeof src==="string" && src.startsWith("/assets/yyt/")) { node.src=src;node.removeAttribute("onerror"); } };
  fetch("/admin/icerik.json?version="+Date.now(),{cache:"no-store"}).then(r=>{if(!r.ok)throw Error("No config");return r.json()}).then(data=>{
    const imgs=data.images||{};
    if(location.pathname==="/" || location.pathname.endsWith("/index.html")){
      document.querySelectorAll("#hizmetler .grid>article").forEach((card,i)=>{applyImg(card.querySelector("img.service-photo"),imgs["kart-"+(i+1)]);if((data.hiddenServices||[]).includes(keys[i]))card.style.display="none";});
      const target=document.querySelector("#hizmetler .grid");
      if(target){
        (data.customServices||[]).forEach(item=>{
          if(!item||typeof item.name!=="string")return;
          const card=document.createElement("article");
          card.className="yyt-service-clickable yyt-managed-service";
          card.style.cursor="pointer";
          const small=document.createElement("small");small.textContent="HİZMETLER";
          if(item.src?.startsWith("/assets/yyt/")){
            const im=document.createElement("img");im.src=item.src;im.alt=item.name;im.className="service-photo";im.loading="lazy";card.append(small,im);
          }else card.append(small);
          const title=document.createElement("h3");title.textContent=item.name;card.append(title);
          const p=document.createElement("p");p.textContent=item.description||"";card.append(p);
          if(item.link?.startsWith("/")){card.onclick=()=>{location.href=item.link};const a=document.createElement("a");a.href=item.link;a.textContent="Detayları gör";card.append(a);}
          target.append(card);
        });
      }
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

    // Existing images in every service page can be replaced or hidden individually.
    const nativeImages=[...document.querySelectorAll("main img")].filter(el=>!el.closest("[data-yyt-extra-gallery]"));
    nativeImages.forEach((img,i)=>{
      const code=slug+":"+i;
      if((data.hiddenServiceImages||[]).includes(code)){img.closest("figure")?.remove()||img.remove();return;}
      applyImg(img,(data.serviceImageOverrides||{})[code]);
    });
    if(keys.includes(slug)){
      const added=(data.extraServiceImages||{})[slug]||[];
      if(added.length){
        const host=document.querySelector("main");
        if(host){
          const section=document.createElement("section");
          section.className="panel";
          section.dataset.yytExtraGallery="1";
          section.style.marginTop="28px";
          const title=document.createElement("h2");title.textContent="Diğer Fotoğraflar";section.append(title);
          const gallery=document.createElement("div");gallery.className="yyt-admin-gallery";
          gallery.style.cssText="display:grid;grid-template-columns:repeat(auto-fill,minmax(175px,1fr));gap:14px";
          added.forEach((item,i)=>{if(!item||!item.src?.startsWith("/assets/yyt/"))return;
            const card=document.createElement("figure");card.style.cssText="margin:0;border-radius:14px;overflow:hidden;background:#f8f5fd;border:1px solid #e8dcef";
            const image=document.createElement("img");image.src=item.src;image.alt=item.name||"Hizmet fotoğrafı";image.loading="lazy";image.style.cssText="width:100%;height:175px;object-fit:contain";
            const caption=document.createElement("figcaption");caption.textContent=item.name||"Hizmet fotoğrafı";caption.style.cssText="padding:9px;font-weight:600";
            card.append(image,caption);gallery.append(card);
          });section.append(gallery);host.append(section);
        }
      }
    }
  }).catch(e=>console.warn("YYT görsel ayarları yüklenemedi",e));
})();