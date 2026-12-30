// Gambar preview: satu untuk setiap ayat, tambah gambar untuk gerakan kamera. node preview.js <folder-snapshot>
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const A = [
  [1.9, '0:00.1 – 0:02.5', 'Bos tanya, siapa pandai buat animasi?', 'Zoom laju ke muka Bos'],
  [3.6, '0:02.6 – 0:04.0', 'Awak angkat tangan.', 'Rapat pada Aiman (klip AI)'],
  [6.3, '0:04.1 – 0:06.8', 'Padahal awak cuma nak tunjuk aircond bocor.', 'Zoom out, baru nampak aircond (klip AI)'],
  [8.8, '0:07.0 – 0:09.1', 'Sekarang satu pejabat tepuk tangan.', 'Zoom out laju, konfeti jatuh'],
  [10.9, '0:09.3 – 0:11.1', 'Dan video tu kena siap esok.', 'Zoom laju ke kalendar'],
  [12.2, '0:11.3 – 0:13.1', 'Awak buka laptop, dan taip:', 'Rapat perlahan ke muka Aiman'],
  [14.85, '0:13.3 – 0:14.8', 'buatkan saya video yang best.', 'Ayat ditaip satu-satu, kamera rapat'],
  [16.6, '0:15.0 – 0:16.8', 'AI bagi awak seekor kucing.', 'Zoom laju ke skrin'],
  [17.85, '0:17.0 – 0:17.8', 'Kaki enam.', 'Zoom out, nombor kira 1 sampai 6 (klip AI)'],
  [18.8, '0:18.0 – 0:19.0', 'Pakai tali leher.', 'Zoom ke muka dan tali leher (klip AI)'],
  [20.0, '0:19.1 – 0:20.2', 'Awak hantar juga.', 'Rapat pada Aiman'],
  [21.2, '0:20.4 – 0:21.3', 'Bos diam.', 'Muzik berhenti, kamera rapat perlahan'],
  [22.9, '0:22.5 – 0:23.2', 'Lama.', 'Jarum jam pusing laju'],
  [25.7, '0:23.8 – 0:26.0', 'Lepas tu, kucing tu bersuara:', 'Zoom out, kucing keluar dari laptop (klip AI)'],
  [28.5, '0:26.2 – 0:29.2', 'masalahnya bukan AI, tapi arahan awak.', 'Zoom laju ke muka Kucing pada “tapi”'],
  [30.9, '0:29.4 – 0:31.0', 'Satu, tulis cerita dulu.', 'Papan putih, kemudian zoom ke buku'],
  [32.95, '0:31.2 – 0:33.0', 'Dua, pecahkan jadi babak.', 'Geser ikut kad, kemudian zoom out'],
  [34.5, '0:33.1 – 0:35.0', 'Tiga, tetapkan rupa watak,', 'Kucing terkejut tengok kaki sendiri'],
  [36.2, '0:35.1 – 0:36.6', 'supaya kaki dia tak bertambah.', 'Kilat putih, kaki jadi empat'],
  [37.6, '0:36.8 – 0:38.4', 'Baru suruh AI gerakkan.', 'Kamera kejar Kucing melompat'],
  [39.2, '0:38.5 – 0:40.0', 'Esoknya, video siap.', 'Zoom masuk ke skrin laptop'],
  [41.0, '0:40.2 – 0:41.1', 'Bos menangis.', 'Zoom masuk ke muka Bos (klip AI)'],
  [42.8, '0:41.3 – 0:43.1', 'Awak terus jadi Pengarah Animasi.', 'Zoom out, konfeti, nama muncul'],
  [43.8, '0:43.3 – 0:44.1', 'Aircond?', 'Muzik berhenti, rapat pada aircond'],
  [45.4, '0:44.7 – 0:45.9', 'Masih bocor.', 'Turun ke Aiman yang basah'],
  [48.8, '0:46.2 – 0:49.0', 'Kalau nak belajar workflow penuh, tekan link dekat bio.', 'Zoom ke papan'],
  [50.4, '0:49.1 – 0:50.8', 'Sebelum bos awak pula yang tanya.', 'Rapat pada Bos yang mengintai'],
  [51.7, '0:50.9 – 0:52.0', '(penutup, tiada dialog)', 'Balik ke papan “Link di bio”'],
];
module.exports = A; if (require.main !== module) return;
const f = w => `data:font/woff2;base64,${fs.readFileSync(path.join(__dirname, `assets/fonts/nunito-latin-${w}-normal.woff2`)).toString('base64')}`;
(async () => {
  const dir = process.argv[2], out = path.join(__dirname, 'preview'); fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out);
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 2250 } });
  for (const [i, [t, m, d, k]] of A.entries()) {
    const img = fs.readFileSync(path.join(dir, t.toFixed(2).padStart(5, '0') + '.png')).toString('base64');
    await p.setContent(`<style>@font-face{font-family:N;font-weight:900;src:url(${f(900)})}@font-face{font-family:N;font-weight:700;src:url(${f(700)})}body{margin:0;background:#fff;font-family:N;color:#1F2A44}img{display:block;width:1080px;height:1920px}div{padding:30px 56px}b{font-size:42px;font-weight:900}p{font-size:42px;font-weight:700;line-height:1.25;margin:10px 0}i{font-style:normal;font-size:36px;font-weight:700;color:#5B6480}</style><img src="data:image/png;base64,${img}"><div><b>Gambar ${i + 1} · ${m}</b><p>“${d}”</p><i>Kamera (saat ${t}): ${k}</i></div>`);
    await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: path.join(out, `gambar-${String(i + 1).padStart(2, '0')}.jpg`), type: 'jpeg', quality: 90 });
  }
  await b.close();
})();
