import type { ImageMetadata } from "astro";
import ardata from "../assets/logo/ardata.webp";
import dncc from "../assets/logo/dncc.png";
import nasareka from "../assets/logo/nasareka.webp";
import udinus from "../assets/logo/udinus.webp";
import indonesiaNext from "../assets/logo/indonesianext.webp";

/** `kotak`: logo persegi di kiri teks. `lebar`: logo memanjang di atas judul. */
export type Logo = { src: ImageMetadata; bentuk: "kotak" | "lebar" };
export type Baris = { judul: string; peran: string; waktu: string; peringkat?: string; logo?: Logo };

// Judul berisi informasi, jadi ditulis dengan kapital di awal (lihat DESIGN.md 2.2).
export const pengalaman: Baris[] = [
  {
    judul: "PT Ardata Digital Asia",
    peran: "Graphic designer dan video editor",
    waktu: "april 2023 sampai juni 2024",
    logo: { src: ardata, bentuk: "kotak" },
  },
  { judul: "DNCC Semarang", peran: "Koordinator divisi multimedia", waktu: "juni 2024", logo: { src: dncc, bentuk: "kotak" } },
  { judul: "Nasareka", peran: "Graphic designer", waktu: "juni 2025", logo: { src: nasareka, bentuk: "kotak" } },
];

export const pencapaian: Baris[] = [
  { judul: "Peksimida Jawa Tengah", peran: "Desain poster", waktu: "2026", peringkat: "juara 1" },
  { judul: "Peksiminas", peran: "Desain poster", waktu: "2026", peringkat: "harapan 2" },
  {
    judul: "10th IndonesiaNEXT",
    peran: "Kategori hipster",
    waktu: "2026",
    peringkat: "runner-up",
    logo: { src: indonesiaNext, bentuk: "lebar" },
  },
];

export const pendidikan: Baris[] = [
  {
    judul: "Universitas Dian Nuswantoro",
    peran: "Desain Komunikasi Visual",
    waktu: "juni 2024 sampai sekarang",
    logo: { src: udinus, bentuk: "kotak" },
  },
];
