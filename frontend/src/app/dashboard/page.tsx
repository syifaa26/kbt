"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { KOSTS } from "@/lib/kost-data";
import type { BookingWithKos } from "@/lib/booking-api";
import { getChatConversations, type ChatConversation } from "@/lib/chat-api";
import UserSidebar from "@/components/dashboard/UserSidebar";

type StoredUser = {
  id: string;
  nama: string;
  email: string;
  role: "PENCARI" | "PEMILIK";
};

type PaymentRecord = {
  bookingId: string;
  method: string;
  status: "PAID";
  paidAt: string;
};

type OwnerBill = {
  id: string;
  bookingId: string;
  userId?: string;
  category?: string;
  amount: string;
  dueDate: string;
  note: string;
  status: "TERKIRIM" | "LUNAS";
};

function money(value: number) {
  return `Rp ${value.toLocaleString("id-ID")}`;
}

function readPayments(): string[] {
  const saved = window.localStorage.getItem("kosfinderDummyPayments");
  if (!saved) return [];

  const parsed = JSON.parse(saved) as Array<string | PaymentRecord>;
  return parsed.map((item) => typeof item === "string" ? item : item.bookingId);
}

function readBills(): OwnerBill[] {
  const saved = window.localStorage.getItem("kosfinderOwnerBills");
  return saved ? (JSON.parse(saved) as OwnerBill[]) : [];
}

function readBookings(userId: string): BookingWithKos[] {
  const saved = window.localStorage.getItem("kosfinderDummyBookings");
  const bookings = saved ? (JSON.parse(saved) as BookingWithKos[]) : [];
  return bookings.filter((booking) => booking.userId === userId);
}

function StatusBadge({ label, tone }: { label: string; tone: "blue" | "green" | "orange" | "red" }) {
  const tones = {
    blue: "bg-[#dbeafe] text-[#004ac6]",
    green: "bg-[#dcfce7] text-[#15803d]",
    orange: "bg-[#ffedd5] text-[#f97316]",
    red: "bg-[#fee2e2] text-[#dc2626]",
  };

  return <span className={`rounded-full px-3 py-1 text-xs font-bold ${tones[tone]}`}>{label}</span>;
}

function DashboardIcon({ name }: { name: "bell" | "chat" | "receipt" }) {
  const cls = "h-5 w-5";
  if (name === "bell") return <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M15 17H9m9-2V9a6 6 0 1 0-12 0v6l-2 2h16l-2-2Zm-8 4h4" /></svg>;
  if (name === "chat") return <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M4 5h16v11H8l-4 4V5Z" /></svg>;
  if (name === "receipt") return <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M7 3h10a2 2 0 0 1 2 2v16l-3-2-2 2-2-2-2 2-2-2-3 2V5a2 2 0 0 1 2-2Zm3 6h4m-4 4h6m-6 4h3" /></svg>;
  return null;
}

export default function UserDashboardPage() {
  const [user, setUser] = useState<StoredUser | null>(null);
  const [bookings, setBookings] = useState<BookingWithKos[]>([]);
  const [paidBookingIds, setPaidBookingIds] = useState<string[]>([]);
  const [bills, setBills] = useState<OwnerBill[]>([]);
  const [conversations, setConversations] = useState<ChatConversation[]>([]);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const savedToken = window.localStorage.getItem("kosfinderToken") ?? "";
      const savedUser = window.localStorage.getItem("kosfinderUser");
      const parsedUser = savedUser ? (JSON.parse(savedUser) as StoredUser) : null;

      if (!savedToken || !parsedUser || parsedUser.role !== "PENCARI") {
        window.location.replace("/login");
        return;
      }

      setUser(parsedUser);
      setBookings(readBookings(parsedUser.id));
      setPaidBookingIds(readPayments());
      setBills(readBills().filter((bill) => !bill.userId || bill.userId === parsedUser.id));
      getChatConversations(savedToken)
        .then(setConversations)
        .catch(() => setConversations([]))
        .finally(() => setLoaded(true));
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const latestBooking = bookings[0] ?? null;
  const activeBooking = bookings.find((booking) => booking.status === "DISETUJUI") ?? latestBooking;
  const activeKost = activeBooking ? KOSTS.find((kost) => kost.id === activeBooking.kosId) : null;
  const unpaidBill = bills.find((bill) => bill.status !== "LUNAS");
  const latestConversation = conversations[0] ?? null;
  const notificationCount = (unpaidBill ? 1 : 0) + conversations.length + bookings.filter((booking) => booking.status === "PENDING").length;

  if (!loaded || !user) {
    return <div className="grid min-h-screen place-items-center bg-[#f7f9fb] text-sm font-medium text-[#64748b]">Menyiapkan dashboard pencari kos...</div>;
  }

  return (
    <div className="min-h-screen bg-[#f7f9fb]">
      <div className="grid min-h-screen lg:grid-cols-[280px_1fr]">
        <UserSidebar user={user} active="dashboard" />

        <main className="min-w-0 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
          <div className="mb-7 flex items-start justify-between gap-4">
            <div>
              <h1 className="font-display text-[28px] font-bold leading-9 text-[#191c1e] sm:text-[32px] sm:leading-10">Halo, {user.nama.split(" ")[0]}!</h1>
              <p className="mt-2 text-[16px] leading-6 text-[#64748b]">Ringkasan akun, tagihan, dan pesan terbaru Anda.</p>
            </div>
            <div className="relative">
              <button onClick={() => setNotificationOpen((open) => !open)} className="relative grid h-10 w-10 place-items-center rounded-full border border-[#e0e4eb] bg-white text-[#004ac6] shadow-sm" aria-label="Buka notifikasi">
                <DashboardIcon name="bell" />
                {notificationCount > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-[#dc2626] px-1 text-[10px] font-bold text-white">{notificationCount}</span>}
              </button>
              {notificationOpen && (
                <div className="absolute right-0 z-20 mt-3 w-[min(320px,calc(100vw-2rem))] rounded-2xl border border-[#e0e4eb] bg-white p-4 shadow-[0_20px_45px_rgba(15,23,42,0.16)]">
                  <p className="font-display text-[18px] font-bold text-[#191c1e]">Notifikasi</p>
                  <div className="mt-3 space-y-3">
                    {notificationCount === 0 && <p className="rounded-xl bg-[#f7f9fb] p-3 text-sm text-[#64748b]">Belum ada notifikasi baru.</p>}
                    {unpaidBill && (
                      <Link href={`/payment?booking=${unpaidBill.bookingId}`} className="block rounded-xl bg-[#eef4ff] p-3 text-sm hover:bg-[#dbeafe]">
                        <span className="font-bold text-[#004ac6]">Tagihan menunggu pembayaran</span>
                        <span className="mt-1 block text-[#64748b]">{unpaidBill.amount} jatuh tempo {unpaidBill.dueDate}</span>
                      </Link>
                    )}
                    {bookings.filter((booking) => booking.status === "PENDING").slice(0, 2).map((booking) => (
                      <Link key={booking.id} href="/booking" className="block rounded-xl bg-[#fff7ed] p-3 text-sm hover:bg-[#ffedd5]">
                        <span className="font-bold text-[#f97316]">Booking menunggu konfirmasi</span>
                        <span className="mt-1 block text-[#64748b]">{booking.kos.nama}</span>
                      </Link>
                    ))}
                    {latestConversation && (
                      <Link href={`/chat?userId=${latestConversation.user.id}&name=${encodeURIComponent(latestConversation.user.nama)}`} className="block rounded-xl bg-[#f7f9fb] p-3 text-sm hover:bg-[#eef4ff]">
                        <span className="font-bold text-[#191c1e]">Pesan dari {latestConversation.user.nama}</span>
                        <span className="mt-1 block truncate text-[#64748b]">{latestConversation.latestMessage.pesan}</span>
                      </Link>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          <section className="grid gap-6 xl:grid-cols-[1fr_320px]">
            <div className="rounded-2xl border border-[#e0e4eb] bg-white p-4 shadow-[0_10px_25px_rgba(15,23,42,0.05)] sm:p-6">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <h2 className="font-display text-[22px] font-bold text-[#191c1e]">Kos Aktif Saat Ini</h2>
                {activeBooking && <StatusBadge label={paidBookingIds.includes(activeBooking.id) ? "Aktif" : activeBooking.status === "PENDING" ? "Menunggu" : "Diterima"} tone={paidBookingIds.includes(activeBooking.id) ? "green" : activeBooking.status === "PENDING" ? "orange" : "blue"} />}
              </div>

              {activeBooking ? (
                <div className="mt-5 grid gap-5 md:grid-cols-[190px_1fr]">
                  <div className="overflow-hidden rounded-xl bg-[#e6e8ea]">
                    <img src={activeKost?.imageUrl ?? "/images/kost-effata.png"} alt={activeBooking.kos.nama} className="h-48 w-full object-cover md:h-full" />
                  </div>
                  <div>
                    <h3 className="font-display text-[24px] font-bold text-[#191c1e]">{activeBooking.kos.nama}</h3>
                    <p className="mt-1 text-sm text-[#64748b]">{activeKost?.address ?? activeBooking.kos.deskripsi}</p>
                    <div className="mt-5 grid gap-3 text-sm text-[#434655] sm:grid-cols-2">
                      <div className="rounded-xl bg-[#f7f9fb] p-3">
                        <p className="text-xs font-bold uppercase text-[#64748b]">Tanggal Masuk</p>
                        <p className="mt-1 font-bold text-[#191c1e]">{new Date(activeBooking.tanggal).toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" })}</p>
                      </div>
                      <div className="rounded-xl bg-[#f7f9fb] p-3">
                        <p className="text-xs font-bold uppercase text-[#64748b]">Harga Sewa</p>
                        <p className="mt-1 font-bold text-[#191c1e]">{money(activeBooking.kos.harga)}/bulan</p>
                      </div>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <Link href="/booking" className="inline-flex h-10 items-center rounded-lg bg-[#0b55d9] px-4 text-sm font-bold text-white">Lihat Booking</Link>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-5 rounded-xl border border-dashed border-[#d5dbe5] bg-[#f7f9fb] p-8 text-center">
                  <p className="font-display text-[22px] font-bold text-[#191c1e]">Belum ada kos aktif</p>
                  <p className="mt-2 text-sm text-[#64748b]">Mulai cari kos favorit, chat pemilik, lalu ajukan booking saat sudah cocok.</p>
                  <Link href="/dashboard/search" className="mt-5 inline-flex h-11 items-center justify-center rounded-lg bg-[#0b55d9] px-5 text-sm font-bold text-white">Cari Kos</Link>
                </div>
              )}
            </div>

            <div className="rounded-2xl bg-[#0b55d9] p-5 text-white shadow-[0_16px_35px_rgba(0,74,198,0.24)] sm:p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-white/85">
                <DashboardIcon name="receipt" />
                Ringkasan Tagihan
              </div>
              <p className="font-display mt-8 text-[34px] font-bold leading-none sm:text-[42px]">{unpaidBill?.amount ?? "Rp 0"}</p>
              <p className="mt-3 text-sm text-white/80">{unpaidBill ? `Jatuh tempo ${unpaidBill.dueDate}` : "Tidak ada tagihan yang menunggu pembayaran."}</p>
              <Link href={unpaidBill ? `/payment?booking=${unpaidBill.bookingId}` : "/booking"} className="mt-8 inline-flex h-11 w-full items-center justify-center rounded-xl bg-white text-sm font-bold text-[#0b55d9]">
                {unpaidBill ? "Bayar Sekarang" : "Lihat Booking"}
              </Link>
            </div>
          </section>

          <section className="mt-6 rounded-2xl border border-[#e0e4eb] bg-white p-4 shadow-[0_10px_25px_rgba(15,23,42,0.05)] sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-[22px] font-bold text-[#191c1e]">Pesan Terbaru</h2>
              <Link href="/chat" className="text-sm font-bold text-[#004ac6]">Buka Semua</Link>
            </div>
            <div className="mt-5 grid gap-4 xl:grid-cols-2">
              {conversations.length === 0 && <p className="rounded-xl bg-[#f7f9fb] p-4 text-sm text-[#64748b]">Belum ada percakapan. Chat pemilik dari halaman detail kos untuk mulai bertanya.</p>}
              {conversations.slice(0, 4).map((conversation) => (
                <Link key={conversation.user.id} href={`/chat?userId=${conversation.user.id}&name=${encodeURIComponent(conversation.user.nama)}`} className="flex gap-3 rounded-xl border border-[#eceef0] p-3 hover:border-[#bfdbfe]">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#dbeafe] font-bold text-[#004ac6]">{conversation.user.nama.charAt(0)}</span>
                  <span className="min-w-0">
                    <span className="block font-bold text-[#191c1e]">{conversation.user.nama}</span>
                    <span className="block truncate text-sm text-[#64748b]">{conversation.latestMessage.pesan}</span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
