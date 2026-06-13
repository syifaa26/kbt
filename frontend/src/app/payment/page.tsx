"use client";

import Link from "next/link";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { BookingWithKos } from "@/lib/booking-api";

type PaymentRecord = {
  bookingId: string;
  method: string;
  status: "PAID";
  paidAt: string;
};

type OwnerBill = {
  id: string;
  bookingId: string;
  amount: string;
  dueDate: string;
  note: string;
  status: "TERKIRIM" | "LUNAS";
};

function PaymentContent() {
  const searchParams = useSearchParams();
  const bookingId = searchParams.get("booking") ?? "";
  const [booking, setBooking] = useState<BookingWithKos | null>(null);
  const [bill, setBill] = useState<OwnerBill | null>(null);
  const [isPaid, setIsPaid] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [method, setMethod] = useState("Transfer Bank");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const bookings = JSON.parse(window.localStorage.getItem("kosfinderDummyBookings") ?? "[]") as BookingWithKos[];
      const payments = JSON.parse(window.localStorage.getItem("kosfinderDummyPayments") ?? "[]") as Array<string | PaymentRecord>;
      const bills = JSON.parse(window.localStorage.getItem("kosfinderOwnerBills") ?? "[]") as OwnerBill[];
      setBooking(bookings.find((item) => item.id === bookingId) ?? null);
      const foundBill = bills.find((item) => item.bookingId === bookingId) ?? null;
      setBill(foundBill);
      const isInitialPaid = payments.some((item) => typeof item === "string" ? item === bookingId : item.bookingId === bookingId);
      setIsPaid(foundBill ? foundBill.status === "LUNAS" : isInitialPaid);
    }, 0);

    return () => window.clearTimeout(timer);
  }, [bookingId]);

  const total = useMemo(() => {
    if (!booking) return 0;
    return booking.kos.harga;
  }, [booking]);

  function payBooking() {
    const payments = JSON.parse(window.localStorage.getItem("kosfinderDummyPayments") ?? "[]") as Array<string | PaymentRecord>;
    const normalized = payments.map((item) => typeof item === "string" ? { bookingId: item, method: "Transfer Bank", status: "PAID" as const, paidAt: new Date().toISOString() } : item);
    const nextPayments = [...normalized.filter((item) => item.bookingId !== bookingId), { bookingId, method, status: "PAID" as const, paidAt: new Date().toISOString() }];
    window.localStorage.setItem("kosfinderDummyPayments", JSON.stringify(nextPayments));
    const bills = JSON.parse(window.localStorage.getItem("kosfinderOwnerBills") ?? "[]") as OwnerBill[];
    const nextBills = bills.map((item) => item.bookingId === bookingId ? { ...item, status: "LUNAS" as const } : item);
    window.localStorage.setItem("kosfinderOwnerBills", JSON.stringify(nextBills));
    setBill(nextBills.find((item) => item.bookingId === bookingId) ?? null);
    setIsPaid(true);
    setStep(3);
  }

  if (!booking) {
    return (
      <main className="grid min-h-[70vh] place-items-center bg-[#f7f9fb] px-4 sm:px-6">
        <section className="max-w-[460px] rounded-2xl border border-[#e0e4eb] bg-white p-6 text-center shadow-sm sm:p-8">
          <h1 className="font-display text-[26px] font-bold text-[#191c1e]">Booking Tidak Ditemukan</h1>
          <p className="mt-3 text-sm leading-6 text-[#64748b]">Silakan kembali ke Booking Saya dan pilih booking yang sudah diterima pemilik.</p>
          <Link href="/booking" className="mt-6 inline-flex h-11 items-center justify-center rounded-lg bg-[#004ac6] px-5 text-sm font-bold text-white">Kembali</Link>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f9fb] px-4 py-6 sm:px-6 sm:py-10">
      <section className="mx-auto max-w-[760px] rounded-2xl border border-[#e0e4eb] bg-white p-5 shadow-[0_8px_22px_rgba(15,23,42,0.06)] sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.8px] text-[#004ac6]">Payment Booking</p>
        <h1 className="font-display mt-2 text-[28px] font-bold leading-9 text-[#191c1e] sm:text-[32px] sm:leading-10">{booking.kos.nama}</h1>
        <p className="mt-2 text-sm leading-6 text-[#64748b]">Booking sudah diterima pemilik. Selesaikan pembayaran untuk mengamankan kamar.</p>

        <div className="mt-8 grid gap-2 sm:grid-cols-3">
          {["Detail Tagihan", "Metode Pembayaran", "Selesai"].map((label, index) => {
            const active = step >= index + 1;

            return (
              <div key={label} className={`rounded-xl border p-3 text-sm font-bold ${active ? "border-[#004ac6] bg-[#eef4ff] text-[#004ac6]" : "border-[#e0e4eb] bg-white text-[#64748b]"}`}>
                {index + 1}. {label}
              </div>
            );
          })}
        </div>

        <div className="mt-6 grid gap-4 rounded-2xl bg-[#f7f9fb] p-4 text-sm text-[#434655] sm:p-5">
          <div className="flex flex-col justify-between gap-1 sm:flex-row sm:gap-4"><span>Nomor Booking</span><strong className="text-[#191c1e]">{booking.id}</strong></div>
          <div className="flex flex-col justify-between gap-1 sm:flex-row sm:gap-4"><span>Tanggal Masuk</span><strong className="text-[#191c1e]">{new Date(booking.tanggal).toLocaleDateString("id-ID")}</strong></div>
          <div className="flex flex-col justify-between gap-1 sm:flex-row sm:gap-4"><span>Pemilik</span><strong className="text-[#191c1e]">{booking.kos.pemilik?.nama ?? "-"}</strong></div>
          {bill && (
            <>
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:gap-4"><span>Jatuh Tempo</span><strong className="text-[#191c1e]">{bill.dueDate}</strong></div>
              {bill.note && <div className="rounded-xl bg-white p-3 leading-6 text-[#64748b]">{bill.note}</div>}
            </>
          )}
          <div className="flex flex-col justify-between gap-1 border-t border-[#d9dee5] pt-4 text-[18px] sm:flex-row sm:gap-4"><span>Total</span><strong className="font-display text-[#004ac6]">{bill?.amount ?? `Rp ${total.toLocaleString("id-ID")}`}</strong></div>
        </div>

        {!isPaid && step === 1 && (
          <button onClick={() => setStep(2)} className="mt-6 h-12 w-full rounded-xl bg-[#004ac6] text-sm font-bold text-white hover:bg-[#003fa8]">Pilih Metode Pembayaran</button>
        )}

        {!isPaid && step === 2 && (
          <div className="mt-6 space-y-4">
            <div className="grid gap-3 sm:grid-cols-3">
              {["Transfer Bank", "E-Wallet", "Virtual Account"].map((item) => (
                <button key={item} onClick={() => setMethod(item)} className={`h-12 rounded-xl border text-sm font-bold ${method === item ? "border-[#004ac6] bg-[#eef4ff] text-[#004ac6]" : "border-[#c3c6d7] bg-white text-[#434655]"}`}>
                  {item}
                </button>
              ))}
            </div>
            <div className="rounded-xl border border-[#e0e4eb] bg-white p-4 text-sm leading-6 text-[#64748b]">
              Metode terpilih: <strong className="text-[#191c1e]">{method}</strong>. Ini simulasi frontend, jadi pembayaran akan langsung dicatat setelah tombol konfirmasi ditekan.
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <button onClick={() => setStep(1)} className="h-12 rounded-xl border border-[#c3c6d7] text-sm font-bold text-[#434655]">Kembali</button>
              <button onClick={payBooking} className="h-12 rounded-xl bg-[#004ac6] text-sm font-bold text-white hover:bg-[#003fa8]">Konfirmasi Pembayaran</button>
            </div>
          </div>
        )}

        {isPaid ? (
          <div className="mt-6 rounded-xl bg-[#dcfce7] p-4 text-sm font-semibold text-[#15803d]">Pembayaran berhasil dicatat menggunakan {method}. Booking Anda sudah masuk tahap selesai.</div>
        ) : null}

        <div className="mt-4 flex justify-center">
          <Link href="/booking" className="text-sm font-bold text-[#004ac6]">Kembali ke Booking Saya</Link>
        </div>
      </section>
    </main>
  );
}

export default function PaymentPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f7f9fb]" />}>
      <PaymentContent />
    </Suspense>
  );
}
