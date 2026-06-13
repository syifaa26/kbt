import InfoPage from "@/components/InfoPage";

export default function HelpPage() {
  return (
    <InfoPage
      title="Pusat Bantuan"
      description="Panduan singkat menggunakan KosFinder dari pencarian sampai pengajuan booking."
      points={[
        "Cari kos dari halaman Cari Kos, lalu buka detail untuk melihat foto, fasilitas, dan harga.",
        "Klik Pesan Sekarang hanya saat Anda sudah memilih kos yang ingin diajukan.",
        "Chat pemilik tersedia setelah booking berhasil dikirim.",
      ]}
    />
  );
}
