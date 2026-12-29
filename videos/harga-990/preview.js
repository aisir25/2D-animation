// Gambar preview: satu untuk setiap ayat. node preview.js <folder-snapshot>
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const A = [
  ['1.2', '0:00 – 0:01.6', 'Beza cuma 10 sen.'],
  ['5.7', '0:01.9 – 0:06.4', 'Tapi kenapa otak kita rasa harga RM9.90 jauh lebih murah?'],
  ['7.4', '0:06.8 – 0:07.8', 'Dua barang sama.'],
  ['10.2', '0:08.0 – 0:10.6', 'Tapi tangan terus capai yang RM9.90.'],
  ['13.95', '0:11.0 – 0:14.4', 'Sebabnya, kita baca harga dari kiri ke kanan.'],
  ['15.8', '0:14.6 – 0:16.6', 'Nombor pertama kita nampak, sembilan.'],
  ['18.3', '0:17.0 – 0:19.7', 'Otak pun cepat-cepat simpan: sembilan ringgit lebih.'],
  ['20.4', '0:19.8 – 0:20.9', 'Bukan hampir sepuluh.'],
  ['24.55', '0:21.2 – 0:25.1', 'Ini dipanggil left-digit effect, atau kesan digit kiri.'],
  ['29.5', '0:25.4 – 0:30.0', 'Sebab tu ia rasa jauh lebih murah, walaupun bezanya cuma satu syiling 10 sen.'],
  ['32.1', '0:30.2 – 0:32.5', 'Lain kali, bundarkan harga dulu.'],
  ['33.2', '0:32.6 – 0:34.0', 'RM9.90?'],
  ['35.2', '0:34.1 – 0:35.5', 'Anggap saja RM10.'],
  ['36.5', '0:35.6 – 0:38.0', 'Nampak murah, tak semestinya berbaloi.'],
  ['42.2', '0:38.2 – 0:42.3', 'Pada kau, harga hujung .90 ni bijak atau tipu mata?'],
  ['44.2', '0:42.4 – 0:44.2', 'Aku nak baca pendapat kau kat komen.'],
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
