
  /* ================= report page: slide reel, viewer, reveals ================= */
  var S=JSON.parse(document.getElementById("slide-data").textContent||"[]"), N=S.length;
  function two(i){return (i<9?"0":"")+(i+1)}
  var lb=document.getElementById("lb");

  /* ---------- reel ---------- */
  var reel=document.getElementById("reel"), cur=0, dragging=false, moved=false;
  if(reel&&N){
    reel.innerHTML=S.map(function(s,i){return '<div class="slide" data-i="'+i+'" style="--sr:'+(s[2]/s[3]).toFixed(4)+'"><img src="'+s[0]+'" alt="'+esc(s[1])+'" width="'+s[2]+'" height="'+s[3]+'" draggable="false" decoding="async"'+(i>2?' loading="lazy"':'')+'></div>'}).join("");
    var slides=[].slice.call(reel.children);
    var segs=document.getElementById("rsegs"), peek=document.getElementById("peek");
    segs.insertAdjacentHTML("afterbegin",S.map(function(s,i){return '<button type="button" data-i="'+i+'" aria-label="Slide '+(i+1)+' of '+N+'"></button>'}).join(""));
    var segBtns=[].slice.call(segs.querySelectorAll("button"));
    var rn=document.getElementById("reel-n"),rprev=document.getElementById("reel-prev"),rnext=document.getElementById("reel-next");
    var padL=function(){return parseFloat(getComputedStyle(reel).paddingLeft)||0};
    /* the last slide can still sit at the left edge */
    var fitEnd=function(){var last=slides[N-1];reel.style.paddingRight=Math.max(0,reel.clientWidth-last.offsetWidth-padL())+"px"};
    fitEnd();addEventListener("resize",fitEnd);slides[N-1].querySelector("img").addEventListener("load",fitEnd);
    var nearest=function(){var x=reel.scrollLeft+padL(),best=0,d=1e9;slides.forEach(function(s,i){var dd=Math.abs(s.offsetLeft-x);if(dd<d){d=dd;best=i}});return best};
    var mark=function(i){
      cur=i;slides.forEach(function(s,k){s.classList.toggle("cur",k===i)});
      segBtns.forEach(function(b,k){b.classList.toggle("cur",k===i);b.classList.toggle("done",k<i)});
      rn.innerHTML='<b>'+two(i)+'</b> / '+N;rprev.disabled=i===0;rnext.disabled=i===N-1;
    };
    /* near slides glide; far jumps dip out and back in */
    var target=-1,settleT=0;
    var goSlide=function(i){i=Math.max(0,Math.min(N-1,i));var left=slides[i].offsetLeft-padL(),far=Math.abs(i-cur)>2;
      target=i;mark(i);clearTimeout(settleT);
      if(RM.matches){reel.scrollTo({left:left});target=-1;return}
      if(far){reel.animate([{opacity:1},{opacity:0}],{duration:200,easing:"cubic-bezier(.65,0,.35,1)",fill:"forwards"}).onfinish=function(a){
          reel.scrollTo({left:left});reel.animate([{opacity:0,transform:"translateX(24px)"},{opacity:1,transform:"none"}],{duration:520,easing:"cubic-bezier(.22,1,.36,1)"});a.target.cancel();target=-1}}
      else{reel.scrollTo({left:left,behavior:"smooth"});settleT=setTimeout(function(){target=-1},900)}};
    var raf=0;reel.addEventListener("scroll",function(){if(dragging||target>=0)return;cancelAnimationFrame(raf);raf=requestAnimationFrame(function(){var n=nearest();if(n!==cur)mark(n)})},{passive:true});
    reel.addEventListener("scrollend",function(){if(target>=0&&!dragging){target=-1;var n=nearest();if(n!==cur)mark(n)}});
    rprev.onclick=function(){goSlide(cur-1)};rnext.onclick=function(){goSlide(cur+1)};
    segBtns.forEach(function(b){b.onclick=function(){goSlide(+b.dataset.i)};
      b.onmouseenter=function(){var i=+b.dataset.i;peek.querySelector("img").src=S[i][0];
        var x=b.offsetLeft+b.offsetWidth/2,w=segs.offsetWidth;peek.style.left=Math.max(128,Math.min(w-128,x))+"px";peek.classList.add("on")};
      b.onmouseleave=function(){peek.classList.remove("on")}});

    /* click: the current slide opens large, any other slide becomes current */
    reel.addEventListener("click",function(e){if(moved)return;var s=e.target.closest(".slide");if(!s)return;var i=+s.dataset.i;if(i===cur||N===1)openLb(i);else goSlide(i)});

    /* drag with a mouse; touch and trackpads scroll natively */
    var pid=0,sx=0,sl=0,lastX=0,lastT=0,vel=0;
    var zoom=function(){return parseFloat(getComputedStyle(document.body).zoom)||1};
    reel.addEventListener("pointerdown",function(e){if(e.pointerType!=="mouse"||e.button!==0||N<2)return;dragging=true;moved=false;sx=lastX=e.clientX;lastT=performance.now();sl=reel.scrollLeft;vel=0;pid=e.pointerId});
    reel.addEventListener("pointermove",function(e){if(!dragging)return;var dx=e.clientX-sx;if(!moved&&Math.abs(dx)>5){moved=true;reel.classList.add("drag");try{reel.setPointerCapture(pid)}catch(_){}}
      if(moved){reel.scrollLeft=sl-dx/zoom();var t=performance.now();vel=(e.clientX-lastX)/Math.max(1,t-lastT);lastX=e.clientX;lastT=t}});
    var endDrag=function(){if(!dragging)return;dragging=false;if(!moved)return;reel.classList.remove("drag");
      var n=nearest();if(Math.abs(vel)>.35){n=cur+(vel<0?1:-1);if(Math.abs(n-nearest())>1)n=nearest()}
      goSlide(n);setTimeout(function(){moved=false},0)};
    reel.addEventListener("pointerup",endDrag);reel.addEventListener("pointercancel",endDrag);

    /* arrow keys work whenever the reel is on screen */
    var reelVisible=false;
    new IntersectionObserver(function(es){reelVisible=es[0].isIntersecting},{threshold:.35}).observe(reel);
    document.addEventListener("keydown",function(e){
      if(lb.classList.contains("open")||e.metaKey||e.ctrlKey||e.altKey||openKey)return;
      if(!reelVisible||/input|textarea/i.test(document.activeElement.tagName))return;
      if(e.key==="ArrowRight"){e.preventDefault();goSlide(cur+1)}else if(e.key==="ArrowLeft"){e.preventDefault();goSlide(cur-1)}
      else if(e.key==="Enter"&&document.activeElement===reel){openLb(cur)}
    });
    mark(0);
  }

  /* ---------- slide viewer ---------- */
  var li=document.getElementById("lb-img"),ln=document.getElementById("lb-n"),lbi=0,lastFocus=null;
  function showLb(i,anim){lbi=(i+N)%N;var swap=function(){li.src=S[lbi][0];li.alt=S[lbi][1];ln.textContent=two(lbi)+" / "+N;
      var done=function(){li.classList.remove("swap")};(li.decode?li.decode():Promise.resolve()).then(done,done)};
    if(anim&&!RM.matches){li.classList.add("swap");setTimeout(swap,180)}else swap()}
  var lbFromGrid=false;
  function openLb(i,fromGrid){lbFromGrid=!!fromGrid;lastFocus=document.activeElement;showLb(i);lb.classList.add("open");lb.setAttribute("aria-hidden","false");document.documentElement.style.overflow="hidden";document.getElementById("lb-x").focus();warmLb()}
  function closeLb(){lb.classList.remove("open");lb.setAttribute("aria-hidden","true");document.documentElement.style.overflow="";if(reel&&N>1&&lbi!==cur&&!lbFromGrid)goSlide(lbi);if(lastFocus&&lastFocus.focus)lastFocus.focus({preventScroll:true})}
  document.getElementById("lb-x").onclick=closeLb;
  document.getElementById("lb-prev").onclick=function(){showLb(lbi-1,1)};
  document.getElementById("lb-next").onclick=function(){showLb(lbi+1,1)};
  if(N<2){document.getElementById("lb-prev").hidden=true;document.getElementById("lb-next").hidden=true}
  /* swipe in the viewer: the slide follows the finger. Left or right goes to the next or previous slide, down closes */
  var stage=lb.querySelector(".lb-stage"),sw=null,swiped=false;
  function warmLb(){if(N<2)return;[1,-1].forEach(function(d){var im=new Image();im.src=S[(lbi+d+N)%N][0]})}
  function swipeTo(dir,dx){
    li.getAnimations().forEach(function(a){a.cancel()});
    var from="translateX("+dx+"px)";li.style.transform="";li.style.opacity=0;
    if(RM.matches){showLb(lbi+dir);li.style.opacity="";return}
    li.animate([{transform:from,opacity:1},{transform:"translateX("+(-dir*55)+"%)",opacity:0}],{duration:170,easing:"cubic-bezier(.4,0,.9,.4)"}).onfinish=function(){
      lbi=(lbi+dir+N)%N;li.src=S[lbi][0];li.alt=S[lbi][1];ln.textContent=two(lbi)+" / "+N;
      var show=function(){li.style.opacity="";li.animate([{transform:"translateX("+(dir*28)+"%)",opacity:0},{transform:"none",opacity:1}],{duration:420,easing:"cubic-bezier(.22,1,.36,1)"});warmLb()};
      (li.decode?li.decode():Promise.resolve()).then(show,show)};
  }
  stage.addEventListener("pointerdown",function(e){if(e.pointerType==="mouse"&&e.button!==0)return;sw={x:e.clientX,y:e.clientY,t:performance.now(),ax:0,dx:0,dy:0,id:e.pointerId};swiped=false});
  stage.addEventListener("pointermove",function(e){
    if(!sw||e.pointerId!==sw.id)return;sw.dx=e.clientX-sw.x;sw.dy=e.clientY-sw.y;
    if(!sw.ax){if(Math.abs(sw.dx)<8&&Math.abs(sw.dy)<8)return;sw.ax=Math.abs(sw.dx)>=Math.abs(sw.dy)?1:2;if(sw.ax===1&&N<2){sw=null;return}
      try{stage.setPointerCapture(sw.id)}catch(_){}li.style.transition="none"}
    swiped=true;
    if(sw.ax===1)li.style.transform="translateX("+sw.dx+"px)";
    else{var d=Math.max(0,sw.dy);li.style.transform="translateY("+d+"px) scale("+Math.max(.86,1-d/1400)+")";lb.style.background="rgba(14,13,12,"+Math.max(.5,.96-d/700)+")"}});
  var endSwipe=function(e){
    if(!sw||(e&&e.pointerId!==sw.id))return;var g=sw;sw=null;if(!g.ax)return;
    li.style.transition="";lb.style.background="";
    var fast=performance.now()-g.t<320;
    if(g.ax===1&&(Math.abs(g.dx)>70||(fast&&Math.abs(g.dx)>28))){swipeTo(g.dx<0?1:-1,g.dx)}
    else if(g.ax===2&&(g.dy>110||(fast&&g.dy>50))){li.style.transform="";closeLb()}
    else li.style.transform="";
    setTimeout(function(){swiped=false},60)};
  stage.addEventListener("pointerup",endSwipe);stage.addEventListener("pointercancel",endSwipe);
  lb.addEventListener("click",function(e){if(swiped)return;if(e.target===lb||e.target.classList.contains("lb-stage"))closeLb()});
  document.addEventListener("keydown",function(e){if(!lb.classList.contains("open"))return;if(e.key==="Escape")closeLb();if(N>1&&e.key==="ArrowRight")showLb(lbi+1,1);if(N>1&&e.key==="ArrowLeft")showLb(lbi-1,1)});

  /* ---------- every slide, two to a row ---------- */
  var sgrid=document.getElementById("sgrid");
  if(sgrid){
    sgrid.innerHTML=S.map(function(s,i){return '<figure class="rv" data-i="'+i+'" tabindex="0" role="button" aria-label="Open slide '+(i+1)+'"><div class="fr"><img src="'+s[0]+'" alt="'+esc(s[1])+'" width="'+s[2]+'" height="'+s[3]+'" loading="lazy" decoding="async"></div><figcaption><span class="tnum">'+two(i)+'</span></figcaption></figure>'}).join("");
    sgrid.addEventListener("click",function(e){var f=e.target.closest("figure");if(f)openLb(+f.dataset.i,true)});
    sgrid.addEventListener("keydown",function(e){var f=e.target.closest("figure");if(f&&(e.key==="Enter"||e.key===" ")){e.preventDefault();openLb(+f.dataset.i,true)}});
  }

  /* ---------- the lead lights up word by word as it rises from 80% to 32% of the screen ---------- */
  var lead=document.querySelector(".about .lead"),lw=lead?[].slice.call(lead.querySelectorAll(".w")):[];
  if(lw.length){
    var lp=lw.map(function(w){return parseFloat(w.style.getPropertyValue("--p"))||0}),lraf=0,lastN=-1;
    var light=function(){lraf=0;var vh=innerHeight,top=lead.getBoundingClientRect().top;
      var p=RM.matches?1:Math.max(0,Math.min(1,(vh*.8-top)/(vh*.48)));
      var n=0;lp.forEach(function(v){if(v<=p+1e-6)n++});if(p<=0)n=0;
      if(n===lastN)return;lastN=n;lw.forEach(function(w,k){w.classList.toggle("on",k<n)})};
    addEventListener("scroll",function(){if(!lraf)lraf=requestAnimationFrame(light)},{passive:true});
    addEventListener("resize",light);light();
  }

  /* ---------- fade up on scroll ---------- */
  var rio="IntersectionObserver" in window&&!RM.matches?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.remove("rw");e.target.classList.add("in");rio.unobserve(e.target)}})},{rootMargin:"0px 0px -6% 0px",threshold:.06}):null;
  document.querySelectorAll(".rv").forEach(function(el,k){el.style.setProperty("--rd",(el.parentElement===sgrid?(Array.prototype.indexOf.call(sgrid.children,el)%2)*130:(k%3)*110)+"ms");if(!rio||el.getBoundingClientRect().top<innerHeight*.96){el.classList.add("in");return}el.classList.add("rw");rio.observe(el)});
