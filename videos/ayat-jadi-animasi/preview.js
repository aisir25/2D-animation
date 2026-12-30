// Gambar preview: satu untuk setiap ayat, tambah gambar untuk gerakan kamera. node preview.js <folder-snapshot>
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const a1 = 'Bayangkan awak tulis satu ayat, kemudian ayat itu menjadi satu dunia animasi.', a6 = 'Kepala, badan, tangan dan kaki, semua lengkap.', a8 = 'Dia berkelip, melambai dan melompat.';
const A = [
  [0.9, '0:00.1 – 0:05.2', a1, 'Rapat pada Aiman'], [4.2, '0:00.1 – 0:05.2', a1, 'Zoom out, dunia animasi keluar dari laptop'],
  [7.15, '0:05.6 – 0:08.6', 'Contohnya: seekor kucing naik roket ke bulan.', 'Zoom dan ikut ayat yang ditaip'], [8.95, '0:05.6 – 0:08.6', 'Contohnya: seekor kucing naik roket ke bulan.', 'Zoom out, ayat penuh'],
  [12.1, '0:09.3 – 0:12.3', 'Mula-mula, ayat ini dipecahkan jadi storyboard.', 'Geser ikut kad 1, 2 dan 3'], [13.3, '0:12.3 – 0:14.0', 'Satu kotak, satu babak.', 'Zoom out, seluruh papan'],
  [15.4, '0:14.3 – 0:16.4', 'Lepas tu, watak dilukis.', 'Mula zoom masuk ke kertas'], [17.75, '0:16.5 – 0:20.1', a6, 'Rapat, turun dari kepala ke kaki'], [19.58, '0:16.5 – 0:20.1', a6, 'Zoom out, Kucing dah berwarna'],
  [21.35, '0:20.2 – 0:22.4', 'Kemudian, watak diberi gerakan.', 'Kucing dari kertas masuk ke pentas'], [22.68, '0:22.4 – 0:25.2', a8, 'Rapat masa berkelip'], [23.6, '0:22.4 – 0:25.2', a8, 'Zoom out masa melambai'], [24.45, '0:22.4 – 0:25.2', a8, 'Melompat, gegar kecil bila mendarat'],
  [27.35, '0:25.4 – 0:28.8', 'Tambah latar, suara dan muzik, ceritanya jadi hidup.', 'Naik dari pentas, kemudian zoom out'],
  [30.45, '0:29.0 – 0:30.4', 'Dan inilah hasilnya!', 'Kejar roket'], [33.2, '0:30.4 – 0:33.7', '(muzik sahaja, tiada dialog)', 'Zoom out di bulan'],
  [35.4, '0:33.8 – 0:36.5', 'Semuanya bermula dengan satu ayat.', 'Zoom out dari skrin laptop'], [41.0, '0:36.6 – 0:40.6', 'Kalau nak belajar workflow menghasilkan animasi macam ni, link ada dekat bio.', 'Zoom masuk perlahan, kemudian diam'],
];
module.exports = A; if (require.main !== module) return;
const f = w => `data:font/woff2;base64,${fs.readFileSync(path.join(__dirname, `assets/fonts/nunito-latin-${w}-normal.woff2`)).toString('base64')}`;
(async () => {
  const dir = process.argv[2], out = path.join(__dirname, 'preview'); fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out);
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 2250 } });
  for (const [i, [t, m, d, k]] of A.entries()) {
    const img = fs.readFileSync(path.join(dir, t.toFixed(2).padStart(5, '0') + '.png')).toString('base64');
    await p.setContent(`<style>@font-face{font-family:N;font-weight:900;src:url(${f(900)})}@font-face{font-family:N;font-weight:700;src:url(${f(700)})}body{margin:0;background:#fff;font-family:N;color:#1F2A44}img{display:block;width:1080px;height:1920px}div{padding:30px 56px}b{font-size:42px;font-weight:900}p{font-size:42px;font-weight:700;line-height:1.25;margin:10px 0}i{font-style:normal;font-size:36px;font-weight:700;color:#5B6480}</style><img src="data:image/png;base64,${img}"><div><b>Gambar ${i + 1} · ${m}</b><p>“${d}”</p><i>Kamera (saat ${t}): ${k}</i></div>`);
    await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: path.join(out, `gambar-${String(i + 1).padStart(2, '0')}.png`) });
  }
  await b.close();
})();
