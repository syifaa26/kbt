import InfoPage from "@/components/InfoPage";

export default function TermsPage() {
  return (
    <InfoPage
      title="Syarat & Ketentuan"
      description="Ketentuan dasar penggunaan KosFinder untuk menjaga proses pencarian dan booking tetap tertib."
      points={[
        "Calon penghuni bertanggung jawab mengisi data booking dengan benar.",
        "Pemilik kos akan melakukan konfirmasi akhir terkait ketersediaan dan pembayaran.",
        "KosFinder menyediakan platform pencarian dan penghubung komunikasi awal.",
      ]}
    />
  );
}
