# Suara

- Fail: `assets/audio/suara.mp3` (dikuatkan, senyap ditambah), rakaman asal dalam `assets/audio/asal/`
- Suara: Adli Halim (ElevenLabs, voice_id `tU0GyEckane0XuHHCxUb`), model `eleven_v4`, satu versi, 346 kredit
- Flow ElevenLabs: `ApCQ89jV7HdWrBN2z6S1`
- Panjang fail: 42 saat, suara tamat pada 40.6
- 1.5 saat senyap ditambah pada 31.5 supaya ada masa untuk roket mendarat (babak 7b)

Masa mula ayat (saat):

| Babak | Mula | Ayat |
| --- | --- | --- |
| 1 | 0.1 | Bayangkan awak tulis satu ayat, |
| 1 | 2.2 | kemudian ayat itu menjadi satu dunia animasi. |
| 2 | 5.5 | Contohnya: seekor kucing naik roket ke bulan. (kucing 6.9, roket 7.7, bulan 8.4) |
| 3 | 9.3 | Mula-mula, ayat ini dipecahkan jadi storyboard. |
| 3 | 12.3 | Satu kotak, satu babak. |
| 4 | 14.3 | Lepas tu, watak dilukis. |
| 4 | 16.5 | Kepala, badan, tangan dan kaki, semua lengkap. (badan 17.2, tangan 17.8, kaki 18.4) |
| 5 | 20.2 | Kemudian, watak diberi gerakan. |
| 5 | 22.4 | Dia berkelip, melambai dan melompat. (berkelip 22.6, melambai 23.3, melompat 24.2) |
| 6 | 25.2 | Tambah latar, suara dan muzik, ceritanya jadi hidup. (latar 25.6, suara 26.2, muzik 26.7) |
| 7a | 28.9 | Dan inilah hasilnya! |
| 7b | 30.4 | (tiada dialog sampai 33.8) |
| 8 | 33.8 | Semuanya bermula dengan satu ayat. |
| 9 | 36.6 | Kalau nak belajar workflow menghasilkan animasi macam ni, |
| 9 | 39.6 | link ada dekat bio. |

## Muzik dan bunyi

- `assets/audio/muzik.mp3`: muzik ElevenLabs dari video "tangguh kerja" (guna semula). Dinaikkan pada 30.4 hingga 33.8 masa roket mendarat
- `sfx/kertas.mp3`: ElevenLabs. Bunyi lain dalam `sfx/`: Pixabay Content License (lihat `sfx/CREDITS.md`)
- Bunyi enjin roket dijana dengan FFmpeg dalam `mix.js`

## Cara bina semula video

1. `node build.js`
2. `node mix.js`
3. `npx hyperframes render -f 30 -q high -o /tmp/gambar.mp4`
4. `bash gabung.sh /tmp/gambar.mp4`
