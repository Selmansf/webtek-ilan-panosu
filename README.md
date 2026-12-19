# Staj ve İş İlanı Panosu

- **Ad Soyad:** Selman Sofu
- **GitHub Pages:** https://selmansf.github.io/webtek-ilan-panosu/

## Adımlarda Neler Yaptım?

- **Adım 0 (Depo ve Yayın):** `webtek-ilan-panosu` adında herkese açık bir GitHub deposu açıp bilgisayarıma klonladım. Temel bir `index.html` ekleyip GitHub Pages üzerinden siteyi yayına aldım.
- **Adım 1 (Anlamsal İskelet):** Sayfanın yapısını `header`, `nav`, `main`, `section` ve `footer` etiketleriyle kurdum. İlanlar bölümüne sonradan JavaScript ile doldurulacak `#durum` ve `#ilanlar` öğelerini yerleştirdim.
- **Adım 2 (Başvuru Formu):** Zorunlu alanları, e-posta, URL, `05` ile başlayan 11 haneli cep telefonu kuralını ve onay kutusunu içeren `#basvuru` formunu yazdım. Form gönderildiğinde sayfanın yenilenmemesi, `#basvuru-ileti` alanında bildirim görünmesi ve formun sıfırlanması için `form.js` dosyasını bağladım.
- **Adım 3 (Tema):** `stil.css` dosyasını oluşturup `:root` içinde kendi renk tonumu (`--ton: 32`) ve ana rengi (`--ana`) CSS değişkeni olarak tanımladım. Başlık, düğme, bağlantı ve kenarlık renklerini bu değişkenlere bağladım.
- **Adım 4 (Duyarlı İlan Izgarası):** İlan kartlarının mobilde (375 px) tek sütun, geniş ekranda (1200 px) çok sütunlu dizilmesi için `#ilanlar` listesine `repeat(auto-fit, minmax(280px, 1fr))` ile duyarlı CSS Grid yerleşimi uyguladım.
- **Adım 5 (İlanları Veriden Üretmek):** `ilanlar.json` dosyasına 9 ve 10 numaralı iki yeni hayali ilan ekledim. `app.js` içindeki `fetch` akışında HTTP durum kodu kontrolünü ve JSON okuma adımını tamamlayıp hata durumlarını (`404`, bozuk JSON, eksik `await`) DevTools üzerinden test ettim.
- **Adım 6 (Süzgeç ve Arama):** İlanların üstüne `#alan`, `#arama` ve ek olarak ilan türü seçicisini ekledim. Büyük/küçük harf farkı olmadan (`toLocaleLowerCase("tr")`) anlık filtreleme yaptım ve sonuç kalmadığında `#durum` alanının `bos` durumuna geçmesini sağladım.
- **Adım 7 (Başvuracaklarım):** Her karta `.basvur` düğmesi ekleyip seçilen ilanların ID'lerini `Number(...)` dönüşümü yaparak `localStorage` içinde `basvuracaklarim` anahtarıyla dizi olarak sakladım. Başlık yanındaki `#liste-sayisi` sayacını ve bozuk veri durumunda sayfanın çökmemesini sağlayan `try / catch` kontrolünü ekledim.
- **Adım 8 (Modüllere Bölmek):** `fetch` ile veri çekme işini `veri.js` adında ayrı bir ES modülüne taşıyıp `app.js` içinde `import` ettim. `index.html` içindeki `app.js` etiketini `type="module"` olarak güncelledim ve DevTools'ta modül hatalarıyla Network panelini inceledim.

## Yapay Zekâ Kullanımı

Ödev boyunca Gemini'den adım adım ilerlerken takıldığım noktalarda yardım aldım; özellikle CSS Grid yerleşimi, `fetch` hata yönetimi, `localStorage` bozuk veri kontrolü ve ES modüllerinin çalışma mantığını anlamak, yazdığım kodları ödev kurallarına göre gözden geçirmek ve "Deneyin" aşamalarındaki DevTools çıktılarını yorumlamak için kullandım.