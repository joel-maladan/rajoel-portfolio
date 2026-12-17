# DESIGN.md — rajoel

Website portofolio Radja Ramadhan (rajoel). Dokumen ini adalah sumber kebenaran untuk desain dan build. Semua keputusan di sini sudah disepakati; yang belum diputuskan ada di bagian **Keputusan terbuka**.

---

## 1. Fondasi

| Hal | Keputusan |
|---|---|
| Pembaca utama | Recruiter & lead desainer (startup, agency). Mereka scan 30–90 detik. |
| Peran terhadap PDF | **Mirror** portofolio PDF — isi sama, tapi web memberi yang PDF tidak bisa: interaksi, kecepatan scan, rapi di HP, prototype yang bisa dicoba. |
| Isi | Hanya karya di PDF. Tugas kuliah menyusul nanti, masuk ke disiplinnya dengan stiker `tugas kuliah`. |
| Identitas | Wordmark **`rajoel`** (huruf kecil). Nama asli **Radja Ramadhan** selalu terlihat. |
| Positioning | Stiker: **`graphic & ui/ux designer`** |
| Bahasa | Indonesia (`<html lang="id">`). Istilah teknis boleh Inggris (ui/ux, branding). |
| Device | Desktop dulu, tapi HP didesain khusus — bukan sekadar menumpuk. |
| Teknologi | **Astro** + **GSAP** (+ ScrollTrigger) + **Lenis**. Konten per karya di Markdown. Deploy **Vercel** → `rajoel.vercel.app`, domain dibeli nanti. |
| Rilis | Sekaligus, setelah semua halaman jadi. |

---

## 2. Design tokens

### 2.1 Warna

```css
--ink:    #151515;  /* teks, garis, latar section picture */
--orange: #FF583B;  /* warna utama, blok section */
--yellow: #FFD900;  /* stiker & highlight saja — tidak untuk blok besar */
--paper:  #F1F5F8;  /* latar dasar */
```

**Aturan kontras (wajib):**

| Kombinasi | Rasio | Boleh untuk |
|---|---|---|
| ink di atas paper | ~17:1 | semua teks |
| ink di atas orange | ~6:1 | semua teks ✅ |
| ink di atas yellow | ~13:1 | stiker ✅ |
| orange di atas ink | ~6:1 | semua teks ✅ |
| paper di atas ink | ~17:1 | semua teks |
| **paper di atas orange** | **~2.9:1** | ❌ **gagal** — jangan untuk teks. Hanya untuk label wordmark yang berupa blok paper (teks di dalamnya ink). |
| **orange di atas paper** | **~2.9:1** | ❌ hanya garis/bentuk dekoratif, bukan teks yang perlu dibaca |

> Konsekuensi: di section oranye, semua teks pakai **ink**. Nama "Radja Ramadhan" putih di mockup lama harus jadi ink.

### 2.2 Tipografi

| Peran | Font | Aturan |
|---|---|---|
| Dekoratif (`.display`) | **Arial Narrow**, fallback **Archivo Narrow** (self-host woff2, dikalibrasi `size-adjust` agar lebarnya setara) | **huruf kecil semua**, `letter-spacing: -0.08em`, `line-height: 0.88`. Hanya untuk kata yang tidak perlu dibaca teliti: hero "rajoel", nama di About, "ayo ngobrol", judul kolom jejak, label case study ("ideas?", "proses desain"), nomor proses |
| Info (`.info`) | **Arial** tebal | **kapital di awal** ("PrimaLinc App", "PT Ardata Digital Asia"), tracking normal (-0.01em), `line-height: 1.2`. Untuk semua teks yang berisi informasi: judul karya, nama perusahaan/lomba, nama tab, email, judul halaman dan case study |
| Momen "melar" | **Archivo** variable (sumbu `wdth` 62–125, self-host) | hanya untuk headline yang dianimasikan melebar/menyempit |
| Body | **Arial** regular, fallback Helvetica, sans-serif | 16–18px, `line-height: 1.5`, maks ~65 karakter per baris |
| Label / meta | Arial Narrow | huruf kecil, 12–14px, `letter-spacing: 0` |

```css
@font-face { font-family: "Narrow Fallback"; src: url(/fonts/ArchivoNarrow.woff2) format("woff2"); size-adjust: /* kalibrasi saat build */; }
--font-display: "Arial Narrow", "Narrow Fallback", sans-serif;
--font-stretch: "Archivo", "Arial Narrow", sans-serif;
--font-body:    Arial, Helvetica, sans-serif;
```

- Huruf kecil atau kapital **ditulis** langsung di konten (bukan `text-transform`), supaya screen reader dan copy-paste konsisten.
- **Skala ukuran** (token di `global.css`). Hanya **satu kata raksasa per layar**, yaitu hero. Lonjakan dari body ke headline yang terlalu jauh membuat mata capek.

| Token | Nilai | Dipakai untuk |
|---|---|---|
| `--ukuran-hero` | `clamp(96px, 14vw, 200px)` | wordmark hero "rajoel" |
| `--ukuran-tab` | `clamp(48px, 5.6vw, 80px)` | nama tab kategori (Arial) |
| `--ukuran-penutup` | `clamp(40px, 5vw, 72px)` | "ayo ngobrol" |
| `--ukuran-dekor` | `clamp(40px, 4.4vw, 64px)` | headline dekoratif lain |
| `--ukuran-judul` | `clamp(30px, 3.4vw, 48px)` | judul halaman dan case study (Arial) |
| `--ukuran-info` | `clamp(20px, 1.8vw, 26px)` | judul karya di daftar (Arial) |

- Jangan menambah headline di atas 80px selain hero.

### 2.3 Grid & bentuk

- **12 kolom** desktop, **4 kolom** HP. Gutter 16–24px.
- **Margin samping** `clamp(24px, 5.5vw, 88px)`: sekitar 24px di HP, sekitar 80px di laptop 1440px. Di layar lebih lebar dari 1440px, konten berhenti di 1440px dan ditaruh di tengah. Latar warna section tetap penuh selebar layar.
- Gaya **Swiss**: headline di kiri dipecah beberapa baris. Teks pendamping **menempel** ke headline (contoh About: jarak 48px setelah nama, lebar maks 46 karakter), bukan menggantung jauh di kolom kanan. Pengecualian: Footer tetap dua sisi (email di kiri, sosmed di kanan).
- Gambar karya di daftar tetap kecil: maks sepertiga lebar konten di karya pilihan, thumbnail 140px (HP 96px) di isi tab. Tidak ada gambar besar yang memaksa scroll panjang.
- **Semua sudut tajam** — `border-radius: 0` di mana pun (gambar, tab, stiker, tombol).
- Garis pemisah: 1px `--ink` (atau `--paper` di latar gelap).

### 2.4 Komponen dasar

- **Sticker** — blok `--yellow`, teks ink Arial Narrow huruf kecil, padding rapat, sudut tajam. Boleh sedikit miring (±2°) hanya saat animasi masuk.
- **Label blok** — blok `--paper` berisi teks ink (seperti wordmark di hero).
- **Baris sebar (spread line)** — satu baris, 3 kata: kiri / tengah / kanan, `display:flex; justify-content:space-between`, selebar container. **Hanya dipakai di hero.** Di HP tetap satu baris (ukuran turun), jangan dibungkus.
- **Label section** (`.label-section`) — pembuka section yang kecil (16px), rata kiri, dengan garis bawah. Contoh: `about`, `karya pilihan`, `kontak`, `ui/ux · lomba · 2026`. Section jejak tidak punya label.

---

## 3. Peta halaman

```
/                    Home (preview)
/karya               Semua karya (tab kategori, daftar lengkap)
/karya/[slug]        Case study
```

Nav: `rajoel` (kiri) · `home` · `karya` · `about` · `kontak` (kanan).
`about` dan `kontak` = anchor scroll ke section di Home. PDF portofolio dibuka dari CTA footer, tidak ada di nav.

### Ritme warna Home

| # | Section | Latar |
|---|---|---|
| 1 | Hero | **orange** |
| 2 | About + sosmed | paper |
| 3 | Prestasi | **orange** |
| 4 | Karya unggulan + tab kategori | paper (tab terbuka → orange) |
| 5 | picture (dokumentasi) | **ink** |
| 6 | Footer kontak | **orange** |

Tirai transisi antar-halaman juga orange.

---

## 4. Spesifikasi section

### 4.0 Highlight kursor (semua halaman)
- Kotak **kuning** 28px yang titik tengahnya mengikuti ujung kursor dengan **halus** (±0,35 dtk, tanpa patah-patah). `mix-blend-mode: multiply` seperti stabilo, jadi teks di bawahnya tetap terbaca. Kursor asli tetap tampil.
- Di atas tautan/tombol: 44px. Di atas kartu karya (`[data-karya]`): melebar jadi label **buka**. Saat ditekan: mengecil 18px.
- Tersembunyi saat popup detail terbuka dan saat kursor keluar jendela.
- Tidak dipakai di layar sentuh (`hover: hover` dan `pointer: fine` saja) dan saat animasi dimatikan.

### 4.1 Nav
- Bar tipis tetap di atas, Arial Narrow huruf kecil kecil.
- Sembunyi saat scroll turun, muncul saat scroll naik.
- Warna menyesuaikan latar section di bawahnya (ink di orange/paper, paper di ink).
- Tautan: `home · karya · about · kontak`.
- **Hover**: teks menggulung ke atas dan salinannya naik dari bawah (0.4s, ease tinta).
- **Aktif**: sapuan stabilo kuning dari kiri di belakang tautan, teks ink. Halaman `/karya*` → `karya`; di Home → `home`, berganti ke `about`/`kontak` saat section itu melewati garis 40% layar.
- HP: `rajoel` + `menu` (menggulung jadi `tutup` saat terbuka) → overlay orange berisi link besar bernomor 01–04 yang naik bergantian; tautan aktif ikut bersapuan kuning.

### 4.2 Hero (orange)
- **Wordmark `rajoel`** dalam label blok paper, Arial Narrow besar. Huruf `j` boleh menembus batas blok (karakter dari mockup lama).
- **Stiker kuning** `graphic & ui/ux designer` menempel di sudut kanan bawah label wordmark.
- **Foto cutout** (`rajul muka.png`, sudah dibersihkan) **warna penuh dengan grain**, tidak di-tint pudar. Bertumpuk dengan wordmark: sebagian huruf di depan kepala, sebagian di belakang.
- **Ghost text `portfo`** dipertahankan di latar — nada oranye sedikit lebih gelap, sangat besar, terpotong tepi layar.
- **Baris sebar** di bawah (isi: lihat Keputusan terbuka #1).
- Mockup lama: `Desktop - 1.png`, `Slide 16_9 - 50.png` — jadi titik berangkat, bukan final.
- **Foto goyang**: stop-motion terus-menerus, 4 pose ±170 ms (≈6 fps), miring maks ±2° dan geser beberapa px, berporos di bawah. Saat di-hover dua kali lebih cepat.
- **Tanda tangan pixel** (`tanda tangan.aseprite`, 41×25 pixel) dibesarkan selebar layar (terpotong tepi), kotak pixel tetap tajam, warna oranye tua `#e5432a` (setingkat lebih gelap dari `portfo`). Lapisan: portfo → tanda tangan → foto & label. Data pixel dibuat oleh `node scripts/tanda-tangan.mjs` ke `src/data/tanda-tangan.ts`; jalankan ulang setelah mengedit file aseprite.
- **Loop bersama ±7 detik**: tanda tangan dilukis pixel per pixel mengikuti goresan (2 dtk) sementara `portfo` meluncur masuk dari kanan; diam 3 dtk; tanda tangan dihapus dengan urutan sama sementara `portfo` keluar ke kiri; ulang. Loop berhenti saat hero tidak terlihat.
- **Huruf melar**: huruf wordmark yang dilewati kursor melebar (×1,35, tetangga ×1,12), huruf lain bergeser dan kotak paper ikut melebar. Hanya di perangkat dengan kursor.
- **Stiker mengelupas**: saat di-hover stiker designer terangkat dan miring dari sudut kiri bawah dengan bayangan ink keras.
- **CTA `lihat portofolio`** (ikon mata) di bawah stiker: membuka PDF di tab baru, tombol ink, hover kuning.
- **Tanda gulir**: `gulir ↓` kecil di tengah bawah, tepat di atas baris sebar; panah memantul patah-patah, memudar setelah halaman digulir 160px.
- Hemat gerak: semua loop berhenti; tanda tangan tampil utuh, `portfo` diam di posisinya, foto dan panah diam.

### 4.3 About + sosmed (paper)
- Label section kecil `about` saja.
- **Potret** di kiri nama (urutan: foto → nama → bio): kotak 3:4 bersudut tajam, lebar ±160px, stiker kuning **halo!** di sudut kanan atas. Di HP foto di atas nama. Sumber: `src/assets/about/potret.webp` (foto di perpustakaan, dipotong 3:4 dari kepala sampai pinggang; asli di `foto-asli/about/`).
- Nama lengkap **radja daffa ramadhan** sebagai headline dekoratif multi-baris (maks 64px).
- Paragraf bio (sudah diproofread, lihat §7) menempel 48px di kanan nama, lebar maks 46 karakter.
- Sosmed: Instagram `@joel.rmdhn`, LinkedIn `Radja Ramadhan`, email `radjaramadhan.jul@gmail.com`. Ikon monokrom ink — **bukan** warna brand (LinkedIn biru dilarang).
- **Nomor HP tidak ditampilkan** di mana pun di web (meski ada di PDF).

### 4.4 Prestasi (orange)
- Tanpa label atau baris sebar di atasnya. Tiga kolom ala PDF: **experience · achievement · education**. Judul kolom dekoratif; nama perusahaan/lomba pakai `.info` (Arial tebal 20px). Di HP kolom bertumpuk.
- **Garis timeline** seperti PDF: satu garis tegak ink di kiri, tiap baris punya cabang dan titik 7px. Kolom yang isinya satu baris (education) tanpa garis.
- **Logo**: kotak 60px berlatar paper di kiri teks (Ardata, DNCC, Nasareka, Udinus); logo memanjang (IndonesiaNEXT) tinggi 30px di atas judul. Logo dekoratif (`alt=""`) karena nama sudah tertulis. File di `src/assets/logo/`, asli di `foto-asli/logo/`.
- Peringkat (juara 1 / harapan 2 / runner-up) dalam **stiker kuning**.

| experience | achievement | education |
|---|---|---|
| PT. Ardata Digital Asia — graphic designer & video editor — apr 2023 → jun 2024 | Juara 1 PEKSIMIDA Jawa Tengah — desain poster — 2026 | Universitas Dian Nuswantoro — desain komunikasi visual — jun 2024 → sekarang |
| DNCC Semarang — coordinator of multimedia division — jun 2024 | Harapan 2 PEKSIMINAS — desain poster — 2026 | |
| Nasareka — graphic designer — jun 2025 | Runner-up Hipster 10th IndonesiaNEXT — 2026 | |

### 4.5 Karya (paper) — Home
1. **3 karya unggulan**: PrimaLinc App, Poster Peksiminas, Poster Peksimida. Berjajar **rata dan urut** (01 02 03), masing-masing 4 kolom, gambar 4:3 + judul `.info` + stiker prestasi. Di HP jadi daftar: thumbnail 120px di kiri, teks di kanan.
2. **Tab kategori bertumpuk** di bawahnya, **tertutup** saat dimuat. Isinya karya **selain** 3 unggulan + link `lihat semua ui/ux →` (membuka archive `/karya` dengan filter itu aktif, mis. `/karya#ui-ux`).
3. Klik karya mana pun (unggulan maupun daftar tab) membuka **popup detail** (§4.10), bukan pindah halaman.

### 4.6 Tab kategori bertumpuk (komponen utama)
- Kategori: `01 ui/ux` · `02 branding` · `03 poster` · `04 social media`.
- Bentuk **tab map** bersudut tajam: tiap tab menumpuk di atas tab sebelumnya. Nama tab Arial maks 80px, kapital di awal (`UI/UX`, `Branding`). Yang terpotong hanya ekor huruf (p, g, y); badan huruf harus utuh.
- **Accordion**: klik → tab terangkat, latar jadi **orange**, isi terbuka berupa **daftar**: satu baris per karya berisi thumbnail kecil 4:3 (140px, HP 96px), judul `.info`, kategori/tahun, stiker prestasi, dan panah →. Klik baris membuka case study. **Satu tab terbuka dalam satu waktu.**
- Aksesibilitas: tab = `<button aria-expanded aria-controls>`, bisa dengan keyboard, fokus terlihat.
- HP: tab tetap bertumpuk; telinga nomor pindah ke sisi kanan supaya tidak menutupi nama tab. Isi terbuka tetap berupa daftar thumbnail (tidak ada hover).

### 4.7 picture — dokumentasi (ink)
- Kata raksasa **`picture`** huruf kecil, Arial Narrow selebar layar, warna paper.
- 6–10 foto (pembicara, juara, dll) — **ukuran & ketinggian tidak rata**, sudut tajam. Sebagian lewat **di depan** kata, sebagian **di belakang**.
- **Caption selalu tampil**: label kecil Arial Narrow di samping tiap foto, format `peran — acara — tahun` (mis. `pembicara — nama acara — 2025`).
- Animasi: lihat §5.
- HP: satu baris foto yang bisa di-swipe, caption di bawah tiap foto.

### 4.8 Footer kontak (orange)
- Label section `kontak`. Headline dekoratif "ayo ngobrol" maks 72px.
- Email `.info` (28–32px) yang bisa diklik di kiri; IG dan LinkedIn di kanan.
- CTA **lihat pdf portofolio** dengan ikon mata, membuka PDF di tab baru. Ini satu-satunya akses PDF di web.
- Baris kecil: `© 2026 radja ramadhan`.

### 4.9 Halaman Karya `/karya`
**Archive ala Behance.**
- Label section `archive · 4 kategori · 5 karya`, lalu judul `.info` "Semua karya" (maks 48px).
- **Filter tab map menyamping**: `Semua · UI/UX · Branding · Poster · Social Media`, tiap tombol dengan jumlah karya. Tab **rapat tanpa celah** (tepi bertumpuk 1px). Hover → latar **orange**. Yang aktif orange, **lebih tinggi** (±8px) dengan teks sedikit lebih besar, dan **tanpa garis bawah** sehingga menyambung ke panel. Default "Semua". Hash URL memilih filter (`/karya#poster`); klik filter menulis hash (replaceState, tanpa menambah riwayat).
- **Grid** 3 kolom (HP 2): thumbnail 4:3, judul `.info`, kategori/tahun, stiker prestasi. Karya tanpa gambar tetap tampil dengan blok "gambar menyusul".
- Aksesibilitas: filter = `<button aria-pressed>` dalam `role="group"`.

### 4.10 Detail karya: popup + halaman `/karya/[slug]`
Klik karya membuka **popup ala Behance**: panel paper di tengah (maks 1100px) di atas latar gelap transparan, digulir di dalam panel; di HP layar penuh. URL berganti ke `/karya/slug/` (bisa dibagikan). Tutup dengan ×, Esc, klik di luar panel, atau tombol back; forward membukanya lagi. "Karya berikutnya" di dalam popup mengganti isinya tanpa menambah riwayat. Membuka URL itu langsung menampilkan **halaman biasa** dengan isi yang sama.

Isi (komponen `DetailKarya`, dipakai popup dan halaman):

1. Label section (kategori · sumber · tahun), **judul `.info`** (maks 48px) + **baris meta**: peran · durasi · tahun · prestasi (stiker).
2. **Cover** 16:9.
3. **ideas?** — masalah / brief.
4. **proses** 01 · 02 · 03 (teks), lalu **blok archive** (lihat di bawah).
5. **Galeri hasil** — gambar besar bertumpuk ala Behance.
6. Kecil di bawah galeri: **improvement**, **catatan AI**, tautan **coba prototype di Figma ↗** bila ada.
7. **Karya berikutnya** — judul `.info`.

**Blok archive**: latar ink, kata dekoratif **`archive`** (Arial Narrow, melebar saat digulir) dengan foto proses yang bergeser menyamping melewatinya, sebagian di depan dan sebagian di belakang kata, seperti section picture. Tanpa caption. Tidak tampil bila karya belum punya foto proses. Di HP jadi satu baris foto yang bisa di-swipe.

**Foto proses** disimpan di `src/assets/karya/<slug>/proses/` (webp, sisi terpanjang maks 1600px) dan didaftarkan di frontmatter `prosesFoto` (src + alt). File asli JPG disimpan di `foto-asli/` (tidak masuk git).

---

## 5. Motion

Intensitas: **sedang, bertujuan.** Animasi hanya di momen penting, tidak pernah menghalangi membaca.

| Nama | Kapan | Spesifikasi |
|---|---|---|
| **Intro** | Pertama kali buka situs (sekali per sesi, `sessionStorage`) | `rajoel` melar masuk (Archivo `wdth` 62→100) ≤ **1 detik** total. Tidak ada preloader persen. |
| **Cetak poster — teks** | Headline masuk viewport | Per baris naik dari balik mask (`overflow:hidden`), `0.8s`, stagger `0.08s`. |
| **Cetak poster — gambar** | Gambar masuk viewport | Blok orange menyapu menutup → membuka gambar, `0.6s`. |
| **Huruf melar** | Headline tertentu saat scroll / kata `picture` | Archivo `wdth` di-scrub mengikuti scroll (mis. 75→125). Hanya di momen pilihan — bukan semua headline. |
| **Transisi halaman** | Pindah halaman | Tirai orange naik menutup dengan judul tujuan, lalu turun membuka. ~`0.7s`. Astro View Transitions atau Barba-style. |
| **Tab kategori** | Klik tab | Tab terangkat + latar → orange `0.4s`, isi terbuka (height auto via GSAP). |
| **picture parallax** | Scroll di section picture | Tiap foto geser **horizontal** dengan kecepatan beda (depan cepat, belakang lambat). Hover desktop: foto sedikit terangkat. |
| **Nav** | Scroll | Sembunyi turun / muncul naik, `0.3s`. |
| **Stiker** | Masuk viewport | Menempel dengan sedikit rotasi lalu lurus, `0.4s`. |

- Easing utama ("tinta"): `cubic-bezier(0.7, 0, 0.2, 1)`.
- **Lenis** smooth scroll ringan (`lerp ≈ 0.1`).
- **Kursor bawaan** — tidak ada kursor custom.
- **`prefers-reduced-motion`**: matikan Lenis, parallax, melar, sapuan; ganti dengan fade sederhana atau langsung tampil.

---

## 6. Konten karya

Format file: `src/content/karya/<slug>.md`

```yaml
title: primalinc app
slug: primalinc-app
category: ui-ux          # ui-ux | branding | poster | social-media
featured: true           # tampil sebagai unggulan di Home
source: lomba            # lomba | project | tugas-kuliah
role: user research & ui/ux designer
duration: 2 minggu
year: 2026
award: runner-up hipster — 10th indonesianext
cover: ./primalinc-app/cover.jpg
prototype: <link figma>  # opsional
next: primalinc-branding
```

| Slug | Kategori | Unggulan | Ringkasan dari PDF |
|---|---|---|---|
| `primalinc-app` | ui/ux | ✅ | Project final 10th IndonesiaNEXT, 2 minggu. Ide: user malas pakai aplikasi karena ribet & banyak tulisan → asisten pakan udang dengan alarm, chatbot, rekomendasi AI, flow sesingkat mungkin. User: petambak kelas menengah di Makassar, ~40 tahun → data sederhana, readability & clarity. Proses: 01 riset user, pain point, referensi (Bibit, Stockbit, ShrimpL) · 02 brainstorming dengan Google Stitch & Figma Make, eksekusi · 03 testing, hierarki & kontras, finishing. Catatan AI: untuk efisiensi layout karena waktu singkat. |
| `primalinc-branding` | branding | — | 5 hari. Peran: hipster yang memvisualkan ide hustler. Big idea: simplicity, clarity, friendliness (teknologi, friendly, akuakultur). Proses: 01 riset akuakultur, color tone, moodboard · 02 logo + variasi negatif/positif, vertikal/horizontal, supergraphic · 03 maskot (generate image GPT), terapkan di UI. Catatan AI: mempercepat output & memperkuat brand. |
| `poster-peksiminas` | poster | ✅ | Harapan 2 PEKSIMINAS, 6 jam, Jember. Tema "tradisi lintas zaman, menembus batas memberi dampak". Big idea: menjaga budaya bisa oleh siapa pun — anak kecil memakai barang bekas menjadi Can Macan Kadduk. Kata kunci: sekuensial, eksistensi, lestari, sustain, zaman. Proses: 01 breakdown what to say · 02 sketsa & digital art · 03 penyempurnaan headline & bodycopy. Improvement: whitespace di tengah poster & penempatan bodycopy. |
| `poster-peksimida` | poster | ✅ | Juara 1 PEKSIMIDA Jawa Tengah, 2026. **Detail belum ada di teks PDF — perlu diisi.** |
| `social-media` | social media | — | **Detail belum ada — perlu diisi** (klien/brand, misalnya dari Ardata / Nasareka). |

---

## 7. Copy — wajib proofread

Typo yang ditemukan di PDF dan **tidak boleh ikut ke web**:

- `radjaramadhan.jul@gmail,com` → `radjaramadhan.jul@gmail.com`
- `Simpan Perbuhaan` → `Simpan Perubahan` (di screenshot UI PrimaLinc — perlu dibetulkan di aset gambar juga)
- `lomba nasonial` → `lomba nasional`
- `briuef` → `brief`
- `uintuk` → `untuk`
- `penenmpatan` → `penempatan`
- `Ide Statup` → `Ide Startup`
- `memoreble` → `memorable`
- `refrensi` → `referensi`
- `makasar` → `Makassar`
- `jaman` → `zaman` (baku)

---

## 8. Aturan anti-slop

Dilarang:
- Glassmorphism, gradient blob, glow, shadow lembut berlapis.
- Sudut membulat (semua tajam).
- Inter / Geist / font geometris default sebagai body.
- Kursor custom bulat, preloader persen 0–100.
- Ikon berwarna brand (LinkedIn biru, IG gradient).
- Animasi di setiap elemen; animasi yang menahan konten agar tidak terbaca.
- Kartu seragam berjajar rapi tanpa hierarki.
- Copy generik ("passionate designer crafting experiences").

Wajib:
- Setiap animasi punya alasan (masuk, hover, transisi, bukti kedalaman).
- Setiap karya menunjukkan **cara berpikir** (ideas → proses → improvement), bukan hanya gambar.
- Satu "kejutan" per section, sisanya grid rapi.

---

## 9. Teknis

- Struktur: `src/pages/` (index, karya/index, karya/[slug]), `src/content/karya/`, `src/components/`, `public/fonts/`, `public/pdf/`.
- Gambar via `astro:assets` → AVIF/WebP, `loading="lazy"` kecuali hero.
- Font: `font-display: swap`, preload Archivo Narrow + Archivo.
- Meta: title, description, OG image per halaman (OG = poster kecil berwarna orange dengan judul karya).
- Aksesibilitas: alt text tiap gambar, fokus terlihat, kontras sesuai §2.1, navigasi keyboard di tab & lightbox.
- Analytics: Vercel Analytics (opsional).

---

## 10. Aset yang harus disiapkan (Radja)

- [ ] `rajul muka.png` dibersihkan di Photoshop: hapus sisa abu-abu bekas hapus background, **crop wajah orang di kiri bawah**.
- [ ] File gambar resolusi tinggi per karya (export dari Figma/AI, bukan screenshot PDF).
- [ ] Link prototype Figma PrimaLinc (akses "anyone with the link can view").
- [ ] Detail & gambar Poster PEKSIMIDA.
- [ ] Karya social media + nama klien/brand.
- [ ] 6–10 foto dokumentasi + caption (`peran — acara — tahun`). Pastikan orang lain yang wajahnya jelas tidak keberatan.
- [ ] File PDF portofolio final untuk CTA footer (sudah proofread). **Versi web tanpa nomor HP** — PDF yang sekarang memuat nomor HP, dan file yang bisa diunduh publik sama terbukanya dengan halaman web.

---

## 11. Keputusan terbuka

Build pertama memakai usulan di bawah sebagai default. Ganti kapan saja di `src/data/profil.ts` dan `src/components/Footer.astro`.

Catatan unslop: copy situs tidak memakai tanda pisah. Caption foto dan baris sebar ditulis sebagai kata terpisah per baris atau per kolom, bukan `peran — acara — tahun`.

1. **Isi baris sebar di hero.** Stiker sudah berisi `graphic & ui/ux designer`, jadi supaya tidak mengulang, usulan: `radja ramadhan — semarang — 2026`. Ini sekalian menyelesaikan nama yang "mengambang" di mockup lama.
2. **Copy headline footer kontak** (mis. `ayo bikin sesuatu`, `mari ngobrol`).
3. **Bahasa kata `picture`** — satu-satunya kata Inggris di judul section. Boleh dibiarkan sebagai pilihan gaya, atau diganti (mis. `potret`).
