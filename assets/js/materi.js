// materi.js — pencarian bab/submateri (di sisi browser, tanpa database).
// Data indeks ada di materi-index.js (window.MATERI_INDEX): [{bab, judul, url, teks}]
(function () {
  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function normal(s) { return s.toLowerCase(); }
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

  function sorot(teks, kata) {
    var aman = esc(teks);
    kata.forEach(function (k) {
      aman = aman.replace(new RegExp("(" + escRe(esc(k)) + ")", "ig"), "<mark>$1</mark>");
    });
    return aman;
  }

  function cari(query) {
    var kata = normal(query).split(/\s+/).filter(Boolean);
    if (!kata.length) return [];
    var hasil = [];
    (window.MATERI_INDEX || []).forEach(function (item) {
      var judul = normal(item.judul), isi = normal(item.teks), bab = normal(item.bab);
      var semua = kata.every(function (k) { return judul.indexOf(k) > -1 || isi.indexOf(k) > -1 || bab.indexOf(k) > -1; });
      if (!semua) return;
      var skor = 0;
      kata.forEach(function (k) { if (judul.indexOf(k) > -1) skor += 3; if (bab.indexOf(k) > -1) skor += 1; });
      hasil.push({ item: item, skor: skor });
    });
    hasil.sort(function (a, b) { return b.skor - a.skor; });
    return hasil.map(function (h) { return h.item; });
  }

  function pasang(input) {
    var daftar = document.getElementById(input.dataset.target);
    var prefix = input.dataset.prefix || "";
    if (!daftar) return;

    function render() {
      var q = input.value.trim();
      daftar.innerHTML = "";
      if (!q) { daftar.setAttribute("hidden", ""); return; }
      daftar.removeAttribute("hidden");
      var hasil = cari(q), kata = normal(q).split(/\s+/).filter(Boolean);
      if (!hasil.length) {
        daftar.innerHTML = '<li class="search-empty" role="status">Materi tidak ditemukan untuk &ldquo;' + esc(q) + "&rdquo;.</li>";
        return;
      }
      var info = '<li class="search-empty" role="status">' + hasil.length + " hasil ditemukan</li>";
      daftar.innerHTML = info + hasil.slice(0, 15).map(function (h) {
        return '<li><a href="' + prefix + h.url + '"><span class="hasil-judul">' + sorot(h.judul, kata) +
          '</span><span class="hasil-bab">' + esc(h.bab) + "</span></a></li>";
      }).join("");
    }
    input.addEventListener("input", render);
    input.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { input.value = ""; render(); }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-materi-search]").forEach(pasang);

    // Tandai subbab yang sedang dibaca pada sidebar
    var linkSub = document.querySelectorAll(".sub-list a[href^='#']");
    if (linkSub.length && "IntersectionObserver" in window) {
      var peta = {};
      linkSub.forEach(function (a) { peta[a.getAttribute("href").slice(1)] = a; });
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            linkSub.forEach(function (a) { a.classList.remove("current"); });
            if (peta[e.target.id]) peta[e.target.id].classList.add("current");
          }
        });
      }, { rootMargin: "-20% 0px -70% 0px" });
      document.querySelectorAll(".subbab").forEach(function (s) { io.observe(s); });
    }

    // Tutup sidebar mobile otomatis saat memilih subbab / hasil pencarian ke halaman yang sama
    var sb = document.getElementById("sidebarMateri");
    if (sb) {
      sb.addEventListener("click", function (e) {
        var link = e.target.closest("a[href]");
        if (!link) return;
        var href = link.getAttribute("href");
        var curPage = location.pathname.split("/").pop() || "index.html";
        var targetPage = href.split("#")[0];
        if (href.charAt(0) === "#" || targetPage === curPage) {
          if (window.bootstrap && bootstrap.Offcanvas) {
            var oc = bootstrap.Offcanvas.getInstance(sb);
            if (oc) oc.hide();
          }
        }
      });
    }
  });
})();
