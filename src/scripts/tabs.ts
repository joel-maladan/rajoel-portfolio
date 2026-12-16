// Tab kategori: accordion, satu tab terbuka dalam satu waktu.
// Mode "lengkap" membaca dan menulis hash URL (#ui-ux dan seterusnya).

export const EVENT_TAB_TERBUKA = "tab-terbuka";

function atur(tab: HTMLElement, buka: boolean) {
  const tombol = tab.querySelector<HTMLButtonElement>(".tab__tombol");
  const panel = tab.querySelector<HTMLElement>(".tab__panel");
  tab.dataset.terbuka = String(buka);
  tombol?.setAttribute("aria-expanded", String(buka));
  if (panel) panel.inert = !buka;
  if (buka) tab.dispatchEvent(new CustomEvent(EVENT_TAB_TERBUKA, { bubbles: true }));
}

function bukaSatu(tabs: HTMLElement[], target: HTMLElement | null) {
  for (const t of tabs) atur(t, t === target);
}

function tabDariHash(tabs: HTMLElement[]) {
  const hash = decodeURIComponent(location.hash.slice(1));
  return tabs.find((t) => t.dataset.tab === hash) ?? null;
}

let hashSiap = false;

export function mulaiTabs() {
  const wadah = [...document.querySelectorAll<HTMLElement>("[data-tabs]")];
  for (const w of wadah) {
    const tabs = [...w.querySelectorAll<HTMLElement>("[data-tab]")];
    const lengkap = w.dataset.mode === "lengkap";
    bukaSatu(tabs, lengkap ? (tabDariHash(tabs) ?? tabs[0] ?? null) : null);
    // Status awal dipasang tanpa transisi, supaya tinggi halaman langsung final.
    requestAnimationFrame(() => (w.dataset.siap = "1"));

    for (const tab of tabs) {
      tab.querySelector(".tab__tombol")?.addEventListener("click", () => {
        const sudahTerbuka = tab.dataset.terbuka === "true";
        bukaSatu(tabs, sudahTerbuka ? null : tab);
        if (lengkap && !sudahTerbuka) history.replaceState(history.state, "", `#${tab.dataset.tab}`);
      });
    }
  }

  if (!hashSiap) {
    hashSiap = true;
    window.addEventListener("hashchange", () => {
      for (const w of document.querySelectorAll<HTMLElement>('[data-tabs][data-mode="lengkap"]')) {
        const tabs = [...w.querySelectorAll<HTMLElement>("[data-tab]")];
        const target = tabDariHash(tabs);
        if (target) bukaSatu(tabs, target);
      }
    });
  }
}
