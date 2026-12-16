// Iframe Figma baru dibuat setelah pengunjung menekan "coba prototype", supaya halaman tetap ringan.

export function mulaiPrototype() {
  for (const el of document.querySelectorAll<HTMLElement>("[data-prototype]")) {
    const tombol = el.querySelector<HTMLButtonElement>("[data-prototype-tombol]");
    const layar = el.querySelector<HTMLElement>("[data-prototype-layar]");
    if (!tombol || !layar) continue;
    tombol.addEventListener(
      "click",
      () => {
        const iframe = document.createElement("iframe");
        iframe.src = el.dataset.embed ?? "";
        iframe.title = el.dataset.judul ?? "Prototype";
        iframe.allowFullscreen = true;
        layar.append(iframe);
        tombol.remove();
      },
      { once: true },
    );
  }
}
