/* YYT publicly displayed images edited by the owner's admin panel. */
(function(){
  const keys = ["interaktif-oyunlar","sisme-parkurlar","maskot-animasyon","sahne-gosterileri","eglenceli-yarismalar","geleneksel-etkinlikler","atolyeler-ikramlar","robotlar-dev-kuklalar","ahsap-oyunlar","teknik-ekipman","yoresel-gosteriler","etkinliklerimiz"];
  const applyImg = (node, src) => { if(node && typeof src==="string" && src.startsWith("/assets/yyt/")) { node.src=src;node.removeAttribute("onerror"); } };
  fetch("/admin/icerik.json?version="+Date.now(),{cache:"no-store"}).then(r=>{if(!r.ok)throw Error("No config");return r.json()}).then(data=>{
    const imgs=data.images||{};
    if(location.pathname==="/" || location.pathname.endsWith("/index.html")){
      document.querySelectorAll("#hizmetler .grid>article").forEach((card,i)=>{
        const slug=card.dataset.serviceLink?.split("/").pop().replace(/\.html$/,"")||keys[i]; if(["sisme-oyunlar","animator-palyaco-ekipleri"].includes(slug))return; const oldIndex=keys.indexOf(slug); const edit=(data.serviceTexts||{})[slug]||{};
        let cardImage=card.querySelector("img.service-photo");
        if(!cardImage&&["ahsap-oyunlar","atolyeler-ikramlar"].includes(slug)&&typeof imgs["kart-"+(oldIndex+1)]==="string"&&imgs["kart-"+(oldIndex+1)].startsWith("/assets/yyt/")){
          cardImage=document.createElement("img");
          cardImage.className="service-photo";
          cardImage.alt=slug==="atolyeler-ikramlar"?"İkramlıklarımız":"Ahşap Oyunlar";
          cardImage.loading="lazy";
          const placeholder=slug==="atolyeler-ikramlar"?card.querySelector(".yyt-ikram-home-cover"):null;
          if(placeholder)placeholder.replaceWith(cardImage);else card.prepend(cardImage);
        }
        applyImg(cardImage,imgs["kart-"+(oldIndex+1)]);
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
          "etkinliklerimiz":["Kış Etkinlikleri","Yaz Etkinlikleri","Çocuk Tiyatroları","Sevimli Maskotlarla Sahne Gösterisi","Çocuk Şenliği – Şişme Oyunlar","Nasrettin Hoca","Hacivat ve Karagöz","Keloğlan ve Masalları","Sevimli Maskotlar","Bumblebee, Optimus Prime ve Palyaço"],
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
      if(!["robotlar-dev-kuklalar","eglenceli-yarismalar","teknik-ekipman","yoresel-gosteriler","etkinliklerimiz"].includes(slug))applyImg(main?.querySelector(".hero-grid .photo img, .yyt-service-photo-card img"),imgs["kapak-"+slug]);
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

    if(slug==="sisme-oyunlar"){
      const short={"Tek Kaydırak":"Çocuklar için renkli şişme kaydırak.","Miki Mini parkur":"Miniklere özel temalı oyun parkuru.","Minions Çift Kaydıraklı":"Çift kaydıraklı temalı parkur.","Seyyar Salıncak – 6 Kişilik":"Altı kişilik seyyar salıncak.","Şut - Penaltı":"Hedefe isabetli şut yarışması.","Ayak Dartı":"Futbol topuyla dev dart hedefi.","Futbol Sahası":"Şişme futbol sahasında takım maçları.","Canlı Langırt":"İnsanlarla oynanan dev langırt.","Gladyatör Arena":"Denge ve eğlenceli mücadele.","Sumo Güreşi":"Yumuşak kostümlerle sumo yarışması.","Rodeo – Yetişkinler ve Çocuklar İçin":"Mekanik boğa üzerinde denge eğlencesi."};
      document.querySelectorAll("[data-game-group]").forEach(gallery=>{
        const group=gallery.dataset.gameGroup;
        gallery.querySelectorAll("[data-original-key]").forEach(card=>{
          const code=card.dataset.originalKey;
          if((data.hiddenServiceImages||[]).includes(code)){card.remove();return;}
          const image=card.querySelector("img"),caption=card.querySelector("figcaption");
          applyImg(image,(data.serviceImageOverrides||{})[code]);
          const name=(data.serviceImageNames||{})[code];
          if(name){caption.textContent=name;image.alt=name;}
          const desc=(data.serviceImageDescriptions||{})[code];
          if(desc){image.dataset.yytDescription=desc;card.querySelector("p").textContent=desc;}
        });
        const entries=data.extraServiceImages?.[group];
        if(!Array.isArray(entries))return;
        const order=["Rodeo","Sumo","Gladyatör","Şut","Futbol","Ayak","Canlı"];
        const rank=item=>{const n=order.findIndex(name=>item.name?.startsWith(name));return n<0?order.length:n};
        const sorted=group==="interaktif-oyunlar"?[...entries].sort((a,b)=>rank(a)-rank(b)):entries;
        gallery.querySelectorAll("[data-yyt-extra-gallery]").forEach(card=>card.remove());
        sorted.forEach(item=>{
          if(!item?.src?.startsWith("/assets/yyt/"))return;
          const fig=document.createElement("figure");fig.className="yyt-service-photo-card";fig.dataset.yytExtraGallery="1";
          const img=document.createElement("img");img.src=item.src;img.loading="lazy";img.alt=item.name;img.dataset.yytDescription=item.description||"";
          const cap=document.createElement("figcaption");cap.textContent=item.name;
          const p=document.createElement("p");p.textContent=item.shortDescription||short[item.name]||item.description||"";
          fig.append(img,cap,p);gallery.append(fig);
        });
      });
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

/* YYT ortak hizmet başlığı: mevcut logo ve teklif sepeti korunarak bütün hizmetlere hızlı erişim. */
(function(){
  const path=location.pathname, service=/^\/hizmetler\/[^/]+(?:\.html)?\/?$/.test(path);
  if(!service)return;
  const header=document.querySelector("header"),main=document.querySelector("main"),logo=header?.querySelector("a:has(img)");
  if(!header||!main||!logo||header.classList.contains("yyt-shared-header"))return;
  document.body.classList.add("yyt-has-shared-header");
  const css=document.createElement("style");css.id="yyt-shared-header-style";css.textContent="\nheader.yyt-shared-header{box-sizing:border-box;position:sticky;top:0;z-index:50;width:100%;max-width:none;margin:0;background:linear-gradient(90deg,#fff5e9,#ffe6f4,#ede2ff)!important;border-bottom:3px solid #ffb345!important;box-shadow:0 5px 22px #55209925!important}\nheader.yyt-shared-header .yyt-shared-top{display:flex;align-items:center;justify-content:space-between;gap:14px;max-width:1060px;margin:0 auto;padding:5px 24px;min-height:110px;box-sizing:border-box}\nheader.yyt-shared-header .yyt-shared-greeting{flex:1;min-width:0;color:#51217c;font:650 14px/1.4 system-ui,sans-serif}\nheader.yyt-shared-header .yyt-shared-logo{margin-left:auto;flex:0 0 auto;display:block;border:0!important;padding:0!important;background:transparent!important;box-shadow:none!important}\nheader.yyt-shared-header .yyt-shared-logo img{display:block;width:290px!important;height:100px!important;max-width:100%!important;object-fit:contain!important;mix-blend-mode:multiply;background:transparent!important;filter:contrast(1.08) saturate(1.12)}\n.yyt-shared-banner,.yyt-shared-service-menu{box-sizing:border-box;font-family:system-ui,sans-serif;max-width:1060px;width:calc(100% - 32px);margin:12px auto 0}\n.yyt-shared-banner{position:relative;overflow:hidden;border-radius:16px;padding:15px 24px 13px;background:radial-gradient(circle at 80% 20%,#f33d98 0%,transparent 40%),radial-gradient(circle at 10% 95%,#7454f4 0%,transparent 45%),linear-gradient(120deg,#23105c,#6929af 65%,#a22b8a);color:white}\n.yyt-shared-banner .yyt-shared-eyebrow{display:block;text-align:center;letter-spacing:2px;font-size:11px;font-weight:800;margin:0 0 4px;color:#fff}\n.yyt-shared-banner .yyt-shared-title{display:block;max-width:850px;font-size:clamp(27px,3.2vw,42px);line-height:1.1;margin:0 0 6px;letter-spacing:-1px;color:#fff;font-weight:800}\n.yyt-shared-banner .yyt-shared-title span{color:#ffde68}\n.yyt-shared-banner p{margin:0 0 7px;color:#fff3fd;font-size:clamp(14px,1.3vw,16px);line-height:1.4}\n.yyt-shared-banner .yyt-shared-actions{display:flex;align-items:center;flex-wrap:wrap;gap:8px}\n.yyt-shared-banner .yyt-shared-actions a{display:inline-flex;align-items:center;justify-content:center;min-height:34px;padding:7px 14px;border:1px solid transparent;border-radius:8px;background:linear-gradient(110deg,#ffdc64,#ff9b42);color:#251343;font:800 14px/1.3 system-ui;text-decoration:none}\n.yyt-shared-banner .yyt-shared-actions a:last-child{border-color:#fff;color:white;background:transparent}\n.yyt-shared-service-menu{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:9px;padding:12px;background:white;border:1px solid #e8d9f3;border-radius:14px;box-shadow:0 5px 18px #43205d12;margin-top:22px;margin-bottom:8px}\n.yyt-shared-service-menu a{display:inline-flex;align-items:center;justify-content:center;text-align:center;padding:8px 12px;border-radius:9px;background:#f4eafa;color:#4d2677;font:750 13px/1.4 system-ui;text-decoration:none}\n.yyt-shared-service-menu a:hover,.yyt-shared-service-menu a:focus-visible,.yyt-shared-service-menu a[aria-current=\"page\"]{background:#672b99;color:#fff}\nbody.yyt-has-shared-header main{scroll-margin-top:170px}\nbody.yyt-has-shared-header main [id]{scroll-margin-top:170px}\n@media(max-width:700px){header.yyt-shared-header .yyt-shared-top{min-height:85px;padding:5px 14px;gap:8px}header.yyt-shared-header .yyt-shared-logo img{width:190px!important;height:75px!important}header.yyt-shared-header .yyt-shared-greeting{font-size:12px}.yyt-shared-banner,.yyt-shared-service-menu{width:calc(100% - 20px)}.yyt-shared-banner{padding:15px 16px 13px}.yyt-shared-banner .yyt-shared-title{font-size:27px}}\n@media(max-width:600px){.yyt-shared-service-menu{gap:6px;padding:9px;margin-top:14px}.yyt-shared-service-menu a{font-size:12px;padding:7px 9px}body.yyt-has-shared-header main [id]{scroll-margin-top:135px}}\n";document.head.append(css);
  header.classList.add("yyt-shared-header");
  const top=document.createElement("div");top.className="yyt-shared-top";
  const greeting=document.createElement("span");greeting.className="yyt-shared-greeting";greeting.textContent="🎄 Yeni yıl coşkusu YYT ile başlıyor! ✨";
  logo.classList.add("yyt-shared-logo");logo.href="/";logo.setAttribute("aria-label","YYT Animasyon Organizasyon ana sayfa");
  top.append(greeting,logo);header.replaceChildren(top);
  const banner=document.createElement("div");banner.className="yyt-shared-banner";banner.innerHTML="<small class=\"yyt-shared-eyebrow\">ANİMASYON • EĞLENCE • ETKİNLİK</small><div class=\"yyt-shared-title\">Her etkinliğe <span>unutulmaz bir eğlence.</span></div><p>Oteller, belediyeler, okullar ve festivaller için profesyonel animasyon, oyun parkları ve sahne gösterileri.</p><div class=\"yyt-shared-actions\"><a href=\"https://wa.me/905557950118\">Teklif alın</a><a href=\"/#hizmetler\">Hizmetleri keşfedin</a></div>";
  const nav=document.createElement("nav");nav.className="yyt-shared-service-menu";nav.setAttribute("aria-label","Tüm hizmetlere hızlı erişim");
  const links=[["/","Ana Sayfa"],["/#hizmetler","Hizmetler"],["/hakkimizda.html","Hakkımızda"],["/nasil-calisiyoruz.html","Nasıl Çalışıyoruz?"],["/#iletisim","İletişim"],["/hizmetler/sisme-oyunlar.html","Şişme Oyunlar"],["/hizmetler/animator-palyaco-ekipleri.html","Animatör ve Palyaço Ekiplerimiz"],["/hizmetler/maskot-animasyon.html","Maskotlarımız"],["/hizmetler/robotlar-dev-kuklalar.html","Robotlar ve Dev Kuklalar"],["/hizmetler/sahne-gosterileri.html","Sahne Şovlarımız"],["/hizmetler/atolyeler-ikramlar.html","İkramlıklarımız"],["/hizmetler/ahsap-oyunlar.html","Ahşap Oyunlar"],["/hizmetler/geleneksel-etkinlikler.html","Geleneksel Etkinlikler"],["/hizmetler/eglenceli-yarismalar.html","Yarışmalar ve Atölyeler"],["/hizmetler/teknik-ekipman.html","Ekipman Temini"],["/hizmetler/yoresel-gosteriler.html","Yöresel Gösteriler ve Eğitimler"],["/hizmetler/etkinliklerimiz.html","Etkinliklerimiz"]];
  const current=path.replace(/\.html\/?$/,"").replace(/\/$/,"");
  links.forEach(([href,label])=>{const a=document.createElement("a");a.href=href;a.textContent=label;if(href.startsWith("/hizmetler/")&&href.replace(/\.html$/,"")===current)a.setAttribute("aria-current","page");nav.append(a)});
  main.before(banner,nav);
})();

/* YYT teklif sepeti: fiyat ve ödeme yok; yalnızca WhatsApp teklif talebi. */
(function(){
  "use strict";
  const path=location.pathname, home=path==="/"||path==="/index.html", service=/^\/hizmetler\/[^/]+(?:\.html)?\/?$/.test(path);
  if(!home&&!service)return;
  const key="yyt.quote.cart.v1", ageKey="yyt.quote.audience.v1";
  const ageOptions=[["0-3","0–3 yaş"],["4-6","4–6 yaş"],["7-12","7–12 yaş"],["13-17","13–17 yaş (gençler)"],["adult","Yetişkinler (18+)"],["family","Çocuklar ve aileler"]];
  const ageLabels=Object.fromEntries(ageOptions);
  const allAges=ageOptions.map(v=>v[0]);
  const ages=(...values)=>values;
  const categoryAges={
    "sisme-parkurlar":ages("4-6","7-12","family"),
    "interaktif-oyunlar":ages("7-12","13-17","adult","family"),
    "maskot-animasyon":ages("0-3","4-6","7-12","family"),
    "robotlar-dev-kuklalar":ages("4-6","7-12","13-17","family"),
    "sahne-gosterileri":allAges,
    "atolyeler-ikramlar":ages("4-6","7-12","13-17","adult","family"),
    "ahsap-oyunlar":ages("4-6","7-12","13-17","adult","family"),
    "geleneksel-etkinlikler":allAges,
    "eglenceli-yarismalar":ages("4-6","7-12","13-17","adult","family"),
    "teknik-ekipman":allAges,
    "yoresel-gosteriler":allAges
  };
  const slugOf=value=>String(value||"").split("/").pop().replace(/\.html$/,"");
  const currentSlug=slugOf(path);
  const simple=s=>String(s||"").toLocaleLowerCase("tr");
  function recommendedFor(slug,name){
    const n=simple(name);
    switch(slug){
      case "sisme-parkurlar":return categoryAges[slug];
      case "interaktif-oyunlar":
        return /rodeo|sumo|gladyatör/.test(n)?ages("13-17","adult"):categoryAges[slug];
      case "maskot-animasyon":return categoryAges[slug];
      case "robotlar-dev-kuklalar":return categoryAges[slug];
      case "sahne-gosterileri":
        if(/ateşbaz|alev|ateş/.test(n))return ages("adult");
        if(/baloncuk|bubble|kukla/.test(n))return allAges;
        return ages("4-6","7-12","13-17","adult","family");
      case "ahsap-oyunlar":
        return /halka atma|hedef tutturma/.test(n)?categoryAges[slug]:ages("7-12","13-17","adult","family");
      case "eglenceli-yarismalar":
        if(/aile/.test(n))return ages("family");
        if(/yüz boyama|sosis balon|resim|oyun hamuru|kukla yapımı|maske tasarım|mini disko|rüzgâr gülü/.test(n))return ages("4-6","7-12","family");
        if(/turnuvası|genel kültür|karaoke|halat çekme/.test(n))return ages("7-12","13-17","adult","family");
        if(/sinema|darbuka|dans yarışması|yetenek şovu|akıl ve zekâ/.test(n))return ages("4-6","7-12","13-17","adult","family");
        return ages("7-12","13-17","adult","family");
      case "geleneksel-etkinlikler":
        if(/hacivat|karagöz|keloğlan|nasrettin/.test(n))return ages("4-6","7-12","13-17","adult","family");
        if(/macunu|şerbetçi/.test(n))return ages("4-6","7-12","13-17","adult","family");
        return allAges;
      case "yoresel-gosteriler":
        return /eğitimi/.test(n)?ages("7-12","13-17","adult","family"):allAges;
      default:return categoryAges[slug]||null;
    }
  }
  function readAges(){try{const data=JSON.parse(localStorage.getItem(ageKey)||"[]");return Array.isArray(data)?allAges.filter(v=>data.includes(v)):[]}catch{return []}}
  let selectedAges=readAges(),showAll=false,ageButtons=[],filterNotice,showAllButton;
  const matchAges=values=>!selectedAges.length||!values||selectedAges.some(v=>values.includes(v));
  function applyFilter(){
    // Age selections are only quote details, never a catalog filter.
    buttons.forEach((item,b)=>{if(b.isConnected)b.parentElement.classList.remove("yyt-age-filtered")});
  }
  function syncAgeUI(){
    ageButtons=ageButtons.filter(b=>b.isConnected);
    ageButtons.forEach(b=>b.setAttribute("aria-pressed",String(selectedAges.includes(b.dataset.yytAge))));
    applyFilter();
  }
  function toggleAge(value){
    selectedAges=selectedAges.includes(value)?selectedAges.filter(v=>v!==value):allAges.filter(v=>selectedAges.includes(v)||v===value);
    showAll=false;try{localStorage.setItem(ageKey,JSON.stringify(selectedAges))}catch{}
    syncAgeUI();
  }
  function makeAgePicker(inCart){
    const fieldset=el("fieldset","yyt-age-picker"+(inCart?" yyt-age-in-cart":""));
    const legend=el("legend","","Etkinlik kimler için?");fieldset.append(legend);
    const choices=el("div","yyt-age-options");
    ageOptions.forEach(([value,label])=>{
      const b=button("yyt-age-choice",label);b.dataset.yytAge=value;b.setAttribute("aria-pressed",String(selectedAges.includes(value)));b.onclick=()=>toggleAge(value);ageButtons.push(b);choices.append(b);
    });
    const clear=button("yyt-age-clear","Seçimi temizle");clear.onclick=()=>{selectedAges=[];showAll=false;try{localStorage.setItem(ageKey,"[]")}catch{}syncAgeUI()};
    choices.append(clear);fieldset.append(choices);
    if(!inCart){
      filterNotice=el("p","yyt-age-notice","");filterNotice.setAttribute("aria-live","polite");filterNotice.hidden=true;
      showAllButton=button("yyt-age-show","Tüm hizmetleri göster");showAllButton.hidden=true;showAllButton.onclick=()=>{showAll=!showAll;applyFilter()};
      const footer=el("div","yyt-age-footer");footer.append(filterNotice,showAllButton);fieldset.append(footer);
      fieldset.append(el("p","yyt-age-help","Birden fazla yaş grubu seçebilirsiniz. Öneriler geneldir; kesin uygunluk, yaş, boy ve etkinlik koşullarına göre belirlenir."));
    }
    return fieldset;
  }
  const clean=s=>String(s||"").trim().replace(/\s+/g," ").slice(0,180);
  const idFor=(category,name)=>clean(category).toLocaleLowerCase("tr")+"::"+clean(name).toLocaleLowerCase("tr");
  function read(){try{const a=JSON.parse(localStorage.getItem(key)||"[]");return Array.isArray(a)?a.filter(x=>x&&typeof x.name==="string"&&typeof x.category==="string").map(x=>({name:clean(x.name),category:clean(x.category)})):[]}catch{return []}}
  let items=read(), buttons=new Map(), cart, counter, list, empty, send, status, floating;
  function save(){try{localStorage.setItem(key,JSON.stringify(items))}catch{}}
  function el(tag,cls,txt){const node=document.createElement(tag);if(cls)node.className=cls;if(txt!==undefined)node.textContent=txt;return node}
  function button(cls,txt){const b=el("button",cls,txt);b.type="button";return b}
  function paintButton(b,item){const selected=items.some(x=>idFor(x.category,x.name)===idFor(item.category,item.name));const label=selected?"✓ Teklife Eklendi":"+ Teklife Ekle";if(b.textContent!==label)b.textContent=label;b.setAttribute("aria-pressed",String(selected));b.classList.toggle("yyt-quote-selected",selected)}
  function render(){
    counter.textContent=String(items.length);floating.textContent="Teklif Sepeti ("+items.length+")";
    buttons.forEach((item,b)=>{if(!b.isConnected)buttons.delete(b);else paintButton(b,item)});
    list.replaceChildren();empty.hidden=items.length>0;send.disabled=!items.length;
    items.forEach(item=>{
      const row=el("li","yyt-quote-row"),title=el("div","");title.append(el("strong","",item.name),el("span","yyt-quote-category",item.category));
      const remove=button("yyt-quote-remove","Kaldır");remove.setAttribute("aria-label",item.name+" tekliften kaldır");remove.onclick=()=>toggle(item);
      row.append(title,remove);list.append(row);
    });
  }
  function toggle(item){
    const id=idFor(item.category,item.name),found=items.some(x=>idFor(x.category,x.name)===id);
    items=found?items.filter(x=>idFor(x.category,x.name)!==id):[...items,item];
    save();render();status.textContent=item.name+(found?" tekliften kaldırıldı.":" teklif sepetine eklendi.");
  }
  function attach(card,category,name){
    name=clean(name);category=clean(category);if(!name||!category)return;
    const item={name,category};let b=Array.from(card.children).find(x=>x.classList.contains("yyt-quote-add"));
    if(!b){b=button("yyt-quote-add","+ Teklife Ekle");card.append(b);b.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();toggle(buttons.get(b))});}
    buttons.set(b,item);paintButton(b,item);
  }
  function scan(){
    if(home){document.querySelectorAll("#hizmetler .grid>article").forEach(card=>attach(card,"Genel hizmet talebi",card.querySelector("h3")?.textContent));return}
    const main=document.querySelector("main");if(!main)return;
    const category=main.querySelector("h1")?.textContent||"Hizmet";
    main.querySelectorAll("figure,article.tile,article.yyt-fire-show").forEach(card=>{
      if(card.matches("figure.yyt-fire-photo")||card.closest("[data-yyt-hidden-mascot]"))return;
      if(card.matches("figure")&&!card.querySelector("figcaption"))return;
      const title=card.matches("figure")?card.querySelector("figcaption"):card.querySelector("h2,h3");
      attach(card,category,title?.textContent);
    });
  }
  function boot(){
    if(document.getElementById("yyt-quote-dialog"))return;
    const css=el("style");css.textContent=`
      .yyt-quote-add,.yyt-quote-open,.yyt-quote-float,#yyt-quote-dialog button{font:750 14px/1.3 system-ui,sans-serif;cursor:pointer;box-sizing:border-box}
      .yyt-quote-add{position:relative!important;z-index:25!important;pointer-events:auto!important;display:block!important;width:calc(100% - 16px)!important;margin:8px auto 12px!important;padding:10px 8px!important;border-radius:10px!important;border:1px solid #7734ba!important;background:#7734ba!important;color:white!important;min-height:40px}
      .yyt-quote-add.yyt-quote-selected{background:#e8f7ee!important;border-color:#168344!important;color:#116b36!important}
      .yyt-quote-add:focus-visible,.yyt-quote-open:focus-visible,.yyt-quote-float:focus-visible{outline:3px solid #f4a93a;outline-offset:2px}
      .yyt-quote-bar{display:flex!important;justify-content:flex-end!important;max-width:1060px;margin:auto;padding:4px 16px 8px;position:relative;z-index:30}
      .yyt-quote-open,.yyt-quote-float{border:0;border-radius:30px;color:white;background:#60309a;padding:9px 15px;display:inline-flex;align-items:center;gap:7px;box-shadow:0 3px 10px #331a5740}
      .yyt-quote-open span{background:white;color:#60309a;border-radius:20px;min-width:23px;text-align:center;padding:2px 5px}
      .yyt-quote-float{position:fixed;bottom:18px;left:14px;z-index:1000;max-width:48vw}
      .yyt-quote-float[hidden],#yyt-quote-dialog [hidden]{display:none!important}
      #yyt-quote-dialog{box-sizing:border-box;border:0;border-radius:18px;padding:20px;width:min(94vw,510px);max-height:min(92dvh,850px);overflow:auto;color:#331a57;background:#fff;margin:auto;box-shadow:0 20px 80px #24183b55;font:15px/1.45 system-ui,sans-serif}
      #yyt-quote-dialog::backdrop{background:#12072199}
      #yyt-quote-dialog .yyt-quote-head{display:flex;align-items:center;justify-content:space-between;gap:10px}
      #yyt-quote-dialog h2{font:800 24px/1.2 system-ui;margin:0;color:#331a57}
      #yyt-quote-dialog .yyt-quote-close,#yyt-quote-dialog .yyt-quote-remove{background:#f2ebf9;border:0;border-radius:9px;color:#522283;padding:9px 12px}
      #yyt-quote-dialog ul{list-style:none;padding:0;margin:14px 0;max-height:30dvh;overflow:auto}
      #yyt-quote-dialog .yyt-quote-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 0;border-bottom:1px solid #eee;overflow-wrap:anywhere}
      #yyt-quote-dialog .yyt-quote-category{display:block;font-size:12px;color:#765987}
      #yyt-quote-dialog form{display:grid;gap:10px}
      #yyt-quote-dialog label{display:grid;gap:4px;font-weight:700;font-size:13px}
      #yyt-quote-dialog input,#yyt-quote-dialog textarea{box-sizing:border-box;width:100%;min-width:0;border:1px solid #cfc1dd;border-radius:8px;padding:10px;color:#25163c;background:white;font:400 16px system-ui}
      #yyt-quote-dialog textarea{resize:vertical;min-height:65px}
      #yyt-quote-dialog .yyt-quote-send{background:#168344;color:#fff;border:0;border-radius:10px;padding:14px;font-size:15px}
      #yyt-quote-dialog .yyt-quote-send:disabled{opacity:.5;cursor:not-allowed}
      #yyt-quote-dialog p{margin:8px 0;color:#67556f;font-size:13px}
      .yyt-age-picker{min-width:0;box-sizing:border-box;margin:8px 0 18px;padding:12px 14px 10px;border:1px solid #e2d5ef;border-radius:14px;background:#fff;color:#41206b;max-width:100%}
      .yyt-age-picker legend{font:800 17px/1.3 system-ui,sans-serif;padding:0 6px;color:#51217c}
      .yyt-age-options{display:flex;flex-wrap:wrap;gap:7px}
      .yyt-age-choice,.yyt-age-clear,.yyt-age-show{min-height:38px;box-sizing:border-box;padding:8px 12px;border-radius:22px;border:1px solid #d9c7ec;background:#f7f0fd;color:#50247c;font:700 13px/1.3 system-ui,sans-serif;cursor:pointer}
      .yyt-age-choice[aria-pressed="true"]{background:#7734ba;color:white;border-color:#7734ba}
      .yyt-age-clear,.yyt-age-show{background:white;border-color:#bca5d8}
      .yyt-age-choice:focus-visible,.yyt-age-clear:focus-visible,.yyt-age-show:focus-visible{outline:3px solid #ffb345;outline-offset:2px}
      .yyt-age-footer{display:flex;align-items:center;flex-wrap:wrap;gap:8px;justify-content:space-between}
      .yyt-age-picker .yyt-age-notice,.yyt-age-picker .yyt-age-help{font:500 12px/1.4 system-ui,sans-serif;color:#67556f;margin:8px 0 2px}
      .yyt-age-picker [hidden],.yyt-age-filtered{display:none!important}
      .yyt-age-in-cart{margin:2px 0;padding:9px}
      @media(max-width:550px){.yyt-age-picker{padding:10px;margin:8px 0 14px}.yyt-age-choice,.yyt-age-clear,.yyt-age-show{font-size:12px;padding:8px 10px}}
      .yyt-quote-status{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
      @media(max-width:550px){.yyt-quote-add{font-size:12px;padding:9px 3px!important}.yyt-quote-bar{padding:2px 10px 6px}.yyt-quote-open{font-size:12px}.yyt-quote-float{left:8px;bottom:12px;padding:10px;font-size:12px}}
    `;document.head.append(css);
    const bar=el("div","yyt-quote-bar"),open=button("yyt-quote-open","🛒 Teklif Sepeti ");counter=el("span","","0");open.append(counter);bar.append(open);
    const header=document.querySelector("header");if(header)header.append(bar);else document.body.prepend(bar);
    floating=button("yyt-quote-float","Teklif Sepeti (0)");floating.hidden=true;document.body.append(floating);
    if("IntersectionObserver" in window)new IntersectionObserver(([entry])=>{floating.hidden=entry.isIntersecting},{threshold:0.1}).observe(bar);
    status=el("div","yyt-quote-status");status.setAttribute("role","status");document.body.append(status);
    cart=el("dialog");cart.id="yyt-quote-dialog";cart.setAttribute("aria-labelledby","yyt-quote-title");
    const heading=el("div","yyt-quote-head"),h=el("h2","","Teklif Sepeti");h.id="yyt-quote-title";
    const close=button("yyt-quote-close","Kapat ✕");close.onclick=()=>cart.close();heading.append(h,close);
    empty=el("p","","Henüz hizmet seçmediniz. İstediğiniz hizmetleri Teklife Ekle butonuyla seçebilirsiniz.");
    list=el("ul");
    const form=el("form");form.append(makeAgePicker(true));
    function field(title,name,type,placeholder,max){const label=el("label","",title),input=el(type==="textarea"?"textarea":"input");if(type!=="textarea")input.type=type;input.name=name;if(placeholder)input.placeholder=placeholder;if(max)input.maxLength=max;label.append(input);form.append(label);return input}
    const date=field("Etkinlik tarihi","date","date");
    const place=field("Etkinlik yeri / şehir","place","text","Örn. Afyonkarahisar, otel",140);
    const people=field("Tahmini kişi sayısı","people","number","Örn. 100");people.min="1";people.max="100000";
    const note=field("Ek not (isteğe bağlı)","note","textarea","Etkinlik türü, süre veya özel istekler",600);
    send=button("yyt-quote-send","WhatsApp'tan Teklif Al");send.type="submit";form.append(send);
    form.addEventListener("submit",event=>{
      event.preventDefault();if(!items.length)return;
      const formatted=date.value?date.value.split("-").reverse().join("."):"Henüz belirlenmedi";
      const lines=["Merhaba YYT Animasyon Organizasyon, aşağıdaki hizmetler için teklif almak istiyorum.","","Seçtiğim hizmetler:",...items.map((x,i)=>(i+1)+". "+x.name+" ("+x.category+")"),"","Etkinlik tarihi: "+formatted,"Etkinlik yeri: "+(place.value.trim()||"Henüz belirlenmedi"),"Kişi sayısı: "+(people.value||"Henüz belirlenmedi"),"Yaş grubu / katılımcılar: "+(selectedAges.map(v=>ageLabels[v]).join(", ")||"Henüz belirlenmedi"),...(note.value.trim()?["Ek not: "+note.value.trim()]:[])];
      location.assign("https://wa.me/905557950118?text="+encodeURIComponent(lines.join("\n")));
    });
    cart.append(heading,empty,list,form,el("p","","Ödeme yapılmaz. WhatsApp'ta açılan hazır mesajı siz gönderirsiniz."));document.body.append(cart);
    open.onclick=floating.onclick=()=>{render();if(!cart.open)cart.showModal()};
    cart.addEventListener("click",e=>{if(e.target===cart){const r=cart.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)cart.close()}});
    const root=document.querySelector(home?"#hizmetler":"main");
    scan();render();syncAgeUI();
    if(root)new MutationObserver(()=>{scan();buttons.forEach((_,b)=>{if(!b.isConnected)buttons.delete(b)});applyFilter()}).observe(root,{childList:true,subtree:true,characterData:true});
    window.addEventListener("storage",e=>{if(e.key===key){items=read();render()}if(e.key===ageKey){selectedAges=readAges();showAll=false;syncAgeUI()}});
    window.addEventListener("pageshow",()=>{items=read();selectedAges=readAges();render();syncAgeUI()});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot,{once:true});else boot();
})();

/* Public-page telemetry, independent from the quote cart. */
(function(){if(location.pathname==="/"||location.pathname==="/index.html"||location.pathname.startsWith("/hizmetler/")){const s=document.createElement("script");s.src="/admin/yyt-analytics.js";s.defer=true;document.head.append(s)}})();

/* YYT mobil navigasyon: okunaklı, katlanabilir ve görsel odaklı. */
(function(){
  function init(){
    const menus=document.querySelectorAll("nav.yyt-services-menu,nav.yyt-shared-service-menu");
    if(!menus.length)return;
    const css=document.createElement("style");
    css.id="yyt-mobile-navigation-2026";
    css.textContent=`
.yyt-mobile-menu-toggle{display:none!important}
@media(max-width:768px){
  .yyt-mobile-menu-toggle{box-sizing:border-box;display:flex!important;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:48px;padding:10px 15px;margin:0 0 12px;border:1px solid #dac8ea;border-radius:12px;background:#fff;color:#51217c;font:600 16px/1.4 system-ui,sans-serif;text-align:left;cursor:pointer;box-shadow:0 3px 12px #43205d10}
  .yyt-mobile-menu-toggle:focus-visible{outline:3px solid #a55be0;outline-offset:3px}
  .yyt-mobile-menu-toggle .yyt-menu-arrow{font-size:20px;line-height:1;transition:transform .15s}
  .yyt-mobile-menu-toggle[aria-expanded="true"] .yyt-menu-arrow{transform:rotate(180deg)}
  #hizmetler nav.yyt-services-menu.yyt-menu-collapsed,nav.yyt-shared-service-menu.yyt-menu-collapsed{display:none!important}
  #hizmetler nav.yyt-services-menu,nav.yyt-shared-service-menu{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));align-items:stretch;gap:6px!important;padding:8px!important;margin-top:0!important;margin-bottom:12px!important}
  #hizmetler nav.yyt-services-menu a,nav.yyt-shared-service-menu a{box-sizing:border-box;display:flex!important;align-items:center;justify-content:center;text-align:center;min-height:44px;padding:8px!important;font:500 16px/1.4 system-ui,sans-serif!important;white-space:normal;overflow-wrap:anywhere}
  .yyt-mobile-menu-toggle.yyt-mobile-shared-toggle{width:calc(100% - 20px);max-width:1060px;margin:12px auto}
  header#ana-sayfa nav{min-height:64px!important;padding:4px 10px!important;gap:8px!important}
  header#ana-sayfa nav .logo-link img,header.yyt-shared-header .yyt-shared-logo img{width:145px!important;height:56px!important}
  header#ana-sayfa nav .yyt-header-greeting,header.yyt-shared-header .yyt-shared-greeting{font-size:14px!important;font-weight:500!important;line-height:1.35!important;padding:0!important}
  header.yyt-shared-header .yyt-shared-top{min-height:64px!important;padding:4px 14px!important}
  header .yyt-quote-bar{padding:0 14px 6px!important}
  header .yyt-quote-open{min-height:44px!important;font-size:14px!important;font-weight:600!important;padding:6px 12px!important}
  html{scroll-padding-top:126px!important}
  #hizmetler{padding-top:12px!important}
  #hizmetler .yyt-inline-heading{margin-bottom:10px!important}
  #hizmetler .grid>article h3{font-size:19px!important;line-height:1.35!important;font-weight:600!important}
  #hizmetler .grid>article p{font-size:16px!important;line-height:1.5!important;font-weight:400!important}
  .hero{padding:12px 0!important}
  .hero h1{font-weight:650!important}
  .hero p,.yyt-shared-banner p{font-size:16px!important;font-weight:400!important;line-height:1.45!important}
  .hero .btn,.yyt-shared-banner .yyt-shared-actions a{font-size:15px!important;font-weight:600!important;min-height:44px!important}
  .yyt-shared-banner .yyt-shared-title{font-weight:650}
}
@media(max-width:360px){#hizmetler nav.yyt-services-menu,nav.yyt-shared-service-menu{grid-template-columns:1fr}}
`;
    document.head.append(css);
    menus.forEach((menu,i)=>{
      if(menu.dataset.yytMobileReady)return;
      menu.dataset.yytMobileReady="true";
      menu.id=menu.id||"yyt-mobile-menu-"+i;
      const toggle=document.createElement("button");
      toggle.type="button";
      toggle.className="yyt-mobile-menu-toggle"+(menu.classList.contains("yyt-shared-service-menu")?" yyt-mobile-shared-toggle":"");
      toggle.setAttribute("aria-controls",menu.id);
      const label=document.createElement("span");label.textContent="☰  Menü ve hizmetler";
      const arrow=document.createElement("span");arrow.className="yyt-menu-arrow";arrow.textContent="⌄";arrow.setAttribute("aria-hidden","true");
      toggle.append(label,arrow);
      const setOpen=open=>{toggle.setAttribute("aria-expanded",String(open));menu.classList.toggle("yyt-menu-collapsed",!open)};
      const mobile=matchMedia("(max-width:768px)");
      setOpen(!mobile.matches);
      toggle.addEventListener("click",()=>setOpen(toggle.getAttribute("aria-expanded")!=="true"));
      menu.addEventListener("click",event=>{if(mobile.matches&&event.target.closest("a"))setOpen(false)});
      menu.addEventListener("keydown",event=>{if(mobile.matches&&event.key==="Escape"){setOpen(false);toggle.focus()}});
      const sync=()=>setOpen(!mobile.matches);
      if(mobile.addEventListener)mobile.addEventListener("change",sync);else mobile.addListener(sync);
      menu.before(toggle);
    });
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
