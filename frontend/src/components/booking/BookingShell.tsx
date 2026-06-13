import Link from "next/link";
import type { Kost } from "@/lib/kost-data";

const steps = ["Pilih Kamar", "Isi Data", "Review"];

export function BookingHeader({ backHref }: { backHref: string }) {
  return (
    <div className="border-b border-[rgba(195,198,215,0.2)] bg-white">
      <div className="mx-auto flex h-[104px] min-h-[104px] max-w-[1280px] items-center justify-between px-6">
        <Link href={backHref} className="inline-flex items-center gap-2 text-sm font-semibold text-[#434655] hover:text-[#004ac6]">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5m6-6-6 6 6 6" />
          </svg>
          Kembali
        </Link>
        <div className="w-[83px]" />
      </div>
    </div>
  );
}

export function BookingStepper({ activeStep }: { activeStep: number }) {
  return (
    <div className="mx-auto mb-8 max-w-[807px]">
      <div className="relative flex items-start justify-between">
        <div className="absolute left-8 right-8 top-4 h-px bg-[#c3c6d7]" />
        <div className="absolute left-8 top-4 h-px bg-[#004ac6] transition-all" style={{ width: activeStep === 1 ? "0%" : activeStep === 2 ? "46%" : "calc(100% - 64px)" }} />
        {steps.map((label, index) => {
          const current = index + 1;
          const active = activeStep >= current;

          return (
            <div key={label} className="relative flex w-1/3 flex-col items-center gap-2">
              <span className={`grid h-8 w-8 place-items-center rounded-full text-sm font-semibold shadow-sm ${active ? "bg-[#004ac6] text-white" : "bg-white text-[#64748b] ring-1 ring-[#c3c6d7]"}`}>
                {current}
              </span>
              <span className={`text-xs font-semibold ${active ? "text-[#004ac6]" : "text-[#64748b]"}`}>{label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function BookingSummary({ kost, roomType = "Standard", duration = "1" }: { kost: Kost; roomType?: string; duration?: string }) {
  const roomPrice = roomType === "Standard" ? kost.priceValue : kost.priceValue + 300000;
  const subTotal = roomPrice * Number(duration);
  const serviceFee = 50000;
  const deposit = 500000;
  const total = subTotal + serviceFee + deposit;

  return (
    <aside>
      <div className="sticky top-28 rounded-2xl border border-[rgba(195,198,215,0.3)] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
        <h2 className="font-display text-[20px] font-semibold leading-7 text-[#191c1e]">Ringkasan Tagihan</h2>
        <div className="mt-5 flex gap-4 border-b border-[rgba(195,198,215,0.3)] pb-5">
          <img src={kost.imageUrl} alt={kost.name} className="h-16 w-16 rounded-lg object-cover" />
          <div>
            <h3 className="font-semibold text-[#191c1e]">{kost.name}</h3>
            <p className="text-sm text-[#64748b]">{kost.location}</p>
          </div>
        </div>
        <div className="mt-5 space-y-3 text-sm">
          <div className="flex justify-between gap-4"><span className="text-[#64748b]">Sewa {roomType} x {duration} bln</span><span className="font-medium text-[#191c1e]">Rp {subTotal.toLocaleString("id-ID")}</span></div>
          <div className="flex justify-between gap-4"><span className="text-[#64748b]">Deposit Keamanan</span><span className="font-medium text-[#191c1e]">Rp {deposit.toLocaleString("id-ID")}</span></div>
          <div className="flex justify-between gap-4"><span className="text-[#64748b]">Biaya Layanan</span><span className="font-medium text-[#191c1e]">Rp {serviceFee.toLocaleString("id-ID")}</span></div>
        </div>
        <div className="mt-5 flex items-center justify-between border-t border-[rgba(195,198,215,0.3)] pt-5">
          <span className="font-semibold text-[#191c1e]">Total</span>
          <span className="font-display text-[24px] font-bold leading-8 text-[#004ac6]">Rp {total.toLocaleString("id-ID")}</span>
        </div>
      </div>
    </aside>
  );
}

export function BookingPageFrame({ children, kost, activeStep, backHref, roomType, duration }: { children: React.ReactNode; kost: Kost; activeStep: number; backHref: string; roomType?: string; duration?: string }) {
  return (
    <div className="min-h-screen bg-[#f7f9fb] pb-12">
      <BookingHeader backHref={backHref} />
      <div className="mx-auto max-w-[1040px] px-6 py-10">
        <BookingStepper activeStep={activeStep} />
        <div className="grid gap-8 lg:grid-cols-[1fr_350px]">
          <section className="rounded-2xl border border-[rgba(195,198,215,0.3)] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] md:p-8">
            {children}
          </section>
          <BookingSummary kost={kost} roomType={roomType} duration={duration} />
        </div>
      </div>
    </div>
  );
}
