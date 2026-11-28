
  /* ---------- about page: fade up on scroll ---------- */
  var rio="IntersectionObserver" in window&&!RM.matches?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.remove("rw");e.target.classList.add("in");rio.unobserve(e.target)}})},{rootMargin:"0px 0px -6% 0px",threshold:.06}):null;
  // only what sits below the screen waits to be revealed
  document.querySelectorAll(".rv").forEach(function(el){if(!rio||el.getBoundingClientRect().top<innerHeight*.96){el.classList.add("in");return}el.classList.add("rw");rio.observe(el)});
