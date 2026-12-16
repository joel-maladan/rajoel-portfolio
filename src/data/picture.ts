import type { ImageMetadata } from "astro";
import presentasi from "../assets/picture/presentasi-final-indonesianext.webp";
import penghargaan from "../assets/picture/penghargaan-indonesianext.webp";
import peksiminas from "../assets/picture/harapan-2-peksiminas.webp";
import panel1 from "../assets/picture/diskusi-panel-1.webp";
import kelas from "../assets/picture/pembicara-kelas.webp";
import pitching from "../assets/picture/pitching-indonesianext.webp";
import curiosity from "../assets/picture/sesi-curiosity.webp";
import panel2 from "../assets/picture/diskusi-panel-2.webp";

export type FotoDokumentasi = {
  src: ImageMetadata;
  alt: string;
  /** Caption ditampilkan baris per baris: peran, acara, tahun. */
  caption: [string, string, string];
  lapis: "depan" | "belakang";
  ukuran: "kecil" | "sedang" | "besar";
  /** Kecepatan parallax relatif terhadap scroll. */
  kecepatan: number;
};

// "acara menyusul" menandai foto yang nama acaranya belum diketahui. Ganti dengan nama acara aslinya.
export const fotoDokumentasi: FotoDokumentasi[] = [
  {
    src: presentasi,
    alt: "Radja berbicara di panggung 10th IndonesiaNEXT. Wajahnya tampil di layar besar di belakangnya.",
    caption: ["presentasi final", "10th indonesianext", "2026"],
    lapis: "depan",
    ukuran: "besar",
    kecepatan: 1.2,
  },
  {
    src: penghargaan,
    alt: "Radja dan tim menerima penghargaan di panggung 10th IndonesiaNEXT Summit.",
    caption: ["runner-up hipster", "10th indonesianext", "2026"],
    lapis: "belakang",
    ukuran: "sedang",
    kecepatan: 0.6,
  },
  {
    src: peksiminas,
    alt: "Radja memegang papan Juara Harapan 2 Desain Poster di depan banner Pekan Seni Mahasiswa Nasional XVIII 2026.",
    caption: ["juara harapan 2", "peksiminas xviii", "2026"],
    lapis: "depan",
    ukuran: "sedang",
    kecepatan: 1.5,
  },
  {
    src: panel1,
    alt: "Radja duduk bersama para pembicara lain dalam diskusi panel di atas panggung.",
    caption: ["pembicara panel", "acara menyusul", "2026"],
    lapis: "belakang",
    ukuran: "kecil",
    kecepatan: 0.8,
  },
  {
    src: kelas,
    alt: "Radja memegang mikrofon dan menjelaskan slide presentasi di depan kelas.",
    caption: ["pembicara", "acara menyusul", "2026"],
    lapis: "depan",
    ukuran: "kecil",
    kecepatan: 1.8,
  },
  {
    src: pitching,
    alt: "Radja pitching di panggung IndonesiaNEXT dengan timer 00:31 di layar.",
    caption: ["pitching", "10th indonesianext", "2026"],
    lapis: "belakang",
    ukuran: "sedang",
    kecepatan: 0.7,
  },
  {
    src: curiosity,
    alt: "Sesi berbagi di ruang kelas dengan slide bertuliskan curiosity.",
    caption: ["pembicara", "acara menyusul", "2026"],
    lapis: "depan",
    ukuran: "sedang",
    kecepatan: 1.3,
  },
  {
    src: panel2,
    alt: "Diskusi panel di auditorium dengan penonton di depan panggung.",
    caption: ["pembicara panel", "acara menyusul", "2026"],
    lapis: "belakang",
    ukuran: "kecil",
    kecepatan: 0.9,
  },
];
