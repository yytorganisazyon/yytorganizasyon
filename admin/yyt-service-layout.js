/* YYT service catalog layout: clean covers, direct service navigation, gallery-first detail pages. */
(function(){
"use strict";
const slugs=["interaktif-oyunlar","sisme-parkurlar","maskot-animasyon","sahne-gosterileri","eglenceli-yarismalar","geleneksel-etkinlikler","atolyeler-ikramlar"];
function boot(){
 const css=document.createElement("style");
 css.textContent=`
 #hizmetler .grid>article.yyt-service-clickable>p,
 #hizmetler .grid>article.yyt-service-clickable>.yyt-card-details,
 #hizmetler .grid>article.yyt-service-clickable>.yyt-card-cta,
 #hizmetler .grid>article.yyt-service-clickable>small{display:none!important}
 #hizmetler .grid>article.yyt-service-clickable[data-service-link="/hizmetler/sisme-parkurlar.html"]{order:1}
 #hizmetler .grid>article.yyt-service-clickable[data-service-link="/hizmetler/interaktif-oyunlar.html"]{order:2}
 #hizmetler .grid>article.yyt-service-clickable[data-service-link="/hizmetler/maskot-animasyon.html"]{order:3}
 #hizmetler .grid>article.yyt-service-clickable[data-service-link="/hizmetler/sahne-gosterileri.html"]{order:4}
 #hizmetler .grid>article.yyt-service-clickable[data-service-link="/hizmetler/eglenceli-yarismalar.html"]{order:5}
 #hizmetler .grid>article.yyt-service-clickable[data-service-link="/hizmetler/geleneksel-etkinlikler.html"]{order:6}
 #hizmetler .grid>article.yyt-service-clickable[data-service-link="/hizmetler/atolyeler-ikramlar.html"]{order:7}
 #hizmetler .grid>article.yyt-service-clickable.yyt-managed-service{order:8}
 #hizmetler .grid>article.yyt-service-clickable h3{margin:12px!important}
 #hizmetler .grid>article.yyt-service-clickable img{cursor:pointer}
 body.yyt-service-clean main>.crumb,
 body.yyt-service-clean main>.lead,
 body.yyt-service-clean main>.hero-grid,
 body.yyt-service-clean main>.panel:not(.yyt-service-generated):not(.yyt-new-mascots):not([data-yyt-extra-gallery]){display:none!important}
 body.yyt-service-clean main>h1{text-align:center;margin:12px 0 20px;font-size:clamp(26px,5vw,43px)}
 .yyt-service-generated{margin:12px auto 22px!important}
 .yyt-service-gallery{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:16px;align-items:start}
 .yyt-service-photo-card{position:relative;margin:0!important;border:1px solid #e7dcf2;border-radius:16px;overflow:hidden;text-align:center;background:#fff;max-width:none;display:flex;flex-direction:column}
 .yyt-service-photo-card img{display:block;width:100%;height:220px;max-height:none;object-fit:contain;background:#faf8fe}
 .yyt-service-photo-card figcaption{font-weight:750;padding:12px 8px;font-size:16px;color:#402258}
 @media(max-width:600px){.yyt-service-gallery{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.yyt-service-photo-card img{height:165px}.yyt-service-photo-card figcaption{font-size:13px}}
 /* Keep all game cards equal. Zoom only the image content of native Sumo and Gladiator photos. */
 body.yyt-service-clean.yyt-interactive-page .yyt-service-gallery>figure:nth-child(-n+2){grid-column:auto;overflow:hidden}
 body.yyt-service-clean.yyt-interactive-page .yyt-service-gallery>figure:nth-child(-n+2) img{height:220px;max-height:none;object-fit:cover;object-position:center;transform:scale(1.10);transform-origin:center center}
 body.yyt-service-clean.yyt-interactive-page .yyt-service-gallery>figure:nth-child(-n+2) figcaption{position:relative;z-index:1;background:#fff;font-size:16px;padding:12px 8px}
 @media(max-width:600px){
  body.yyt-service-clean.yyt-interactive-page .yyt-service-gallery>figure:nth-child(-n+2) img{height:165px}
  body.yyt-service-clean.yyt-interactive-page .yyt-service-gallery>figure:nth-child(-n+2) figcaption{font-size:13px}
 }
 `;
 document.head.append(css);
 const current=location.pathname.split("/").pop().replace(/\.html$/,"");
 if(!slugs.includes(current)||current==="maskot-animasyon")return;
 document.body.classList.add("yyt-service-clean");
 const main=document.querySelector("main");
 if(!main)return;
 if(current==="interaktif-oyunlar"){
  document.body.classList.add("yyt-interactive-page");
  const gallery=main.querySelector(".gallery");
  if(!gallery)return;
  gallery.classList.add("yyt-service-gallery");
  [...gallery.querySelectorAll("article.tile")].forEach(tile=>{
   const img=tile.querySelector("img");if(!img)return;
   const fig=document.createElement("figure");fig.className="yyt-service-photo-card";
   const caption=document.createElement("figcaption");
   caption.textContent=tile.querySelector("h2,h3")?.textContent?.trim()||img.alt||"Oyun";
   fig.append(img,caption);tile.replaceWith(fig);
  });
  return;
 }
 const oldPhoto=main.querySelector(".hero-grid figure.photo");
 const section=document.createElement("section");
 section.className="panel yyt-service-generated";
 section.setAttribute("aria-label","Hizmet fotoğrafları");
 const gallery=document.createElement("div");gallery.className="yyt-service-gallery";
 if(oldPhoto){
  oldPhoto.classList.add("yyt-service-photo-card");
  if(!oldPhoto.querySelector("figcaption")){
    const caption=document.createElement("figcaption");
    caption.textContent=oldPhoto.querySelector("img")?.alt||"Hizmet fotoğrafı";
    oldPhoto.append(caption);
  }
  gallery.append(oldPhoto);
 }
 section.append(gallery);
 main.querySelector("h1")?.after(section);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot,{once:true});else boot();
})();