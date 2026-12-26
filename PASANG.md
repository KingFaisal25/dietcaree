# DietCare · Panduan rilis

## Instalasi dan lingkungan

Paket berisi frontend Next.js App Router yang tersambung ke backend DietCare yang ada. API, penyimpanan akun, verifikasi email, otorisasi, Firebase dan pembayaran tetap mengikuti layanan pemilik. Tidak ada migrasi data. Jalankan di Node.js 22 atau 24 dengan npm.

```sh
npm ci --legacy-peer-deps
npm run dev
```

Buka http://localhost:3000. Untuk produksi gunakan `npm run build` lalu `npm start`, atau pilih Next.js di Vercel dengan install command yang sama. Pertahankan konfigurasi dan domain proyek dietcaree. Siapkan backend uji terpisah sebelum mencoba akun.

- Tetapkan BACKEND_URL ke origin HTTPS backend sebenarnya tanpa /api atau garis miring akhir. Gunakan NEXT_PUBLIC_API_URL=/api bila memakai rewrite Next.js. Bila API terpisah, sertakan /api pada URL API yang sesuai, konfigurasikan CORS dan cookie. NEXT_PUBLIC_BACKEND_URL menunjuk ke origin backend, NEXT_PUBLIC_APP_URL dan NEXT_PUBLIC_SITE_URL ke origin aplikasi. Jangan memakai fallback HTTP lama untuk data nyata.
- NEXT_PUBLIC_WA_NUMBER=6285798137527. Pastikan konfigurasi deployment lama tidak menimpa nomor. Tombol kontak beranda dan halaman bantuan juga merujuk nomor ini. Tidak ada pengiriman hasil kalkulator ke WA secara otomatis dari halaman cek kondisi.
- Untuk percakapan real-time, salin konfigurasi aplikasi web Firebase milik proyek ke variabel NEXT_PUBLIC_FIREBASE_API_KEY, AUTH_DOMAIN, DATABASE_URL, PROJECT_ID, STORAGE_BUCKET, MESSAGING_SENDER_ID dan APP_ID. Gunakan awalan NEXT_PUBLIC_FIREBASE_ pada setiap nama. Aturan akses hanya untuk peserta yang berhak. Tanpa konfigurasi Firebase, build dapat berjalan dan chat konsultasi real-time tidak tersambung.
- OPENROUTER_API_KEY dan OPENROUTER_MODEL untuk asisten Nadia hanya di server. Jangan kirim data pasien ke layanan pihak ketiga tanpa dasar izin dan pengaturan privasi yang sesuai. Periksa konfigurasi Jitsi serta Google OAuth. NEXT_PUBLIC_MIDTRANS_CLIENT_KEY harus sesuai lingkungan uji. Kode bawaan masih memuat Snap sandbox. Jangan menerima pembayaran riil sebelum integrasi server, notifikasi, domain dan skrip produksi siap. Tidak ada kunci privat di paket.
- Lakukan build ulang setelah mengubah variabel publik. Cek bahwa tidak ada rahasia di variabel NEXT_PUBLIC.

## Uji penerimaan

1. Beranda menampilkan tiga pilihan interaktif untuk jurnal, menu dan konsultasi. Periksa tautan program, harga, artikel dan daftar ahli gizi. Konten bergantung pada API. Kalkulator tersedia dari beranda.
2. Buka /register. Isi identitas, kata sandi dan persetujuan, ikuti verifikasi sesuai respons server, lalu masuk. Periksa juga Google OAuth, navigasi keyboard dan kondisi galat.
3. Buka /klien-dashboard dengan akun uji. Coba catatan makan, pindai produk melalui HTTPS, lihat /diary, /meal-plan, /progress, /laporan dan /konsultasi. Ringkasan mengambil data akun dari /client/dashboard. Ilustrasi komposisi tubuh dilabeli contoh. Angka performa statis dan testimoni tanpa bukti di beranda dihapus.
4. Periksa akun klien kedua tidak melihat catatan pertama dan pengguna tanpa sesi tidak dapat mengambil data lewat API. Uji status pembayaran hanya di sandbox. Tinjau izin penyimpanan data dan persetujuan bersama pengelola DietCare sebelum rilis.
5. Setelah lulus, promosikan deployment uji dan pantau galat. Jika muncul masalah kembalikan deployment, tanpa mengubah backend.

Uji lokal mencakup build, TypeScript, tampilan publik, pilihan fitur dan pendaftaran tanpa mengirim data. Belum diuji dengan akun pasien, akses backend privat atau transaksi sungguhan.
