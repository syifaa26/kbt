# Buku Panduan Penggunaan KOSfinder

Selamat datang di **KOSfinder**, platform pencarian dan pengelolaan manajemen kos yang praktis dan transparan. Panduan ini akan membantu Anda memahami fitur dan alur kerja aplikasi berdasarkan 3 peran pengguna: **Tamu (Guest)**, **Pencari/Penghuni Kos**, dan **Pemilik Kos**.

---

## 1. Pengguna Tamu (Guest)
Tamu adalah pengguna yang belum memiliki akun atau belum melakukan login ke dalam sistem. Sebagai tamu, Anda memiliki akses untuk menjelajahi platform.

### Fitur yang Dapat Digunakan:
- **Eksplorasi Halaman Utama**: Melihat informasi umum tentang KOSfinder.
- **Mencari Kos**: Mengakses halaman "Cari Kos" untuk melihat daftar kos yang tersedia. Anda dapat mencari kos berdasarkan nama, lokasi, rentang harga, ketersediaan kamar, dan jenis kos (Putra/Putri/Campur).
- **Melihat Detail Kos**: Meng-klik kartu kos untuk melihat foto, harga detail, daftar fasilitas (pribadi maupun bersama), serta aturan kos.
- **Batasan**: Untuk menggunakan fitur **Chat Pemilik** atau melakukan **Pengajuan Booking**, sistem akan meminta Anda untuk *Login* atau *Register* terlebih dahulu.

---

## 2. Pencari Kos / Penghuni
Peran ini ditujukan bagi Anda yang sedang mencari tempat tinggal atau sudah berstatus sebagai penghuni aktif di salah satu properti kos.

### A. Registrasi dan Login
1. Buka halaman **Register**.
2. Pilih peran: **Saya ingin mencari kos**.
3. Isi kelengkapan data (Nama, Email, dan Password) lalu klik Daftar.
4. Gunakan email dan password tersebut di halaman **Login** untuk masuk ke platform.

### B. Mencari & Mengajukan Booking
1. Masuk ke halaman **Cari Kos**.
2. Pilih kos yang Anda minati dan klik **Detail**.
3. Pada halaman detail kos, atur **Tanggal Masuk** dan **Durasi Sewa** pada panel pemesanan di sebelah kanan.
4. Klik **Ajukan Booking**. Pengajuan Anda akan masuk dengan status *Proses Booking* dan menunggu persetujuan dari Pemilik.

### C. Mengelola Booking (Halaman Booking Saya)
- Halaman **Booking Saya** berisi seluruh riwayat pemesanan yang pernah Anda lakukan.
- **Status "Menunggu Keputusan"**: Pengajuan Anda masih direview oleh pemilik kos.
- **Status "Ditolak"**: Pemilik tidak dapat menerima pengajuan (kamar penuh/alasan lain). Anda bisa mencari kos lain.
- **Status "Diterima - Lanjut Payment"**: Booking Anda disetujui! Anda akan melihat tombol **Lanjut Payment** untuk menyelesaikan pembayaran.

### D. Melakukan Pembayaran
- Klik tombol **Lanjut Payment** atau **Bayar Tagihan** (jika ada tagihan baru) pada halaman Dasbor/Booking Saya.
- Halaman pembayaran akan menampilkan rincian tagihan (Sewa Kos, Denda, dll).
- Pilih metode pembayaran (Transfer Bank, E-Wallet, dll), lalu konfirmasi. 
- *Catatan: Ini adalah sistem simulasi, sehingga setelah konfirmasi, pembayaran akan otomatis tercatat sebagai **Berhasil**.*

### E. Menggunakan Dasbor Penghuni
- **Ringkasan Kos Aktif**: Menampilkan informasi kos yang sedang Anda tempati saat ini.
- **Ringkasan Tagihan**: Notifikasi otomatis apabila pemilik kos mengirimkan tagihan baru yang belum Anda bayar.
- **Pesan Terbaru**: Jalan pintas untuk melihat balasan *chat* dari pemilik kos.

---

## 3. Pemilik Kos
Peran ini digunakan bagi Anda yang memiliki properti kos dan ingin mengelola penyewa, kamar, serta tagihan secara digital.

### A. Registrasi dan Login
1. Buka halaman **Register**.
2. Pilih peran: **Saya memiliki kos**.
3. Isi data diri lalu klik Daftar. Selanjutnya, login ke platform menggunakan akun tersebut.

### B. Dasbor Pemilik
Di halaman ini, Anda disajikan dengan ringkasan performa properti Anda:
- **Statistik Okupansi**: Ringkasan jumlah kamar yang tersedia, terisi, dan dalam perbaikan.
- **Permintaan Booking**: Daftar calon penghuni yang baru saja mengajukan pemesanan kamar. Anda bisa melakukan tinjauan secara langsung.

### C. Kelola Transaksi & Tagihan (Tab Transaksi)
Pada tab **Transaksi**, Anda dapat melihat seluruh antrean transaksi (booking masuk, belum dibayar, sudah bayar).
- **Meninjau Booking (Tinjauan)**: Klik booking yang berstatus *PROSES BOOKING*. Panel kanan akan menampilkan opsi untuk **Terima & Lanjut Payment** atau **Tolak Booking**.
- **Membuat Tagihan**: Jika booking sudah *DITERIMA*, Anda bisa mengeklik transaksi tersebut dan membuat tagihan (contoh: *Sewa Baru, Perpanjangan Sewa, Denda, dll*). Tagihan ini akan otomatis muncul di akun Penghuni Kos.

### D. Mengelola Properti & Kamar (Tab Kelola Properti)
- Anda dapat melihat daftar properti yang Anda miliki.
- Anda dapat mengedit detail fasilitas atau menambah kamar baru (dalam fase prototipe, ini menyesuaikan konfigurasi sistem dummy).

### E. Fitur Pesan (Chat)
- Pantau pertanyaan dari calon penghuni atau keluhan dari penghuni aktif melalui menu **Pesan**.
- Anda dapat membalas chat secara langsung layaknya aplikasi pesan singkat.

---

## Informasi Tambahan (Untuk Penguji/Developer)
Sistem **KOSfinder** saat ini berjalan secara lokal sebagai prototipe penuh:
- **Data Tersimpan di Browser**: Semua interaksi (pembuatan akun, booking, pembayaran, tagihan pemilik) tidak dikirim ke database luar, melainkan disimpan di dalam `localStorage` browser Anda.
- Jika Anda berganti browser, atau menggunakan mode *Incognito*, data akan kembali kosong.
- Untuk me-reset seluruh interaksi (menghapus semua booking dan akun), buka *Developer Tools* di browser (tekan F12), masuk ke tab **Console**, dan jalankan perintah: `localStorage.clear()` lalu *refresh* halaman.
