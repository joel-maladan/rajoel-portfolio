export type Baris = { judul: string; peran: string; waktu: string; peringkat?: string };

// Judul berisi informasi, jadi ditulis dengan kapital di awal (lihat DESIGN.md 2.2).
export const pengalaman: Baris[] = [
  { judul: "PT Ardata Digital Asia", peran: "Graphic designer dan video editor", waktu: "april 2023 sampai juni 2024" },
  { judul: "DNCC Semarang", peran: "Koordinator divisi multimedia", waktu: "juni 2024" },
  { judul: "Nasareka", peran: "Graphic designer", waktu: "juni 2025" },
];

export const pencapaian: Baris[] = [
  { judul: "Peksimida Jawa Tengah", peran: "Desain poster", waktu: "2026", peringkat: "juara 1" },
  { judul: "Peksiminas", peran: "Desain poster", waktu: "2026", peringkat: "harapan 2" },
  { judul: "10th IndonesiaNEXT", peran: "Kategori hipster", waktu: "2026", peringkat: "runner-up" },
];

export const pendidikan: Baris[] = [
  { judul: "Universitas Dian Nuswantoro", peran: "Desain Komunikasi Visual", waktu: "juni 2024 sampai sekarang" },
];
