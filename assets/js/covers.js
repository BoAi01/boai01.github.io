// Publication covers. Every clip first shows its opening frame; then all clips load and play in page order, wherever the reader is.
(function () {
  var clips = [].slice.call(document.querySelectorAll("video.cover"));
  if (!clips.length) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    clips.forEach(function (v) {
      v.controls = true;
    });
    return;
  }
  // Resolves when the clip reaches the state, fails, or takes too long, so one slow clip never holds up the others.
  function until(v, state, event, ms) {
    return new Promise(function (done) {
      if (v.readyState >= state || v.error) return done();
      v.addEventListener(event, done, { once: true });
      v.addEventListener("error", done, { once: true });
      setTimeout(done, ms);
    });
  }
  function play(v) {
    v.muted = true;
    v.preload = "auto";
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
    return until(v, 4, "canplaythrough", 1500);
  }
  Promise.all(
    clips.map(function (v) {
      return until(v, 2, "loadeddata", 3000);
    })
  ).then(function () {
    clips.reduce(function (before, v) {
      return before.then(function () {
        return play(v);
      });
    }, Promise.resolve());
  });
})();
