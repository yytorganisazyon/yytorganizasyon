/* YYT publicly displayed images edited by the owner's admin panel. */
(function(){
  const keys = ["interaktif-oyunlar","sisme-parkurlar","maskot-animasyon","sahne-gosterileri","eglenceli-yarismalar","geleneksel-etkinlikler","atolyeler-ikramlar","robotlar-dev-kuklalar","ahsap-oyunlar","teknik-ekipman","yoresel-gosteriler"];
  const applyImg = (node, src) => { if(node && typeof src==="string" && src.startsWith("/assets/yyt/")) { node.src=src;node.removeAttribute("onerror"); } };
  fetch("/admin/icerik.json?version="+Date.now(),{cache:"no-store"}).then(r=>{if(!r.ok)throw Error("No config");return r.json()}).then(data=>{
    const imgs=data.images||{};
    if(location.pathname==="/" || location.pathname.endsWith("/index.html")){
      document.querySelectorAll("#hizmetler .grid>article").forEach((card,i)=>{
        const slug=keys[i], edit=(data.serviceTexts||{})[slug]||{};
        let cardImage=card.querySelector("img.service-photo");
        if(!cardImage&&["ahsap-oyunlar","atolyeler-ikramlar"].includes(slug)&&typeof imgs["kart-"+(i+1)]==="string"&&imgs["kart-"+(i+1)].startsWith("/assets/yyt/")){
          cardImage=document.createElement("img");
          cardImage.className="service-photo";
          cardImage.alt=slug==="atolyeler-ikramlar"?"İkramlıklarımız":"Ahşap Oyunlar";
          cardImage.loading="lazy";
          const placeholder=slug==="atolyeler-ikramlar"?card.querySelector(".yyt-ikram-home-cover"):null;
          if(placeholder)placeholder.replaceWith(cardImage);else card.prepend(cardImage);
        }
        applyImg(cardImage,imgs["kart-"+(i+1)]);
        if((data.hiddenServices||[]).includes(slug))card.style.display="none";
        const heading=card.querySelector("h3"),description=card.querySelector("p");
        if(heading&&typeof edit.title==="string")heading.textContent=edit.title;
        if(description&&typeof edit.description==="string")description.textContent=edit.description;
        if(heading&&typeof edit.title==="string"){const link=card.querySelector(".yyt-service-cover-link");if(link)link.setAttribute("aria-label",edit.title+" ayrıntılarını aç");}
        const details=Array.isArray(edit.items)?edit.items:({ 
          "interaktif-oyunlar":["Sumo","Gladyatör Parkuru","Rodeo","Canlı Langırt","Ayak Dartı","Penaltı"],
          "sisme-parkurlar":["Büyük macera parkurları","Engelli şişme parkurlar","Şişme kaydıraklar","Temalı şişme oyun alanları"],
          "maskot-animasyon":(data.mascots||[]).filter(m=>!(data.hiddenMascots||[]).includes(String(m.name||"").toLocaleLowerCase("tr"))).map(m=>m.name),
          "sahne-gosterileri":["Bubble Show","Jonglör","Tahta Bacak","İllüzyonist","Vantrolog","Kukla","Ateşbaz"],
          "eglenceli-yarismalar":["Klasik yarışmalar","Yetenek ve beceri yarışmaları","Çocuk ve aile yarışmaları","Yaratıcı atölyeler"],
          "geleneksel-etkinlikler":["Hacivat ve Karagöz","Nasrettin Hoca","Ramazan etkinlikleri","Geleneksel çocuk eğlenceleri"],
          "yoresel-gosteriler":["Takım Elbiseli Modern Kaşık Ekibi","Erkek Zeybek Ekibi","Karma Zeybek Ekibi","Şenlik Bando Ekibi","Mehter Takımı","Sıra Gecesi ve Halay Ekibi","Roman Dans Ekibi","Kılıç Kalkan Ekibi","Takım Elbiseli Zeybek Ekibi","Zeybek Eğitimi","Oyun Havası Eğitimi","Halay Eğitimi","Roman Havası Eğitimi"],
          "teknik-ekipman":["Sahne Temini","18 m² LED Ekran","Ses Sistemi Temini","Sis Makinesi ve Sis Efekti","Kuru Buz Makinesi ve Efekt Gösterimi","Açılışlara Zincir Balon Süsleme"],
          "atolyeler-ikramlar":["Pamuk Şeker","Popcorn (Patlamış Mısır)","Çubukta Waffle","Bardakta Meyveli Waffle","Çubukta Patates","Osmanlı Macunu","Osmanlı Ramazan Şerbeti","Limonata","Dondurma"]
        })[slug]||[];
        let list=card.querySelector(".yyt-card-details");
        if(!list){list=document.createElement("ul");list.className="yyt-card-details";list.style.cssText="padding:0 0 0 20px;margin:12px 16px 16px;text-align:left;font-size:14px;line-height:1.6";card.querySelector(".yyt-card-cta")?.before(list);}
        list.replaceChildren();if(slug!=="maskot-animasyon"){details.filter(v=>typeof v==="string"&&v.trim()).forEach(v=>{const li=document.createElement("li");li.textContent=v;list.append(li)});}else{list.remove();}
        if(edit.visible===false)card.style.display="none";
      });
      const target=document.querySelector("#hizmetler .grid");
      if(target){
        (data.customServices||[]).forEach(item=>{
          if(!item||typeof item.name!=="string")return;
          const card=document.createElement("article");
          card.className="yyt-service-clickable yyt-managed-service";
          card.style.cursor="pointer";
          
          if(item.src?.startsWith("/assets/yyt/")){
            const im=document.createElement("img");im.src=item.src;im.alt=item.name;im.className="service-photo";im.loading="lazy";card.append(im);
          }
          const title=document.createElement("h3");title.textContent=item.name;card.append(title);
          const p=document.createElement("p");p.textContent=item.description||"";card.append(p);if(Array.isArray(item.items)){const ul=document.createElement("ul");ul.className="yyt-card-details";ul.style.cssText="padding:0 0 0 20px;margin:10px 16px;text-align:left;font-size:14px;line-height:1.6";item.items.forEach(t=>{if(typeof t==="string"){const li=document.createElement("li");li.textContent=t;ul.append(li);}});card.append(ul);}
          if(item.link?.startsWith("/")){card.onclick=()=>{location.href=item.link};const a=document.createElement("a");a.href=item.link;a.textContent="Detayları gör";card.append(a);}
          target.append(card);
        });
      }
    }
    const slug=location.pathname.split("/").pop().replace(/\.html$/,"");
    if(keys.includes(slug)){
      const main=document.querySelector("main");
      const edit=(data.serviceTexts||{})[slug]||{};
      const h=main?.querySelector("h1"),lead=main?.querySelector(".lead");
      if(h&&typeof edit.title==="string")h.textContent=edit.title;
      if(lead&&typeof edit.description==="string")lead.textContent=edit.description;
      if(!["robotlar-dev-kuklalar","eglenceli-yarismalar","teknik-ekipman","yoresel-gosteriler"].includes(slug))applyImg(main?.querySelector(".hero-grid .photo img, .yyt-service-photo-card img"),imgs["kapak-"+slug]);
      if(slug==="interaktif-oyunlar"){
        const pics=main?.querySelectorAll(".gallery .tile img");
        applyImg(pics?.[0],imgs.sumo);
        applyImg(pics?.[1],imgs.gladyator);
      }
      if(slug==="maskot-animasyon"){
        const gallery=main?.querySelector(".yyt-mascot-gallery");
        if(gallery){
          const hidden=new Set((data.hiddenMascots||[]).map(n=>String(n).trim().toLocaleLowerCase("tr")));
          [...main.querySelectorAll("figure")].forEach(fig=>{const name=fig.querySelector("figcaption")?.textContent?.trim().toLocaleLowerCase("tr");if(name&&hidden.has(name)){fig.style.display="none";fig.dataset.yytHiddenMascot="1";}});
          (data.mascots||[]).forEach(item=>{
            if(!item||typeof item.name!=="string"||typeof item.src!=="string"||!item.src.startsWith("/assets/yyt/"))return;
            const entries=[...main.querySelectorAll("figure")];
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
      const detailed=(data.serviceImageDescriptions||{})[code];
      if(typeof detailed==="string"&&detailed.trim()){img.dataset.yytDescription=detailed.trim();if(["robotlar-dev-kuklalar","teknik-ekipman","yoresel-gosteriler"].includes(slug)){const p=img.closest("figure")?.querySelector("p");if(p)p.textContent=detailed.trim();}}
      const name=(data.serviceImageNames||{})[code];
      if(typeof name==="string"){
        const figure=img.closest("figure");
        const caption=figure?.querySelector("figcaption");
        if(caption)caption.textContent=name;
        const tileTitle=img.closest(".tile")?.querySelector("h2, h3");
        if(tileTitle)tileTitle.textContent=name;
        img.alt=name;
      }
    });
    if(keys.includes(slug)){
      const added=(data.extraServiceImages||{})[slug]||[];
      const main=document.querySelector("main");
      if(main&&added.length){
        let gallery=main.querySelector(".yyt-service-gallery");
        if(!gallery&&slug==="interaktif-oyunlar")gallery=main.querySelector(".gallery");
        if(!gallery){
          const section=document.createElement("section");section.className="panel yyt-service-generated";
          gallery=document.createElement("div");gallery.className="yyt-service-gallery";
          section.append(gallery);main.querySelector("h1")?.after(section);
        }
        if(slug==="atolyeler-ikramlar"&&main.querySelector(".yyt-ikram-card")){
          // Admin uploads are assigned to the nine existing treat cards instead of creating duplicates.
          const cards=[...main.querySelectorAll(".yyt-ikram-card")];
          const norm=v=>String(v||"").toLocaleLowerCase("tr-TR").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim();
          const used=new Set();
          added.forEach((item,i)=>{
            if(!item||!item.src?.startsWith("/assets/yyt/"))return;
            let card=cards.find(c=>!used.has(c)&&norm(c.querySelector("figcaption")?.textContent)===norm(item.name));
            if(!card)card=cards.find(c=>!used.has(c)&&norm(c.querySelector("figcaption")?.textContent).includes(norm(item.name))&&norm(item.name));
            if(!card)card=cards[i]&&!used.has(cards[i])?cards[i]:cards.find(c=>!used.has(c));
            if(!card)return;
            used.add(card);
            const existing=card.querySelector(".yyt-ikram-placeholder, img");
            const img=document.createElement("img");
            img.src=item.src;img.alt=card.querySelector("figcaption")?.textContent||item.name||"İkram fotoğrafı";
            img.loading="lazy";img.style.cssText="width:100%;height:220px;object-fit:cover;display:block;cursor:zoom-in";
            img.dataset.yytDescription=item.description||card.querySelector("p")?.textContent||"";
            existing?.replaceWith(img);
          });
        }else added.forEach(item=>{
          if(!item||!item.src?.startsWith("/assets/yyt/"))return;
          const card=document.createElement("figure");
          card.className="yyt-service-photo-card";
          card.dataset.yytExtraGallery="1";
          const image=document.createElement("img");
          image.src=item.src;image.alt=item.name||"Hizmet fotoğrafı";image.loading="lazy";
          if(typeof item.description==="string"&&item.description.trim())image.dataset.yytDescription=item.description.trim();
          const caption=document.createElement("figcaption");
          caption.textContent=item.name||"Hizmet fotoğrafı";
          card.append(image,caption);
          if(slug==="ahsap-oyunlar" && item.description?.trim()){
            const description=document.createElement("p");
            description.className="yyt-wood-game-description";
            description.textContent=(item.shortDescription||item.description).trim();
            card.append(description);
          }
          gallery.append(card);
        });
      }
    }
    // Arrange interactive-game photos without changing their images or descriptions.
    // Keep Rodeo first, followed by the uploaded Sumo and Gladiator photos.
    if(slug==="interaktif-oyunlar"){
      const gallery=document.querySelector("main .yyt-service-gallery, main .gallery");
      if(gallery){
        const wanted=[
          "Rodeo – Yetişkinler ve Çocuklar İçin",
          "Sumo Güreşi",
          "Gladyatör Arena",
          "Şut - Penaltı",
          "Futbol Sahası",
          "Ayak Dartı",
          "Canlı Langırt"
        ];
        const cards=[...gallery.children].filter(el=>el.matches("figure,article.tile"));
        const norm=value=>String(value||"").trim().toLocaleLowerCase("tr");
        const rank=el=>{
          const label=norm(el.querySelector("figcaption,h2,h3")?.textContent);
          const found=wanted.findIndex(name=>norm(name)===label);
          return found<0?wanted.length:found;
        };
        cards.sort((a,b)=>rank(a)-rank(b));
        cards.forEach(card=>gallery.append(card));
      }
    }
  }).catch(e=>console.warn("YYT görsel ayarları yüklenemedi",e));
})();