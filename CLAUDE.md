# Projek video animasi 2D

Pemilik repo ini beginner. Terangkan semuanya dalam bahasa Melayu yang mudah.

## Peraturan

### Mula sesi
- Setiap kali sesi baru bermula, semak dan pasang semua alat dulu (Node.js 22 ke atas, FFmpeg, Chrome, HyperFrames dan skill HyperFrames, GSAP) dengan arahan ini:

  ```bash
  bash scripts/setup.sh
  ```

  Kalau ada ❌, baiki dulu sebelum buat kerja lain.

### Format video
- Video 1080x1920, 30fps.

### Turutan kerja
Ikut turutan ini dan **berhenti selepas setiap langkah sampai pemilik cakap okay**:
1. Rangka video (jadual masa, dialog, animasi)
2. Storyboard gambar
3. Suara
4. Preview dalam bentuk screenshot
5. Render final

- Jangan jana suara ElevenLabs sebelum pemilik luluskan rangka video.

### Gambar dan animasi
- Watak kena ada badan penuh (kepala, badan, tangan, kaki).
- Latar dan prop kena lengkap dan logik, jangan ada benda terapung.
- Warna tulisan ikut warna scene, jangan sentiasa kuning.

### Safe zone (wajib)
Semua teks dan grafik mesti jauh:
- 250px dari atas
- 480px dari bawah
- 120px dari kiri dan kanan
- 170px dari kanan bermula tengah skrin ke bawah

Dalam koordinat 1080x1920:

| Bahagian skrin | x | y |
| --- | --- | --- |
| Separuh atas | 120 hingga 960 | 250 hingga 960 |
| Separuh bawah | 120 hingga 910 | 960 hingga 1440 |

### Preview dan render
- Preview dihantar sebagai screenshot, bukan video: satu gambar untuk setiap ayat, dengan masa dan dialog ditulis di bawah gambar.
- Render video hanya bila pemilik cakap "render final".
- Hantar gambar storyboard, screenshot preview dan video siap terus dalam session supaya pemilik boleh simpan dalam phone.

### GSAP
- Guna fail `vendor/gsap.min.js` dalam repo ini. Jangan guna link CDN.

## Nota teknikal

- Kalau skill HyperFrames bercanggah dengan peraturan di atas (contohnya saiz 1920x1080, turutan kerja atau preview Studio), ikut peraturan di atas.
- HyperFrames dipasang dalam repo (versi tetap dalam `package-lock.json`). Jalankan dengan `npx hyperframes <arahan>`.
- HyperFrames baca fail dari folder projek video sahaja. Salin `vendor/gsap.min.js` ke `assets/gsap.min.js` dalam folder video, kemudian guna `<script src="assets/gsap.min.js"></script>`. `hyperframes init` mungkin letak link CDN; tukar kepada fail ini.
- Arahan berguna: `npx hyperframes check` (semak ralat), `npx hyperframes snapshot --at 1.5,4.0` (screenshot pada saat tertentu), `npx hyperframes render -f 30 -o final.mp4` (render final sahaja).
