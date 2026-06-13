import InfoPage from "@/components/InfoPage";

export default function PrivacyPage() {
  return (
    <InfoPage
      title="Kebijakan Privasi"
      description="Kami menjaga data pengguna agar hanya digunakan untuk kebutuhan pencarian kos dan proses booking."
      points={[
        "Data booking digunakan untuk membantu pemilik kos melakukan verifikasi awal.",
        "Riwayat booking di aplikasi ini disimpan di browser pengguna untuk pengalaman demo yang konsisten.",
        "Pengguna dapat menghapus data browser jika ingin membersihkan riwayat lokal.",
      ]}
    />
  );
}
