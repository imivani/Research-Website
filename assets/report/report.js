(function(){
  var BASE="../";
  var RM=matchMedia("(prefers-reduced-motion: reduce)");
  function url(p){return BASE+p+"/index.html"}
  function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
  var ARROW='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';
  var CHEV='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  var CHECK='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

  /* ---------------- data ---------------- */
  var F=[
    {co:"Pason + CMG",kind:"M&A Case Pitch",d:"Nov 2026",t:"Pason’s Acquisition of CMG",p:"pason-cmg",img:"f-pason",alt:"Land drilling rig silhouetted against the sun at dusk",x:"A buy-side pitch to Pason’s board to acquire reservoir simulation company CMG at C$4.84 a share, paid 55% in cash and 45% in stock."},
    {co:"Hydro One",kind:"I.C.B.C Preliminary",d:"Nov 2025",t:"Hydro One: Cost of Capital",p:"hydroone",img:"f-hydro",alt:"Hydro One transmission towers and power lines in Ontario",x:"A regulator-focused WACC and valuation case built around allowed ROE, policy risk, and Canadian utility market mechanics."},
    {co:"Rogers",kind:"I.C.B.C Finals",d:"Jan 2026",t:"Rogers Communications",p:"rogers",img:"f-rogers",alt:"Rogers wireless tower over a forested highway corridor",x:"A finals case balancing strategic alternatives, capital allocation, and telecommunications operating realities under time pressure."},
    {co:"Spartan Delta",kind:"Equity Research",d:"Nov 2024",t:"Spartan Delta Research",p:"sde",img:"f-spartan",alt:"Spartan Delta operating landscape with pumpjacks and Alberta foothills",x:"Energy-focused public equity research combining asset-level valuation, peer benchmarking, and investment thesis development."},
    {co:"AltaGas",kind:"CFA Research Challenge",d:"Dec 2024",t:"AltaGas Research Pitch",p:"altagas",img:"f-altagas",alt:"AltaGas Ridley Island Propane Export Terminal from above",x:"Institutional-quality fundamental research supported by detailed financial modeling, peer valuation, and strategic analysis."},
    {co:"DateFlow",kind:"ENTI 317 Slide Deck",d:"Apr 2026",t:"DateFlow",p:"dateflow",img:"f-dateflow",pos:"center 72%",alt:"DateFlow blue slide deck cover page",x:"A document-to-calendar platform concept presented through a clean student venture slide deck."}
  ];
  var G={
    fin:{n:"I.C.B.C Preliminary & Finals",s:"Teams of two competing in Canada's oldest, largest, and most prestigious international case competition.",tone:"cream"},
    er:{n:"Equity Research & Economic Reports",s:"Academic research and competitive casework.",tone:"dark"},
    fall:{n:"I.C.B.C Fall Cases",s:"Completed within structured three-hour sessions.",tone:"cream"},
    ac:{n:"Academic & Case Reports",s:"Selected academic projects, case work, and applied finance analysis from Haskayne.",tone:"dark"}
  };
  var LABEL={fin:"I.C.B.C",er:"Equity Research",fall:"I.C.B.C Fall Case",ac:"Academic & Case"};
  var KIND={hydroone:"I.C.B.C Preliminary",rogers:"I.C.B.C Finals",altagas:"CFA Research Challenge","capital-power":"Investor Relations Case"};
  function kind(r){return KIND[r.img]||LABEL[r.g]}
  var PORT={megawatts:1,"hydro-cf":1,sanctions:1,sdeonepager:1,xeqt:1,walmart:1};
  // group, title, path, image, date, format, description. Order is the editorial order.
  var RAW=[
    ["fin","Hydro One: Cost of Capital","hydroone","hydroone","Nov 2025","PDF available","A regulator-focused WACC and valuation case built around allowed ROE, policy risk, and Canadian utility market mechanics."],
    ["fin","Rogers Communications","rogers","rogers","Jan 2026","PDF available","A finals case balancing strategic alternatives, capital allocation, and telecommunications operating realities under time pressure."],
    ["er","Before the Drill Bit: Pason’s Acquisition of CMG","pason-cmg","pason-cmg","Nov 2026","PDF deck","A buy-side M&A case pitch recommending that Pason Systems acquire reservoir simulation company CMG at C$4.84 a share, paid 55% in cash and 45% in stock."],
    ["er","Megawatts on Paper","megawatts-on-paper","megawatts","Aug 2026","PDF report","An underwriting framework that converts Alberta's 20.5 GW data-centre queue into a probability-weighted estimate of bankable electricity demand."],
    ["er","Hydro One Corporate Finance Report","hydro-one-corporate-finance","hydro-cf","Apr 2026","PDF report","A FNCE 451 corporate finance report assessing Hydro One Limited through stock price, cost of capital, capital structure, and payout policy analysis."],
    ["er","Valuing Walmart","walmart","walmart","Mar 2026","29 visuals","Back in early 2010, Walmart was not exactly the kind of stock that felt exciting at first glance."],
    ["er","Sanctions, Friction & Wedges in Russian Crude Markets","sanctions","sanctions","Dec 2025","23 visuals","After Russia’s invasion of Ukraine, oil sanctions were designed to crush revenues without collapsing global supply."],
    ["er","Spartan Delta One-Pager","sdeonepager","sdeonepager","Sep 2025","1 visual","This one pager was written as Spartan Delta’s Duvernay wells started coming in stronger than expected."],
    ["er","ETF Selection for Anna","xeqt","xeqt","Sep 2025","3 visuals","This report was prepared in September 2025 as a client-facing investment recommendation focused on long-term retirement planning."],
    ["er","Capital Power: Investor Relations Pitch","capital-power","capital-power","Feb 2025","PDF deck","An investor relations pitch for Capital Power that names the Franklin ClearBridge Canadian Equity Fund as its best buy-side partner and sets out three pillars for winning over institutional investors."],
    ["er","AltaGas Research Report","altagas","altagas","Dec 2024","53 visuals","Institutional-quality fundamental research supported by detailed financial modeling, peer valuation, and strategic analysis."],
    ["er","Spartan Delta Research Report (HFC)","sde","sde","Nov 2024","PDF available","Energy-focused public equity research combining asset-level valuation, peer benchmarking, and investment thesis development."],
    ["fall","Markle Waste Systems","markle","markle","Jan 2026","19 visuals","Markle Waste had outgrown the systems that built it."],
    ["fall","Diamond Standard","diamond","diamond","Dec 2025","22 visuals","As crypto markets searched for credibility and alternative assets surged in popularity, Diamond Standard faced pressure to move first."],
    ["fall","EnergyDirect","windfarm","windfarm","Dec 2025","26 visuals","This case assessed the economic and strategic feasibility of EnergyDirect’s proposed Baring Head wind farm in New Zealand."],
    ["fall","Westmills Carpet","westmillscarpet","westmills","Dec 2025","26 visuals","Westmills Carpet was profitable on paper, but cash told a different story."],
    ["fall","Lakeshore Plumbing & Heating","lakeshore-plumbing","lakeshore","Dec 2025","17 visuals","As succession planning approached, Lakeshore Plumbing faced a decision where balance sheet choices carried personal consequences."],
    ["fall","Ameritrade","ameritrade","ameritrade","Dec 2025","21 visuals","In the aftermath of the dot-com collapse, Ameritrade sat at the center of a consolidating online brokerage industry."],
    ["fall","New Earth Mining","newearth","newearth","Dec 2025","11 visuals","New Earth Mining’s proposed investment in a South African iron ore project promised scale, long reserve life, and diversification."],
    ["fall","Parks Capital","parks-capital","parks","Dec 2025","12 visuals","With a highly leveraged portfolio company already in place, Parks Capital faced a decision that tested discipline rather than ambition."],
    ["fall","Quintessentially Canadian","quintessentially-canadian","quintessentially","Oct 2025","10 visuals","With the share price declining and an activist shareholder involved, the core challenge was restoring credibility with the market."],
    ["fall","SKETCH Working Arts","sketch","sketch","Sep 2025","10 visuals","This case evaluated whether SKETCH, a non profit community arts organization, should continue renting its space or move toward ownership."],
    ["fall","Ashfield Industries","ashfield-industries-dungaven-acquisition","ashfield","Sep 2025","10 visuals","This analysis examined whether acquiring Dungaven Lumber created value for Ashfield Industries amid a late stage lumber cycle."],
    ["fall","NFI Group","nfi-group","nfi","Sep 2025","9 visuals","Following the acquisition of Alexander Dennis Limited, the focus shifted to leverage, free cash flow durability, and downside exposure."],
    ["fall","Weyerhaeuser","weyerhaeuser-beyond-lumber","weyerhaeuser","Sep 2025","10 visuals","As lumber prices cooled and cash flows peaked, Weyerhaeuser faced a narrowing window to redeploy capital before the cycle turned."],
    ["fall","Galaxy Resources","galaxyresources","galaxy","Aug 2025","11 visuals","This case evaluated how Galaxy Resources should manage interest rate risk for the Eagle Creek nickel project."],
    ["fall","Ptarmigan Resources","ptarmigan","ptarmigan","Jul 2025","18 visuals","With nearly all personal wealth tied to Ptarmigan Resources, the owner had to choose between an all cash offer and a higher risk share exchange."],
    ["fall","Cataraqui Building Supplies","cataraqui-building-supplies","cataraqui","Jul 2025","12 visuals","Rapid growth had strained working capital, forcing the company to rely on expensive trade credit."],
    ["ac","Novo Nordisk: Losing the Market It Created","novo-nordisk","novo-nordisk","Nov 2026","PDF deck","A strategic assessment for Novo Nordisk’s board recommending three price tiers for its GLP-1 medicines, starting with a C$5M Ontario pilot of an approved but unused semaglutide brand."],
    ["ac","DateFlow Document-to-Calendar Concept","dateflow","dateflow","Apr 2026","PDF deck","DateFlow is a document-to-calendar concept presented through an ENTI 317 slide deck."],
    ["ac","BTMA 317 Final Report","btma-og-data-to-drive-commercial-decisions","btma","Dec 2025","9 visuals","An analysis of governance failure, capital structure pressure, and leadership accountability."],
    ["ac","The Lehman Brothers Collapse","the-lehman-brothers-collapse","lehman","Fall 2025","9 visuals","In the years leading up to 2008, Lehman Brothers transformed leverage into a growth strategy and dissent into a liability."],
    ["ac","Griffiths Energy Governance Case","griffiths-energy-international","governance","Dec 2025","6 visuals","With an IPO approaching, Griffiths Energy faced a decision that could not be undone."],
    ["ac","An Argument for Tech Majority Rights","techmajority","techmajority","Dec 2025","13 visuals","This presentation examined whether super-majority and dual-class voting structures enhance or erode long-term shareholder value in technology firms."]
  ];
  var MON={Jan:1,Feb:2,Mar:3,Apr:4,May:5,Jun:6,Jul:7,Aug:8,Sep:9,Oct:10,Nov:11,Dec:12,Fall:10};
  var R=RAW.map(function(r,i){var m=r[4].split(" ");return {i:i,g:r[0],t:r[1],p:r[2],img:r[3],d:r[4],f:r[5],x:r[6],k:(+m[1])*100+MON[m[0]],port:!!PORT[r[3]]}});
  function inG(g){return R.filter(function(r){return r.g===g})}
  function src(r){return BASE+"assets/landing/"+r.img+".webp"}
  // the reports Ivan counts as his best get a small star before their title
  var STAR={hydroone:1,rogers:1,sde:1,"novo-nordisk":1};
  function star(r){return STAR[r.p]?'<svg class="star" viewBox="0 0 24 24" role="img" aria-label="Standout report"><title>Standout report</title><path d="M12 2.6l2.8 6 6.5.7-4.9 4.4 1.4 6.4L12 16.9l-5.8 3.2 1.4-6.4-4.9-4.4 6.5-.7z"/></svg>':""}

  /* ---------------- header: progress, theme ---------------- */
  var head=document.getElementById("head"), prog=document.getElementById("prog"), ticking=false;
  function onScroll(){ticking=false;var h=document.documentElement.scrollHeight-innerHeight;prog.style.transform="scaleX("+(h>0?scrollY/h:0)+")";head.classList.toggle("scrolled",scrollY>4)}
  addEventListener("scroll",function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
  onScroll();

  var root=document.documentElement, tb=document.getElementById("theme"), tl=document.getElementById("theme-lbl");
  function isDark(){return root.getAttribute("data-theme")==="dark"}
  function syncTheme(){var d=isDark();root.setAttribute("data-theme",d?"dark":"light");tb.setAttribute("aria-pressed",d?"true":"false");tl.textContent=d?"Light":"Dark";tb.setAttribute("aria-label",d?"Light mode":"Dark mode")}
  syncTheme();
  tb.addEventListener("click",function(){
    var next=isDark()?"light":"dark", apply=function(){root.setAttribute("data-theme",next);syncTheme();try{localStorage.setItem("portfolio-theme",next)}catch(e){}};
    if(!document.startViewTransition||RM.matches){apply();return}
    root.classList.add("vt-theme");document.startViewTransition(apply).finished.finally(function(){root.classList.remove("vt-theme")});
  });

  /* sliding underline under the hovered nav item */
  function inkTo(ink,el,show){
    if(!el){ink.style.opacity=0;return}
    var pr=ink.parentElement.getBoundingClientRect(), r=el.getBoundingClientRect(), pad=parseFloat(getComputedStyle(el).paddingLeft)||0;
    var z=parseFloat(getComputedStyle(document.body).zoom)||1, x=(r.left-pr.left)/z+pad, w=Math.max(1,r.width/z-pad*2-(el.querySelector(".i")?20:0));
    var y=Math.round((r.bottom-pr.bottom)/z); ink.style.transform="translate("+x+"px,"+y+"px) scaleX("+(w/100)+")"; ink.style.opacity=show===false?0:1;
  }
  var nav=document.getElementById("nav"), navink=document.getElementById("navink"), homeLink=nav.querySelector("[aria-current]");
  function navRest(){var open=nav.querySelector('[aria-expanded="true"]');inkTo(navink,open||homeLink)}
  nav.addEventListener("pointerover",function(e){var el=e.target.closest(".nl");if(el) inkTo(navink,el)});
  nav.addEventListener("pointerleave",navRest);
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(navRest); addEventListener("resize",navRest); navRest();

  /* ---------------- mega menu with a live cover preview ---------------- */
  var MEGA={
    icbc:{n:"I.C.B.C Reports",h:"I.C.B.C Reports",s:G.fin.s,rows:inG("fin").concat(inG("fall")),cols:2,go:"g-fin"},
    er:{n:"Equity Research & Economic Reports",h:"Equity Research",s:G.er.s,rows:inG("er"),cols:1,go:"g-er"},
    ac:{n:"Academic & Case Reports",h:"Academic & Case",s:G.ac.s,rows:inG("ac"),cols:1,go:"g-ac"}
  };
  var mega=document.getElementById("mega"), megaIn=document.getElementById("mega-in"), scrim=document.getElementById("scrim"), openKey=null, mt;
  function shortT(r){return r.t}
  var FADE="cubic-bezier(.65,0,.35,1)";
  function preview(r){
    var a=megaIn.querySelector(".mega-prev"), pf=a.querySelector(".pf"), cap=a.querySelector(".cap");
    a.href=url(r.p);
    megaIn.querySelectorAll(".mega-list a").forEach(function(x){x.classList.toggle("on",+x.dataset.i===r.i)});
    if(a.dataset.i===String(r.i)) return; a.dataset.i=r.i;
    // keep only the cover that is already showing, so an older one can never peek through
    var shown=null, L=Array.prototype.slice.call(pf.children);
    for(var k=L.length-1;k>=0;k--){if(L[k].dataset.on){shown=L[k];break}}
    L.forEach(function(l){if(l!==shown){l.getAnimations().forEach(function(x){x.cancel()});pf.removeChild(l)}});
    if(shown){shown.getAnimations().forEach(function(x){x.finish()});shown.style.opacity=1}
    var n=new Image(); n.alt=""; n.decoding="async"; n.src=src(r); n.style.objectFit=r.port?"contain":"cover"; n.style.opacity=0; pf.appendChild(n);
    cap.innerHTML='<span class="k tnum">'+esc(kind(r))+' · '+r.d+'</span><b>'+star(r)+esc(shortT(r))+'</b><p>'+esc(r.x)+'</p><span class="vlink">View report'+ARROW+'</span>';
    function drop(){if(!n.parentNode)return;while(pf.firstChild&&pf.firstChild!==n) pf.removeChild(pf.firstChild)}
    function show(){if(!n.parentNode)return;n.dataset.on=1;n.style.opacity=1;
      if(RM.matches||!shown){drop();return}
      n.animate([{opacity:0},{opacity:1}],{duration:420,easing:FADE}).onfinish=drop}
    // fade only once the new cover is decoded, so the swap never shows a blank or stale frame
    (n.decode?n.decode():Promise.resolve()).then(show,show);
    Array.prototype.forEach.call(cap.children,function(c,i){c.animate([{opacity:0},{opacity:1}],{duration:600,delay:80+i*50,easing:FADE,fill:"backwards"})});
  }
  function buildMega(k){
    var m=MEGA[k], per=Math.ceil(m.rows.length/m.cols);
    megaIn.innerHTML='<div class="mega-aside"><h3>'+esc(m.h)+'</h3><p>'+esc(m.s)+'</p><a class="vlink" href="'+BASE+'index.html#'+m.go+'" data-close>All '+m.rows.length+' reports'+ARROW+'</a></div>'+
      '<ul class="mega-list" style="grid-template-rows:repeat('+per+',auto);grid-template-columns:repeat('+m.cols+',minmax(0,1fr))">'+m.rows.map(function(r){
        return '<li><a href="'+url(r.p)+'" data-i="'+r.i+'"><span>'+esc(shortT(r))+star(r)+'</span>'+(m.cols>1?'':'<span class="tnum">'+r.d+'</span>')+'</a></li>'}).join("")+'</ul>'+
      '<a class="mega-prev" tabindex="-1" aria-hidden="true"><span class="pf"></span><span class="cap"></span></a>';
    preview(m.rows[0]);
    if(!RM.matches) megaIn.querySelectorAll(".mega-aside,.mega-list li,.mega-prev .pf,.mega-prev .cap").forEach(function(el,i){el.animate([{opacity:0},{opacity:1}],{duration:700,delay:100+Math.min(i*20,260),easing:FADE,fill:"backwards"})});
  }
  function openMega(k){
    clearTimeout(mt); if(openKey===k) return;
    openKey=k; buildMega(k);
    nav.querySelectorAll("[data-mega]").forEach(function(b){b.setAttribute("aria-expanded",b.dataset.mega===k?"true":"false")});
    mega.classList.add("open"); scrim.classList.add("on"); navRest();
  }
  function closeMega(){openKey=null;mega.classList.remove("open");scrim.classList.remove("on");
    nav.querySelectorAll("[data-mega]").forEach(function(b){b.setAttribute("aria-expanded","false")});navRest()}
  nav.querySelectorAll("[data-mega]").forEach(function(b){
    b.addEventListener("click",function(e){e.stopPropagation();openKey===b.dataset.mega?closeMega():openMega(b.dataset.mega)});
    b.addEventListener("pointerenter",function(e){if(e.pointerType!=="mouse")return;clearTimeout(mt);mt=setTimeout(function(){openMega(b.dataset.mega)},openKey?0:90)});
    b.addEventListener("pointerleave",function(e){if(e.pointerType!=="mouse")return;clearTimeout(mt);mt=setTimeout(closeMega,220)});
  });
  nav.querySelectorAll("a.nl").forEach(function(a){a.addEventListener("pointerenter",function(e){if(e.pointerType==="mouse"&&openKey){clearTimeout(mt);mt=setTimeout(closeMega,160)}})});
  mega.addEventListener("pointerenter",function(){clearTimeout(mt)});
  mega.addEventListener("pointerleave",function(e){if(e.pointerType==="mouse"){clearTimeout(mt);mt=setTimeout(closeMega,220)}});
  megaIn.addEventListener("pointerover",function(e){var a=e.target.closest(".mega-list a");if(a) preview(R[+a.dataset.i])});
  megaIn.addEventListener("focusin",function(e){var a=e.target.closest(".mega-list a");if(a) preview(R[+a.dataset.i])});
  megaIn.addEventListener("click",function(e){if(e.target.closest("[data-close]")) closeMega()});
  scrim.addEventListener("click",closeMega);
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&openKey){var b=nav.querySelector('[data-mega="'+openKey+'"]');closeMega();b.focus()}});
  // warm the covers so the preview swaps instantly
  setTimeout(function(){R.forEach(function(r){var i=new Image();i.src=src(r)})},1500);

  /* mobile sheet */
  var mb=document.getElementById("menu-btn"), sheet=document.getElementById("sheet");
  function sub(rows){return '<div class="sub">'+rows.map(function(r){return '<a href="'+url(r.p)+'"><img src="'+src(r)+'" alt="" loading="lazy"><span>'+star(r)+esc(shortT(r))+'</span></a>'}).join("")+'</div>'}
  sheet.innerHTML='<a href="'+BASE+'index.html">Home</a><a href="'+BASE+'about/index.html">About Me</a>'+
    ["icbc","er","ac"].map(function(k){return '<details><summary>'+esc(MEGA[k].n)+CHEV+'</summary>'+sub(MEGA[k].rows)+'</details>'}).join("")+
    '<a href="https://www.linkedin.com/in/imivani/" target="_blank" rel="noopener">LinkedIn</a><a href="#contact">Contact</a>';
  Array.prototype.forEach.call(sheet.children,function(c,i){c.style.setProperty("--k",i)});
  function setSheet(o){mb.setAttribute("aria-expanded",o?"true":"false");mb.setAttribute("aria-label",o?"Close menu":"Menu");sheet.classList.toggle("open",o);document.body.style.overflow=o?"hidden":"";
    if(!o) sheet.querySelectorAll("details[open]").forEach(function(d){d.open=false;d.classList.remove("on")})}
  mb.addEventListener("click",function(){setSheet(mb.getAttribute("aria-expanded")!=="true")});
  // a section opens by growing to its height while its rows rise in; opening one closes the others
  var OUT="cubic-bezier(.22,1,.36,1)";
  function fold(d,open){
    var sub=d.querySelector(".sub"); if(!sub) return;
    sub.getAnimations().forEach(function(a){a.cancel()});
    if(RM.matches||!sub.animate){d.open=open;d.classList.toggle("on",open);return}
    if(open){d.open=true;d.classList.add("on");var h=sub.offsetHeight;
      sub.animate([{height:"0px",paddingTop:"0px",paddingBottom:"0px"},{height:h+"px"}],{duration:Math.min(900,380+h*.4),easing:OUT});
      Array.prototype.forEach.call(sub.children,function(a,i){a.animate([{opacity:0,transform:"translateY(16px)"},{opacity:1,transform:"none"}],{duration:620,delay:80+Math.min(i,12)*38,easing:OUT,fill:"backwards"})});
    } else {d.classList.remove("on");var h2=sub.offsetHeight;
      sub.animate([{height:h2+"px",opacity:1},{height:"0px",paddingTop:"0px",paddingBottom:"0px",opacity:0}],{duration:340,easing:"cubic-bezier(.65,0,.35,1)"}).onfinish=function(){d.open=false}}
  }
  sheet.addEventListener("click",function(e){
    var sm=e.target.closest("summary");
    if(sm){e.preventDefault();var d=sm.parentElement, open=!d.classList.contains("on");
      sheet.querySelectorAll("details.on").forEach(function(o){if(o!==d) fold(o,false)});fold(d,open);return}
    if(e.target.closest("a")) setSheet(false)});

  /* a link that carries a cover (a card, the hero, the menu preview, the next report) lends that cover to the page change:
     it gets the same view-transition-name as the first slide of the report it opens, so the picture travels between the pages */
  var named=null;
  function nameCover(el,nm){if(named) named.style.viewTransitionName="";named=el||null;if(el) el.style.viewTransitionName=nm||"cover"}
  document.addEventListener("click",function(e){
    if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
    var a=e.target.closest("a[href]"); if(!a||a.target==="_blank"||a.origin!==location.origin||a.pathname===location.pathname) return;
    var el=a.querySelector(".th,.next-im,.pf");
    if(!el&&a.closest(".mega-list")) el=document.querySelector(".mega.open .pf");
    var k="cover";
    if(!el&&a.closest(".stage")){el=document.getElementById("media");k="panel"}
    if(!el){var sl=document.querySelector(".reel .slide img");if(sl){var r=sl.getBoundingClientRect();if(r.bottom>90&&r.top<innerHeight) el=sl}}
    nameCover(el,k);
    try{sessionStorage.setItem("vt",JSON.stringify({to:a.pathname,from:location.pathname,t:Date.now(),k:k}))}catch(x){}
  },true);
  addEventListener("pageshow",function(e){if(e.persisted) nameCover(null)});
  // a page restored by the back button plays the going-back motion
  addEventListener("pagereveal",function(e){
    if(!e.viewTransition||!self.navigation||!navigation.activation||navigation.activation.navigationType!=="traverse") return;
    root.classList.add("vt-back");setTimeout(function(){root.classList.remove("vt-back")},1200)});

  /* fetch the page a pointer is heading for, so the click finds it in the cache. Speculation rules are left out on purpose:
     a page they fetch or render ahead arrives without the dissolve between pages */
  var warmed={}, warm=function(e){
    var a=e.target.closest&&e.target.closest("a[href]");
    if(!a||a.target==="_blank"||a.origin!==location.origin||a.pathname===location.pathname||a.pathname.indexOf("/assets/")>-1||warmed[a.href]) return;
    warmed[a.href]=1; try{fetch(a.href,{credentials:"same-origin"})}catch(x){}};
  document.addEventListener("pointerover",warm,{passive:true});document.addEventListener("touchstart",warm,{passive:true});

  var MEGA_NAME={fin:"I.C.B.C Preliminary & Finals",er:"Equity Research",fall:"I.C.B.C Fall Cases",ac:"Academic & Case"};
  /* ---------------- smooth in-page travel ---------------- */
  var travel=0;
  function easeTo(y){
    y=Math.max(0,Math.min(y,document.documentElement.scrollHeight-innerHeight));
    var y0=scrollY, dy=y-y0; if(Math.abs(dy)<2) return;
    if(RM.matches){scrollTo(0,y);return}
    var dur=Math.min(1400,Math.max(650,Math.abs(dy)*.28)), t0=performance.now(), id=++travel;
    function stop(){travel++;removeEventListener("wheel",stop);removeEventListener("touchstart",stop)}
    addEventListener("wheel",stop,{passive:true});addEventListener("touchstart",stop,{passive:true});
    (function f(now){if(id!==travel)return;var p=Math.min(1,(now-t0)/dur), e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
      scrollTo(0,y0+dy*e); if(p<1) requestAnimationFrame(f); else stop()})(t0);
  }
  function easeToEl(el){if(!el)return;easeTo(el===document.body?0:el.getBoundingClientRect().top+scrollY-(document.getElementById("head").getBoundingClientRect().height+14))}

  /* ---------------- footer ---------------- */
  (function(){
    document.getElementById("gf-coll").innerHTML=["fin","er","fall","ac"].map(function(g){
      return '<a href="'+BASE+'index.html#g-'+g+'">'+esc(MEGA_NAME[g])+'</a>'}).join("");
    document.getElementById("gf-recent").innerHTML=R.slice().sort(function(a,b){return b.k-a.k||a.i-b.i}).slice(0,4).map(function(r){
      return '<a href="'+url(r.p)+'">'+esc(r.t)+'</a>'}).join("");
  })();

  var BYURL={}; R.forEach(function(r){BYURL[new URL(url(r.p),location.href).href]=r});

  /* report links go straight to the report; in-page links travel smoothly */
  document.addEventListener("click",function(e){
    if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
    var a=e.target.closest("a[href]"); if(!a) return;
    if(BYURL[a.href]){if(openKey) closeMega(); return}
    var h=a.getAttribute("href");
    if(h&&h.charAt(0)==="#"&&h.length>1){
      var el=h==="#top"?document.body:document.getElementById(h.slice(1)); if(!el) return;
      e.preventDefault(); if(sheet.classList.contains("open")) setSheet(false);
      easeToEl(el);
    }
  });

  /* ---------------- press feedback ---------------- */
  (function(){
    if(RM.matches||!Element.prototype.animate) return;
    var SEL=".btn,.ob,.rb,.pick,.pp,.theme,.ib,.sort button,.reset,.clr,.nl,.brand,.vlink,.card,.feat,.gf-col a,.gf-copy,.mega-list a,.sub a,.segs button";
    var held=null, anim=null;
    function scaleOf(el){return el.matches(".card,.feat,.pick")?.985:el.matches(".nl,.vlink,.gf-col a,.gf-copy,.mega-list a,.sub a,.brand")?.96:.955}
    document.addEventListener("pointerdown",function(e){if(e.button!==0)return;var el=e.target.closest(SEL);if(!el)return;
      held=el; anim=el.animate([{scale:1},{scale:scaleOf(el)}],{duration:160,easing:"cubic-bezier(.22,1,.36,1)",fill:"forwards"})});
    function release(){if(!held)return;var el=held, k=scaleOf(el);held=null;
      el.animate([{scale:k},{scale:1}],{duration:520,easing:"cubic-bezier(.34,1.4,.64,1)"}); if(anim){anim.cancel();anim=null}}
    addEventListener("pointerup",release);addEventListener("pointercancel",release);addEventListener("dragstart",release);
  })();

  /* ---------------- copy email ---------------- */
  var copy=document.getElementById("copy"), ct;
  copy.addEventListener("click",function(){
    function done(){copy.classList.add("done");clearTimeout(ct);ct=setTimeout(function(){copy.classList.remove("done")},1800)}
    function sel(){var r=document.createRange();r.selectNodeContents(document.getElementById("email"));var s=getSelection();s.removeAllRanges();s.addRange(r)}
    try{navigator.clipboard.writeText("business@imivani.com").then(done,sel)}catch(e){sel()}
  });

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
})();
