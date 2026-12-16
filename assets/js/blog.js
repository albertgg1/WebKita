// blog.js — pencarian + filter kategori artikel (di sisi browser).
// Kartu artikel ditulis langsung di blog.html; atribut data-kategori & data-cari dipakai untuk filter.
document.addEventListener("DOMContentLoaded", function () {
  var kartu = Array.prototype.slice.call(document.querySelectorAll(".artikel-item"));
  var kotak = document.getElementById("cariArtikel");
  var chips = document.querySelectorAll("[data-kategori-filter]");
  var info = document.getElementById("infoArtikel");
  var kosong = document.getElementById("artikelKosong");
  if (!kartu.length) return;

  var kategori = "Semua";

  function tampilkan() {
    var kata = (kotak ? kotak.value : "").trim().toLowerCase().split(/\s+/).filter(Boolean);
    var tampil = 0;
    kartu.forEach(function (k) {
      var cocokKat = kategori === "Semua" || k.dataset.kategori === kategori;
      var teks = k.dataset.cari.toLowerCase();
      var cocokKata = kata.every(function (w) { return teks.indexOf(w) > -1; });
      var ok = cocokKat && cocokKata;
      k.classList.toggle("item-hidden", !ok);
      if (ok) tampil++;
    });
    // Tandai hasil filter agar langsung terlihat tanpa menunggu scroll ulang
    kartu.forEach(function (k) {
      if (!k.classList.contains("item-hidden")) k.classList.add("terlihat");
    });
    if (info) info.textContent = "Menampilkan " + tampil + " dari " + kartu.length + " artikel";
    if (kosong) kosong.classList.toggle("d-none", tampil !== 0);
  }

  chips.forEach(function (c) {
    c.addEventListener("click", function () {
      kategori = c.dataset.kategoriFilter;
      chips.forEach(function (x) {
        var aktif = x === c;
        x.classList.toggle("active", aktif);
        x.setAttribute("aria-pressed", String(aktif));
      });
      tampilkan();
    });
  });
  if (kotak) kotak.addEventListener("input", tampilkan);
  tampilkan();
});
