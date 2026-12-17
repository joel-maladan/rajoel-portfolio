# Spec — Website portofolio rajoel

> Label triase: `ready-for-agent`
> Belum dipublikasikan ke issue tracker (tracker belum dikonfigurasi — jalankan `/setup-matt-pocock-skills`, lalu pindahkan spec ini ke sana).
> Detail visual, token, dan copy ada di `DESIGN.md`; spec ini merujuk ke sana dan tidak mengulangnya.

## Problem Statement

Radja Ramadhan adalah mahasiswa DKV yang mengirim portofolio dalam bentuk PDF ke recruiter dan lead desainer. PDF itu berat (±13 MB), tidak enak dibaca di HP, tidak bisa menunjukkan prototype aplikasi yang bisa dicoba, dan tidak bisa menampilkan dokumentasi kegiatan (pembicara, juara) dengan cara yang hidup. Recruiter hanya punya 30–90 detik per kandidat. Tanpa versi web, mereka harus mengunduh file besar, memperbesar halaman di HP, dan tetap tidak bisa merasakan kualitas interaksi yang justru menjadi bidang yang dilamar Radja (graphic & ui/ux). Banyak portofolio web mahasiswa juga terlihat generik ("slop"), jadi web yang asal ada tidak cukup untuk membedakan.

## Solution

Sebuah website portofolio bernama **rajoel** yang menjadi *mirror* PDF: isinya sama, tetapi disajikan dengan cara yang tidak bisa dilakukan PDF.

- Home menunjukkan siapa Radja, prestasinya, 3 karya unggulan, semua kategori karya, dan dokumentasi kegiatan — dalam satu scroll.
- Halaman `/karya` memuat semua karya per kategori.
- Tiap karya punya halaman case study sendiri yang memperlihatkan cara berpikir (ideas → proses → improvement).
- Gaya visual editorial poster Swiss dengan palette #151515 / #FF583B / #FFD900 / #F1F5F8, headline Arial Narrow huruf kecil yang rapat, dan motion "cetak poster" + "huruf melar" yang bertujuan.
- Cepat, rapi di HP, aksesibel, dan menyediakan unduhan PDF (versi tanpa nomor HP).

## User Stories

### Recruiter / lead desainer (pengunjung utama, desktop)

1. Sebagai recruiter, aku ingin melihat nama, peran, dan foto kandidat di layar pertama, supaya dalam beberapa detik aku tahu siapa yang sedang kulihat.
2. Sebagai recruiter, aku ingin langsung membaca peran "graphic & ui/ux designer" di hero, supaya aku tahu apakah kandidat cocok dengan posisi yang kubuka.
3. Sebagai recruiter, aku ingin melihat nama asli kandidat (Radja Ramadhan) di dekat wordmark "rajoel", supaya aku tidak bingung mencocokkan dengan CV/lamaran.
4. Sebagai recruiter, aku ingin membaca bio singkat di bawah hero, supaya aku tahu latar pendidikan, kota, dan minat kandidat.
5. Sebagai recruiter, aku ingin melihat prestasi lomba dalam format ringkas, supaya aku cepat menilai kredibilitas kandidat.
6. Sebagai recruiter, aku ingin melihat pengalaman kerja beserta peran dan periodenya, supaya aku bisa menilai jam terbang.
7. Sebagai recruiter, aku ingin melihat pendidikan kandidat, supaya aku tahu status dan jurusannya.
8. Sebagai recruiter, aku ingin peringkat lomba (juara 1, harapan 2, runner-up) tampil menonjol, supaya pencapaian terbaik tidak terlewat.
9. Sebagai recruiter, aku ingin melihat 3 karya unggulan berukuran besar di Home, supaya aku langsung menilai kualitas terbaik kandidat tanpa membuka halaman lain.
10. Sebagai recruiter, aku ingin setiap karya unggulan menampilkan prestasinya, supaya aku tahu karya mana yang diakui juri.
11. Sebagai recruiter, aku ingin melihat semua kategori karya (ui/ux, branding, poster, social media), supaya aku tahu luas kemampuan kandidat.
12. Sebagai recruiter, aku ingin membuka satu kategori dan melihat karyanya tanpa pindah halaman, supaya penelusuranku cepat.
13. Sebagai recruiter, aku ingin hanya satu kategori terbuka dalam satu waktu, supaya halaman tidak menjadi panjang dan membingungkan.
14. Sebagai recruiter, aku ingin karya unggulan tidak muncul dua kali di Home, supaya aku tidak membuang waktu melihat hal yang sama.
15. Sebagai recruiter, aku ingin link "lihat semua" per kategori, supaya aku bisa melihat daftar lengkap kategori yang kuminati.
16. Sebagai recruiter, aku ingin link "lihat semua ui/ux" langsung membuka tab ui/ux di halaman karya, supaya aku tidak perlu mencari lagi.
17. Sebagai recruiter, aku ingin halaman karya yang memuat semua karya per kategori, supaya aku bisa menjelajah seluruh portofolio.
18. Sebagai recruiter, aku ingin tab pertama sudah terbuka saat membuka halaman karya, supaya aku langsung melihat isi.
19. Sebagai recruiter, aku ingin setiap case study menampilkan peran, durasi, tahun, dan prestasi di bagian atas, supaya konteksnya jelas sebelum aku melihat gambar.
20. Sebagai recruiter, aku ingin membaca masalah/brief ("ideas?") tiap karya, supaya aku tahu apa yang sebenarnya dipecahkan.
21. Sebagai recruiter, aku ingin melihat proses desain bertahap (01, 02, 03), supaya aku menilai cara berpikir kandidat, bukan hanya hasil akhir.
22. Sebagai recruiter, aku ingin melihat galeri hasil akhir dengan resolusi tinggi, supaya aku bisa menilai detail craft.
23. Sebagai recruiter, aku ingin membaca refleksi/improvement dan catatan penggunaan AI, supaya aku tahu kandidat jujur dan mampu mengevaluasi karyanya sendiri.
24. Sebagai recruiter, aku ingin mencoba prototype PrimaLinc App langsung di halaman, supaya aku merasakan alur UX-nya tanpa membuka Figma terpisah.
25. Sebagai recruiter, aku ingin prototype baru dimuat setelah aku memintanya, supaya halaman tetap cepat saat pertama dibuka.
26. Sebagai recruiter, aku ingin link "karya berikutnya" di akhir case study, supaya aku bisa terus menjelajah tanpa kembali ke indeks.
27. Sebagai recruiter, aku ingin melihat foto dokumentasi kandidat sebagai pembicara dan juara, supaya aku tahu kandidat aktif di luar pekerjaan desain.
28. Sebagai recruiter, aku ingin setiap foto dokumentasi punya caption (peran — acara — tahun), supaya aku tahu konteks foto tanpa harus menebak.
29. Sebagai recruiter, aku ingin membuka PDF portofolio dari footer, supaya aku bisa menyimpannya ke sistem rekrutmen.
30. Sebagai recruiter, aku ingin melihat email, Instagram, dan LinkedIn kandidat dengan jelas di footer, supaya aku bisa langsung menghubungi.
31. Sebagai recruiter, aku ingin mengklik email untuk langsung membuka aplikasi email, supaya menghubungi kandidat hanya butuh satu klik.
32. Sebagai recruiter, aku ingin nav selalu bisa dijangkau saat aku scroll ke atas, supaya aku bisa pindah ke karya/about/kontak kapan saja.
33. Sebagai recruiter, aku ingin nav menyingkir saat aku scroll ke bawah, supaya karya terlihat penuh.
34. Sebagai recruiter, aku ingin link "about" dan "kontak" di nav menggulir ke section yang tepat di Home, supaya aku tidak tersesat.
35. Sebagai recruiter, aku ingin perpindahan halaman terasa mulus dan menunjukkan judul tujuan, supaya aku tahu sedang ke mana.
36. Sebagai recruiter, aku ingin animasi intro singkat (≤1 detik) dan hanya sekali per kunjungan, supaya aku tidak menunggu setiap kali kembali ke Home.
37. Sebagai recruiter, aku ingin animasi tidak pernah menghalangiku membaca konten, supaya waktu terbatasku tidak terbuang.
38. Sebagai recruiter, aku ingin situs terbuka cepat meski banyak gambar, supaya aku tidak menutupnya sebelum melihat karya.

### Pengunjung di HP (dari link IG/WhatsApp/QR)

39. Sebagai pengunjung HP, aku ingin layout yang didesain khusus untuk layar kecil, supaya aku tidak perlu zoom atau scroll menyamping.
40. Sebagai pengunjung HP, aku ingin menu nav berupa overlay yang mudah dijangkau, supaya aku bisa pindah halaman dengan jempol.
41. Sebagai pengunjung HP, aku ingin thumbnail karya selalu tampil di dalam tab kategori, supaya aku tidak bergantung pada efek hover yang tidak ada di HP.
42. Sebagai pengunjung HP, aku ingin kolom prestasi tersusun bertumpuk, supaya mudah dibaca dari atas ke bawah.
43. Sebagai pengunjung HP, aku ingin foto dokumentasi bisa di-swipe dengan caption di bawahnya, supaya aku bisa melihat semuanya dengan nyaman.
44. Sebagai pengunjung HP, aku ingin prototype PrimaLinc terbuka di tab baru, supaya aku bisa mencobanya dalam layar penuh.
45. Sebagai pengunjung HP, aku ingin headline tetap memakai font condensed yang mirip meski HP-ku tidak punya Arial Narrow, supaya tampilannya tetap sesuai desain.
46. Sebagai pengunjung HP, aku ingin baris sebar (kiri–tengah–kanan) tetap satu baris, supaya komposisinya tidak rusak.

### Pengunjung dengan kebutuhan aksesibilitas

47. Sebagai pengguna keyboard, aku ingin membuka dan menutup tab kategori dengan keyboard, supaya aku bisa menjelajah tanpa mouse.
48. Sebagai pengguna keyboard, aku ingin fokus selalu terlihat jelas, supaya aku tahu sedang berada di elemen mana.
49. Sebagai pengguna screen reader, aku ingin tab kategori mengumumkan status terbuka/tertutup, supaya aku paham struktur halaman.
50. Sebagai pengguna screen reader, aku ingin setiap gambar punya teks alternatif, supaya aku tahu isinya.
51. Sebagai pengguna screen reader, aku ingin bahasa halaman ditandai Indonesia, supaya pembacaannya benar.
52. Sebagai pengunjung yang sensitif terhadap gerakan, aku ingin semua parallax, efek melar, dan sapuan dimatikan saat aku mengaktifkan reduced motion, supaya aku tidak pusing.
53. Sebagai pengunjung dengan penglihatan terbatas, aku ingin semua teks memiliki kontras cukup terhadap latarnya, supaya terbaca jelas (teks di atas oranye selalu #151515).

### Radja (pemilik & perawat situs)

54. Sebagai Radja, aku ingin menambah karya baru cukup dengan menambah satu file konten beserta gambarnya, supaya aku tidak perlu menyentuh kode tata letak.
55. Sebagai Radja, aku ingin menandai karya sebagai unggulan lewat satu field, supaya aku bisa mengganti karya yang tampil besar di Home.
56. Sebagai Radja, aku ingin menandai sumber karya (lomba, project, tugas kuliah), supaya tugas kuliah otomatis mendapat stiker "tugas kuliah".
57. Sebagai Radja, aku ingin build gagal dengan pesan jelas jika data karya tidak lengkap atau salah kategori, supaya kesalahan tidak lolos ke situs publik.
58. Sebagai Radja, aku ingin menentukan "karya berikutnya" per case study, supaya urutan penjelajahan bisa kuatur.
59. Sebagai Radja, aku ingin mengganti file PDF yang bisa diunduh tanpa mengubah kode, supaya portofolio terbaru selalu tersedia.
60. Sebagai Radja, aku ingin menambah atau mengganti foto dokumentasi beserta caption-nya dengan mudah, supaya section picture bisa terus bertambah.
61. Sebagai Radja, aku ingin nomor HP-ku tidak muncul di mana pun di situs, supaya privasiku terjaga.
62. Sebagai Radja, aku ingin situs bisa di-deploy gratis dan nanti dihubungkan ke domain sendiri, supaya biaya awal nol.
63. Sebagai Radja, aku ingin setiap halaman punya judul, deskripsi, dan gambar pratinjau (OG) sendiri, supaya link yang kubagikan di WhatsApp/LinkedIn terlihat rapi.
64. Sebagai Radja, aku ingin tampilan situs tidak terlihat seperti template generik, supaya recruiter mengingatku.

## Implementation Decisions

**Arsitektur & teknologi**
- Situs statis dengan **Astro**; motion memakai **GSAP + ScrollTrigger**; smooth scroll ringan dengan **Lenis**. Deploy ke **Vercel** (subdomain gratis dulu, domain menyusul).
- Tiga route: Home, indeks karya, dan case study dinamis per slug.
- Transisi halaman memakai mekanisme view transition Astro (atau setara) dengan overlay tirai oranye yang menampilkan judul tujuan.

**Model konten (content collection "karya")**
- Satu entri per karya, berformat Markdown + frontmatter tervalidasi skema. Field: `title`, `slug`, `category` (`ui-ux | branding | poster | social-media`), `featured` (boolean), `source` (`lomba | project | tugas-kuliah`), `role`, `duration`, `year`, `award` (opsional), `cover`, `gallery`, `prototype` (opsional, URL Figma), `next` (slug karya berikutnya).
- Body Markdown memuat bagian: ideas?, proses desain (01–03), improvement/catatan AI.
- Skema menolak kategori tak dikenal, `next` yang menunjuk slug tak ada, dan karya unggulan lebih dari 3.
- Karya awal: `primalinc-app` (unggulan), `primalinc-branding`, `poster-peksiminas` (unggulan), `poster-peksimida` (unggulan), `social-media`. Detail PEKSIMIDA dan social media menunggu aset.

**Data non-karya**
- Prestasi/pengalaman/pendidikan dan foto dokumentasi (gambar + caption `peran — acara — tahun` + lapisan depan/belakang) disimpan sebagai data terstruktur terpisah, bukan di-hardcode di markup.
- Kontak: email, Instagram, LinkedIn. **Nomor HP tidak disimpan di data situs sama sekali.**

**Modul UI (komponen dalam yang dalam, antarmuka kecil)**
- **CategoryTabs** — menerima daftar kategori + karya per kategori + mode (`preview` untuk Home: tertutup saat dimuat, mengecualikan karya unggulan, menampilkan link "lihat semua"; `full` untuk /karya: tab pertama terbuka, daftar lengkap). Perilaku: accordion satu-terbuka, sinkron dengan hash URL (`#ui-ux` dll), tab terbuka berlatar oranye, tab berbentuk map bertumpuk bersudut tajam. Aksesibel: tombol dengan `aria-expanded`/`aria-controls`.
- **FeaturedWorks** — 3 karya `featured` dalam tata letak asimetris grid 12 kolom.
- **AchievementTable** — tiga kolom experience/achievement/education; peringkat sebagai stiker; bertumpuk di HP.
- **PictureSection** — kata raksasa "picture", foto tidak rata dengan lapisan depan/belakang kata, parallax horizontal per foto saat scroll, caption selalu tampil; baris swipe di HP.
- **Hero** — label wordmark "rajoel", stiker peran, foto cutout warna penuh bertumpuk dengan wordmark, ghost text "portfo", baris sebar.
- **SpreadLine** — satu baris tiga kata kiri/tengah/kanan; hanya dipakai di hero; tidak pernah membungkus. Section lain memakai label section kecil rata kiri.
- **Sticker**, **Nav** (home · karya · about · kontak; hover menggulung, tautan aktif bersapuan kuning; sembunyi saat scroll turun, muncul saat naik; warna menyesuaikan latar; overlay menu di HP), **Footer** (kontak + CTA unduh PDF), **DetailKarya** (isi detail yang dipakai popup dan halaman `/karya/[slug]`; prototype Figma berupa tautan tab baru), **ArsipKarya** (grid archive + filter tab map), **PageTransition**.
- **Motion module** terpusat: semua animasi (intro sekali per sesi via session storage, mask reveal per baris, sapuan oranye pada gambar, huruf melar via sumbu `wdth` Archivo, parallax, nav, stiker) didaftarkan lewat satu titik yang memeriksa `prefers-reduced-motion` dan mematikan Lenis/parallax/melar/sapuan bila aktif.

**Tipografi & tema**
- Token warna dan aturan kontras sesuai DESIGN.md §2.1: teks di atas oranye selalu #151515; #F1F5F8 dan oranye tidak dipakai sebagai warna teks di atas satu sama lain.
- Headline: Arial Narrow → fallback Archivo Narrow self-host yang dikalibrasi `size-adjust`; huruf kecil (ditulis di konten, bukan via transform); tracking -0.08em rata. Archivo variable khusus momen melar. Body: Arial.
- Semua `border-radius` 0.

**Performa & meta**
- Gambar dioptimasi oleh pipeline aset Astro (AVIF/WebP, lazy kecuali hero). Font di-preload, `font-display: swap`.
- Setiap halaman memiliki title, description, dan gambar OG.

## Testing Decisions

- **Satu seam: situs hasil build, diuji di browser dengan Playwright** terhadap output `astro build` yang disajikan via preview. Tidak ada unit test per komponen; tes hanya memeriksa perilaku yang dilihat dan dialami pengunjung, bukan detail implementasi (nama kelas, struktur internal, timeline GSAP).
- Tes yang baik: membuka URL, berinteraksi seperti pengguna (klik, keyboard, viewport, emulasi reduced motion), lalu memeriksa hasil yang terlihat atau atribut aksesibilitas.
- Cakupan:
  - **Render & konten**: Home, /karya, dan setiap /karya/[slug] merespons sukses dan menampilkan judul yang benar; 3 karya unggulan tampil di Home dan **tidak** muncul lagi di tab kategori Home; tidak ada nomor HP di HTML halaman mana pun.
  - **CategoryTabs**: di Home semua tab tertutup saat dimuat; di /karya tab pertama terbuka; membuka satu tab menutup tab lain; `aria-expanded` sesuai; bisa dibuka dengan keyboard (Tab + Enter/Space); `/karya#ui-ux` membuka tab ui/ux; link "lihat semua" dari Home mendarat di tab yang benar.
  - **Popup detail**: klik karya membuka popup dan mengganti URL; Esc, tombol tutup dan back menutupnya; forward membukanya lagi.
  - **Reduced motion**: dengan emulasi `prefers-reduced-motion: reduce`, konten headline dan gambar langsung terlihat (tidak tertahan mask/sapuan) dan intro tidak menahan Home.
  - **Intro**: muncul pada kunjungan pertama, tidak muncul lagi pada navigasi kembali ke Home dalam sesi yang sama.
  - **Mobile (375px)**: tidak ada overflow horizontal pada dokumen kecuali di dalam baris foto picture; baris sebar tetap satu baris; menu overlay bisa dibuka.
  - **Nav**: link about/kontak menggulir ke section yang benar; ada home, tanpa unduh pdf, tautan aktif ditandai; PDF dari footer mengarah ke file yang ada.
- Validasi data karya **tidak** memakai seam terpisah: skema content collection membuat build gagal bila data salah, dan build yang gagal menggagalkan seluruh tes.
- Prior art: belum ada (proyek baru, belum ada kode maupun tes). Tes Playwright pertama ini menjadi pola acuan.

## Out of Scope

- Tugas kuliah (belum ada yang layak; struktur konten sudah mendukung saat ditambahkan nanti).
- Dua bahasa / toggle bahasa — situs hanya berbahasa Indonesia.
- CMS atau dashboard admin — konten dikelola lewat file.
- Pembelian dan penyambungan domain kustom (dilakukan Radja setelah rilis).
- Kursor custom, preloader persen, dan efek dekoratif lain yang dilarang di aturan anti-slop.
- Pembersihan foto `rajul muka.png`, perbaikan typo di dalam gambar screenshot PrimaLinc, dan pembuatan PDF versi web tanpa nomor HP (dikerjakan Radja di tool desain).
- Blog, formulir kontak, newsletter.

## Further Notes

- Rilis dilakukan sekaligus setelah semua halaman jadi, bukan bertahap.
- Aset yang masih ditunggu dari Radja: gambar resolusi tinggi per karya, link prototype Figma PrimaLinc, detail PEKSIMIDA, karya social media, 6–10 foto dokumentasi + caption, foto hero yang sudah dibersihkan, PDF versi web tanpa nomor HP. Build boleh dimulai dengan aset sementara.
- Keputusan terbuka (tidak menghalangi build): isi baris sebar di hero (usulan `radja ramadhan — semarang — 2026`), copy headline footer, dan apakah kata `picture` tetap berbahasa Inggris.
- Semua copy wajib diproofread; daftar typo dari PDF ada di DESIGN.md §7.
- Skill/plugin yang disarankan untuk tahap build: frontend-design, Design (critique, accessibility, UX copy), audit-suite (web-animation-design, make-interfaces-feel-better).
