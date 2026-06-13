import Link from "next/link";
import { BookingPageFrame } from "@/components/booking/BookingShell";
import { getKost } from "@/lib/kost-data";

export default async function FillDataPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ room?: string; duration?: string; start?: string; name?: string; phone?: string; email?: string; nik?: string; emergencyName?: string; emergencyPhone?: string; note?: string }> }) {
  const { id } = await params;
  const query = await searchParams;
  const kost = getKost(id);
  const roomType = query.room ?? "Standard";
  const duration = query.duration ?? "1";
  const startDate = query.start ?? "";
  const backQuery = new URLSearchParams({ room: roomType, duration, start: startDate }).toString();

  return (
    <BookingPageFrame kost={kost} activeStep={2} backHref={`/booking/${kost.id}`} roomType={roomType} duration={duration}>
      <form action={`/booking/${kost.id}/review`} method="get">
        <input type="hidden" name="room" value={roomType} />
        <input type="hidden" name="duration" value={duration} />
        <input type="hidden" name="start" value={startDate} />
        <h1 className="font-display text-[24px] font-bold leading-8 text-[#191c1e]">Data Calon Penghuni</h1>
        <p className="mt-2 text-sm leading-6 text-[#64748b]">Lengkapi data penghuni agar pemilik kos bisa melakukan verifikasi awal.</p>

        <div className="mt-6 space-y-5">
          <label>
            <span className="mb-2 block text-sm font-medium text-[#434655]">Nama Lengkap</span>
            <input required name="name" defaultValue={query.name ?? ""} placeholder="Masukkan nama lengkap" className="h-12 w-full rounded-lg border border-[#c3c6d7] bg-white px-4 text-sm outline-none focus:border-[#004ac6]" />
          </label>
          <label>
            <span className="mb-2 block text-sm font-medium text-[#434655]">Nomor Handphone</span>
            <input required name="phone" defaultValue={query.phone ?? ""} placeholder="08xxxxxxxxxx" className="h-12 w-full rounded-lg border border-[#c3c6d7] bg-white px-4 text-sm outline-none focus:border-[#004ac6]" />
          </label>
          <label>
            <span className="mb-2 block text-sm font-medium text-[#434655]">Email</span>
            <input required name="email" type="email" defaultValue={query.email ?? ""} placeholder="email@example.com" className="h-12 w-full rounded-lg border border-[#c3c6d7] bg-white px-4 text-sm outline-none focus:border-[#004ac6]" />
          </label>
          <label>
            <span className="mb-2 block text-sm font-medium text-[#434655]">NIK</span>
            <input required name="nik" inputMode="numeric" minLength={16} maxLength={16} defaultValue={query.nik ?? ""} placeholder="16 digit NIK sesuai KTP" className="h-12 w-full rounded-lg border border-[#c3c6d7] bg-white px-4 text-sm outline-none focus:border-[#004ac6]" />
          </label>
          <label>
            <span className="mb-2 block text-sm font-medium text-[#434655]">Upload KTP</span>
            <input name="ktp" type="file" accept="image/*,.pdf" className="block w-full rounded-lg border border-[#c3c6d7] bg-white px-4 py-3 text-sm text-[#434655] file:mr-4 file:rounded-lg file:border-0 file:bg-[#eaf1ff] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-[#004ac6] outline-none focus:border-[#004ac6]" />
            <span className="mt-2 block text-xs leading-5 text-[#64748b]">Unggah foto KTP atau PDF sebagai dokumen pendukung verifikasi.</span>
          </label>
          <div className="grid gap-5 md:grid-cols-2">
            <label>
              <span className="mb-2 block text-sm font-medium text-[#434655]">Nama Kontak Darurat</span>
              <input required name="emergencyName" defaultValue={query.emergencyName ?? ""} placeholder="Nama keluarga/kerabat" className="h-12 w-full rounded-lg border border-[#c3c6d7] bg-white px-4 text-sm outline-none focus:border-[#004ac6]" />
            </label>
            <label>
              <span className="mb-2 block text-sm font-medium text-[#434655]">Nomor Kontak Darurat</span>
              <input required name="emergencyPhone" defaultValue={query.emergencyPhone ?? ""} placeholder="08xxxxxxxxxx" className="h-12 w-full rounded-lg border border-[#c3c6d7] bg-white px-4 text-sm outline-none focus:border-[#004ac6]" />
            </label>
          </div>
          <label>
            <span className="mb-2 block text-sm font-medium text-[#434655]">Catatan untuk Pemilik</span>
            <textarea name="note" rows={4} defaultValue={query.note ?? ""} placeholder="Misal: Saya ingin survei kamar akhir pekan." className="w-full resize-none rounded-lg border border-[#c3c6d7] bg-white px-4 py-3 text-sm outline-none focus:border-[#004ac6]" />
          </label>
        </div>

        <div className="mt-8 flex justify-between border-t border-[rgba(195,198,215,0.3)] pt-6">
          <Link href={`/booking/${kost.id}?${backQuery}`} className="flex h-12 items-center rounded-xl px-6 text-sm font-semibold text-[#434655] hover:bg-[#f2f4f6]">Kembali</Link>
          <button type="submit" className="h-12 rounded-xl bg-[#004ac6] px-8 text-sm font-semibold tracking-[0.7px] text-white transition hover:bg-[#003fa8]">
            Lanjut Review
          </button>
        </div>
      </form>
    </BookingPageFrame>
  );
}
