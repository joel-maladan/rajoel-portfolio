// Nav tetap di atas: sembunyi saat scroll turun, muncul saat scroll naik,
// warnanya menyesuaikan section di bawahnya. Elemen nav dipertahankan antar halaman.
import { jedaGulir } from "./motion";

let yTerakhir = 0;
let dijadwalkan = false;

function navEl() {
  return document.querySelector<HTMLElement>("[data-nav]");
}

function perbarui() {
  dijadwalkan = false;
  const nav = navEl();
  if (!nav) return;
  const y = window.scrollY;
  const menuTerbuka = !nav.querySelector<HTMLElement>("[data-menu]")?.hidden;
  nav.dataset.sembunyi = String(!menuTerbuka && y > 160 && y > yTerakhir);
  yTerakhir = y;

  const titik = document.elementsFromPoint(window.innerWidth / 2, nav.offsetHeight / 2);
  const section = titik.find((el) => el instanceof HTMLElement && el.dataset.tema && !nav.contains(el)) as HTMLElement | undefined;
  nav.dataset.warna = section?.dataset.tema === "gelap" ? "gelap" : "terang";
}

function jadwalkan() {
  if (dijadwalkan) return;
  dijadwalkan = true;
  requestAnimationFrame(perbarui);
}

function aturMenu(buka: boolean) {
  const nav = navEl();
  const tombol = nav?.querySelector<HTMLButtonElement>("[data-menu-tombol]");
  const menu = nav?.querySelector<HTMLElement>("[data-menu]");
  if (!tombol || !menu) return;
  menu.hidden = !buka;
  tombol.setAttribute("aria-expanded", String(buka));
  tombol.textContent = buka ? "tutup" : "menu";
  document.body.style.overflow = buka ? "hidden" : "";
  jedaGulir(buka);
}

export function mulaiNav() {
  const nav = navEl();
  if (!nav) return;
  aturMenu(false);
  yTerakhir = window.scrollY;
  nav.dataset.sembunyi = "false";

  if (!nav.dataset.siap) {
    nav.dataset.siap = "1";
    nav.querySelector("[data-menu-tombol]")?.addEventListener("click", () => {
      aturMenu(Boolean(nav.querySelector<HTMLElement>("[data-menu]")?.hidden));
    });
    nav.querySelector("[data-menu]")?.addEventListener("click", (e) => {
      if ((e.target as Element).closest("a")) aturMenu(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape" || nav.querySelector<HTMLElement>("[data-menu]")?.hidden) return;
      aturMenu(false);
      nav.querySelector<HTMLElement>("[data-menu-tombol]")?.focus();
    });
    window.addEventListener("scroll", jadwalkan, { passive: true });
    window.addEventListener("resize", jadwalkan);
  }
  jadwalkan();
}
