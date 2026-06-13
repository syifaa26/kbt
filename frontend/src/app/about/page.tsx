import InfoPage from "@/components/InfoPage";

export default function AboutPage() {
  return (
    <InfoPage
      title="Tentang Kami"
      description="KosFinder membantu pencari kos menemukan hunian yang jelas, nyaman, dan mudah dihubungi."
      points={[
        "Menampilkan informasi harga, fasilitas, dan ketersediaan kamar secara transparan.",
        "Menghubungkan calon penghuni dengan pemilik kos melalui alur booking dan chat.",
        "Berfokus pada pengalaman pencarian kos yang sederhana dan aman.",
      ]}
    />
  );
}
