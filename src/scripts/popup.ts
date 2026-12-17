// Popup detail karya ala Behance.
// Klik tautan [data-karya] → isi [data-detail] diambil dari halaman /karya/[slug]/ lalu dipasang di <dialog data-popup>.
// URL ikut berubah ke halaman karya itu, jadi bisa dibagikan. Membuka URL itu langsung menampilkan halaman biasa.
// Tombol back, ×, Esc, dan klik di luar panel menutup popup.
import { aktifkanDetail, jedaGulir } from "./motion";

type StatusPopup = { popupKarya?: string; popupDasar?: string };

let halamanDasar = location.pathname + location.search;
let judulAsli = "";
let hentikanEfek: (() => void) | null = null;
let siap = false;

const dialog = () => document.querySelector<HTMLDialogElement>("[data-popup]");

async function ambilDetail(url: string) {
  const res = await fetch(url);
  if (!res.ok) return null;
  const doc = new DOMParser().parseFromString(await res.text(), "text/html");
  return doc.querySelector<HTMLElement>("[data-detail]");
}

async function buka(url: string, riwayat: "tambah" | "ganti" | "tidak") {
  const d = dialog();
  const isi = d?.querySelector<HTMLElement>("[data-popup-isi]");
  const detail = d && isi ? await ambilDetail(url).catch(() => null) : null;
  if (!d || !isi || !detail) {
    location.href = url;
    return;
  }

  hentikanEfek?.();
  const salinan = document.importNode(detail, true);
  // id judul dibuat unik, karena halaman di belakang popup bisa saja halaman karya juga.
  salinan.querySelector("#judul-detail")?.setAttribute("id", "judul-popup");
  isi.replaceChildren(salinan);

  if (!d.open) {
    judulAsli = document.title;
    d.showModal();
    document.documentElement.classList.add("popup-terbuka");
    jedaGulir(true);
  }
  d.scrollTop = 0;
  d.querySelector<HTMLButtonElement>("[data-popup-tutup]")?.focus();
  document.title = `${salinan.dataset.judul ?? "karya"} | rajoel`;

  const status: StatusPopup = { ...(history.state ?? {}), popupKarya: url, popupDasar: halamanDasar };
  if (riwayat === "tambah") history.pushState(status, "", url);
  else if (riwayat === "ganti") history.replaceState(status, "", url);

  hentikanEfek = aktifkanDetail(salinan, d);
}

function tutupSekarang() {
  const d = dialog();
  hentikanEfek?.();
  hentikanEfek = null;
  if (d?.open) d.close();
  d?.querySelector("[data-popup-isi]")?.replaceChildren();
  document.documentElement.classList.remove("popup-terbuka");
  jedaGulir(false);
  if (judulAsli) document.title = judulAsli;
}

function tutup() {
  // Popup dibuka dengan pushState: kembali satu langkah, lalu popstate yang menutupnya.
  if ((history.state as StatusPopup | null)?.popupKarya) history.back();
  else tutupSekarang();
}

function siapkan() {
  if (siap) return;
  siap = true;

  document.addEventListener(
    "click",
    (e) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>("a[data-karya]");
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (!dialog()) return;
      // Dicegah di fase capture, jadi router Astro tidak ikut pindah halaman.
      e.preventDefault();
      void buka(a.href, dialog()?.open ? "ganti" : "tambah");
    },
    { capture: true },
  );

  // Dipanggil oleh listener popstate inline di <head> Layout.astro, yang terdaftar sebelum router Astro.
  // Mengembalikan true kalau back/forward ini milik popup, supaya router tidak memuat ulang halaman.
  window.__rajoelPopstate = (e: PopStateEvent) => {
    const status = e.state as StatusPopup | null;
    if (status?.popupKarya && status.popupDasar === halamanDasar) {
      void buka(status.popupKarya, "tidak");
      return true;
    }
    if (dialog()?.open) {
      tutupSekarang();
      // Kembali ke halaman dasar popup: tidak ada yang perlu dimuat ulang.
      return location.pathname + location.search === halamanDasar;
    }
    return false;
  };
}

declare global {
  interface Window {
    __rajoelPopstate?: (e: PopStateEvent) => boolean;
    __rajoelPopstateSiap?: boolean;
  }
}

export function mulaiPopup() {
  siapkan();
  halamanDasar = location.pathname + location.search;
  const d = dialog();
  if (!d || d.dataset.siap) return;
  d.dataset.siap = "1";
  d.addEventListener("cancel", (e) => {
    e.preventDefault();
    tutup();
  });
  // Klik di area gelap (di luar panel) menutup popup.
  d.addEventListener("click", (e) => {
    if (e.target === d) tutup();
  });
  d.querySelector("[data-popup-tutup]")?.addEventListener("click", tutup);
}
