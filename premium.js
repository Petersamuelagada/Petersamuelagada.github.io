/* Samuel Peter — premium upgrade behaviours (approved mockup, 2026-12-19) */
(function(){
"use strict";
var EMAIL="Petersamuellex@gmail.com";

/* Animated counters */
function animateCount(el){
  var target=parseFloat(el.getAttribute("data-count")),suffix=el.getAttribute("data-suffix")||"",dur=1400,t0=null;
  function step(t){if(!t0)t0=t;var p=Math.min((t-t0)/dur,1),e=1-Math.pow(1-p,3);
    el.textContent=Math.round(target*e)+suffix;if(p<1)requestAnimationFrame(step);}
  requestAnimationFrame(step);
}
var counters=document.querySelectorAll("[data-count]");
if("IntersectionObserver" in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(e.isIntersecting){animateCount(e.target);io.unobserve(e.target);}});},{threshold:.4});
  counters.forEach(function(c){io.observe(c);});
}else{counters.forEach(animateCount);}

/* Calculator: add synced sliders to the existing number inputs */
[["leads",0,1000],["value",100,20000],["rate",0,100]].forEach(function(cfg){
  var input=document.getElementById(cfg[0]);if(!input)return;
  var range=document.createElement("input");
  range.type="range";range.min=cfg[1];range.max=cfg[2];
  range.value=Math.min(Math.max(parseFloat(input.value)||cfg[1],cfg[1]),cfg[2]);
  range.setAttribute("aria-label",cfg[0]+" slider");
  input.parentNode.appendChild(range);
  range.addEventListener("input",function(){input.value=range.value;
    input.dispatchEvent(new Event("input",{bubbles:true}));});
  input.addEventListener("input",function(){range.value=input.value;});
});

/* Testimonial video: pause when scrolled away */
var vid=document.querySelector(".sp-video-frame video");
if(vid&&"IntersectionObserver" in window){
  new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting&&!vid.paused)vid.pause();});},{threshold:.25}).observe(vid);
}

/* Calendly embed: show selected package + tag booking with it */
(function(){
  var pkg=new URLSearchParams(location.search).get("package")||"";
  if(!pkg)return;
  document.querySelectorAll(".sp-package-note").forEach(function(note){
    note.style.display="block";
    note.textContent="Selected package: "+pkg+" — book your audit below and mention it on the call.";
  });
  document.querySelectorAll(".calendly-inline-widget").forEach(function(w){
    var u=w.getAttribute("data-url");
    if(u&&u.indexOf("utm_content=")===-1)
      w.setAttribute("data-url",u+"&utm_source=website&utm_content="+encodeURIComponent(pkg));
  });
})();

/* FAQ: one open at a time */
document.querySelectorAll(".faq details,.faq-list details").forEach(function(det){
  det.addEventListener("toggle",function(){
    if(det.open){var sib=det.parentNode.querySelectorAll("details[open]");
      sib.forEach(function(o){if(o!==det)o.open=false;});}
  });
});

/* Sticky mobile audit bar + back to top */
var bar=document.createElement("div");bar.className="sp-stickybar";
bar.innerHTML='<a class="sp-sb-main" href="contact.html#book">Request audit</a>'+
  '<a class="sp-sb-alt" href="mailto:'+EMAIL+'">Email Samuel</a>';
document.body.appendChild(bar);
document.querySelectorAll(".sp-totop").forEach(function(b){
  b.addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"});});
});

/* WhatsApp button + trust upgrades (all pages) */
(function(){
  var WA="https://wa.me/2348106433379?text="+encodeURIComponent("Hi Samuel, I saw your website and I want a free GoHighLevel systems audit.");
  if(!document.querySelector(".sp-whatsapp")){
    var a=document.createElement("a");
    a.className="sp-whatsapp";a.href=WA;a.target="_blank";a.rel="noopener";
    a.setAttribute("aria-label","Chat with Samuel Peter on WhatsApp");
    a.title="Chat on WhatsApp";
    a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884"/></svg><span class="sp-wa-label">Chat on WhatsApp</span>';
    document.body.appendChild(a);
  }
  /* Footer trust row (identical premium footer on every page) */
  var fb=document.querySelector(".sp-footer .sp-footer-bottom");
  if(fb&&!document.querySelector(".sp-footer-trust")){
    var trust=document.createElement("div");trust.className="sp-footer-trust";
    trust.setAttribute("aria-label","Trust and credentials");
    trust.innerHTML="<span>HighLevel Certified Admin</span><span>50+ projects · 27 case studies</span><span>Balance only after it passes your tests</span><span>30-min no-obligation audit</span>";
    fb.parentNode.insertBefore(trust,fb);
  }
  /* Privacy microcopy beside Calendly booking */
  document.querySelectorAll(".calendly-inline-widget").forEach(function(w){
    var host=w.closest(".sp-book")||w.parentNode;
    if(host&&!host.querySelector(".sp-privacy-note")){
      var note=document.createElement("p");note.className="sp-privacy-note";
      note.innerHTML="<b>No obligation. No spam.</b> Your details stay private — used only to confirm your call. Prefer chat? <a href=\""+WA+"\" target=\"_blank\" rel=\"noopener\">Message Samuel on WhatsApp</a>.";
      var fb2=host.querySelector(".sp-cal-fallback");
      if(fb2&&fb2.parentNode)fb2.parentNode.insertBefore(note,fb2.nextSibling);
      else host.appendChild(note);
    }
  });
  /* Industries served line on homepage, after tools marquee */
  var mq=document.querySelector(".sp-marquee");
  if(mq&&!document.querySelector(".sp-industries")){
    var ind=document.createElement("div");ind.className="sp-industries wrap";
    ind.innerHTML="<p>Systems built for</p><strong>Agencies · Coaches · Clinics · Real Estate · Home Services · Course Creators</strong>";
    mq.parentNode.insertBefore(ind,mq.nextSibling);
  }
})();
})();
