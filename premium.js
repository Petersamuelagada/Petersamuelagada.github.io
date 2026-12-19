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

/* AI receptionist call demo */
var call=document.querySelector(".sp-call");
if(call){
  var btn=call.querySelector(".sp-play"),box=call.querySelector(".sp-transcript"),timer=null;
  var lines=[
    "<p><b>AI Receptionist:</b> Thanks for calling Bright Smiles Dental, this is Ava. How can I help?</p>",
    "<p><b>Caller:</b> Hi, I need a cleaning — do you have anything this week?</p>",
    "<p><b>AI Receptionist:</b> We have Thursday at 10:30 AM or Friday at 2:00 PM. Which works for you?</p>",
    "<p><b>Caller:</b> Thursday 10:30 is perfect.</p>",
    "<p><b>AI Receptionist:</b> Booked. I have sent a confirmation text with the details. See you Thursday!</p>"
  ];
  btn.addEventListener("click",function(){
    if(call.classList.contains("playing"))return;
    call.classList.remove("done");call.classList.add("playing");
    btn.textContent="Call playing…";box.innerHTML="";var i=0;
    function next(){
      if(i<lines.length){box.innerHTML+=lines[i++];timer=setTimeout(next,1900);}
      else{call.classList.remove("playing");call.classList.add("done");
        btn.innerHTML="▶ Play the call again";}
    }
    next();
  });
}

/* Testimonial video: pause when scrolled away */
var vid=document.querySelector(".sp-video-frame video");
if(vid&&"IntersectionObserver" in window){
  new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting&&!vid.paused)vid.pause();});},{threshold:.25}).observe(vid);
}

/* Booking picker -> ready-to-send email request */
document.querySelectorAll(".sp-book").forEach(function(book){
  var daysBox=book.querySelector(".sp-days"),timesBox=book.querySelector(".sp-times"),
      summary=book.querySelector(".sp-book-summary"),send=book.querySelector(".sp-book-send"),
      note=book.querySelector(".sp-package-note");
  var pkg=new URLSearchParams(location.search).get("package")||"";
  if(pkg&&note){note.style.display="block";
    note.textContent="Selected package: "+pkg+" — it will be included in your email.";}
  var selDay="",selTime="",fmt={weekday:"short",day:"numeric",month:"short"};
  for(var d=1;d<=7;d++){
    var date=new Date();date.setDate(date.getDate()+d);
    if(date.getDay()===0)continue;
    (function(date){
      var label=date.toLocaleDateString("en-GB",fmt);
      var chip=document.createElement("button");chip.type="button";chip.className="sp-chip";chip.textContent=label;
      chip.addEventListener("click",function(){
        daysBox.querySelectorAll(".sp-chip").forEach(function(c){c.classList.remove("sel");});
        chip.classList.add("sel");selDay=label+" "+date.getFullYear();update();});
      daysBox.appendChild(chip);
    })(date);
  }
  ["10:00 AM","12:00 PM","2:00 PM","4:00 PM","6:00 PM"].forEach(function(t){
    var chip=document.createElement("button");chip.type="button";chip.className="sp-chip";chip.textContent=t;
    chip.addEventListener("click",function(){
      timesBox.querySelectorAll(".sp-chip").forEach(function(c){c.classList.remove("sel");});
      chip.classList.add("sel");selTime=t;update();});
    timesBox.appendChild(chip);
  });
  function update(){
    if(selDay&&selTime){
      summary.innerHTML="You picked <b>"+selDay+" at "+selTime+" (Lagos · WAT)</b>. "+
        "Tap below and a ready-to-send email opens — Samuel confirms by reply.";
      var subject="Free systems audit request — "+selDay+" "+selTime;
      var body="Hi Samuel,\n\nI would like to book a free systems audit on "+selDay+
        " at "+selTime+" (Lagos · WAT)."+(pkg?"\n\nPackage I am interested in: "+pkg:"")+
        "\n\nMy business:\nCurrent setup:\nBiggest lead follow-up problem:\n\nThanks.";
      send.href="mailto:"+EMAIL+"?subject="+encodeURIComponent(subject)+
        "&body="+encodeURIComponent(body);
    }
  }
});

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
