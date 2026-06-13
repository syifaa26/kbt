import Link from "next/link";
import BookingSuccessRecorder from "@/components/booking/BookingSuccessRecorder";
import { getKost } from "@/lib/kost-data";

export default async function BookingSuccessPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ room?: string; duration?: string; start?: string; name?: string; phone?: string; email?: string; nik?: string; emergencyName?: string; emergencyPhone?: string; userId?: string; bookingId?: string }> }) {
  const { id } = await params;
  const query = await searchParams;
  const kost = getKost(id);
  const bookingCode = `KBT-${kost.id.padStart(4, "0")}`;
  const roomType = query.room ?? "Standard";
  const duration = query.duration ?? "1";
  const startDate = query.start ?? "";
  const tenantName = query.name ?? "";
  const tenantPhone = query.phone ?? "";
  const tenantEmail = query.email ?? "";
  const tenantNik = query.nik ?? "";
  const emergencyName = query.emergencyName ?? "";
  const emergencyPhone = query.emergencyPhone ?? "";
  const chatParams = new URLSearchParams({
    booking: query.bookingId ?? bookingCode,
    kost: kost.id,
  });

  if (query.userId) {
    chatParams.set("userId", query.userId);
  }

  return (
    <div className="min-h-screen bg-[#f7f9fb]">
      <BookingSuccessRecorder
        kost={kost}
        bookingCode={bookingCode}
        roomType={roomType}
        duration={duration}
        startDate={startDate}
        tenantName={tenantName}
        tenantPhone={tenantPhone}
        tenantEmail={tenantEmail}
        tenantNik={tenantNik}
        emergencyName={emergencyName}
        emergencyPhone={emergencyPhone}
      />

      <main className="mx-auto max-w-[760px] px-6 py-16">
        <section className="rounded-2xl border border-[rgba(195,198,215,0.3)] bg-white p-8 text-center shadow-[0_10px_25px_-12px_rgba(0,0,0,0.18)]">
          <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[rgba(34,197,94,0.12)] text-[#22c55e]">
            <svg className="h-10 w-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m5 13 4 4L19 7" />
            </svg>
          </div>
          <h1 className="font-display mt-6 text-[32px] font-bold leading-10 text-[#191c1e]">Booking Berhasil Dikirim</h1>
          <p className="mx-auto mt-3 max-w-[520px] text-[16px] leading-7 text-[#64748b]">
            Pengajuan untuk {kost.name} sudah masuk ke pemilik kos. Anda akan menerima update konfirmasi melalui chat.
          </p>

          <div className="mt-8 rounded-xl border border-[rgba(195,198,215,0.3)] bg-[#f7f9fb] p-5 text-left">
            <p className="text-xs font-medium uppercase tracking-[0.7px] text-[#64748b]">Nomor Pengajuan</p>
            <p className="font-display mt-1 text-[24px] font-bold leading-8 text-[#004ac6]">{bookingCode}</p>
            <p className="mt-3 text-sm leading-6 text-[#434655]">Status saat ini: menunggu konfirmasi pemilik.</p>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <Link href={`/chat?${chatParams.toString()}`} className="flex h-12 items-center justify-center rounded-xl bg-[#004ac6] text-sm font-semibold tracking-[0.7px] text-white hover:bg-[#003fa8]">
              Buka Chat Pemilik
            </Link>
            <Link href={`/kost/${kost.id}`} className="flex h-12 items-center justify-center rounded-xl border border-[#c3c6d7] text-sm font-semibold text-[#434655] hover:border-[#004ac6] hover:text-[#004ac6]">
              Lihat Detail Kos
            </Link>
            <Link href="/dashboard/search" className="flex h-12 items-center justify-center rounded-xl border border-[#c3c6d7] text-sm font-semibold text-[#434655] hover:border-[#004ac6] hover:text-[#004ac6]">
              Kembali
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
