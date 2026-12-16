// portofolio.js — filter jenis proyek + isi modal detail dari atribut data-* kartu.
document.addEventListener("DOMContentLoaded", function () {
  var item = document.querySelectorAll(".proyek-item");
  var chips = document.querySelectorAll("[data-filter]");

  chips.forEach(function (c) {
    c.addEventListener("click", function () {
      var jenis = c.dataset.filter;
      chips.forEach(function (x) {
        x.classList.toggle("active", x === c);
        x.setAttribute("aria-pressed", String(x === c));
      });
      item.forEach(function (p) {
        var cocok = jenis === "Semua" || p.dataset.jenis === jenis;
        p.classList.toggle("item-hidden", !cocok);
        if (cocok) p.classList.add("terlihat");
      });
    });
  });

  var modal = document.getElementById("modalProyek");
  if (modal) {
    modal.addEventListener("show.bs.modal", function (e) {
      var d = e.relatedTarget.dataset;
      var wrap = document.getElementById("mFotoWrap");
      document.getElementById("mJudul").textContent = d.nama;
      document.getElementById("mJenis").textContent = d.jenis;
      document.getElementById("mIsi").textContent = d.deskripsi;
      document.getElementById("mSumber").textContent = d.sumber || "";
      if (wrap) {
        wrap.innerHTML = "";
        if (d.foto) {
          var img = document.createElement("img");
          img.src = d.foto;
          img.alt = "Tampilan " + d.nama;
          img.className = "img-fluid rounded mb-3";
          wrap.appendChild(img);
        }
      }
    });
  }
});
