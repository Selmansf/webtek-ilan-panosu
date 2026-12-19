// app.js: ilanlar.json dosyasını okur ve ilanları kart olarak sayfaya basar.
// Sayfayı Live Server ile açın. file:// ile açılan sayfada fetch çalışmaz.

const ADRES = "ilanlar.json";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];
const DEPO_ANAHTARI = "basvuracaklarim";

function listeyiOku() {
  try {
    const ham = localStorage.getItem(DEPO_ANAHTARI);
    if (!ham) return [];
    const veri = JSON.parse(ham);
    return Array.isArray(veri) ? veri.map(Number).filter(Number.isFinite) : [];
  } catch {
    return [];
  }
}

function listeyiKaydet(liste) {
  localStorage.setItem(DEPO_ANAHTARI, JSON.stringify(liste));
}

let basvuracaklarim = listeyiOku();

function sayaciGuncelle() {
  $("#liste-sayisi").textContent = `Başvuracaklarım: ${basvuracaklarim.length}`;
}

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

  const secili = basvuracaklarim.includes(ilan.id);
  const buton = document.createElement("button");
  buton.type = "button";
  buton.className = secili ? "basvur secili" : "basvur";
  buton.setAttribute("aria-pressed", String(secili));
  buton.textContent = secili ? "Listemden çıkar" : "Listeme ekle";

  li.append(baslik, firma, bilgi, aciklama, buton);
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

    if (!yanit.ok) {
      throw new Error(`HTTP ${yanit.status}`);
    }

    ilanlar = await yanit.json();

    ciz(ilanlar);
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}
function suz() {
  if (ilanlar.length === 0) return;

  const aranan = $("#arama").value.trim().toLocaleLowerCase("tr");
  const seciliAlan = $("#suzgec-alan").value;
  const seciliTur = $("#suzgec-tur").value;

  const sonuc = ilanlar.filter((ilan) => {
    const alanUygun = !seciliAlan || ilan.alan === seciliAlan;
    const turUygun = !seciliTur || ilan.tur === seciliTur;
    const metinUygun =
      !aranan ||
      [ilan.pozisyon, ilan.firma, ilan.sehir, ilan.aciklama].some((metin) =>
        metin.toLocaleLowerCase("tr").includes(aranan)
      );

    return alanUygun && turUygun && metinUygun;
  });

  ciz(sonuc);
}

$("#arama").addEventListener("input", suz);
$("#suzgec-alan").addEventListener("change", suz);
$("#suzgec-tur").addEventListener("change", suz);
$("#ilanlar").addEventListener("click", (olay) => {
  const buton = olay.target.closest(".basvur");
  if (!buton) return;

  const id = Number(buton.closest("li").dataset.id);
  const ekli = basvuracaklarim.includes(id);

  if (ekli) {
    basvuracaklarim = basvuracaklarim.filter((kayitId) => kayitId !== id);
  } else {
    basvuracaklarim = [...basvuracaklarim, id];
  }

  listeyiKaydet(basvuracaklarim);
  sayaciGuncelle();

  const yeniDurum = !ekli;
  buton.classList.toggle("secili", yeniDurum);
  buton.setAttribute("aria-pressed", String(yeniDurum));
  buton.textContent = yeniDurum ? "Listemden çıkar" : "Listeme ekle";
});

sayaciGuncelle();
baslat();