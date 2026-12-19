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
})();
