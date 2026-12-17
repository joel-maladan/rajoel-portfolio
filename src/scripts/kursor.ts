// Highlight kursor: kotak kuning yang mengikuti kursor dengan halus seperti stabilo (mix-blend multiply,
// jadi teks di bawahnya tetap terbaca). Di atas kartu karya ia melebar jadi label "buka".
import { gsap } from "gsap";

let ikutX: ((n: number) => void) | null = null;
let ikutY: ((n: number) => void) | null = null;
let siap = false;

function elemen() {
  return document.querySelector<HTMLElement>("[data-kursor]");
}

function siapkanPengikut() {
  const el = elemen();
  if (!el) return;
  // Titik tengah kotak berada tepat di ujung kursor.
  gsap.set(el, { xPercent: -50, yPercent: -50 });
  ikutX = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
  ikutY = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });
}

function modeUntuk(target: EventTarget | null) {
  if (!(target instanceof Element)) return "";
  if (target.closest("[data-karya]")) return "buka";
  if (target.closest("a, button, [role='button'], summary, label, select")) return "tautan";
  return "";
}

export function mulaiKursor() {
  const html = document.documentElement;
  const bisa = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const kurangGerak = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!bisa || kurangGerak) return;
  // Router Astro mengganti atribut <html> tiap pindah halaman, jadi kelasnya dipasang ulang di setiap page-load.
  html.classList.add("kursor-aktif");
  if (siap) return;
  siap = true;
  siapkanPengikut();

  document.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse") return;
      const el = elemen();
      if (!el) return;
      if (el.dataset.sembunyi !== "false") {
        // Muncul pertama kali (atau kembali ke jendela): langsung di posisi kursor, tanpa meluncur dari jauh.
        gsap.set(el, { x: e.clientX, y: e.clientY });
        el.dataset.sembunyi = "false";
      }
      ikutX?.(e.clientX);
      ikutY?.(e.clientY);
    },
    { passive: true },
  );
  document.addEventListener("pointerover", (e) => {
    const el = elemen();
    if (el) el.dataset.mode = modeUntuk(e.target);
  });
  document.addEventListener("pointerdown", () => {
    const el = elemen();
    if (el) el.dataset.tekan = "true";
  });
  document.addEventListener("pointerup", () => {
    const el = elemen();
    if (el) el.dataset.tekan = "false";
  });
  // Keluar jendela: sembunyikan sampai kursor kembali.
  html.addEventListener("pointerleave", () => {
    const el = elemen();
    if (el) el.dataset.sembunyi = "true";
  });
  // Halaman baru: mode lama tidak berlaku lagi.
  document.addEventListener("astro:after-swap", () => {
    const el = elemen();
    if (el) el.dataset.mode = "";
  });
}
