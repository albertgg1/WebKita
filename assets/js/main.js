// main.js — interaksi umum: navbar sticky state, scroll progress, parallax hero,
// animasi scroll reveal, syntax highlighting otomatis & tombol salin kode, counter statistik, tombol ke atas.
document.addEventListener("DOMContentLoaded", function () {
  var kurangiGerak = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Tahun footer
  document.querySelectorAll(".js-tahun").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // 2. Scroll progress bar di bagian paling atas halaman
  var bar = document.createElement("div");
  bar.className = "wk-scroll-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.prepend(bar);

  var navbar = document.querySelector(".wk-navbar");
  var heroAmbient = document.querySelector(".hero-ambient");
  var dashShowcase = document.querySelector(".wk-dashboard-showcase");

  function onScrollFrame() {
    var y = window.scrollY || window.pageYOffset;
    var tinggi = document.documentElement.scrollHeight - window.innerHeight;
    var persen = tinggi > 0 ? Math.min(100, Math.max(0, (y / tinggi) * 100)) : 0;
    bar.style.width = persen.toFixed(2) + "%";

    if (navbar) {
      navbar.classList.toggle("is-scrolled", y > 24);
    }

    // Subtle parallax pada elemen hero (desktop & gerakan diizinkan)
    if (!kurangiGerak && y < 900 && window.innerWidth >= 992) {
      if (heroAmbient) {
        heroAmbient.style.transform = "translate3d(0," + (y * 0.14).toFixed(1) + "px,0)";
      }
      if (dashShowcase) {
        dashShowcase.style.transform = "translate3d(0," + (y * -0.045).toFixed(1) + "px,0)";
      }
    }
  }

  window.addEventListener("scroll", onScrollFrame, { passive: true });
  onScrollFrame();

  // 3. Animasi muncul saat elemen memasuki viewport (langsung tampilkan elemen yang sudah di layar atas)
  var reveals = document.querySelectorAll(".reveal, .subbab");
  if (kurangiGerak || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("terlihat"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("terlihat");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.05, rootMargin: "0px 0px -20px 0px" });
    reveals.forEach(function (el) {
      el.classList.add("reveal");
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add("terlihat");
      } else {
        io.observe(el);
      }
    });
  }

  // 4. Counter statistik (angka akhir tetap ada di HTML sebagai fallback)
  document.querySelectorAll("[data-target]").forEach(function (el) {
    var target = Number(el.dataset.target);
    if (kurangiGerak || !("IntersectionObserver" in window)) {
      el.textContent = target;
      return;
    }
    el.textContent = "0";
    var mulaiObs = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      mulaiObs.disconnect();
      var mulai = performance.now(), durasi = 1100;
      (function langkah(now) {
        var t = Math.min((now - mulai) / durasi, 1);
        var ease = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(ease * target);
        if (t < 1) requestAnimationFrame(langkah);
      })(mulai);
    }, { threshold: 0.25 });
    mulaiObs.observe(el);
  });

  // 5. Syntax highlighting ringan & pembungkus jendela kode + tombol Salin
  function sorotKode(raw) {
    var esc = raw
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    var tokenRe = /(\/\*[\s\S]*?\*\/|&lt;!--[\s\S]*?--&gt;|\/\/[^\n]*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|(&lt;\/?[a-zA-Z][\w:-]*|\/?&gt;)|\b(const|let|var|function|return|if|else|for|while|switch|case|break|new|class|import|export|from|async|await|try|catch|true|false|null|document|window|console)\b|\b(\d+(?:\.\d+)?(?:px|rem|em|vh|vw|%|s|ms)?)\b/g;

    return esc.replace(tokenRe, function (m, com, str, tag, kw, num) {
      if (com) return '<span class="tok-com">' + com + "</span>";
      if (str) return '<span class="tok-str">' + str + "</span>";
      if (tag) return '<span class="tok-tag">' + tag + "</span>";
      if (kw)  return '<span class="tok-kw">' + kw + "</span>";
      if (num) return '<span class="tok-num">' + num + "</span>";
      return m;
    });
  }

  document.querySelectorAll("pre.kode, .artikel-body pre").forEach(function (pre) {
    if (pre.parentElement && pre.parentElement.classList.contains("code-window")) return;
    var codeEl = pre.querySelector("code") || pre;
    var rawText = codeEl.textContent || "";

    codeEl.innerHTML = sorotKode(rawText);

    var wrap = document.createElement("div");
    wrap.className = "code-window";

    var topBar = document.createElement("div");
    topBar.className = "code-window-bar";
    topBar.innerHTML = '<span class="code-dots" aria-hidden="true"><i></i><i></i><i></i></span>';

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-copy-code";
    btn.textContent = "Salin";
    btn.setAttribute("aria-label", "Salin contoh kode");
    btn.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(rawText).then(function () {
          btn.textContent = "Tersalin ✓";
          setTimeout(function () { btn.textContent = "Salin"; }, 1600);
        });
      }
    });

    topBar.appendChild(btn);
    pre.parentNode.insertBefore(wrap, pre);
    wrap.appendChild(topBar);
    wrap.appendChild(pre);
  });

  // 6. Tombol kembali ke atas
  var atas = document.getElementById("tombolAtas");
  if (atas) {
    window.addEventListener("scroll", function () {
      atas.classList.toggle("tampil", window.scrollY > 400);
    }, { passive: true });
    atas.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: kurangiGerak ? "auto" : "smooth" });
    });
  }
});
