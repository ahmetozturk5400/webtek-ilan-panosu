// app.js: ilanlar.json dosyasını okur ve ilanları kart olarak sayfaya basar.
const ADRES = "ilanlar.json";
const $ = (secici) => document.querySelector(secici);
const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];

// --- ADIM 7: Başvuracaklarım Listesi (localStorage) ---
let basvuracaklarim = JSON.parse(localStorage.getItem("basvuracaklarim")) || [];

// Sayacı güncelleyen fonksiyon
function sayaciGuncelle() {
  const sayac = $("#liste-sayisi");
  if (sayac) sayac.textContent = `Başvuracaklarım: ${basvuracaklarim.length}`;
}

function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  // --- ADIM 7: Başvur Butonu Ekleme ---
  const basvurButonu = document.createElement("button");
  basvurButonu.className = "basvur";
  
  // İlan id'si listede varsa butona "Listemden çıkar", yoksa "Listeme ekle" yazdırır
  if (basvuracaklarim.includes(ilan.id)) {
    basvurButonu.textContent = "Listemden çıkar";
  } else {
    basvurButonu.textContent = "Listeme ekle";
  }

  li.append(baslik, firma, bilgi, aciklama, basvurButonu);
  return li;
}

function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

async function baslat() {
  sayaciGuncelle(); // Sayfa açıldığında sayacı 0 yerine güncel sayıya çeker
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    const yanit = await fetch(ADRES);
    if (!yanit.ok) throw new Error("HTTP Hata: " + yanit.status);
    ilanlar = await yanit.json(); 
    ciz(ilanlar);
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

// --- ADIM 6: Süzgeç ve Arama Fonksiyonu (Daha önce eklediğimiz kodlar) ---
const alanSecimi = document.getElementById("alan");
const aramaKutusu = document.getElementById("arama");

function ilanlariSuz() {
  const secilenAlan = alanSecimi.value;
  const arananKelime = aramaKutusu.value.toLowerCase();
  
  const suzulenIlanlar = ilanlar.filter(ilan => {
    const alanUygun = secilenAlan === "" || ilan.alan === secilenAlan;
    const aramaUygun = arananKelime === "" || 
                       ilan.firma.toLowerCase().includes(arananKelime) || 
                       ilan.pozisyon.toLowerCase().includes(arananKelime);
    return alanUygun && aramaUygun;
  });
  
  ciz(suzulenIlanlar);
}

alanSecimi.addEventListener("change", ilanlariSuz);
aramaKutusu.addEventListener("input", ilanlariSuz);

// --- ADIM 7: Olay Delegasyonu ile Buton Tıklamalarını Dinleme ---
$("#ilanlar").addEventListener("click", function(olay) {
  // Tıklanan yer ".basvur" class'ına sahip bir buton mu?
  if (olay.target.classList.contains("basvur")) {
    const kartLi = olay.target.closest(".kart");
    const ilanId = Number(kartLi.dataset.id); // dataset'ten alınan id'yi sayıya çeviriyoruz

    const index = basvuracaklarim.indexOf(ilanId);
    if (index > -1) {
      // Zaten listedeyse çıkar
      basvuracaklarim.splice(index, 1);
      olay.target.textContent = "Listeme ekle";
    } else {
      // Listede yoksa ekle
      basvuracaklarim.push(ilanId);
      olay.target.textContent = "Listemden çıkar";
    }

    // Güncel diziyi localStorage'a geri yaz ve sayacı güncelle
    localStorage.setItem("basvuracaklarim", JSON.stringify(basvuracaklarim));
    sayaciGuncelle();
  }
});

baslat();