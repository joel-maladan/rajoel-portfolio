import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

export const KATEGORI = ["ui-ux", "branding", "poster", "social-media"] as const;

const karya = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/karya" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z.enum(KATEGORI),
      featured: z.boolean().default(false),
      order: z.number().int(),
      source: z.enum(["lomba", "project", "tugas-kuliah"]),
      role: z.string(),
      duration: z.string(),
      year: z.number().int(),
      award: z.string().optional(),
      summary: z.string(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      coverLatar: z.enum(["orange", "paper", "gelap"]).default("paper"),
      gallery: z
        .array(z.object({ src: image(), alt: z.string(), lebar: z.boolean().default(false) }))
        .default([]),
      proses: z.array(z.string()).max(3).default([]),
      // Foto proses pembuatan (sketsa, sesi kerja, presentasi). Tampil di blok "archive". Tanpa caption.
      prosesFoto: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      improvement: z.string().optional(),
      catatanAi: z.string().optional(),
      prototype: z.url().optional(),
      next: z.string(),
      asetMenyusul: z.boolean().default(false),
    }),
});

export const collections = { karya };
