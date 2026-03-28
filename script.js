function showPage(id) {
  document.querySelectorAll('.page').forEach(p => {
    p.classList.remove('active');
  });
  document.getElementById(id).classList.add('active');
}

/* Kata-kata halus (tidak terlalu jelas) */
let texts = [
  "Semua terlihat normal, tapi ada yang terasa berbeda.",
  "Kadang yang hilang itu bukan data, tapi seseorang.",
  "Tidak semua yang selesai benar-benar berakhir.",
  "Beberapa hal mungkin layak dicoba lagi.",
  "Sistem menyimpan lebih dari sekadar data."
];

document.getElementById("randomText").innerText =
  texts[Math.floor(Math.random() * texts.length)];

/* Kode tersembunyi */
let kode = "Mungkin belum waktunya... tapi aku masih di sini.";
document.getElementById("kode").innerText = kode;

/* Hint kecil */
function hint() {
  alert("Kalau kamu peka, kamu pasti ngerti 🙂");
}