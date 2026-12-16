// registrasi.js — validasi formulir DEMONSTRASI di sisi browser.
// Data TIDAK dikirim ke server dan TIDAK disimpan (tanpa localStorage/cookie/database).
document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("formRegistrasi");
  var hasil = document.getElementById("hasilRegistrasi");
  if (!form) return;

  var aturan = {
    nama: {
      cek: function (v) { return v.trim().length >= 3 && /^[\p{L}\s.'-]+$/u.test(v.trim()); },
      pesan: "Nama lengkap wajib diisi (minimal 3 huruf, tanpa angka atau simbol)."
    },
    email: {
      cek: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); },
      pesan: "Format email tidak valid. Contoh: nama@email.com"
    },
    nim: {
      cek: function (v) { return v.trim() === "" || /^\d{9,12}$/.test(v.trim()); },
      pesan: "NIM (jika diisi) harus berupa 9–12 digit angka."
    },
    topik: {
      cek: function (v) { return v !== ""; },
      pesan: "Silakan pilih topik yang ingin dipelajari."
    },
    level: {
      cek: function () { return !!form.querySelector("input[name='level']:checked"); },
      pesan: "Silakan pilih tingkat pengalaman Anda."
    },
    setuju: {
      cek: function () { return form.elements.setuju.checked; },
      pesan: "Centang pernyataan ini untuk melanjutkan."
    }
  };

  function nilai(nama) { return form.elements[nama] && form.elements[nama].value; }

  function periksa(nama) {
    var grup = form.querySelector('[data-field="' + nama + '"]');
    var ok = aturan[nama].cek(nilai(nama) || "");
    grup.classList.toggle("has-error", !ok);
    grup.querySelector(".field-error").textContent = ok ? "" : aturan[nama].pesan;
    var kontrol = grup.querySelectorAll("input:not([type=radio]):not([type=checkbox]), select");
    kontrol.forEach(function (k) { k.classList.toggle("is-invalid", !ok); k.setAttribute("aria-invalid", String(!ok)); });
    return ok;
  }

  Object.keys(aturan).forEach(function (nama) {
    var grup = form.querySelector('[data-field="' + nama + '"]');
    grup.addEventListener("change", function () { periksa(nama); });
    grup.addEventListener("focusout", function () {
      // validasi saat meninggalkan field (kecuali field masih kosong & belum disentuh)
      if (grup.dataset.sentuh === "1") periksa(nama);
    });
    grup.addEventListener("input", function () { grup.dataset.sentuh = "1"; if (grup.classList.contains("has-error")) periksa(nama); });
    grup.addEventListener("blur", function () { grup.dataset.sentuh = "1"; periksa(nama); }, true);
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    hasil.classList.add("d-none");
    var status = Object.keys(aturan).map(function (n) { return { n: n, ok: periksa(n) }; });
    var gagal = status.filter(function (s) { return !s.ok; });
    if (gagal.length) {
      var el = form.querySelector('[data-field="' + gagal[0].n + '"]').querySelector("input, select");
      if (el) el.focus();
      return;
    }
    var nama = form.elements.nama.value.trim();
    hasil.textContent = "Validasi berhasil! Terima kasih, " + nama + ". Ini hanya formulir demonstrasi: data Anda tidak dikirim ke server dan tidak disimpan.";
    hasil.classList.remove("d-none");
    form.reset();
    form.querySelectorAll("[data-field]").forEach(function (g) {
      g.classList.remove("has-error"); delete g.dataset.sentuh;
      g.querySelectorAll(".is-invalid").forEach(function (k) { k.classList.remove("is-invalid"); k.removeAttribute("aria-invalid"); });
    });
    hasil.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
  });
});
