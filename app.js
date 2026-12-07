// app.js: ilanlar.json dosyasını okur ve ilanları kart olarak sayfaya basar.
// Sayfayı Live Server ile açın. file:// ile açılan sayfada fetch çalışmaz.

const ADRES = "ilanlar.json";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  li.append(baslik, firma, bilgi, aciklama);
  return li;
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

async function baslat() {
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    const yanit = await fetch(ADRES);

    // TAMAMLAYIN 1: Yanıt başarılı değilse (örneğin 404) bir hata fırlatın.
    if (!yanit.ok) {
        throw new Error("HTTP Hata: " + yanit.status);
    }

    // TAMAMLAYIN 2: Yanıtın gövdesini JSON olarak okuyun.
    ilanlar = await yanit.json(); 

    ciz(ilanlar);
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}
// --- ADIM 6: Süzgeç ve Arama Fonksiyonu ---
const alanSecimi = document.getElementById("alan");
const aramaKutusu = document.getElementById("arama");

function ilanlariSuz() {
  const secilenAlan = alanSecimi.value;
  const arananKelime = aramaKutusu.value.toLowerCase();

  // filter metodu ile ilanları süzüyoruz
  const suzulenIlanlar = ilanlar.filter(ilan => {
    // 1. Alan seçimi boşsa veya ilanın alanıyla eşleşiyorsa true
    const alanUygun = secilenAlan === "" || ilan.alan === secilenAlan;
    
    // 2. Arama kelimesi boşsa veya firma/pozisyon içinde geçiyorsa true
    const aramaUygun = arananKelime === "" || 
                       ilan.firma.toLowerCase().includes(arananKelime) || 
                       ilan.pozisyon.toLowerCase().includes(arananKelime);
    
    return alanUygun && aramaUygun;
  });

  // Kalan ilanları ekrana çizdiriyoruz
  ciz(suzulenIlanlar);
}

// Input veya select değiştiğinde süzme fonksiyonunu çalıştır
alanSecimi.addEventListener("change", ilanlariSuz);
aramaKutusu.addEventListener("input", ilanlariSuz);
baslat();