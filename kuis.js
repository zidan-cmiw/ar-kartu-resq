
/* Panel materi, soal, jawaban, dan skor untuk halaman AR kartu. */
const DATA = {
  "01": { materi: ["Bumi tersusun atas empat lapisan utama.",
                   "Urutan dari luar ke dalam: kerak, mantel, inti luar, inti dalam.",
                   "Semakin ke dalam, suhu dan tekanan semakin tinggi."],
          soal: "Lapisan bumi yang paling tebal adalah ...",
          pilihan: ["Kerak", "Inti luar", "Mantel", "Inti dalam"], benar: 2 },
  "02": { materi: ["Kerak adalah lapisan terluar, tebal 5-70 km.",
                   "Terdiri atas kerak benua dan kerak samudera.",
                   "Tempat terjadinya gempa dangkal dan letusan gunung api."],
          soal: "Mengapa gempa paling sering terasa di lapisan kerak?",
          pilihan: ["Kerak bersifat rapuh dan mudah patah", "Kerak paling tebal",
                    "Kerak paling panas", "Kerak mengandung banyak air"], benar: 0 },
  "03": { materi: ["Mantel berada pada kedalaman 70-2.900 km.",
                   "Batuan panas bertekanan tinggi mengalir sangat lambat.",
                   "Aliran konveksinya menggerakkan lempeng tektonik."],
          soal: "Magma yang keluar saat erupsi berasal dari ...",
          pilihan: ["Kerak", "Inti luar", "Inti dalam", "Mantel"], benar: 3 },
  "04": { materi: ["Inti luar berada pada kedalaman 2.900-5.150 km.",
                   "Tersusun dari besi dan nikel berwujud cair.",
                   "Aliran logam cair inilah yang menimbulkan medan magnet bumi."],
          soal: "Medan magnet bumi timbul karena ...",
          pilihan: ["Rotasi bumi saja", "Pergerakan logam cair di inti luar",
                    "Tekanan di inti dalam", "Panas matahari yang masuk"], benar: 1 },
  "05": { materi: ["Inti dalam berada pada kedalaman lebih dari 5.150 km.",
                   "Padat meskipun sangat panas, karena tekanan sangat besar.",
                   "Tersusun dari besi dan nikel."],
          soal: "Mengapa inti dalam tetap padat walau suhunya sangat tinggi?",
          pilihan: ["Karena belum meleleh", "Karena tidak ada oksigen",
                    "Karena tekanan di atasnya sangat besar", "Karena terbuat dari batu"], benar: 2 }
};

function initKuis(id) {
  const data = DATA[id];
  if (!data) return;

  const gaya = document.createElement("style");
  gaya.textContent = `
    #kuis { position:fixed; left:0; right:0; bottom:0; z-index:20;
            font-family:"Segoe UI",system-ui,sans-serif; color:#fff;
            background:linear-gradient(0deg, rgba(10,14,38,.97), rgba(10,14,38,.86));
            border-top:2px solid #4dd8e8; border-radius:16px 16px 0 0;
            padding:14px 16px 18px; max-height:62vh; overflow-y:auto; }
    #kuis h3 { margin:0 0 8px; font-size:15px; color:#4dd8e8; letter-spacing:.06em; }
    #kuis p { margin:0 0 8px; font-size:13.5px; line-height:1.45; color:#e6e8f5; }
    #kuis .opsi { display:block; width:100%; text-align:left; margin:6px 0;
                  padding:11px 13px; border-radius:11px; font-size:13.5px;
                  border:1.5px solid #4dd8e8; background:rgba(20,26,60,.9);
                  color:#fff; cursor:pointer; }
    #kuis .opsi:disabled { opacity:.75; }
    #kuis .benar { border-color:#3cbe82; background:rgba(60,190,130,.22); }
    #kuis .salah { border-color:#e45850; background:rgba(228,88,80,.22); }
    #kuis .baris { display:flex; justify-content:space-between; align-items:center; gap:10px; }
    #kuis .tombol { padding:10px 16px; border-radius:999px; border:2px solid #ee8430;
                    background:rgba(18,22,56,.9); color:#ffd9b0; font-weight:700;
                    font-size:13px; cursor:pointer; }
    #skor { position:fixed; top:70px; right:14px; z-index:21; padding:6px 12px;
            border-radius:999px; border:1.5px solid #4dd8e8; background:rgba(10,14,38,.85);
            color:#fff; font-size:13px; font-weight:700; }
  `;
  document.head.appendChild(gaya);

  const skorEl = document.createElement("div");
  skorEl.id = "skor";
  document.body.appendChild(skorEl);

  const panel = document.createElement("div");
  panel.id = "kuis";
  document.body.appendChild(panel);

  function bacaSkor() {
    return Number(localStorage.getItem("skorAR") || 0);
  }
  function tampilSkor() {
    skorEl.textContent = "Skor: " + bacaSkor() + "/5";
  }

  function halamanMateri() {
    panel.innerHTML = `<h3>MATERI</h3>` +
      data.materi.map((m) => `<p>• ${m}</p>`).join("") +
      `<div class="baris"><span></span><button class="tombol" id="keSoal">KERJAKAN SOAL</button></div>`;
    document.getElementById("keSoal").onclick = halamanSoal;
  }

  function halamanSoal() {
    panel.innerHTML = `<h3>SOAL</h3><p>${data.soal}</p>` +
      data.pilihan.map((p, i) =>
        `<button class="opsi" data-i="${i}">${"ABCD"[i]}. ${p}</button>`).join("");
    panel.querySelectorAll(".opsi").forEach((b) => {
      b.onclick = () => jawab(Number(b.dataset.i), b);
    });
  }

  function jawab(pilih, tombol) {
    const benar = pilih === data.benar;
    panel.querySelectorAll(".opsi").forEach((b) => {
      b.disabled = true;
      if (Number(b.dataset.i) === data.benar) b.classList.add("benar");
    });
    if (!benar) tombol.classList.add("salah");

    if (benar) {
      const naik = Number(localStorage.getItem("skor_" + id) || 0) === 0;
      if (naik) {
        localStorage.setItem("skor_" + id, "1");
        localStorage.setItem("skorAR", String(bacaSkor() + 1));
      }
    }
    tampilSkor();

    const kabar = document.createElement("p");
    kabar.innerHTML = benar
      ? "<b style='color:#3cbe82'>Benar!</b> Jawaban tepat."
      : "<b style='color:#e45850'>Belum tepat.</b> Jawaban benar: " +
        "ABCD"[data.benar] + ". " + data.pilihan[data.benar];
    panel.appendChild(kabar);

    const ulang = document.createElement("button");
    ulang.className = "tombol";
    ulang.textContent = "LIHAT MATERI";
    ulang.style.marginTop = "10px";
    ulang.onclick = halamanMateri;
    panel.appendChild(ulang);
  }

  tampilSkor();
  halamanMateri();
}
