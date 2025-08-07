# Retro Birthday Gift

Kado digital ulang tahun dengan tema retro 90s. Aplikasi ini dibangun dengan Next.js dan Tailwind CSS. Dilengkapi dengan fitur:

- **Gallery**: Menampilkan foto-foto kenangan
- **Message**: Menampilkan pesan ucapan dengan efek typing
- **Tetris**: Game klasik Tetris yang bisa dimainkan
- **Music**: Music player retro dengan playlist lagu romantis

## Cara Menjalankan

1. Pastikan Node.js sudah terinstal (versi 14.x atau lebih tinggi)
2. Clone repository ini
3. Instal dependensi dengan menjalankan:
   ```
   npm install
   ```
4. Jalankan aplikasi dalam mode development:
   ```
   npm run dev
   ```
5. Buka browser dan kunjungi `http://localhost:3000`

## Kustomisasi

### Wallpaper Background

Untuk mengubah wallpaper background halaman utama:
1. Tempatkan gambar dengan nama `wallpaper.svg` di folder `public/img/`
2. Pastikan gambar dalam format SVG dengan kualitas yang baik

### Musik Player

Untuk mengintegrasikan lagu-lagu:
1. Letakkan file lagu di folder `public/music/` dengan nama:
   - `lagu1.mp3` (Boyz II Men - On Bended Knee)
   - `lagu2.mp3` (Bryan Adams - (Everything I Do) I Do It For You)
   - `lagu3.mp3` (Bill Withers - Just the Two of Us)
   - `lagu4.mp3` (George Benson - Nothing's Gonna Change My Love For You)
   - `lagu5.mp3` (Bee Gees - How Deep Is Your Love)
2. Opsional: Tambahkan gambar cover di folder `public/img/` dengan nama `music-cover1.jpg` hingga `music-cover5.jpg`

### Foto Galeri

Untuk menambahkan foto Anda sendiri:
1. Letakkan foto Anda di folder `public/img/`
2. Ubah array `images` di file `app/gallery/page.js` sesuai dengan nama file foto Anda

### Pesan Ucapan

Untuk mengubah pesan ucapan:
1. Buka file `app/message/page.js`
2. Ubah nilai dari variabel `fullMessage` sesuai dengan pesan yang ingin Anda sampaikan

## Teknologi

- Next.js 15
- React 19
- Tailwind CSS 3
- CSS Animations

## License

MIT 