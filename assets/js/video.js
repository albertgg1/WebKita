// video.js — menyisipkan YouTube Embed jika ID video sudah diisi di config.js.
// Jika belum diisi (atau formatnya salah), placeholder bawaan di HTML tetap ditampilkan.
document.addEventListener("DOMContentLoaded", function () {
  var wadah = document.getElementById("videoPresentasi");
  if (!wadah) return;
  var id = (window.WEBKITA_CONFIG && window.WEBKITA_CONFIG.youtubeVideoId || "").trim();
  if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return; // placeholder tetap tampil

  var iframe = document.createElement("iframe");
  iframe.src = "https://www.youtube-nocookie.com/embed/" + id;
  iframe.title = "Video presentasi WebKita";
  iframe.loading = "lazy";
  iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  iframe.allowFullscreen = true;

  var placeholder = wadah.querySelector(".video-placeholder");
  if (placeholder) placeholder.remove();
  wadah.appendChild(iframe);
  var catatan = document.getElementById("catatanVideo");
  if (catatan) catatan.remove();
});
