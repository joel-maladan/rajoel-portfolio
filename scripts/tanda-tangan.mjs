// Ubah "tanda tangan.aseprite" (satu frame) jadi daftar pixel berurutan untuk animasi lukis di hero.
// Jalankan ulang setelah mengedit file aseprite-nya:  node scripts/tanda-tangan.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { inflateSync } from "node:zlib";

const b = readFileSync("tanda tangan.aseprite");
const piksel = [];
let o = 128; // header file 128 byte
const jumlahFrame = b.readUInt16LE(6);
for (let f = 0; f < jumlahFrame; f++) {
  const ukuranFrame = b.readUInt32LE(o);
  const jumlahChunk = b.readUInt16LE(o + 6) || b.readUInt32LE(o + 12);
  let c = o + 16;
  for (let k = 0; k < jumlahChunk; k++) {
    const ukuran = b.readUInt32LE(c);
    // 0x2005 = cel; tipe cel 2 = gambar terkompresi zlib (RGBA).
    if (b.readUInt16LE(c + 4) === 0x2005 && b.readUInt16LE(c + 13) === 2) {
      const x = b.readInt16LE(c + 8), y = b.readInt16LE(c + 10);
      const w = b.readUInt16LE(c + 22), h = b.readUInt16LE(c + 24);
      const data = inflateSync(b.subarray(c + 26, c + ukuran));
      for (let j = 0; j < h; j++)
        for (let i = 0; i < w; i++) if (data[(j * w + i) * 4 + 3] > 0) piksel.push([x + i, y + j]);
    }
    c += ukuran;
  }
  o += ukuranFrame;
  break; // hanya frame pertama
}

const minX = Math.min(...piksel.map((p) => p[0])), minY = Math.min(...piksel.map((p) => p[1]));
const lebar = Math.max(...piksel.map((p) => p[0])) - minX + 1, tinggi = Math.max(...piksel.map((p) => p[1])) - minY + 1;
const sisa = piksel.map(([x, y]) => [x - minX, y - minY]);

// Urutan lukis: mulai dari pixel paling kiri (ujung ekor goresan), lalu selalu lanjut ke tetangga terdekat,
// seri dimenangkan yang lebih kiri. Hasilnya mengikuti goresan seperti pensil, dari kiri ke kanan.
sisa.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
const urut = [sisa.shift()];
while (sisa.length) {
  const [x, y] = urut[urut.length - 1];
  let terbaik = 0, jarak = Infinity;
  sisa.forEach(([a, b], i) => {
    const d = Math.max(Math.abs(a - x), Math.abs(b - y)) * 100 + Math.hypot(a - x, b - y) + a * 0.01;
    if (d < jarak) [jarak, terbaik] = [d, i];
  });
  urut.push(sisa.splice(terbaik, 1)[0]);
}

// Pixel yang tertinggal sendirian di akhir urutan (lompatan jauh) disisipkan setelah tetangga terdekatnya,
// supaya tidak muncul tiba-tiba setelah goresan selesai.
const jarakCheb = (a, b) => Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1]));
for (let i = urut.length - 1; i > 0; i--) {
  const sendiri = jarakCheb(urut[i], urut[i - 1]) > 3 && (i === urut.length - 1 || jarakCheb(urut[i], urut[i + 1]) > 3);
  if (!sendiri) continue;
  const [p] = urut.splice(i, 1);
  let dekat = 0;
  urut.forEach((q, j) => {
    if (jarakCheb(p, q) < jarakCheb(p, urut[dekat])) dekat = j;
  });
  urut.splice(dekat + 1, 0, p);
}

writeFileSync(
  "src/data/tanda-tangan.ts",
  `// Dibuat oleh scripts/tanda-tangan.mjs dari "tanda tangan.aseprite". Jangan diedit manual.\n` +
    `export const LEBAR = ${lebar};\nexport const TINGGI = ${tinggi};\n` +
    `/** Pixel [x, y] dalam urutan lukis. */\nexport const PIKSEL: [number, number][] = ${JSON.stringify(urut)};\n`,
);
console.log(`${urut.length} pixel, ${lebar}x${tinggi}`);
