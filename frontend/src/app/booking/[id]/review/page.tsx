import Link from "next/link";
import { BookingPageFrame } from "@/components/booking/BookingShell";
import SubmitBookingButton from "@/components/booking/SubmitBookingButton";
import { getKost } from "@/lib/kost-data";

export default async function ReviewBookingPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ room?: string; duration?: string; start?: string; name?: string; phone?: string; email?: string; nik?: string; emergencyName?: string; emergencyPhone?: string; note?: string }> }) {
  const { id } = await params;
  const query = await searchParams;
  const kost = getKost(id);
  const roomType = query.room ?? "Standard";
  const duration = query.duration ?? "1";
  const startDate = query.start ?? "";
  const tenantName = query.name ?? "-";
  const tenantPhone = query.phone ?? "-";
  const tenantEmail = query.email ?? "-";
  const tenantNik = query.nik ?? "-";
  const emergencyName = query.emergencyName ?? "-";
  const emergencyPhone = query.emergencyPhone ?? "-";
  const queryString = new URLSearchParams({
    room: roomType,
    duration,
    start: startDate,
    name: query.name ?? "",
    phone: query.phone ?? "",
    email: query.email ?? "",
    nik: query.nik ?? "",
    emergencyName: query.emergencyName ?? "",
    emergencyPhone: query.emergencyPhone ?? "",
    note: query.note ?? "",
  }).toString();

  return (
    <BookingPageFrame kost={kost} activeStep={3} backHref={`/booking/${kost.id}/fill-data?${queryString}`} roomType={roomType} duration={duration}>
      <h1 className="font-display text-[24px] font-bold leading-8 text-[#191c1e]">Review Booking</h1>
      <p className="mt-2 text-sm leading-6 text-[#64748b]">Periksa kembali detail pesanan sebelum mengirim pengajuan ke pemilik kos.</p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-[rgba(195,198,215,0.3)] bg-[#f7f9fb] p-5">
          <h2 className="font-semibold text-[#191c1e]">Informasi Kamar</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div><dt className="text-[#64748b]">Tipe Kamar</dt><dd className="font-medium text-[#191c1e]">{roomType} Room</dd></div>
            <div><dt className="text-[#64748b]">Durasi</dt><dd className="font-medium text-[#191c1e]">{duration} Bulan</dd></div>
            <div><dt className="text-[#64748b]">Tanggal Masuk</dt><dd className="font-medium text-[#191c1e]">{startDate}</dd></div>
          </dl>
        </div>
        <div className="rounded-xl border border-[rgba(195,198,215,0.3)] bg-[#f7f9fb] p-5">
          <h2 className="font-semibold text-[#191c1e]">Data Penyewa</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div><dt className="text-[#64748b]">Nama Lengkap</dt><dd className="font-medium text-[#191c1e]">{tenantName}</dd></div>
            <div><dt className="text-[#64748b]">No. Handphone</dt><dd className="font-medium text-[#191c1e]">{tenantPhone}</dd></div>
            <div><dt className="text-[#64748b]">Email</dt><dd className="font-medium text-[#191c1e]">{tenantEmail}</dd></div>
            <div><dt className="text-[#64748b]">NIK</dt><dd className="font-medium text-[#191c1e]">{tenantNik}</dd></div>
            <div><dt className="text-[#64748b]">Kontak Darurat</dt><dd className="font-medium text-[#191c1e]">{emergencyName} - {emergencyPhone}</dd></div>
            <div><dt className="text-[#64748b]">Status Verifikasi</dt><dd className="font-medium text-[#191c1e]">Menunggu pemilik</dd></div>
          </dl>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-[rgba(0,74,198,0.18)] bg-[rgba(0,74,198,0.05)] p-5">
        <h2 className="font-semibold text-[#191c1e]">Yang terjadi setelah booking dikirim</h2>
        <p className="mt-2 text-sm leading-6 text-[#434655]">Pemilik kos akan menerima pengajuan Anda, lalu mengonfirmasi ketersediaan kamar dan detail pembayaran DP.</p>
      </div>

      <div className="mt-8 flex justify-between border-t border-[rgba(195,198,215,0.3)] pt-6">
        <Link href={`/booking/${kost.id}/fill-data?${queryString}`} className="flex h-12 items-center rounded-xl px-6 text-sm font-semibold text-[#434655] hover:bg-[#f2f4f6]">Kembali</Link>
        <SubmitBookingButton kosId={kost.id} tanggalMasuk={startDate} successHref={`/booking/${kost.id}/success?${queryString}`} />
      </div>
    </BookingPageFrame>
  );
}
