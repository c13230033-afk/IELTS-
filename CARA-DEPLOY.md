# Cara deploy IELTS Prep (supaya bisa diinstal di HP)

Isi folder ini:
- `index.html`: aplikasinya (semua fitur ada di sini)
- `manifest.webmanifest`, `sw.js`, `icons/`: yang membuat aplikasi **bisa diinstal** dan **jalan offline**
- `.nojekyll`: file kosong untuk GitHub Pages (boleh tidak ada)
- `PANDUAN.md`: panduan pemakaian
- `source/`: kode sumber (tidak wajib diupload)

**Penting:** upload semua file dan folder di atas ke repo, bukan cuma `index.html`. Kalau hanya `index.html`, Chrome akan bilang "Aplikasi ini tidak dapat diinstal".

## GitHub Pages (yang sudah kamu pakai)
1. Ekstrak `ielts.zip`.
2. Buka repo GitHub-mu > **Add file > Upload files**.
3. Seret **isi** folder `ielts` (index.html, manifest.webmanifest, sw.js, folder icons, dll.) ke halaman upload. Kalau ada file lama dengan nama sama, file itu akan ditimpa.
4. Klik **Commit changes**. Tunggu 1–2 menit sampai GitHub Pages selesai memperbarui.
5. Di HP, buka link-nya di Chrome, lalu tarik layar ke bawah untuk refresh (sekali atau dua kali).
6. Menu ⋮ > **Instal aplikasi** (atau **Tambahkan ke layar utama** > **Instal**). Ikon "7+" akan muncul di layar utama dan terbuka seperti aplikasi biasa, tanpa address bar.

Kalau tombol Instal belum muncul: tutup tab, buka lagi, tunggu beberapa detik. Kalau masih belum, buka Chrome > Setelan > Setelan situs > Penyimpanan, hapus data situs github.io-mu lalu buka lagi. Hati-hati: menghapus data situs juga menghapus progres yang tersimpan, jadi **Export all progress** dulu di Settings.

## Netlify (alternatif)
Buka app.netlify.com > **Add new site > Deploy manually**, lalu seret folder `ielts` hasil ekstrak. Selesai.

## iPhone
Buka link di Safari > tombol Share > **Add to Home Screen**.

## Catatan
- Progres tersimpan di browser HP itu. Aplikasi yang diinstal dan Chrome di HP yang sama memakai data yang sama.
- Setelah dibuka sekali saat online, aplikasi tetap bisa dipakai **offline**.
- Kalau nanti kamu upload versi baru, aplikasi otomatis memakai versi terbaru saat dibuka dengan internet.
- Tidak perlu Claude Pro sama sekali.
