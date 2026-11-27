// Urutan kartu di Menu Utama (Halaman Depan di urutan pertama)
const MENU_ORDER = ["2188", "2197", "2186", "2187", "2212", "2201", "2189", "2191", "2216"];

// Data 9 Titik Panorama Utama MRP UB (Aset GS__xxxx.JPG)
const TOUR_DATA = {
  "2188": {
    id: "2188",
    title: "Halaman Depan (Selatan)",
    floor: "Area Eksterior",
    imgAsset: "#img-2188",
    skyRotation: "0 -90 0",
    navHotspots: [
      { target: "2197", label: "Masuk ke Teras Utama", pos: "0 1.3 -5" }
    ],
    infoHotspots: [
      {
        title: "Arsitektur Majapahit & Menara MRP",
        desc: "Masjid Raden Patah UB berdiri sejak 1975 dan direnovasi besar pada 2010–2018 oleh Ir. Ali Sukirno (FT UB) dengan memadukan gaya tradisional Majapahit dan modern.",
        image: "",
        pos: "3.2 2.4 -4"
      }
    ]
  },
  "2197": {
    id: "2197",
    title: "Teras & Pintu Masuk Utama",
    floor: "Lantai 1",
    imgAsset: "#img-2197",
    skyRotation: "0 -90 0",
    navHotspots: [
      { target: "2186", label: "Masuk ke Lobi Dalam", pos: "0 1.3 -5" },
      { target: "2201", label: "Ke Area Wudhu Pria", pos: "4.5 1.3 -1.5" },
      { target: "2188", label: "Keluar ke Halaman Depan", pos: "0 1.3 5" }
    ],
    infoHotspots: [
      {
        title: "Pintu Utama & Tata Tertib",
        desc: "Akses masuk utama menuju lobi masjid yang dilengkapi papan penunjuk arah fasilitas wudhu, kantor sekretariat, dan tata tertib jamaah.",
        image: "",
        pos: "-2.2 1.8 -4.5"
      }
    ]
  },
  "2186": {
    id: "2186",
    title: "Lobi Dalam (Pintu Selatan)",
    floor: "Lantai 1",
    imgAsset: "#img-2186",
    skyRotation: "0 90 0",
    navHotspots: [
      { target: "2187", label: "Ke Ruang Salat Selatan", pos: "0 1.3 -5" },
      { target: "2197", label: "Keluar ke Teras Utama", pos: "0 1.3 5" }
    ],
    infoHotspots: [
      {
        title: "Area Orientasi & Penitipan",
        desc: "Area transisi di balik pintu kaca utama yang menghubungkan akses masuk jamaah putra dan putri serta titik informasi masjid.",
        image: "",
        pos: "3.0 1.8 -3.8"
      }
    ]
  },
  "2187": {
    id: "2187",
    title: "Ruang Salat Utama (Selatan / Putri)",
    floor: "Lantai 1",
    imgAsset: "#img-2187",
    skyRotation: "0 -90 0",
    navHotspots: [
      { target: "2212", label: "Ke Ruang Salat Utama (Utara)", pos: "0 1.3 -5" },
      { target: "2186", label: "Kembali ke Lobi Dalam", pos: "0 1.3 5" }
    ],
    infoHotspots: [
      {
        title: "Area Jamaah Putri & Selasar Kaca",
        desc: "Bagian selatan ruang salat Lantai 1 dikhususkan bagi jamaah putri dengan pembatas area ibadah dan pintu kaca lebar untuk pencahayaan alami.",
        image: "",
        pos: "-3.8 1.9 -3.2"
      }
    ]
  },
  "2212": {
    id: "2212",
    title: "Ruang Salat Utama (Utara / Putra)",
    floor: "Lantai 1",
    imgAsset: "#img-2212",
    skyRotation: "0 -90 0",
    navHotspots: [
      { target: "2187", label: "Ke Ruang Salat Selatan", pos: "0 1.3 5" },
      { target: "2201", label: "Ke Area Wudhu Pria", pos: "4.5 1.3 0" },
      { target: "2189", label: "Naik ke Balkon Lantai 2", pos: "-4.5 2.0 0" }
    ],
    infoHotspots: [
      {
        title: "Mihrab & Ruang Tanpa Tiang Tengah",
        desc: "Area utama saf jamaah menghadap mihrab bermotif gunungan dan kaligrafi dengan konstruksi bentang lebar tanpa tiang penghalang di tengah.",
        image: "",
        pos: "-1.8 2.1 -4.6"
      }
    ]
  },
  "2201": {
    id: "2201",
    title: "Area Wudhu & Akses Sayap",
    floor: "Lantai 1",
    imgAsset: "#img-2201",
    skyRotation: "0 -90 0",
    navHotspots: [
      { target: "2197", label: "Kembali ke Teras Utama", pos: "-3.8 1.5 -3" },
      { target: "2216", label: "Turun ke Aula Underground", pos: "0 1.2 -5" }
    ],
    infoHotspots: [
      {
        title: "Fasilitas Wudhu & Akses Tangga",
        desc: "Area wudhu semi-terbuka di sayap bangunan dengan jalur bersih serta tangga penghubung antar-lantai.",
        image: "",
        pos: "2.8 1.8 -4"
      }
    ]
  },
  "2189": {
    id: "2189",
    title: "Ruang Salat Balkon Lantai 2",
    floor: "Lantai 2",
    imgAsset: "#img-2189",
    skyRotation: "0 -90 0",
    navHotspots: [
      { target: "2191", label: "Maju ke Tepi Void Balkon", pos: "0 1.4 -4.5" },
      { target: "2212", label: "Turun ke Lantai 1", pos: "0 1.3 5" }
    ],
    infoHotspots: [
      {
        title: "Kapasitas Saf Lantai 2",
        desc: "Lantai 2 menyediakan ruang salat tambahan yang luas bagi jamaah pada waktu salat Jumat dan kegiatan hari besar Islam.",
        image: "",
        pos: "-3.5 1.8 -3.5"
      }
    ]
  },
  "2191": {
    id: "2191",
    title: "Balkon Lantai 2 (Void)",
    floor: "Lantai 2",
    imgAsset: "#img-2191",
    skyRotation: "0 -90 0",
    navHotspots: [
      { target: "2189", label: "Mundur ke Area Saf Lt. 2", pos: "0 1.3 5" },
      { target: "2216", label: "Ke Aula Underground", pos: "4.5 1.1 1" }
    ],
    infoHotspots: [
      {
        title: "Plafon Kayu & Kaca Patri Kaligrafi",
        desc: "Dari tepi void Lantai 2 tampak menyeluruh ruang salat utama di bawah, deretan kaca patri kaligrafi, lampu gantung melingkar, dan plafon lengkung kayu.",
        image: "",
        pos: "0 2.6 -4.5"
      }
    ]
  },
  "2216": {
    id: "2216",
    title: "Aula Diskusi & Pengajian",
    floor: "Underground",
    imgAsset: "#img-2216",
    skyRotation: "0 -90 0",
    navHotspots: [
      { target: "2188", label: "Kembali ke Halaman Depan", pos: "0 1.4 -5" },
      { target: "2201", label: "Naik ke Area Wudhu Lt. 1", pos: "4.2 1.4 -2" }
    ],
    infoHotspots: [
      {
        title: "Pusat Kajian, Diskusi & Kegiatan Mahasiswa",
        desc: "Lantai bawah tanah (underground) difungsikan sebagai aula serbaguna untuk kajian rutin, diskusi keislaman, dan kegiatan mahasiswa UB.",
        image: "",
        pos: "-2.5 1.8 -4.2"
      }
    ]
  }
};

// Elemen DOM
const landingScreen = document.getElementById("landing-screen");
const menuScreen = document.getElementById("menu-screen");
const vrHud = document.getElementById("vr-hud");
const locationGrid = document.getElementById("location-grid");
const skyPanorama = document.getElementById("sky-panorama");
const hotspotContainer = document.getElementById("hotspot-container");
const hudFloor = document.getElementById("hud-floor");
const hudTitle = document.getElementById("hud-title");

const infoModal = document.getElementById("info-modal");
const modalTitle = document.getElementById("modal-title");
const modalImage = document.getElementById("modal-image");
const modalDesc = document.getElementById("modal-desc");

const miscModal = document.getElementById("misc-modal");
const miscTitle = document.getElementById("misc-title");
const miscBody = document.getElementById("misc-body");

// Render Kartu Menu Utama (Scene 2)
function renderMenu() {
  locationGrid.innerHTML = "";
  MENU_ORDER.forEach((id) => {
    const loc = TOUR_DATA[id];
    const assetEl = document.querySelector(loc.imgAsset);
    const imgSrc = assetEl ? assetEl.getAttribute("src") : `assets/GS__${id}.JPG`;

    const card = document.createElement("div");
    card.className = "location-card";
    card.innerHTML = `
      <img src="${imgSrc}" alt="${loc.title}" />
      <div class="location-card-body">
        <div class="location-card-floor">${loc.floor}</div>
        <div class="location-card-title">${loc.title}</div>
      </div>
    `;
    card.addEventListener("click", () => loadScene(loc.id));
    locationGrid.appendChild(card);
  });
}

// Muat Titik Panorama (Scene 3)
function loadScene(locationId) {
  const data = TOUR_DATA[locationId];
  if (!data) return;

  landingScreen.classList.remove("active");
  menuScreen.classList.remove("active");
  vrHud.classList.remove("hidden");

  skyPanorama.setAttribute("src", data.imgAsset);
  skyPanorama.setAttribute("rotation", data.skyRotation);

  hudFloor.textContent = data.floor;
  hudTitle.textContent = data.title;

  hotspotContainer.innerHTML = "";

  // Hotspot Navigasi (Hijau)
  data.navHotspots.forEach((nav) => {
    const wrapper = document.createElement("a-entity");
    wrapper.setAttribute("position", nav.pos);
    wrapper.setAttribute("look-at", "#rig");

    const circle = document.createElement("a-circle");
    circle.setAttribute("class", "clickable");
    circle.setAttribute("radius", "0.35");
    circle.setAttribute("color", "#10b981");
    circle.setAttribute("opacity", "0.9");

    const text = document.createElement("a-text");
    text.setAttribute("value", `> ${nav.label}`);
    text.setAttribute("align", "center");
    text.setAttribute("position", "0 -0.55 0");
    text.setAttribute("scale", "1.2 1.2 1.2");
    text.setAttribute("color", "#ffffff");

    circle.addEventListener("click", () => loadScene(nav.target));

    wrapper.appendChild(circle);
    wrapper.appendChild(text);
    hotspotContainer.appendChild(wrapper);
  });

  // Hotspot Informasi (Biru)
  data.infoHotspots.forEach((info) => {
    const wrapper = document.createElement("a-entity");
    wrapper.setAttribute("position", info.pos);
    wrapper.setAttribute("look-at", "#rig");

    const circle = document.createElement("a-circle");
    circle.setAttribute("class", "clickable");
    circle.setAttribute("radius", "0.32");
    circle.setAttribute("color", "#3b82f6");
    circle.setAttribute("opacity", "0.95");

    const icon = document.createElement("a-text");
    icon.setAttribute("value", "i");
    icon.setAttribute("align", "center");
    icon.setAttribute("position", "0 0 0.02");
    icon.setAttribute("scale", "1.8 1.8 1.8");
    icon.setAttribute("color", "#ffffff");

    const label = document.createElement("a-text");
    label.setAttribute("value", info.title);
    label.setAttribute("align", "center");
    label.setAttribute("position", "0 -0.52 0");
    label.setAttribute("scale", "1.1 1.1 1.1");
    label.setAttribute("color", "#93c5fd");

    circle.addEventListener("click", () => openInfoModal(info));

    wrapper.appendChild(circle);
    wrapper.appendChild(icon);
    wrapper.appendChild(label);
    hotspotContainer.appendChild(wrapper);
  });
}

// Buka Modal Informasi (Scene 4)
function openInfoModal(info) {
  modalTitle.textContent = info.title;
  modalDesc.textContent = info.desc;
  if (info.image) {
    modalImage.src = info.image;
    modalImage.classList.remove("hidden");
  } else {
    modalImage.classList.add("hidden");
  }
  infoModal.classList.remove("hidden");
}

// Event Listeners Tombol UI
document.getElementById("btn-start").addEventListener("click", () => {
  landingScreen.classList.remove("active");
  menuScreen.classList.add("active");
});

document.getElementById("btn-back-menu").addEventListener("click", () => {
  vrHud.classList.add("hidden");
  menuScreen.classList.add("active");
});

document.getElementById("btn-close-modal").addEventListener("click", () => {
  infoModal.classList.add("hidden");
});

document.getElementById("btn-help").addEventListener("click", () => {
  miscTitle.textContent = "Bantuan Navigasi";
  miscBody.innerHTML = `
    <p><strong>Mode Layar Sentuh / Laptop:</strong> Geser layar untuk melihat sekeliling 360°. Klik lingkaran <b>hijau</b> untuk berpindah ruangan dan lingkaran <b>biru (i)</b> untuk membaca informasi.</p>
    <p><strong>Mode VR Cardboard:</strong> Tekan ikon kacamata VR di pojok kanan bawah layar, masukkan ponsel ke headset, lalu arahkan titik tengah ke lingkaran tombol selama 1,5 detik.</p>
  `;
  miscModal.classList.remove("hidden");
});

document.getElementById("btn-about").addEventListener("click", () => {
  miscTitle.textContent = "Tentang Aplikasi";
  miscBody.innerHTML = `
    <p><strong>MRP Virtual Tour</strong> adalah aplikasi Virtual Reality panorama 360° untuk mengeksplorasi Masjid Raden Patah Universitas Brawijaya.</p>
    <p>Dikembangkan oleh Tim Kelompok Realitas Terkembang - A (Farras, Naufan, Alden, Rifki) - Teknik Informatika UB 2026.</p>
  `;
  miscModal.classList.remove("hidden");
});

document.getElementById("btn-close-misc").addEventListener("click", () => {
  miscModal.classList.add("hidden");
});

renderMenu();