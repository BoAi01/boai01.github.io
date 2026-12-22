// Publication covers: the still picture shows at once; the clip loads when it is near the screen and pauses when it leaves.
(function () {
  var clips = document.querySelectorAll("video.cover");
  if (!clips.length) return;
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function start(v) {
    if (!v.src) v.src = v.getAttribute("data-src");
    v.muted = true;
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  }
  if (still) {
    clips.forEach(function (v) {
      v.src = v.getAttribute("data-src");
      v.controls = true;
    });
    return;
  }
  if (!("IntersectionObserver" in window)) {
    clips.forEach(start);
    return;
  }
  var seen = new IntersectionObserver(
    function (list) {
      list.forEach(function (e) {
        if (e.isIntersecting) start(e.target);
        else if (e.target.src) e.target.pause();
      });
    },
    { rootMargin: "250px 0px" }
  );
  clips.forEach(function (v) {
    seen.observe(v);
  });
})();
