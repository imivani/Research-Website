
  /* ---------- about page: fade up on scroll ---------- */
  var rio="IntersectionObserver" in window&&!RM.matches?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");rio.unobserve(e.target)}})},{rootMargin:"0px 0px -6% 0px",threshold:.06}):null;
  document.querySelectorAll(".rv").forEach(function(el){if(rio)rio.observe(el);else el.classList.add("in")});
