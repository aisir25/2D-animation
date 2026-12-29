# Suara

**Dipilih pemilik: versi B** (`assets/audio/suara-B.mp3`)

- Suara: Adli Halim (ElevenLabs, voice_id `tU0GyEckane0XuHHCxUb`), model `eleven_v4`
- Flow ElevenLabs: `Sv9JVtJ7lNgF6X0dWh0R`

Masa mula setiap babak (saat), ikut suara sebenar:

| Babak | Versi A | Versi B |
| --- | --- | --- |
| 1 | 0.0 | 0.0 |
| 2 | 6.1 | 5.9 |
| 3 | 10.4 | 10.2 |
| 4 | 14.1 | 13.9 |
| 5 | 18.6 | 18.4 |
| 6 | 23.9 | 23.9 |
| 7 | 27.7 | 27.7 |
| 8 | 31.8 | 32.0 |
| 9 | 37.2 | 37.4 |
| Tamat suara | 41.9 | 41.9 |

Rakaman asal ada dalam `assets/audio/asal/`. Fail `suara-A.mp3` dan `suara-B.mp3` dah dikuatkan.

## Muzik dan bunyi

- `assets/audio/muzik.mp3`, `sfx/kertas.mp3`, `sfx/jam.mp3`: dijana dengan ElevenLabs
- Bunyi lain dalam `sfx/`: Pixabay Content License (lihat `sfx/CREDITS.md`)

## Cara bina semula video

1. `node build.js` (bina `index.html`)
2. `node mix.js` (campur muzik dan bunyi)
3. `npx hyperframes render -f 30 -q high -o /tmp/gambar.mp4`
4. `bash gabung.sh /tmp/gambar.mp4` (hasil dalam `siap/`)
