# Suara

- Fail: `assets/audio/suara.mp3` (dikuatkan), rakaman asal dalam `assets/audio/asal/`
- Suara: Adli Halim (ElevenLabs, voice_id `tU0GyEckane0XuHHCxUb`), model `eleven_v4`, satu versi
- Flow ElevenLabs: `LiHblw4jsKqiIIwExHjD`
- Panjang fail: 44.8 saat, suara tamat pada 44.0

Masa mula ayat (saat):

| Babak | Mula | Ayat |
| --- | --- | --- |
| 1 | 0.0 | Beza cuma 10 sen. |
| 1 | 1.8 | Tapi kenapa otak kita rasa harga RM9.90 jauh lebih murah? |
| 2 | 6.7 | Dua barang sama. |
| 2 | 8.0 | Tapi tangan terus capai yang RM9.90. |
| 3 | 11.0 | Sebabnya, kita baca harga dari kiri ke kanan. |
| 3 | 14.5 | Nombor pertama kita nampak, sembilan (disebut 16.0). |
| 4 | 16.9 | Otak pun cepat-cepat simpan: sembilan ringgit lebih. |
| 4 | 19.7 | Bukan hampir sepuluh. |
| 5 | 21.2 | Ini dipanggil left-digit effect, |
| 5 | 23.4 | atau kesan digit kiri. |
| 6 | 25.3 | Sebab tu ia rasa jauh lebih murah, |
| 6 | 27.5 | walaupun bezanya cuma satu syiling 10 sen. |
| 7 | 30.2 | Lain kali, bundarkan harga dulu. |
| 7 | 32.5 | RM9.90? |
| 7 | 34.0 | Anggap saja RM10. |
| 8 | 35.6 | Nampak murah, tak semestinya berbaloi. |
| 9 | 38.1 | Pada kau, harga hujung .90 ni bijak atau tipu mata? |
| 9 | 42.4 | Aku nak baca pendapat kau kat komen. |

## Muzik dan bunyi

- `assets/audio/muzik.mp3`: muzik ElevenLabs dari video "tangguh kerja", diperlahankan sikit supaya cukup 45 saat
- `sfx/kertas.mp3`: ElevenLabs. Bunyi lain dalam `sfx/`: Pixabay Content License (lihat `sfx/CREDITS.md`)

## Cara bina semula video

1. `node build.js`
2. `node mix.js`
3. `npx hyperframes render -f 30 -q high -o /tmp/gambar.mp4`
4. `bash gabung.sh /tmp/gambar.mp4` (hasil dalam `siap/`)
