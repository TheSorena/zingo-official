(function(){
"use strict";
var cfg=window.ZINGO_CONFIG||{};
var fa=function(s){return String(s).replace(/[0-9]/g,function(d){return "۰۱۲۳۴۵۶۷۸۹"[d];});};
document.querySelectorAll("[data-cfg]").forEach(function(el){
  var k=el.getAttribute("data-cfg");
  if(k==="version-fa"&&cfg.version)el.textContent=fa(cfg.version);
  else if(cfg[k])el.textContent=cfg[k];
});
if(cfg.sha256){var sha=document.getElementById("sha");if(sha)sha.textContent=cfg.sha256;}
if(cfg.downloadUrl)document.querySelectorAll("[data-download]").forEach(function(a){a.href=cfg.downloadUrl;});

// Device detection
var ua=navigator.userAgent||"";
var isAndroid=/Android/i.test(ua);
var isIOS=/iPhone|iPad|iPod/i.test(ua);
var note=document.getElementById("device-note");
var qr=document.getElementById("qr-box");
if(!isAndroid&&note){
  note.hidden=false;
  note.textContent=isIOS
    ?"زینگو فقط برای اندرویده و روی آیفون نصب نمی‌شه. لینک همین صفحه رو برای گوشی اندرویدت بفرست."
    :"زینگو فقط برای اندرویده. برای دانلود روی گوشی، QR زیر رو اسکن کن.";
  if(!isIOS&&qr)qr.hidden=false;
}

// Post-download install panel + lightweight click tracking hook
var panel=document.getElementById("install-panel");
document.querySelectorAll("[data-download]").forEach(function(a){
  a.addEventListener("click",function(){
    document.documentElement.setAttribute("data-download-clicked","1");
    window.dispatchEvent(new CustomEvent("zingo:download",{detail:{version:cfg.version||null}}));
    if(isAndroid&&panel){panel.hidden=false;panel.scrollIntoView({block:"nearest",behavior:"smooth"});}
  });
});

// Sticky mobile bar after hero CTA leaves viewport
var bar=document.getElementById("sticky-bar");
var cta=document.getElementById("cta");
if(bar&&cta&&"IntersectionObserver" in window){
  new IntersectionObserver(function(entries){
    var e=entries[0];
    bar.hidden=e.isIntersecting||e.boundingClientRect.top>0;
  },{threshold:0}).observe(cta);
}

// Copy SHA256
var copyBtn=document.getElementById("copy-sha");
if(copyBtn)copyBtn.addEventListener("click",function(){
  var text=(document.getElementById("sha")||{}).textContent||"";
  function done(){copyBtn.textContent="کپی شد";setTimeout(function(){copyBtn.textContent="کپی";},2000);}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(done,done);
  else{var t=document.createElement("textarea");t.value=text;document.body.appendChild(t);t.select();try{document.execCommand("copy");}catch(e){}t.remove();done();}
});

// Screenshot zoom
var dialog=document.getElementById("zoom");
var zoomImg=document.getElementById("zoom-img");
document.querySelectorAll("[data-zoom]").forEach(function(btn){
  btn.addEventListener("click",function(){
    if(!dialog||!zoomImg)return;
    zoomImg.src=btn.getAttribute("data-zoom");
    if(typeof dialog.showModal==="function")dialog.showModal();
  });
});
var close=document.getElementById("zoom-close");
if(close&&dialog)close.addEventListener("click",function(){dialog.close();});
if(dialog)dialog.addEventListener("click",function(e){if(e.target===dialog)dialog.close();});
})();
