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
| Headline / display | **Arial Narrow**, fallback **Archivo Narrow** (self-host woff2, dikalibrasi `size-adjust` agar lebarnya setara) | **huruf kecil semua**, `letter-spacing: -0.08em` **rata di semua ukuran**, `line-height: 0.88` |
| Momen "melar" | **Archivo** variable (sumbu `wdth` 62–125, self-host) | hanya untuk headline yang dianimasikan melebar/menyempit |
| Body | **Arial** regular, fallback Helvetica, sans-serif | 16–18px, `line-height: 1.5`, maks ~65 karakter per baris |
| Label / meta | Arial Narrow | huruf kecil, 12–14px, `letter-spacing: 0` |

```css
@font-face { font-family: "Narrow Fallback"; src: url(/fonts/ArchivoNarrow.woff2) format("woff2"); size-adjust: /* kalibrasi saat build */; }
--font-display: "Arial Narrow", "Narrow Fallback", sans-serif;
--font-stretch: "Archivo", "Arial Narrow", sans-serif;
--font-body:    Arial, Helvetica, sans-serif;
```

- Teks headline **ditulis** huruf kecil di konten (bukan `text-transform`), supaya screen reader dan copy-paste konsisten.
- Skala display: `clamp(64px, 14vw, 240px)`. Heading section: `clamp(48px, 8vw, 128px)`. Karena tracking rata -0.08em, uji heading terkecil (≤32px) — kalau huruf menempel, pakai ukuran lebih besar, jangan ubah tracking.

### 2.3 Grid & bentuk

- **12 kolom** desktop (margin 48px, gutter 24px), **4 kolom** HP (margin 20px, gutter 16px).
- Gaya **Swiss**: headline besar di kiri dipecah beberapa baris; teks kecil "menggantung" tepat di garis kolom kanan (lihat referensi "we're not new here").
- **Semua sudut tajam** — `border-radius: 0` di mana pun (gambar, tab, stiker, tombol).
- Garis pemisah: 1px `--ink` (atau `--paper` di latar gelap).

### 2.4 Komponen dasar

- **Sticker** — blok `--yellow`, teks ink Arial Narrow huruf kecil, padding rapat, sudut tajam. Boleh sedikit miring (±2°) hanya saat animasi masuk.
- **Label blok** — blok `--paper` berisi teks ink (seperti wordmark di hero).
- **Baris sebar (spread line)** — satu baris, 3 kata: kiri / tengah / kanan, `display:flex; justify-content:space-between`, selebar container. Dipakai di **hero** dan **setiap judul section**. Contoh: `karya — 2024 — 2026`. Di HP tetap satu baris (ukuran turun), jangan dibungkus.

---

## 3. Peta halaman

```
/                    Home (preview)
/karya               Semua karya (tab kategori, daftar lengkap)
/karya/[slug]        Case study
```

Nav: `rajoel` (kiri) · `karya` · `about` · `kontak` · `pdf ↓` (kanan).
`about` dan `kontak` = anchor scroll ke section di Home. `pdf ↓` = unduh portofolio PDF.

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

### 4.1 Nav
- Bar tipis tetap di atas, Arial Narrow huruf kecil kecil.
- Sembunyi saat scroll turun, muncul saat scroll naik.
- Warna menyesuaikan latar section di bawahnya (ink di orange/paper, paper di ink).
- HP: `rajoel` + `menu` → overlay orange berisi link besar.

### 4.2 Hero (orange)
- **Wordmark `rajoel`** dalam label blok paper, Arial Narrow besar. Huruf `j` boleh menembus batas blok (karakter dari mockup lama).
- **Stiker kuning** `graphic & ui/ux designer` menempel di sudut kanan bawah label wordmark.
- **Foto cutout** (`rajul muka.png`, sudah dibersihkan) **warna penuh dengan grain**, tidak di-tint pudar. Bertumpuk dengan wordmark: sebagian huruf di depan kepala, sebagian di belakang.
- **Ghost text `portfo`** dipertahankan di latar — nada oranye sedikit lebih gelap, sangat besar, terpotong tepi layar.
- **Baris sebar** di bawah (isi: lihat Keputusan terbuka #1).
- Mockup lama: `Desktop - 1.png`, `Slide 16_9 - 50.png` — jadi titik berangkat, bukan final.

### 4.3 About + sosmed (paper)
- Judul baris sebar, misal `about — semarang — dkv`.
- Nama lengkap **radja daffa ramadhan** sebagai headline Swiss multi-baris.
- Paragraf bio (sudah diproofread, lihat §7) menggantung di kolom kanan.
- Sosmed: Instagram `@joel.rmdhn`, LinkedIn `Radja Ramadhan`, email `radjaramadhan.jul@gmail.com`. Ikon monokrom ink — **bukan** warna brand (LinkedIn biru dilarang).
- **Nomor HP tidak ditampilkan** di mana pun di web (meski ada di PDF).

### 4.4 Prestasi (orange)
- Tiga kolom ala PDF: **experience · achievement · education**. Baris dipisah garis 1px ink. Di HP kolom bertumpuk.
- Peringkat (juara 1 / harapan 2 / runner-up) dalam **stiker kuning**.

| experience | achievement | education |
|---|---|---|
| PT. Ardata Digital Asia — graphic designer & video editor — apr 2023 → jun 2024 | Juara 1 PEKSIMIDA Jawa Tengah — desain poster — 2026 | Universitas Dian Nuswantoro — desain komunikasi visual — jun 2024 → sekarang |
| DNCC Semarang — coordinator of multimedia division — jun 2024 | Harapan 2 PEKSIMINAS — desain poster — 2026 | |
| Nasareka — graphic designer — jun 2025 | Runner-up Hipster 10th IndonesiaNEXT — 2026 | |

### 4.5 Karya (paper) — Home
1. **3 karya unggulan besar**: PrimaLinc App, Poster PEKSIMINAS, Poster PEKSIMIDA. Gambar besar + judul huruf kecil + stiker prestasi, ditata **asimetris** di grid 12 kolom (ukuran dan posisi beda-beda).
2. **Tab kategori bertumpuk** di bawahnya, **tertutup** saat dimuat. Isinya karya **selain** 3 unggulan + link `lihat semua ui/ux →` (membuka `/karya` dengan tab itu terbuka, mis. `/karya#ui-ux`).

### 4.6 Tab kategori bertumpuk (komponen utama)
- Kategori: `01 ui/ux` · `02 branding` · `03 poster` · `04 social media`.
- Bentuk **tab map** bersudut tajam: tiap tab menumpuk dan memotong kata di tab sebelumnya (referensi "01. strategy / 02. design / 03. change").
- **Accordion**: klik → tab terangkat, latar jadi **orange**, isi terbuka (thumbnail + judul + stiker prestasi per karya). **Satu tab terbuka dalam satu waktu.**
- `/karya`: tab pertama terbuka saat dimuat, isi daftar **lengkap**.
- Aksesibilitas: tab = `<button aria-expanded aria-controls>`, bisa dengan keyboard, fokus terlihat.
- HP: tab tetap bertumpuk; isi terbuka menampilkan thumbnail selalu (tidak ada hover).

### 4.7 picture — dokumentasi (ink)
- Kata raksasa **`picture`** huruf kecil, Arial Narrow selebar layar, warna paper.
- 6–10 foto (pembicara, juara, dll) — **ukuran & ketinggian tidak rata**, sudut tajam. Sebagian lewat **di depan** kata, sebagian **di belakang**.
- **Caption selalu tampil**: label kecil Arial Narrow di samping tiap foto, format `peran — acara — tahun` (mis. `pembicara — nama acara — 2025`).
- Animasi: lihat §5.
- HP: satu baris foto yang bisa di-swipe, caption di bawah tiap foto.

### 4.8 Footer kontak (orange)
- Headline besar ajakan kontak (copy: Keputusan terbuka #2).
- Email besar yang bisa diklik, IG, LinkedIn.
- CTA utama **unduh pdf**.
- Baris kecil: `© 2026 radja ramadhan`.

### 4.9 Halaman Karya `/karya`
- Judul baris sebar `karya — 4 kategori — 2024–2026`.
- Tab kategori (§4.6) dengan daftar lengkap. Hash URL membuka tab tertentu.

### 4.10 Case study `/karya/[slug]`
Mengikuti struktur PDF:

1. **Judul raksasa** huruf kecil + **baris meta**: peran · durasi · tahun · prestasi (stiker).
2. **Visual utama full-bleed**.
3. **ideas?** — masalah / brief.
4. **proses desain** 01 · 02 · 03.
5. **Galeri hasil** (grid Swiss, ukuran bervariasi).
6. **improvement / catatan AI** — refleksi jujur (kekuatan pembeda dari portofolio "slop").
7. **Karya berikutnya** — judul besar, klik → tirai orange ke karya itu.

Khusus PrimaLinc App: **prototype Figma** di dalam bingkai HP. Iframe **baru dimuat setelah klik "coba prototype"** (performa). Di HP: tombol buka di tab baru.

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
- [ ] File PDF portofolio final untuk tombol `pdf ↓` (sudah proofread). **Versi web tanpa nomor HP** — PDF yang sekarang memuat nomor HP, dan file yang bisa diunduh publik sama terbukanya dengan halaman web.

---

## 11. Keputusan terbuka

Build pertama memakai usulan di bawah sebagai default. Ganti kapan saja di `src/data/profil.ts` dan `src/components/Footer.astro`.

Catatan unslop: copy situs tidak memakai tanda pisah. Caption foto dan baris sebar ditulis sebagai kata terpisah per baris atau per kolom, bukan `peran — acara — tahun`.

1. **Isi baris sebar di hero.** Stiker sudah berisi `graphic & ui/ux designer`, jadi supaya tidak mengulang, usulan: `radja ramadhan — semarang — 2026`. Ini sekalian menyelesaikan nama yang "mengambang" di mockup lama.
2. **Copy headline footer kontak** (mis. `ayo bikin sesuatu`, `mari ngobrol`).
3. **Bahasa kata `picture`** — satu-satunya kata Inggris di judul section. Boleh dibiarkan sebagai pilihan gaya, atau diganti (mis. `potret`).
