import InfoPage from "@/components/InfoPage";

export default function ContactPage() {
  return (
    <InfoPage
      title="Hubungi Kami"
      description="Tim KosFinder siap membantu jika Anda memiliki pertanyaan tentang pencarian kos atau proses booking."
      points={[
        "Gunakan halaman chat setelah booking untuk menghubungi pemilik kos terkait pengajuan.",
        "Untuk pertanyaan umum, cek halaman bantuan dan informasi ketentuan layanan.",
        "Kami menjaga komunikasi tetap jelas antara pencari kos dan pemilik kos.",
      ]}
    />
  );
}
