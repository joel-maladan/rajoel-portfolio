import { getCollection, type CollectionEntry } from "astro:content";
import { KATEGORI } from "../content.config";

export type Karya = CollectionEntry<"karya">;
export type Kategori = (typeof KATEGORI)[number];

export const LABEL_KATEGORI: Record<Kategori, string> = {
  "ui-ux": "ui/ux",
  branding: "branding",
  poster: "poster",
  "social-media": "social media",
};

// Nama tab kategori. Ini teks informasi, jadi kapital di awal (DESIGN.md 2.2).
export const JUDUL_KATEGORI: Record<Kategori, string> = {
  "ui-ux": "UI/UX",
  branding: "Branding",
  poster: "Poster",
  "social-media": "Social Media",
};

export const LABEL_SUMBER: Record<Karya["data"]["source"], string> = {
  lomba: "lomba",
  project: "project",
  "tugas-kuliah": "tugas kuliah",
};

export const MAKS_UNGGULAN = 3;

/** Semua karya, urut menurut `order`. Build gagal kalau datanya tidak konsisten. */
export async function semuaKarya(): Promise<Karya[]> {
  const daftar = (await getCollection("karya")).sort((a, b) => a.data.order - b.data.order);
  const slug = new Set(daftar.map((k) => k.id));

  const unggulan = daftar.filter((k) => k.data.featured);
  if (unggulan.length > MAKS_UNGGULAN) {
    throw new Error(
      `Karya unggulan maksimal ${MAKS_UNGGULAN}, sekarang ${unggulan.length}: ${unggulan.map((k) => k.id).join(", ")}`,
    );
  }
  for (const k of daftar) {
    if (!slug.has(k.data.next)) {
      throw new Error(`Karya "${k.id}" menunjuk next "${k.data.next}", tapi karya itu tidak ada.`);
    }
  }
  return daftar;
}

export function kelompokPerKategori(daftar: Karya[]) {
  return KATEGORI.map((kategori, i) => ({
    kategori,
    nomor: nomorUrut(i + 1),
    label: LABEL_KATEGORI[kategori],
    karya: daftar.filter((k) => k.data.category === kategori),
  }));
}

/** Nomor dua digit untuk indeks dan hitungan: 1 menjadi "01". */
export function nomorUrut(n: number) {
  return String(n).padStart(2, "0");
}
