// Semua animasi situs didaftarkan di sini. Satu gerbang: prefers-reduced-motion.
// Kalau pengunjung memilih reduced motion, tidak ada Lenis, parallax, melar, sapuan, intro, atau tirai.

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import Lenis from "lenis";
import { mulaiHero } from "./hero";
import "lenis/dist/lenis.css";
import { EVENT_TAB_TERBUKA } from "./tabs";

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);
CustomEase.create("tinta", "0.7,0,0.2,1");

const KUNCI_INTRO = "rajoel-intro";
let lenis: Lenis | null = null;
let routerSiap = false;
let ctx: gsap.Context | null = null;
let mm: gsap.MatchMedia | null = null;
let hentikanDetailHalaman: (() => void) | null = null;
const splits: SplitText[] = [];

const kurangGerak = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function rafLenis(waktu: number) {
  lenis?.raf(waktu * 1000);
}

function bersihkan() {
  ctx?.revert();
  ctx = null;
  mm?.revert();
  mm = null;
  hentikanDetailHalaman?.();
  hentikanDetailHalaman = null;
  for (const s of splits.splice(0)) s.revert();
}

/** Sapuan blok oranye lalu gambar terbuka. */
function sapuan(el: Element, pemicu?: ScrollTrigger.Vars) {
  const img = el.querySelector("img");
  const blok = el.querySelector(".sapuan");
  if (!img || !blok) {
    if (img) gsap.set(img, { visibility: "visible" });
    return;
  }
  gsap
    .timeline({ scrollTrigger: pemicu })
    .fromTo(blok, { scaleX: 0, transformOrigin: "left center" }, { scaleX: 1, duration: 0.45, ease: "tinta" })
    .set(img, { visibility: "visible" })
    .to(blok, { scaleX: 0, transformOrigin: "right center", duration: 0.5, ease: "tinta" });
}

function munculStiker(el: Element, pemicu?: ScrollTrigger.Vars) {
  gsap.fromTo(
    el,
    { opacity: 0, rotate: -2 },
    { opacity: 1, rotate: 0, duration: 0.4, ease: "tinta", scrollTrigger: pemicu },
  );
}

function revealBaris() {
  for (const el of document.querySelectorAll<HTMLElement>('[data-reveal="baris"]')) {
    const split = SplitText.create(el, {
      type: "lines",
      mask: "lines",
      autoSplit: true,
      onSplit(self) {
        return gsap.from(self.lines, {
          yPercent: 110,
          duration: 0.8,
          stagger: 0.08,
          ease: "tinta",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      },
    });
    splits.push(split);
  }
}

function revealGambarDanStiker() {
  for (const el of document.querySelectorAll('[data-reveal="gambar"]')) {
    if (el.closest("[data-tabs]")) continue;
    sapuan(el, { trigger: el, start: "top 85%", once: true });
  }
  for (const el of document.querySelectorAll('[data-reveal="stiker"]')) {
    if (el.closest("[data-tabs]")) continue;
    munculStiker(el, { trigger: el, start: "top 92%", once: true });
  }
}

/** Isi tab baru dianimasikan saat tab dibuka, karena saat tertutup tingginya nol. */
function animasiTab(e: Event) {
  animasiIsiTab(e.target as HTMLElement);
}

function animasiIsiTab(tab: HTMLElement) {
  if (kurangGerak()) return;
  for (const el of tab.querySelectorAll('[data-reveal="gambar"]')) {
    if ((el as HTMLElement).dataset.sudah) continue;
    (el as HTMLElement).dataset.sudah = "1";
    sapuan(el);
  }
  for (const el of tab.querySelectorAll<HTMLElement>('[data-reveal="stiker"]')) {
    if (el.dataset.sudah) continue;
    el.dataset.sudah = "1";
    munculStiker(el);
  }
  window.setTimeout(() => ScrollTrigger.refresh(), 550);
}

function melarDanParallax() {
  mm = gsap.matchMedia();
  mm.add("(min-width: 768px)", () => {
    const section = document.querySelector(".picture");
    if (!section) return;
    const pemicu = { trigger: section, start: "top bottom", end: "bottom top", scrub: true };
    const kata = section.querySelector("[data-melar]");
    if (kata) gsap.fromTo(kata, { fontStretch: "70%" }, { fontStretch: "122%", ease: "none", scrollTrigger: pemicu });
    for (const foto of section.querySelectorAll<HTMLElement>(".foto")) {
      const k = Number(foto.dataset.kecepatan ?? 1);
      gsap.fromTo(foto, { x: `${k * 10}vw` }, { x: `${-k * 10}vw`, ease: "none", scrollTrigger: pemicu });
    }
  });
  mm.add("(max-width: 767px)", () => {
    const kata = document.querySelector(".picture [data-melar]");
    if (!kata) return;
    gsap.fromTo(
      kata,
      { fontStretch: "62%" },
      { fontStretch: "100%", ease: "none", scrollTrigger: { trigger: kata, start: "top bottom", end: "bottom 40%", scrub: true } },
    );
  });
}

/**
 * Blok "archive" di detail karya: kata melebar dan foto proses bergeser saat digulir, seperti section picture.
 * `scroller` diisi dialog popup; tanpa itu yang dipakai halaman. Mengembalikan fungsi pembersih.
 */
export function aktifkanDetail(akar: HTMLElement, scroller?: Element): () => void {
  const blok = akar.querySelector<HTMLElement>("[data-arsip-proses]");
  if (!blok || kurangGerak()) return () => {};
  const m = gsap.matchMedia();
  m.add("(min-width: 768px)", () => {
    const pemicu: ScrollTrigger.Vars = { trigger: blok, start: "top bottom", end: "bottom top", scrub: true };
    if (scroller) pemicu.scroller = scroller;
    const kata = blok.querySelector("[data-arsip-kata]");
    if (kata) gsap.fromTo(kata, { fontStretch: "70%" }, { fontStretch: "122%", ease: "none", scrollTrigger: pemicu });
    for (const foto of blok.querySelectorAll<HTMLElement>(".arsip-proses__item")) {
      const k = Number(foto.dataset.kecepatan ?? 1);
      gsap.fromTo(foto, { xPercent: k * 25 }, { xPercent: -k * 25, ease: "none", scrollTrigger: pemicu });
    }
  });
  ScrollTrigger.refresh();
  return () => m.revert();
}

function intro() {
  const el = document.querySelector<HTMLElement>("[data-intro]");
  const akar = document.documentElement;
  if (!el || sessionStorage.getItem(KUNCI_INTRO)) {
    akar.classList.remove("intro-awal");
    return;
  }
  sessionStorage.setItem(KUNCI_INTRO, "1");
  el.hidden = false;
  akar.classList.remove("intro-awal");
  const kata = el.querySelector(".intro__kata");
  gsap
    .timeline({ onComplete: () => void (el.hidden = true) })
    .fromTo(kata, { fontStretch: "62%" }, { fontStretch: "100%", duration: 0.55, ease: "tinta" })
    .to(el, { yPercent: -100, duration: 0.4, ease: "tinta" }, "+=0.05")
    .set(el, { yPercent: 0 });
}

function tirai() {
  return document.querySelector<HTMLElement>("[data-tirai]");
}

function tutupTirai(judul: string) {
  const el = tirai();
  if (!el) return Promise.resolve();
  const teks = el.querySelector("[data-tirai-judul]");
  if (teks) teks.textContent = judul;
  return new Promise<void>((selesai) => {
    gsap.fromTo(
      el,
      { yPercent: 100, visibility: "visible" },
      { yPercent: 0, duration: 0.45, ease: "tinta", onComplete: selesai },
    );
  });
}

function bukaTirai() {
  const el = tirai();
  if (!el || getComputedStyle(el).visibility === "hidden") return;
  gsap.to(el, {
    yPercent: 100,
    duration: 0.5,
    delay: 0.05,
    ease: "tinta",
    onComplete: () => void gsap.set(el, { yPercent: 100, visibility: "hidden" }),
  });
}

function siapkanRouter() {
  if (routerSiap) return;
  routerSiap = true;

  document.addEventListener("astro:before-preparation", (e) => {
    if (kurangGerak()) return;
    const sumber = (e.sourceElement as HTMLElement | undefined)?.closest<HTMLElement>("a");
    const judul = sumber?.dataset.judulTujuan ?? sumber?.textContent?.trim() ?? "rajoel";
    const muatAsli = e.loader;
    e.loader = async () => {
      await Promise.all([tutupTirai(judul.toLowerCase()), muatAsli()]);
    };
  });
  document.addEventListener("astro:before-swap", bersihkan);
  // Link hash ke halaman yang sama, misalnya /#kontak saat sudah di beranda.
  // Ditangani di sini karena Lenis menahan lompatan bawaan browser.
  document.addEventListener(
    "click",
    (e) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>("a[href*='#']");
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;
      e.preventDefault();
      history.pushState(history.state, "", url.hash);
      if (lenis) lenis.scrollTo(target, { offset: 0 });
      else target.scrollIntoView();
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    },
    { capture: true },
  );
  document.addEventListener(EVENT_TAB_TERBUKA, animasiTab);
}

export function mulaiMotion() {
  const html = document.documentElement;
  html.dataset.motionSiap = "1";
  bersihkan();
  siapkanRouter();

  if (kurangGerak()) {
    html.classList.remove("gerak");
    if (lenis) {
      gsap.ticker.remove(rafLenis);
      lenis.destroy();
      lenis = null;
    }
    return;
  }

  html.classList.add("gerak");
  if (!lenis) {
    lenis = new Lenis({ lerp: 0.12, anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(rafLenis);
    gsap.ticker.lagSmoothing(0);
  } else {
    lenis.resize();
  }

  ctx = gsap.context(() => {
    intro();
    revealBaris();
    revealGambarDanStiker();
    mulaiHero();
  });
  melarDanParallax();
  const detail = document.querySelector<HTMLElement>("main [data-detail]");
  if (detail) hentikanDetailHalaman = aktifkanDetail(detail);
  bukaTirai();
  // Tab yang sudah terbuka sebelum motion siap (misalnya /karya/#poster dibuka langsung).
  for (const tab of document.querySelectorAll<HTMLElement>('[data-tabs] [data-terbuka="true"]')) animasiIsiTab(tab);
  ScrollTrigger.refresh();
}

/** Menu HP terbuka: halaman di belakangnya berhenti bergulir. */
export function jedaGulir(jeda: boolean) {
  if (jeda) lenis?.stop();
  else lenis?.start();
}
