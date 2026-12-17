// Gerak hero: tanda tangan pixel dilukis berulang bersama 'portfo' yang meluncur, tanda gulir memudar,
// dan huruf wordmark melar saat dilewati kursor. Dipanggil dari mulaiMotion di dalam gsap.context,
// jadi semua tween dan ScrollTrigger di sini ikut dibersihkan saat pindah halaman.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const LUKIS = 2; // detik, seluruh goresan
const DIAM = 3;
const HAPUS = 1.6;
const GESER = 1.2;

function loopTandaTangan(hero: HTMLElement) {
  const piksel = hero.querySelectorAll("[data-hero-ttd] rect");
  const hantu = hero.querySelector("[data-hero-hantu]");
  if (!piksel.length || !hantu) return;

  gsap.set(piksel, { opacity: 0 });
  const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.4, delay: 0.2 });
  // Satu siklus: portfo masuk dari kanan saat goresan mulai, diam, lalu keluar ke kiri saat goresan dihapus.
  tl.fromTo(hantu, { x: "100vw" }, { x: 0, duration: GESER, ease: "tinta" }, 0)
    .to(piksel, { opacity: 1, duration: 0.001, stagger: LUKIS / piksel.length, ease: "none" }, 0)
    .addLabel("hapus", `+=${DIAM}`)
    .to(piksel, { opacity: 0, duration: 0.001, stagger: HAPUS / piksel.length, ease: "none" }, "hapus")
    .to(hantu, { x: "-110vw", duration: GESER, ease: "tinta" }, "hapus");

  // Hemat tenaga: loop hanya jalan saat hero terlihat.
  ScrollTrigger.create({
    trigger: hero,
    start: "top bottom",
    end: "bottom top",
    onToggle: (s) => (s.isActive ? tl.resume() : tl.pause()),
  });
}

function pudarkanGulir(hero: HTMLElement) {
  const gulir = hero.querySelector("[data-hero-gulir]");
  if (!gulir) return;
  gsap.to(gulir, {
    autoAlpha: 0,
    ease: "none",
    scrollTrigger: { trigger: hero, start: "top top", end: "+=160", scrub: true },
  });
}

/**
 * Huruf yang dilewati kursor melebar (scaleX), tetangganya sedikit; huruf lain bergeser supaya tidak bertumpuk.
 * Salinan wordmark di depan foto ikut digerakkan sama persis.
 */
function hurufMelar(hero: HTMLElement) {
  if (!matchMedia("(hover: hover)").matches) return;
  const wordmark = hero.querySelector<HTMLElement>("[data-hero-wordmark]");
  if (!wordmark) return;
  const salinan = [...hero.querySelectorAll<HTMLElement>(".hero__wordmark")].map((w) => [
    ...w.querySelectorAll<HTMLElement>(".huruf"),
  ]);
  const utama = [...wordmark.querySelectorAll<HTMLElement>(".huruf")];
  const kotak = [...hero.querySelectorAll<HTMLElement>(".hero__wordmark")];
  const gaya = getComputedStyle(wordmark);
  const padKiri = parseFloat(gaya.paddingLeft);
  const padKanan = parseFloat(gaya.paddingRight);

  const atur = (aktif: number | null) => {
    const skala = utama.map((_, i) => (aktif === null ? 1 : i === aktif ? 1.35 : Math.abs(i - aktif) === 1 ? 1.12 : 1));
    const lebih = utama.map((h, i) => h.offsetWidth * (skala[i] - 1));
    // Kotak paper ikut melebar ke dua sisi sebesar setengah tambahan lebar, jadi huruf tidak keluar kotak.
    const sisi = lebih.reduce((a, b) => a + b, 0) / 2;
    gsap.to(kotak, {
      marginLeft: -sisi,
      paddingLeft: padKiri + sisi,
      paddingRight: padKanan + sisi,
      duration: 0.4,
      ease: "tinta",
      overwrite: true,
    });
    for (const daftar of salinan) {
      daftar.forEach((h, j) => {
        let x = 0;
        lebih.forEach((l, k) => {
          if (k < j) x += l / 2;
          if (k > j) x -= l / 2;
        });
        gsap.to(h, { x, scaleX: skala[j], duration: 0.4, ease: "tinta", overwrite: true });
      });
    }
  };
  utama.forEach((h, i) => h.addEventListener("pointerenter", () => atur(i)));
  wordmark.addEventListener("pointerleave", () => atur(null));
}

export function mulaiHero() {
  const hero = document.querySelector<HTMLElement>(".hero");
  if (!hero) return;
  loopTandaTangan(hero);
  pudarkanGulir(hero);
  hurufMelar(hero);
}
