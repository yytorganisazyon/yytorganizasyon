/* YYT service catalog layout: clean covers, direct service navigation, gallery-first detail pages. */
(function(){
"use strict";
const slugs=["interaktif-oyunlar","sisme-parkurlar","maskot-animasyon","sahne-gosterileri","eglenceli-yarismalar","geleneksel-etkinlikler","atolyeler-ikramlar"];
function boot(){
 const css=document.createElement("style");
 css.textContent=`
 /* Service front covers: only the photograph and category heading. */
 #hizmetler .grid>article.yyt-service-clickable>p,
 #hizmetler .grid>article.yyt-service-clickable>.yyt-card-details,
 #hizmetler .grid>article.yyt-service-clickable>.yyt-card-cta,
 #hizmetler .grid>article.yyt-service-clickable>small{display:none!important}
 #hizmetler .grid>article.yyt-service-clickable h3{margin:12px!important}
 #hizmetler .grid>article.yyt-service-clickable img{cursor:pointer}
 /* Service detail pages start with their items or images, not promotional copy. */
 body.yyt-service-clean main>.crumb,body.yyt-service-clean main>.lead,body.yyt-service-clean main>.hero-grid,
 body.yyt-service-clean main>.panel:not(.yyt-service-generated):not(.yyt-new-mascots){display:none!important}
 body.yyt-service-clean main>h1{text-align:center;margin:12px 0 20px;font-size:clamp(26px,5vw,43px)}
 .yyt-service-generated{margin:12px auto 22px!important}
 .yyt-service-item-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(185px,1fr));gap:15px}
 .yyt-service-item{border-radius:14px;border:1px solid #e7dcf2;background:#faf7ff;padding:18px;text-align:center;font-weight:700;color:#41205d;min-height:88px;display:flex;align-items:center;justify-content:center}
 .yyt-service-photo-card{margin:0 auto;border:1px solid #e7dcf2;border-radius:16px;overflow:hidden;max-width:730px;text-align:center;background:#fff}
 .yyt-service-photo-card img{display:block;max-width:100%;width:100%;height:auto;max-height:600px;object-fit:contain}
 .yyt-service-photo-card figcaption{font-weight:750;padding:10px}
 `;
 document.head.append(css);
 const current=location.pathname.split("/").pop().replace(/\.html$/,"");
 if(!slugs.includes(current))return;
 if(current==="maskot-animasyon")return; // Already gallery-first.
 document.body.classList.add("yyt-service-clean");
 const main=document.querySelector("main");
 if(!main)return;
 // Preserve the existing interactive-game gallery and existing photos.
 if(current==="interaktif-oyunlar")return;
 const names=[...main.querySelectorAll(".hero-grid ul.items li")].map(li=>li.textContent.trim()).filter(Boolean);
 const oldPhoto=main.querySelector(".hero-grid figure.photo");
 const section=document.createElement("section");section.className="panel yyt-service-generated";
 if(oldPhoto){
   const fig=document.createElement("figure");fig.className="yyt-service-photo-card";
   const img=oldPhoto.querySelector("img");
   if(img)fig.append(img.cloneNode(true));
   const caption=document.createElement("figcaption");caption.textContent=main.querySelector("h1")?.textContent||"Hizmet";fig.append(caption);
   section.append(fig);
 }
 if(names.length){
   const grid=document.createElement("div");grid.className="yyt-service-item-grid";
   names.forEach(n=>{const tile=document.createElement("div");tile.className="yyt-service-item";tile.textContent=n;grid.append(tile);});
   section.append(grid);
 }
 if(!names.length&&!oldPhoto)return;
 main.querySelector("h1")?.after(section);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot,{once:true});else boot();
})();