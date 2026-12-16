// theme-init.js — dimuat di <head> (sinkron) agar tema langsung aktif tanpa kedipan.
// Default tema WebKita adalah Dark Luxury ("dark"). Preferensi tetap disimpan di localStorage ("webkita-tema").
(function () {
  var tema = "dark";
  try {
    var simpan = localStorage.getItem("webkita-tema");
    if (simpan === "dark" || simpan === "light") tema = simpan;
  } catch (e) { /* localStorage tidak tersedia: pakai tema dark */ }
  document.documentElement.setAttribute("data-bs-theme", tema);
})();
