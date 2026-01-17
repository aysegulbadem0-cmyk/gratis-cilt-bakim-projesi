window.addEventListener("DOMContentLoaded", () => {
  const urunler = [
    // Cilt Nemlendiriciler
    { kategori: "Cilt Nemlendiriciler", marka: "Dermokil", urun: "Yoğurt Maske", fiyat: 35, resim: "images/yogurt.jpg" },
    { kategori: "Cilt Nemlendiriciler", marka: "Pure Korean", urun: "Multi Vitamin Mango Yüz Maskesi", fiyat: 49, resim: "images/mango.jpg" },
    { kategori: "Cilt Nemlendiriciler", marka: "Dermokil", urun: "Kırmızı Kil Maskesi", fiyat: 37.5, resim: "images/kil.jpg" },

    // Temizleyiciler
    { kategori: "Temizleyiciler", marka: "Dermokil", urun: "Kojik Asit C Vitaminli Yüz Temizleme Jeli", fiyat: 275, resim: "images/jel.jpg" },
    { kategori: "Temizleyiciler", marka: "Bee Beauty", urun: "3 Adımda Canlandırıcı Maske", fiyat: 99, resim: "images/bee.jpg" },
    { kategori: "Temizleyiciler", marka: "Benri", urun: "Makyaj Temizleme Mendili", fiyat: 109, resim: "images/benri.jpg" },

    // Serumlar
    { kategori: "Serumlar", marka: "Nivea", urun: "Cellular Epigenetics Serum", fiyat: 1349.5, resim: "images/cellular.jpg" },
    { kategori: "Serumlar", marka: "Nivea", urun: "Derma Skin Clear Serum", fiyat: 799.5, resim: "images/derma-serum.jpg" },
    { kategori: "Serumlar", marka: "Mia Klinika", urun: "Glikolik Asitli Ürün", fiyat: 716, resim: "images/mia-serum.jpg" },

    // Tonikler
    { kategori: "Tonikler", marka: "Nivea", urun: "Derma Skin Clear Tonik", fiyat: 399.5, resim: "images/tonik-nivea.jpg" },
    { kategori: "Tonikler", marka: "Mia Klinika", urun: "Glikolik Asitli Tonik", fiyat: 716, resim: "images/tonik-mia.jpg" },
    { kategori: "Tonikler", marka: "Cire Aseptine", urun: "Gül Özlü Tonik", fiyat: 159, resim: "images/tonik-gul.jpg" },

    // Maskeler
    { kategori: "Maskeler", marka: "Pure Korean", urun: "Snail Yüz Maskesi", fiyat: 49, resim: "images/snail.jpg" },
    { kategori: "Maskeler", marka: "Claderm", urun: "Propolis Kil Maskesi", fiyat: 24, resim: "images/propolis.jpg" },
    { kategori: "Maskeler", marka: "Claderm", urun: "Nar Özlü Kil Maskesi", fiyat: 24, resim: "images/nar.jpg" }
  ];

  // HTML elemanları
  const kategoriSec = document.getElementById("kategoriSec");
  const siralaSec = document.getElementById("sirala");
  const aramaInput = document.getElementById("arama");
  const urunTablo = document.getElementById("urunTablo");
  const tbody = urunTablo ? urunTablo.querySelector("tbody") : null;
  const kategoriOzet = document.getElementById("kategoriOzet");
  const istatistik = document.getElementById("istatistik");
  const btnTablo = document.getElementById("btnTablo");
const btnKart = document.getElementById("btnKart");
const kartListe = document.getElementById("kartListe");
    // Modal elemanları
  const modal = document.getElementById("modal");
  const modalImg = document.getElementById("modalImg");
  const modalTitle = document.getElementById("modalTitle");
  const modalKapat = document.getElementById("modalKapat");

  function modalAc(src, title){
    modalImg.src = src;
    modalTitle.textContent = title;
    modal.classList.add("isOpen");
    modal.setAttribute("aria-hidden", "false");
  }

  function modalKapa(){
    modal.classList.remove("isOpen");
    modal.setAttribute("aria-hidden", "true");
    modalImg.src = "";
  }

  modalKapat.addEventListener("click", modalKapa);
  modal.addEventListener("click", (e) => { if(e.target === modal) modalKapa(); });
  document.addEventListener("keydown", (e) => { if(e.key === "Escape") modalKapa(); });

  // Eğer bir şey eksikse direkt ekrana hata yazalım (boş kalmasın)
  if (!kategoriSec || !siralaSec || !aramaInput || !tbody || !kategoriOzet || !istatistik) {
    console.error("Eksik element var!", { kategoriSec, siralaSec, aramaInput, tbody, kategoriOzet, istatistik });
    alert("HTML ile JS id’leri uyuşmuyor. F12 > Console’a bak.");
    return;
  }

  // Kategorileri doldur
  function kategorileriDoldur() {
    const kategoriler = [...new Set(urunler.map(u => u.kategori))].sort((a, b) => a.localeCompare(b, "tr"));
    kategoriler.forEach(k => {
      const opt = document.createElement("option");
      opt.value = k;
      opt.textContent = k;
      kategoriSec.appendChild(opt);
    });
  }

  // Filtrelenmiş liste
  function filtrelenmisListe() {
    let liste = [...urunler];

    if (kategoriSec.value !== "Hepsi") {
      liste = liste.filter(u => u.kategori === kategoriSec.value);
    }

    const arama = aramaInput.value.trim().toLowerCase("tr");
    if (arama) {
      liste = liste.filter(u =>
        u.urun.toLowerCase("tr").includes(arama) ||
        u.marka.toLowerCase("tr").includes(arama) ||
        u.kategori.toLowerCase("tr").includes(arama)
      );
    }

    const siralama = siralaSec.value;
    if (siralama === "fiyatArtan") liste.sort((a, b) => a.fiyat - b.fiyat);
    if (siralama === "fiyatAzalan") liste.sort((a, b) => b.fiyat - a.fiyat);
    if (siralama === "markaAZ") liste.sort((a, b) => a.marka.localeCompare(b.marka, "tr"));

    return liste;
  }

  // Tablo yaz
function tabloYaz(liste) {
  const fiyatlar = liste.map(x => x.fiyat);
  const minF = Math.min(...fiyatlar);
  const maxF = Math.max(...fiyatlar);

  tbody.innerHTML = "";

  liste.forEach((u, i) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${i + 1}</td>
      <td>
        <img 
          src="${u.resim}" 
          alt="${u.urun}" 
          class="urun-resim clickable"
          style="cursor:pointer"
        >
      </td>
      <td>
        ${u.urun}
        ${u.fiyat === minF ? '<span class="tag cheap">En Ucuz</span>' : ''}
        ${u.fiyat === maxF ? '<span class="tag expensive">En Pahalı</span>' : ''}
      </td>
      <td>${u.marka}</td>
      <td>${u.kategori}</td>
      <td class="right">${u.fiyat.toFixed(2)}</td>
    `;

    const img = tr.querySelector("img");
    img.addEventListener("click", () => {
      modalAc(u.resim, `${u.urun} • ${u.marka}`);
    });

    tbody.appendChild(tr);
  });
}
// Kart yaz
function kartYaz(liste) {
  if (!kartListe) return;

  kartListe.innerHTML = "";

  const fiyatlar = liste.map(x => x.fiyat);
  const minF = Math.min(...fiyatlar);
  const maxF = Math.max(...fiyatlar);

  liste.forEach((u) => {
    const div = document.createElement("div");
    div.className = "card-item"; // CSS'te hover bununla çalışıyor

    div.innerHTML = `
      <div class="kartTop">
        <img class="urun-resim clickable"
             src="${u.resim}"
             alt="${u.urun}"
             style="cursor:pointer">
        <button class="detay-btn"
                data-img="${u.resim}"
                data-title="${u.urun} • ${u.marka}">
          Detay Gör
        </button>
      </div>

      <h3 class="kartBaslik">
        ${u.urun}
        ${u.fiyat === minF ? '<span class="tag cheap">En Ucuz</span>' : ''}
        ${u.fiyat === maxF ? '<span class="tag expensive">En Pahalı</span>' : ''}
      </h3>

      <div class="kartMeta">
        <div><b>Marka:</b> ${u.marka}</div>
        <div><b>Kategori:</b> ${u.kategori}</div>
      </div>

      <div class="kartFiyat">
        <span class="badge">Fiyat</span>
        <b>${u.fiyat.toFixed(2)} TL</b>
      </div>
    `;

    // Resme tıklayınca modal
    const img = div.querySelector("img");
    img.addEventListener("click", () => modalAc(u.resim, `${u.urun} • ${u.marka}`));

    // Butona tıklayınca modal
    const btn = div.querySelector(".detay-btn");
    btn.addEventListener("click", () => modalAc(u.resim, `${u.urun} • ${u.marka}`));

    kartListe.appendChild(div);
  });
}



  // Özet yaz
  function ozetYaz() {
    const kategoriler = [...new Set(urunler.map(u => u.kategori))];
    kategoriOzet.innerHTML = "";

    kategoriler.forEach(kat => {
      const katUrunleri = urunler.filter(u => u.kategori === kat);
      const fiyatlar = katUrunleri.map(u => u.fiyat);
      const min = Math.min(...fiyatlar);
      const max = Math.max(...fiyatlar);
      const ort = fiyatlar.reduce((a, b) => a + b, 0) / fiyatlar.length;

      const div = document.createElement("div");
      div.className = "ozetItem";
      div.innerHTML = `
        <h3>${kat}</h3>
        <span class="badge">Ürün: ${katUrunleri.length}</span>
        <span class="badge">Min: ${min.toFixed(2)} TL</span>
        <span class="badge">Max: ${max.toFixed(2)} TL</span>
        <span class="badge">Ort: ${ort.toFixed(2)} TL</span>
      `;
      kategoriOzet.appendChild(div);
    });
  }

  // Üst istatistik
  function istatistikYaz(liste) {
    const toplamUrun = liste.length;
    const toplamKategori = new Set(liste.map(u => u.kategori)).size;
    const ortFiyat = toplamUrun ? (liste.reduce((a, b) => a + b.fiyat, 0) / toplamUrun) : 0;

    istatistik.innerHTML = `
      <span class="badge">Gösterilen Ürün: ${toplamUrun}</span>
      <span class="badge">Kategori Sayısı: ${toplamKategori}</span>
      <span class="badge">Ortalama Fiyat: ${ortFiyat.toFixed(2)} TL</span>
    `;
  }

  let gorunum = "tablo"; // varsayılan görünüm

function render() {
  const liste = filtrelenmisListe();

  if (gorunum === "kart") {
    urunTablo.parentElement.style.display = "none";
    kartListe.style.display = "grid";
    kartYaz(liste);
  } else {
    kartListe.style.display = "none";
    urunTablo.parentElement.style.display = "";
    tabloYaz(liste);
  }

  istatistikYaz(liste);
  ozetYaz(liste);
}

  // Eventler
  kategoriSec.addEventListener("change", render);
  siralaSec.addEventListener("change", render);
  aramaInput.addEventListener("input", render);
  btnTablo.addEventListener("click", () => {
  gorunum = "tablo";
  btnTablo.classList.add("active");
  btnKart.classList.remove("active");
  render();
});

btnKart.addEventListener("click", () => {
  gorunum = "kart";
  btnKart.classList.add("active");
  btnTablo.classList.remove("active");
  render();
});


  // Başlat
  kategorileriDoldur();
  ozetYaz();
  render();
});
