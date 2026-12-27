/* YYT full-resolution image viewer: works on homepage, service pages and admin. */
(function(){
  "use strict";
  if(window.__yytPhotoViewerLoaded)return;
  window.__yytPhotoViewerLoaded=true;
  function init(){
    const style=document.createElement("style");
    style.textContent=`
      #yyt-photo-viewer{position:fixed;inset:0;z-index:2147483646;display:none;background:rgba(7,9,23,.96);color:white;align-items:center;justify-content:flex-start;flex-direction:column;padding:60px 12px 14px;gap:0}
      #yyt-photo-viewer.yyt-visible{display:flex}
      #yyt-photo-viewer .yyt-image-viewport{width:100%;height:auto;min-height:0;flex:1 1 auto;overflow:auto;display:flex;align-items:center;justify-content:center;touch-action:pan-x pan-y}
      #yyt-photo-viewer.yyt-has-description .yyt-image-viewport{flex:0 0 auto;height:auto;max-height:48dvh;overflow:visible}
      @media(max-width:650px){#yyt-photo-viewer.yyt-has-description .yyt-image-viewport{height:auto;max-height:42dvh}}
      @media(max-height:480px){#yyt-photo-viewer.yyt-has-description .yyt-image-viewport{height:auto;max-height:32dvh}}
      #yyt-photo-viewer .yyt-large-img{max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;display:block;transition:transform .15s ease;transform-origin:center center}
      #yyt-photo-viewer .yyt-large-img.yyt-zoomed{max-width:none;max-height:none;cursor:zoom-out}
      #yyt-photo-viewer .yyt-photo-toolbar{position:absolute;top:12px;right:12px;display:flex;gap:8px;z-index:2}
      #yyt-photo-viewer button,#yyt-photo-viewer a{background:#ffffff20;color:#fff;border:1px solid #ffffff50;border-radius:10px;padding:10px 15px;font:600 15px system-ui;text-decoration:none;cursor:pointer}
      #yyt-photo-viewer .yyt-photo-nav{position:absolute;top:50%;transform:translateY(-50%);z-index:3;padding:14px 12px;font-size:26px;line-height:1;background:rgba(20,15,38,.62);border:1px solid #ffffff55;border-radius:12px;color:white;cursor:pointer}
      #yyt-photo-viewer .yyt-photo-prev{left:8px}
      #yyt-photo-viewer .yyt-photo-next{right:8px}
      #yyt-photo-viewer .yyt-photo-nav[hidden]{display:none!important}
      #yyt-photo-viewer .yyt-caption{position:static;flex:0 0 auto;transform:none;width:min(97%,980px);text-align:left;font:700 24px/1.65 system-ui;color:#fff;max-height:44dvh;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;background:#070a14;border:2px solid #ffffff8c;border-radius:16px;padding:16px 22px;margin:6px 0 0;z-index:4;box-shadow:0 10px 32px #000e}
      #yyt-photo-viewer .yyt-caption strong{display:block;font-size:clamp(28px,4vw,34px);font-weight:900;line-height:1.3;margin-bottom:10px;color:#fff}
      #yyt-photo-viewer .yyt-caption p{font:700 23px/1.65 system-ui;margin:6px 0 0;color:#fff;letter-spacing:0}
      #yyt-photo-viewer.yyt-has-description{padding-bottom:14px;justify-content:center}#yyt-photo-viewer.yyt-has-description .yyt-large-img{max-height:48dvh}
      @media(max-width:650px){#yyt-photo-viewer.yyt-has-description{padding-bottom:10px}#yyt-photo-viewer.yyt-has-description .yyt-large-img{max-height:42dvh}#yyt-photo-viewer .yyt-caption{width:98%;max-height:46dvh;padding:14px 17px;border-radius:12px;font-size:25px}#yyt-photo-viewer .yyt-caption strong{font-size:29px;margin-bottom:10px}#yyt-photo-viewer .yyt-caption p{font-size:24px;line-height:1.55;font-weight:700}}
      @media(max-height:480px){#yyt-photo-viewer.yyt-has-description{padding-bottom:8px}#yyt-photo-viewer.yyt-has-description .yyt-large-img{max-height:32dvh}#yyt-photo-viewer .yyt-caption{max-height:44dvh;padding:10px 15px}#yyt-photo-viewer .yyt-caption strong{font-size:27px}#yyt-photo-viewer .yyt-caption p{font-size:23px}}
      /* Only in the expanded view: Sumo and Gladiator use a taller photo area. */
      #yyt-photo-viewer.yyt-interactive-feature .yyt-image-viewport{flex:0 0 auto;height:61dvh;max-height:61dvh;overflow:hidden}
      #yyt-photo-viewer.yyt-interactive-feature .yyt-large-img{max-height:61dvh;width:auto;max-width:100%;object-fit:contain}
      #yyt-photo-viewer.yyt-interactive-feature .yyt-caption{max-height:24dvh}
      @media(max-width:650px){
        #yyt-photo-viewer.yyt-interactive-feature{padding-top:54px}
        #yyt-photo-viewer.yyt-interactive-feature .yyt-image-viewport{height:55dvh;max-height:55dvh}
        #yyt-photo-viewer.yyt-interactive-feature .yyt-large-img{max-height:55dvh}
        #yyt-photo-viewer.yyt-interactive-feature .yyt-caption{max-height:30dvh}
      }
      @media(max-height:480px){
        #yyt-photo-viewer.yyt-interactive-feature .yyt-image-viewport{height:50dvh;max-height:50dvh}
        #yyt-photo-viewer.yyt-interactive-feature .yyt-large-img{max-height:50dvh}
        #yyt-photo-viewer.yyt-interactive-feature .yyt-caption{max-height:29dvh}
      }
      /* Rodeo only: no reserved blank image area between the photo and description. */
      #yyt-photo-viewer.yyt-rodeo-detail{justify-content:center;gap:0}
      #yyt-photo-viewer.yyt-rodeo-detail .yyt-image-viewport{flex:0 0 auto;height:auto;min-height:0;max-height:46dvh;overflow:visible;align-items:flex-end}
      #yyt-photo-viewer.yyt-rodeo-detail .yyt-large-img{max-height:46dvh;display:block}
      #yyt-photo-viewer.yyt-rodeo-detail .yyt-caption{margin-top:0}
      @media(max-width:650px){
        #yyt-photo-viewer.yyt-rodeo-detail .yyt-image-viewport{max-height:42dvh}
        #yyt-photo-viewer.yyt-rodeo-detail .yyt-large-img{max-height:42dvh}
      }
      main img:not(.yyt-ignore-zoom), #hizmetler img.service-photo, #dashboard img{cursor:zoom-in}
      #hizmetler .grid>article img.service-photo{position:relative!important;z-index:20!important;pointer-events:auto!important}
      body.yyt-viewer-open{overflow:hidden!important}
      @media(max-width:550px){#yyt-photo-viewer{padding-top:58px}#yyt-photo-viewer button,#yyt-photo-viewer a{padding:9px 11px;font-size:14px}}
    
      /* Keep the photo dominant; detailed copy opens only on request. */
      #yyt-photo-viewer.yyt-has-description:not(.yyt-expanded-description) .yyt-image-viewport{flex:1 1 auto;height:auto;max-height:72dvh;min-height:0;overflow:hidden}
      #yyt-photo-viewer.yyt-has-description:not(.yyt-expanded-description) .yyt-large-img{max-height:min(72dvh,100%);max-width:100%}
      #yyt-photo-viewer .yyt-caption{padding:10px 14px;max-height:40dvh;font-size:15px;line-height:1.4}
      #yyt-photo-viewer .yyt-caption strong{font-size:clamp(18px,3vw,23px);margin-bottom:4px}
      #yyt-photo-viewer .yyt-caption p{font-size:clamp(14px,2.5vw,17px);line-height:1.4;font-weight:500;margin:3px 0 0}
      #yyt-photo-viewer .yyt-caption details{margin-top:6px;font:500 13px/1.4 system-ui}
      #yyt-photo-viewer .yyt-caption summary{cursor:pointer;color:#e7e4ff;text-decoration:underline}
      #yyt-photo-viewer.yyt-expanded-description .yyt-caption{max-height:40dvh}
      @media(max-height:480px){#yyt-photo-viewer .yyt-caption{max-height:30dvh;padding:6px 10px}#yyt-photo-viewer .yyt-caption strong{font-size:16px}#yyt-photo-viewer .yyt-caption p{font-size:13px}}
    `;
    document.head.append(style);
    const dialog=document.createElement("div");dialog.id="yyt-photo-viewer";dialog.setAttribute("role","dialog");dialog.setAttribute("aria-modal","true");dialog.setAttribute("aria-label","Fotoğraf büyük görünüm");
    const toolbar=document.createElement("div");toolbar.className="yyt-photo-toolbar";
    const zoom=document.createElement("button");zoom.type="button";zoom.textContent="Yakınlaştır";
    const original=document.createElement("a");original.textContent="Orijinal fotoğraf";original.target="_blank";original.rel="noopener";
    const close=document.createElement("button");close.type="button";close.textContent="Kapat ✕";close.setAttribute("aria-label","Kapat");
    toolbar.append(zoom,original,close);
    const viewport=document.createElement("div");viewport.className="yyt-image-viewport";
    const big=document.createElement("img");big.className="yyt-large-img";big.alt="Büyük fotoğraf";viewport.append(big);
    const watermark=document.createElement("div");
    watermark.textContent="YYT\nANİMASYON";
    watermark.setAttribute("aria-hidden","true");
    watermark.style.cssText="display:none;position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-22deg);color:rgba(255,255,255,.30);font:bold clamp(20px,6vw,75px)/1.1 system-ui,sans-serif;letter-spacing:.12em;text-shadow:0 1px 4px #2226;text-align:center;white-space:pre-line;z-index:1;pointer-events:none;width:90%";
    const caption=document.createElement("div");caption.className="yyt-caption";
    const prev=document.createElement("button"),next=document.createElement("button");
    prev.type=next.type="button";prev.className="yyt-photo-nav yyt-photo-prev";next.className="yyt-photo-nav yyt-photo-next";
    prev.textContent="❮";next.textContent="❯";prev.setAttribute("aria-label","Önceki fotoğraf");next.setAttribute("aria-label","Sonraki fotoğraf");
    dialog.append(toolbar,viewport,watermark,prev,next,caption);document.body.append(dialog);
    let lastFocus=null,scale=1,slides=[],active=0,touchX=null,touchY=null;
    const serviceSlugs=["interaktif-oyunlar","sisme-parkurlar","maskot-animasyon","sahne-gosterileri","eglenceli-yarismalar","geleneksel-etkinlikler","atolyeler-ikramlar","robotlar-dev-kuklalar","ahsap-oyunlar","etkinliklerimiz"];
    const currentSlug=()=>location.pathname.split("/").pop().replace(/\.html$/,"");
    const isServicePage=()=>serviceSlugs.includes(currentSlug());
    const isMascotPage=()=>currentSlug()==="maskot-animasyon";
    const visiblePhoto=img=>img&&!img.src.startsWith("data:image/gif")&&img.getClientRects().length>0&&img.closest("figure")?.style.display!=="none"&&!img.closest("[data-yyt-hidden-mascot]")&&!img.closest("[hidden]");
    function showSlide(img){
      const src=img.currentSrc||img.getAttribute("src");if(!src)return;
      watermark.style.display=isMascotPage()?"block":"none";
      big.src=src;big.alt=img.alt||"Maskot fotoğrafı";
      const name=img.closest("figure")?.querySelector("figcaption")?.textContent||img.alt||"Fotoğraf";
      const description=(img.dataset.yytDescription||"").trim();
      caption.replaceChildren();
      const heading=document.createElement("strong");heading.textContent=name;caption.append(heading);
      if(description){
        const visible=img.closest("figure,article.tile")?.querySelector("p")?.textContent?.trim()||"";
        const first=description.match(/^.*?[.!?](?=\s|$)/)?.[0]||description;
        const short=visible&&visible.length<=120?visible:first.length<=120?first:first.slice(0,118).replace(/\s+\S*$/,"")+"…";
        const detail=document.createElement("p");detail.textContent=short;caption.append(detail);
        if(short!==description){
          const more=document.createElement("details"),summary=document.createElement("summary"),full=document.createElement("p");
          summary.textContent="Ayrıntılı açıklama";full.textContent=description;more.append(summary,full);caption.append(more);
          more.addEventListener("toggle",()=>dialog.classList.toggle("yyt-expanded-description",more.open));
        }
      }
      dialog.classList.remove("yyt-expanded-description");
      dialog.classList.toggle("yyt-has-description",!!description);
      // These are the two original interactive-game images, not the other gallery entries.
      const isFeaturedInteractive=currentSlug()==="interaktif-oyunlar"&&[...document.querySelectorAll("main .gallery figure img")].slice(0,2).includes(img);
      dialog.classList.toggle("yyt-interactive-feature",isFeaturedInteractive);
      const isRodeo=currentSlug()==="interaktif-oyunlar"&&name.toLocaleLowerCase("tr").includes("rodeo");
      dialog.classList.toggle("yyt-rodeo-detail",isRodeo);
      if(src.startsWith("data:")){original.style.display="none";original.removeAttribute("href")}
      else{original.style.display="";original.href=src}
      setZoom(1);prev.hidden=next.hidden=slides.length<2;
    }
    function step(direction){if(!slides.length)return;active=(active+direction+slides.length)%slides.length;showSlide(slides[active]);}
    function setZoom(v){scale=v;big.classList.toggle("yyt-zoomed",v>1);big.style.transform=v>1?"scale("+v+")":"";zoom.textContent=v>1?"Sığdır":"Yakınlaştır";}
    function hide(){dialog.classList.remove("yyt-visible","yyt-has-description","yyt-interactive-feature","yyt-rodeo-detail");document.body.classList.remove("yyt-viewer-open");big.removeAttribute("src");slides=[];setZoom(1);lastFocus?.focus?.();}
    function open(img){
      lastFocus=img;
      if(isServicePage()){
        // In one service, swipe exclusively between images from that service.
        // Hidden figures, inline cover images from other page sections and admin cards are excluded.
        const images=[...document.querySelectorAll("main img")].filter(visiblePhoto);
        slides=images.filter(el=>!el.closest(".yyt-ignore-gallery")&&!el.closest(".yyt-service-cover-link"));
      }else slides=[img];
      active=slides.indexOf(img);
      if(active<0){slides=[img];active=0;}
      showSlide(slides[active]);dialog.classList.add("yyt-visible");document.body.classList.add("yyt-viewer-open");close.focus();
    }
    close.addEventListener("click",hide);
    prev.addEventListener("click",()=>step(-1));next.addEventListener("click",()=>step(1));
    viewport.addEventListener("touchstart",e=>{if(!isServicePage()||scale>1||e.touches.length!==1){touchX=null;return}touchX=e.touches[0].clientX;touchY=e.touches[0].clientY},{passive:true});
    viewport.addEventListener("touchend",e=>{if(touchX===null||!e.changedTouches.length)return;const dx=e.changedTouches[0].clientX-touchX,dy=e.changedTouches[0].clientY-touchY;touchX=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.25)step(dx<0?1:-1)},{passive:true});
    zoom.addEventListener("click",()=>setZoom(scale>1?1:2));
    big.addEventListener("click",()=>setZoom(scale>1?1:2));
    dialog.addEventListener("click",e=>{if(e.target===dialog||e.target===viewport)hide()});
    document.addEventListener("keydown",e=>{if(!dialog.classList.contains("yyt-visible"))return;if(e.key==="Escape"){e.preventDefault();hide()}else if(e.key==="ArrowRight"){e.preventDefault();step(1)}else if(e.key==="ArrowLeft"){e.preventDefault();step(-1)}});
    document.addEventListener("click",e=>{
      const img=e.target.closest?.("img");
      if(!img||(!img.closest("main")&&!img.closest("#dashboard")))return;
      // Every homepage service cover opens its service page; only inner gallery photos open large.
      const serviceCard=img.closest('#hizmetler .grid > article[data-service-link]');
      if(serviceCard){
        const href=serviceCard.getAttribute("data-service-link");
        if(href&&href.startsWith("/")&&!href.startsWith("//")){
          e.preventDefault();e.stopImmediatePropagation();
          window.location.assign(href);
          return;
        }
      }
      if(img.src.startsWith("data:image/gif")||img.closest("#yyt-photo-viewer")||img.classList.contains("yyt-ignore-zoom"))return;
      e.preventDefault();e.stopImmediatePropagation();e.stopPropagation();open(img);
    },true);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();