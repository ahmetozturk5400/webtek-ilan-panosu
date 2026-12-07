// Formu ve mesajı yazdıracağımız alanı seçiyoruz
const basvuruFormu = document.getElementById("basvuru");
const basvuruIleti = document.getElementById("basvuru-ileti");

// Form gönderilmeye çalışıldığında ne olacağını söylüyoruz
basvuruFormu.addEventListener("submit", function(olay) {
  olay.preventDefault(); // Sayfanın yenilenmesini engeller
  
  basvuruIleti.textContent = "Başvurunuz alındı."; // Mesajı ekranda gösterir
  basvuruFormu.reset(); // Formun içindeki yazıları temizler
});