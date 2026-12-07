# Web Teknolojileri - Staj ve İş İlanı Panosu

**Hazırlayan:** Ahmet Eren Öztürk
**Canlı Site:** https://ahmetozturk5400.github.io/webtek-ilan-panosu/

## Adım Adım Yapılanlar
* **Adım 1:** Sayfa iskeleti anlamsal HTML5 etiketleriyle (`header`, `main`, `footer`, `section`) oluşturuldu.
* **Adım 2:** İstenen doğrulama kurallarına uygun başvuru formu ve sayfa yenilenmesini engelleyen `form.js` eklendi.
* **Adım 3:** CSS özel değişkenleri (`--ton`) ile tema ayarlandı ve ana renk uygulandı.
* **Adım 4:** CSS Grid kullanılarak ilan kartları mobilde tek sütun, masaüstünde (1200px) çift sütun olacak şekilde duyarlı (responsive) hale getirildi.
* **Adım 5:** `app.js` üzerinden `fetch` ile `ilanlar.json` verisi çekilip dinamik olarak sayfaya yazdırıldı.
* **Adım 6:** `filter` metodu kullanılarak alan, pozisyon ve firma bazlı anlık arama/süzme özelliği eklendi.
* **Adım 7:** Olay delegasyonu (event delegation) ve `localStorage` kullanılarak verilerin kalıcı olduğu bir "Başvuracaklarım" listesi ve sayacı oluşturuldu.
* **Adım 8:** Veri çekme işlemi `veri.js` adında ayrı bir ES modülüne taşındı ve `import/export` yapısına geçildi.

## Yapay Zeka Kullanımı
Bu ödevin geliştirilme sürecinde hata ayıklamak ve kod yapılarını (özellikle modüller ve localStorage mantığını) daha iyi kavrayabilmek amacıyla Google Gemini asistanından destek alınmıştır. Tüm kodlar ne işe yaradığı anlaşılarak ve test edilerek projeye eklenmiştir.