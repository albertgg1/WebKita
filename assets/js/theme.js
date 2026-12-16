// theme.js — tombol pergantian Light/Dark Mode + penyimpanan preferensi tema.
// Catatan: localStorage HANYA dipakai untuk preferensi tema (bukan data registrasi).
(function () {
  var KUNCI = "webkita-tema";
  var root = document.documentElement;

  function terapkan(tema) {
    root.setAttribute("data-bs-theme", tema);
    document.querySelectorAll(".theme-toggle").forEach(function (btn) {
      var gelap = tema === "dark";
      btn.setAttribute("aria-pressed", String(gelap));
      btn.setAttribute("aria-label", gelap ? "Ganti ke Light Mode" : "Ganti ke Dark Mode");
      btn.setAttribute("title", gelap ? "Ganti ke Light Mode" : "Ganti ke Dark Mode");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    terapkan(root.getAttribute("data-bs-theme") || "dark");
    document.querySelectorAll(".theme-toggle").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var baru = root.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
        terapkan(baru);
        try { localStorage.setItem(KUNCI, baru); } catch (e) { /* abaikan */ }
      });
    });
  });
})();
