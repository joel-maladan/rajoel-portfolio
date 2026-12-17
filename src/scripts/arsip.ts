// Filter archive di /karya. Hash URL (#poster dan seterusnya) memilih filter, supaya tautan "lihat semua" dari Home tetap jalan.

function terapkan(wadah: HTMLElement, kunci: string) {
  const tombol = [...wadah.querySelectorAll<HTMLButtonElement>("[data-filter]")];
  const pilihan = tombol.some((t) => t.dataset.filter === kunci) ? kunci : "semua";
  for (const t of tombol) t.setAttribute("aria-pressed", String(t.dataset.filter === pilihan));
  let tampil = 0;
  for (const li of wadah.querySelectorAll<HTMLElement>("[data-kategori]")) {
    const cocok = pilihan === "semua" || li.dataset.kategori === pilihan;
    li.hidden = !cocok;
    if (cocok) tampil++;
  }
  const kosong = wadah.querySelector<HTMLElement>("[data-arsip-kosong]");
  if (kosong) kosong.hidden = tampil > 0;
}

const kunciHash = () => decodeURIComponent(location.hash.slice(1)) || "semua";

let hashSiap = false;

export function mulaiArsip() {
  for (const wadah of document.querySelectorAll<HTMLElement>("[data-arsip]")) {
    terapkan(wadah, kunciHash());
    for (const t of wadah.querySelectorAll<HTMLButtonElement>("[data-filter]")) {
      t.addEventListener("click", () => {
        const kunci = t.dataset.filter ?? "semua";
        terapkan(wadah, kunci);
        const url = kunci === "semua" ? location.pathname : `#${kunci}`;
        history.replaceState(history.state, "", url);
      });
    }
  }
  if (!hashSiap) {
    hashSiap = true;
    window.addEventListener("hashchange", () => {
      for (const wadah of document.querySelectorAll<HTMLElement>("[data-arsip]")) terapkan(wadah, kunciHash());
    });
  }
}
