/* Chann-ed — temporary visitor counter (added 13 Dec 2026).
   Remove: delete this file and the <script src=vc.js defer></script> line in index.html. */
(function () {
  var NS = "channd-7k3q9f";
  var BASE = "https://abacus.jasoncameron.dev/hit/" + NS + "/";
  function ping(k) {
    try {
      if (!window.fetch) return;
      fetch(BASE + k, { cache: "no-store", mode: "cors" }).catch(function () {});
    } catch (e) {}
  }
  ping("views");
  try {
    if (localStorage.getItem("chaned.vc.seen") !== "1") {
      localStorage.setItem("chaned.vc.seen", "1");
      ping("visitors");
    }
  } catch (e) {}
})();
