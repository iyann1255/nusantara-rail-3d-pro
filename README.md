# 🚆 Nusantara Rail Simulator 3D Pro (Vite + Three.js WebGL2 PBR)

Simulator kereta api 3D modern berbasis **Vite + Three.js WebGL2 PBR** dengan aset fotorealistik CC0 dari **Poly Haven**, Post-Processing **UnrealBloomPass**, kokpit 3D interaktif, sistem fisika pneumatik & regeneratif realistis, partikel WebGL2 real-time, audio mesin + pengumuman suara stasiun (PA), dan dukungan **impor model lokomotif 3D `.glb` / `.gltf`** secara drag-and-drop.

## ✨ Fitur Utama
- **Grafik 3D Realistis (PBR + IBL + Partikel WebGL2)**:
  - **HDRI Skybox CC0 (Poly Haven)** untuk **Pagi, Siang, Senja, dan Malam** (`public/assets/hdri/`) dengan mode **Cuaca & Waktu Dinamis** yang bertransisi otomatis selama perjalanan.
  - **Tekstur PBR 1K (Diffuse + Normal + Roughness)** dari Poly Haven untuk batu balas rel (`bicolour_gravel`), rumput/tanah (`grass_ground`), dan beton viaduk (`concrete_block_wall`).
  - **Sistem Partikel Shader WebGL2 (`src/particles.js`)**: asap knalpot diesel dinamis sesuai throttle, percikan api rem/selip roda HDR oranye-kuning, serta kilatan busur listrik pantograf biru saat hujan.
  - **Detail Dunia & Kereta 3D**: bogie detail dengan roda flensa berputar di seluruh rangkaian, coupler & gangway antar-gerbong, lampu ekor merah, pintu geser penumpang beranimasi, patok KM, jembatan penyeberangan stasiun, bangku peron, dan jam digital stasiun yang berdetak real-time.
  - **Post-Processing `UnrealBloomPass`** + `ACESFilmicToneMapping` + bayangan matahari real-time `PCFSoftShadowMap`, preset kualitas (*Ultra / High / Medium*), dan penghitung FPS real-time.
- **Kokpit 3D Interaktif, 4 Kamera & Free-Look**:
  - Meja kendali 3D berpanel lengkap dengan 5 lampu LED status, tuas Reverser/Gas/Rem 3D bergerak, kaca depan beranimasi tetesan hujan yang disapu wiper 3D, serta layar instrumen dashboard 3D real-time.
  - **4 Sudut Kamera (`C`)**: *Kabin 3D*, *Chase 3D*, *Sinematik*, dan *Drone 3D* + **Mouse Drag Free-Look**, **Scroll Zoom**, dan **Double-Click Reset**.
  - **Mode Foto (`F9`)**: sembunyikan seluruh HUD untuk tampilan sinematik layar penuh.
- **5 Armada Kereta Indonesia**:
  1. **CC206 Argo Eksekutif** (*Diesel-Elektrik*, 120 km/j, 420t)
  2. **KRL Commuter JR-205** (*KRL Listrik EMU + Rem Regeneratif*, 105 km/j, 310t)
  3. **KCIC Whoosh CR400AF** (*Kereta Cepat + Rem Regeneratif*, 350 km/j, 450t)
  4. **CC205 Babaranjang Cargo** (*Kargo Batu Bara Berat*, 80 km/j, 1.450t)
  5. **CC201 Vintage Ekspres** (*Diesel-Elektrik Klasik Perumka*, 100 km/j, 390t)
- **4 Koridor Rute Nusantara**:
  1. **Lintas Priangan** (*Cikampek – Purwakarta – Plered – Padalarang – Bandung*, 16,5 km, Terowongan Sasaksaat & Viaduk Cikubang)
  2. **Commuter Jabodetabek** (*Bogor – Citayam – Depok Baru – Pasar Minggu – Manggarai – Jakarta Kota*, 13,2 km, jalur listrik LAA 3D)
  3. **Koridor Cepat Nusantara** (*Halim – Karawang – Padalarang – Tegalluar*, 28,0 km, khusus kecepatan tinggi 350 km/j)
  4. **Lintas Selatan Jawa** (*Yogyakarta – Klaten – Solo Balapan – Sragen – Madiun*, 19,5 km, Jembatan Bengawan Solo & 5 stasiun)
- **4 Misi Skenario Kurasi & 6 Medali Masinis**:
  - Skenario sekali klik dari menu utama: *Badai Malam Priangan*, *Jam Sibuk Commuter*, *Kilat Senja Whoosh 350*, dan *Babaranjang Turunan Curam* (masing-masing berhadiah Bonus XP).
  - Sistem karir lengkap dengan pangkat masinis, total jarak tempuh (`km`), dan 6 **Medali Masinis** (*Presisi Peron*, *Disiplin Sinyal*, *Kilat Nusantara 350*, *Pawang Hujan*, *Raja Babaranjang*, *Masinis Ramah Energi*).
- **Fisika Realistis & Audio Prosedural + Suara PA**:
  - Tekanan **Pipa Rem (BAR)** & **Tangki Utama (7.0–9.0 BAR)** dengan kompresor udara otomatis, **Rem Dinamis & Regeneratif (kWh)**, konsumsi BBM/Energi (`%`), simulasi penumpang naik-turun per stasiun, serta **Jadwal Perjalanan / GAPEKA interaktif (`T`)**.
  - Audio prosedural Web Audio: chug diesel & turbo spool, inverter VVVF & sweep regeneratif, deru aerodinamis 350 km/j, derit flensa tikungan, gema jembatan, ledakan tekanan terowongan (*tunnel boom*), klik sakelar kabin, chime stasiun, dan **Pengumuman Suara PA Bahasa Indonesia (`id-ID`)**.
- **Impor Model Lokomotif 3D Kustom (`.glb` / `.gltf`)**:
  - Klik **📦 Impor Lokomotif .GLB** atau **drag & drop langsung file `.glb`/`.gltf`** ke jendela browser untuk memasang model kustom dari Sketchfab/Blender secara otomatis di atas rel.

## 🎮 Kontrol Keyboard & Mouse

| Input | Fungsi |
| :--- | :--- |
| `W` / `S` atau `↑` / `↓` | Tambah / Kurangi Tenaga (Throttle N0–N8) |
| `D` / `A` atau `→` / `←` | Tambah / Lepas Rem Udara (Air Brake) |
| `Spasi` | Rem Darurat (Emergency Brake) |
| `R` / `F` | Reverser (Mundur / Netral / Maju) |
| `C` | Ganti 4 Sudut Kamera 3D (Kabin / Chase / Sinematik / Drone) |
| **Drag Mouse / Sentuh** | Free-Look di dalam kabin atau orbit 360° kamera luar |
| **Scroll Mouse** | Zoom In / Zoom Out kamera |
| **Klik Ganda (Double-Click)** | Reset sudut pandang & zoom kamera ke posisi standar |
| `T` | Buka / Tutup **Jadwal Perjalanan (Timetable / GAPEKA)** |
| `F9` | Aktifkan / Keluar **Mode Foto** (sembunyikan HUD) |
| `H` | Klakson / Semboyan 35 (perlintasan sebidang) |
| `O` | Buka / Tutup Pintu Stasiun |
| `Q` | Konfirmasi SIFA / Deadman |
| `L` / `V` / `X` / `U` | Lampu Sorot / Wiper 3D / Pasir Anti-Selip / Auto-Pilot |
| `M` / `P` / `Esc` / `?` | Bisu Audio / Jeda / Menu Utama / Panduan |

## 🚀 Cara Menjalankan di PC Kamu

Pastikan **Node.js 18+** sudah terpasang di PC kamu, lalu jalankan:

```bash
npm install
npm run dev
```

Buka URL yang muncul di terminal (biasanya `http://localhost:5173`) di Chrome / Edge / Firefox.

Untuk build versi produksi (siap upload ke Vercel / Netlify / GitHub Pages):

```bash
npm run build
npm run preview
```

## 📦 Lisensi Aset Publik
- **HDRI & Tekstur PBR 1K** di `public/assets/`: CC0 Public Domain dari [Poly Haven](https://polyhaven.com/).
- **Engine 3D**: [Three.js](https://threejs.org/) (MIT License).
