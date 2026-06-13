"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getMyBookings, type BookingWithKos } from "@/lib/booking-api";

type OwnerBill = {
  id: string;
  bookingId: string;
  category?: string;
  amount: string;
  dueDate: string;
  note: string;
  status: "TERKIRIM" | "LUNAS";
};

function buildChatHref(booking: BookingWithKos) {
  const params = new URLSearchParams({
    booking: booking.id,
    kost: booking.kosId,
  });

  if (booking.kos.pemilik?.id) {
    params.set("userId", booking.kos.pemilik.id);
  }

  return `/chat?${params.toString()}`;
}

function getStatusDisplay(status: BookingWithKos["status"]) {
  if (status === "DISETUJUI") {
    return {
      label: "DITERIMA - LANJUT PAYMENT",
      className: "bg-[#dcfce7] text-[#15803d]",
      description: "Pengajuan Anda diterima pemilik. Silakan lanjutkan pembayaran untuk mengamankan kamar.",
    };
  }

  if (status === "DITOLAK") {
    return {
      label: "DITOLAK",
      className: "bg-[#fee2e2] text-[#dc2626]",
      description: "Pengajuan ini ditolak pemilik. Anda bisa memilih kos lain tanpa mengirim ulang data yang sama.",
    };
  }

  return {
    label: "MENUNGGU TINJAUAN",
    className: "bg-[rgba(250,204,21,0.16)] text-[#946b00]",
    description: "Pengajuan sudah terkirim dan sedang menunggu keputusan pemilik kos.",
  };
}

function getPaidBookingIds(): string[] {
  const saved = window.localStorage.getItem("kosfinderDummyPayments");
  if (!saved) return [];

  const parsed = JSON.parse(saved) as Array<string | { bookingId: string }>;
  return parsed.map((item) => typeof item === "string" ? item : item.bookingId);
}

function getOwnerBills(): OwnerBill[] {
  const saved = window.localStorage.getItem("kosfinderOwnerBills");
  return saved ? (JSON.parse(saved) as OwnerBill[]) : [];
}

export default function BookingList() {
  const [bookings, setBookings] = useState<BookingWithKos[]>([]);
  const [paidBookingIds, setPaidBookingIds] = useState<string[]>([]);
  const [ownerBills, setOwnerBills] = useState<OwnerBill[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const token = window.localStorage.getItem("kosfinderToken");

      if (!token) {
        setBookings([]);
        setError("Silakan login untuk melihat riwayat booking.");
        setLoaded(true);
        return;
      }

      getMyBookings(token)
        .then((data) => {
          setBookings(data);
          setPaidBookingIds(getPaidBookingIds());
          setOwnerBills(getOwnerBills());
          setError("");
        })
        .catch((caughtError) => {
          setBookings([]);
          setError(caughtError instanceof Error ? caughtError.message : "Gagal mengambil data booking.");
        })
        .finally(() => setLoaded(true));
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  if (!loaded) {
    return (
      <section className="rounded-2xl border border-[rgba(195,198,215,0.3)] bg-white p-8 text-center shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
        <div className="mx-auto h-16 w-16 animate-pulse rounded-full bg-[#e6e8ea]" />
        <p className="mt-5 text-sm font-medium text-[#64748b]">Memuat riwayat booking...</p>
      </section>
    );
  }

  if (error || bookings.length === 0) {
    return (
      <section className="rounded-2xl border border-[rgba(195,198,215,0.3)] bg-white p-8 text-center shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[rgba(0,74,198,0.08)] text-[#004ac6]">
          <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h8m-8 4h8m-8 4h5M5 3h14a2 2 0 0 1 2 2v14l-4-2-4 2-4-2-4 2V5a2 2 0 0 1 2-2Z" />
          </svg>
        </div>
        <h2 className="font-display mt-5 text-[24px] font-bold leading-8 text-[#191c1e]">Belum Ada Booking</h2>
        <p className="mx-auto mt-2 max-w-[440px] text-sm leading-6 text-[#64748b]">
          {error || "Booking akan muncul di sini setelah Anda memilih kos dan mengirim pengajuan."}
        </p>
        <Link href="/dashboard/search" className="mt-6 inline-flex h-12 items-center justify-center rounded-xl bg-[#004ac6] px-6 text-sm font-semibold tracking-[0.7px] text-white hover:bg-[#003fa8]">
          Cari Kos
        </Link>
      </section>
    );
  }

  return (
    <div className="space-y-4">
      {bookings.map((booking) => {
        const isInitialPaid = paidBookingIds.includes(booking.id);
        const bill = ownerBills.find((item) => item.bookingId === booking.id);
        const status = isInitialPaid && (!bill || bill.status === "LUNAS")
          ? {
              label: "PEMBAYARAN BERHASIL",
              className: "bg-[#dcfce7] text-[#15803d]",
              description: "Pembayaran sudah tercatat. Simpan informasi booking ini untuk proses masuk kos.",
            }
          : getStatusDisplay(booking.status);

        return (
          <article key={booking.id} className="flex flex-col gap-4 rounded-2xl border border-[rgba(195,198,215,0.3)] bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.05)] sm:flex-row">
            <div className="grid h-32 w-full place-items-center rounded-xl bg-[rgba(0,74,198,0.08)] text-[#004ac6] sm:w-44">
              <svg className="h-10 w-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-7h6v7M9 10h.01M15 10h.01" />
              </svg>
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.7px] text-[#64748b]">Booking #{booking.id.slice(0, 8).toUpperCase()}</p>
                  <h2 className="font-display mt-1 text-[22px] font-bold leading-8 text-[#191c1e]">{booking.kos.nama}</h2>
                </div>
                <span className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${status.className}`}>{status.label}</span>
              </div>
              <p className="mt-3 rounded-xl bg-[#f7f9fb] px-4 py-3 text-sm leading-6 text-[#64748b]">{status.description}</p>
              {bill && bill.status !== "LUNAS" && (
                <div className="mt-3 rounded-xl border border-[#bfdbfe] bg-[#eff6ff] px-4 py-3 text-sm leading-6 text-[#434655]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <strong className="text-[#191c1e]">Tagihan dari pemilik</strong>
                    {bill.category && <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[#004ac6]">{bill.category}</span>}
                    <span className="font-display text-[18px] font-bold text-[#004ac6]">{bill.amount}</span>
                  </div>
                  <p className="mt-1 text-[#64748b]">Jatuh tempo: {bill.dueDate}</p>
                  {bill.note && <p className="mt-1 text-[#64748b]">{bill.note}</p>}
                </div>
              )}
              <div className="mt-4 grid gap-3 text-sm text-[#434655] sm:grid-cols-3">
                <span>Rp {booking.kos.harga.toLocaleString("id-ID")}/bln</span>
                <span>Masuk {new Date(booking.tanggal).toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" })}</span>
                <span>Pemilik {booking.kos.pemilik?.nama ?? "-"}</span>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href={buildChatHref(booking)} className="inline-flex h-10 items-center justify-center rounded-lg border border-[#004ac6] px-4 text-sm font-semibold text-[#004ac6] hover:bg-[#eef4ff]">
                  Chat Pemilik
                </Link>
                {booking.status === "DISETUJUI" && (!isInitialPaid || (bill && bill.status !== "LUNAS")) && (
                  <Link href={`/payment?booking=${booking.id}`} className="inline-flex h-10 items-center justify-center rounded-lg bg-[#004ac6] px-4 text-sm font-semibold text-white hover:bg-[#003fa8]">
                    {bill && bill.status !== "LUNAS" ? "Bayar Tagihan" : "Lanjut Payment"}
                  </Link>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
