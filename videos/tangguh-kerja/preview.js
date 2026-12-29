// Gambar preview: satu untuk setiap ayat. node preview.js <folder-snapshot>
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const A = [
  ['5.35', '0:00 – 0:05.5', 'Pernah tak, kerja yang sepatutnya siap dalam 30 minit, akhirnya kita tangguh sampai tiga hari?'],
  ['9.2', '0:05.9 – 0:09.6', 'Kita tahu ia penting, tapi tangan tetap capai telefon.'],
  ['12', '0:10.2 – 0:12.0', 'Sedar-sedar, hari dah malam.'],
  ['13.1', '0:12.2 – 0:13.3', 'Kerja masih kosong.'],
  ['15.2', '0:14.0 – 0:15.6', 'Ini bukan semata-mata malas.'],
  ['17.95', '0:15.8 – 0:18.2', 'Otak kita memang suka ganjaran segera.'],
  ['20', '0:18.5 – 0:21.1', 'Scroll telefon, seronoknya terus dapat.'],
  ['23.3', '0:21.3 – 0:23.7', 'Siapkan kerja, ganjarannya lambat.'],
  ['25.5', '0:24.0 – 0:27.5', 'Jadi otak pilih yang cepat, walaupun yang lambat lebih penting.'],
  ['29.08', '0:27.8 – 0:31.7', 'Cuba teknik lima minit: janji buat kerja itu lima minit saja.'],
  ['34.3', '0:32.1 – 0:35.0', 'Selalunya, bahagian paling susah ialah nak mula.'],
  ['37', '0:35.1 – 0:37.4', 'Lepas mula, lebih mudah nak sambung.'],
  ['38.2', '0:37.4 – 0:42.5', 'Follow AI Sir kalau suka belajar psikologi dan fakta menarik melalui animasi.'],
];
const f = w => `data:font/woff2;base64,${fs.readFileSync(path.join(__dirname, `assets/fonts/nunito-latin-${w}-normal.woff2`)).toString('base64')}`;
(async () => {
  const dir = process.argv[2], out = path.join(__dirname, 'preview'); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 2220 } });
  for (const [i, [t, m, d]] of A.entries()) {
    const file = fs.readdirSync(dir).find(x => x.endsWith(`-at-${t}s.png`)); if (!file) throw Error('tiada ' + t);
    await p.setContent(`<style>@font-face{font-family:N;font-weight:900;src:url(${f(900)})}@font-face{font-family:N;font-weight:700;src:url(${f(700)})}body{margin:0;background:#fff;font-family:N;color:#1F2A44}img{display:block;width:1080px;height:1920px}div{padding:32px 56px}b{font-size:42px;font-weight:900}p{font-size:42px;font-weight:700;line-height:1.25;margin:12px 0}</style><img src="data:image/png;base64,${fs.readFileSync(path.join(dir, file)).toString('base64')}"><div><b>Ayat ${i + 1} · ${m}</b><p>“${d}”</p></div>`);
    await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: path.join(out, `ayat-${String(i + 1).padStart(2, '0')}.png`) });
  }
  await b.close();
})();
