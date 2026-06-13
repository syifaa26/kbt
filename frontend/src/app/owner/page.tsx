"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { KOSTS } from "@/lib/kost-data";
import type { BookingWithKos } from "@/lib/booking-api";

type StoredUser = {
  id: string;
  nama: string;
  email: string;
  role: "PENCARI" | "PEMILIK";
};

type OwnerTab = "dashboard" | "transactions" | "properties" | "rooms";
type BookingActionStatus = "PENDING" | "DITERIMA" | "DITOLAK";
type RoomStatus = "Available" | "Occupied" | "Maintenance";

type BookingRow = {
  id: string;
  userId: string;
  name: string;
  email: string;
  property: string;
  kosId: string;
  room: string;
  checkIn: string;
  duration: string;
  status: BookingActionStatus;
};

type BillRow = {
  id: string;
  bookingId: string;
  userId: string;
  tenantName: string;
  property: string;
  room: string;
  category: string;
  amount: string;
  dueDate: string;
  note: string;
  status: "TERKIRIM" | "LUNAS";
};

const BILL_CATEGORIES = ["Sewa Baru", "Perpanjangan Sewa", "Tambahan", "Denda / Lain-lain"];

type PropertyRow = {
  id: string;
  name: string;
  location: string;
  price: string;
  income: string;
  occupancy: string;
  progress: number;
  status: "Tersedia" | "Penuh" | "Sisa 2 Kamar";
  type: "Campur" | "Putri" | "Putra" | "";
  image: string;
  rooms: number;
  availableRooms: number;
};

type RoomRow = {
  id: string;
  name: string;
  location: string;
  price: string;
  rating: number;
  status: RoomStatus;
  image: string;
  facilities: string[];
};

const baseProperties: PropertyRow[] = [
  {
    id: "p1",
    name: "Kos Exclusive Menteng",
    location: "Menteng, Jakarta Pusat",
    price: "Rp 4.5M",
    income: "Rp 81.000.000",
    occupancy: "18/20",
    progress: 90,
    status: "Tersedia",
    type: "Campur",
    image: "/images/hero-kost.png",
    rooms: 20,
    availableRooms: 2,
  },
  {
    id: "p2",
    name: "Griya Hijau BSD",
    location: "BSD City, Tangerang Selatan",
    price: "Rp 2.8M",
    income: "Rp 33.600.000",
    occupancy: "12/12",
    progress: 100,
    status: "Penuh",
    type: "Putri",
    image: "/images/kost-effata.png",
    rooms: 12,
    availableRooms: 0,
  },
  {
    id: "p3",
    name: "Urban Living Setiabudi",
    location: "Setiabudi, Jakarta Selatan",
    price: "Rp 3.2M",
    income: "Rp 57.600.000",
    occupancy: "16/18",
    progress: 88,
    status: "Sisa 2 Kamar",
    type: "Putra",
    image: "/images/kost-3g.png",
    rooms: 18,
    availableRooms: 2,
  },
];

function readProperties(): PropertyRow[] {
  if (typeof window === "undefined") return baseProperties;
  const saved = window.localStorage.getItem("kosfinderOwnerProperties");
  return saved ? (JSON.parse(saved) as PropertyRow[]) : baseProperties;
}

function saveProperties(properties: PropertyRow[]) {
  window.localStorage.setItem("kosfinderOwnerProperties", JSON.stringify(properties));
}

function readBookings(): BookingWithKos[] {
  if (typeof window === "undefined") return [];
  const saved = window.localStorage.getItem("kosfinderDummyBookings");
  return saved ? (JSON.parse(saved) as BookingWithKos[]) : [];
}

function readUsers(): StoredUser[] {
  if (typeof window === "undefined") return [];
  const saved = window.localStorage.getItem("kosfinderDummyUsers");
  return saved ? (JSON.parse(saved) as StoredUser[]) : [];
}

function readPaymentIds(): string[] {
  if (typeof window === "undefined") return [];
  const saved = window.localStorage.getItem("kosfinderDummyPayments");
  if (!saved) return [];

  const parsed = JSON.parse(saved) as Array<string | { bookingId: string }>;
  return parsed.map((item) => typeof item === "string" ? item : item.bookingId);
}

function readBills(): BillRow[] {
  if (typeof window === "undefined") return [];
  const saved = window.localStorage.getItem("kosfinderOwnerBills");
  return saved ? (JSON.parse(saved) as BillRow[]) : [];
}

function saveBills(bills: BillRow[]) {
  window.localStorage.setItem("kosfinderOwnerBills", JSON.stringify(bills));
}

function buildRoomRows(extraCount: number): RoomRow[] {
  const rows = [...KOSTS, ...KOSTS.slice(0, 2)].map((kost, index) => ({
    id: `room-${index + 1}`,
    name: kost.name,
    location: kost.location,
    price: kost.price,
    rating: Math.max(3.7, Number((kost.rating - (index % 3) * 0.2).toFixed(1))),
    status: (index % 5 === 0 ? "Maintenance" : index % 2 === 0 ? "Available" : "Occupied") as RoomStatus,
    image: kost.imageUrl,
    facilities: kost.facilities,
  }));

  for (let index = 0; index < extraCount; index += 1) {
    rows.unshift({
      id: `new-room-${index + 1}`,
      name: `Kamar Baru ${index + 1}`,
      location: "Balikpapan Utara",
      price: "Rp 750rb",
      rating: 4.1,
      status: "Available",
      image: "/images/kost-effata.png",
      facilities: ["WiFi", "AC"],
    });
  }

  return rows;
}

function Icon({ name }: { name: "grid" | "building" | "bed" | "logout" | "calendar" | "plus" | "search" | "filter" | "sort" | "money" | "users" | "repair" | "receipt" | "send" }) {
  const cls = "h-5 w-5";
  if (name === "building") return <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M4 21V7l8-4 8 4v14M8 21v-8h8v8M8 9h.01M12 9h.01M16 9h.01" /></svg>;
  if (name === "bed") return <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M4 18V8m0 6h16m0 4V9a3 3 0 0 0-3-3h-5v8m-8 0V9h5a3 3 0 0 1 3 3v2" /></svg>;
  if (name === "logout") return <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M10 17l5-5-5-5M15 12H3m6 9h9a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3H9" /></svg>;
  if (name === "calendar") return <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M8 7V3m8 4V3M5 11h14M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2Z" /></svg>;
  if (name === "plus") return <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M12 5v14M5 12h14" /></svg>;
  if (name === "search") return <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="m21 21-5.8-5.8M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z" /></svg>;
  if (name === "filter") return <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M4 6h16M7 12h10M10 18h4" /></svg>;
  if (name === "sort") return <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M7 7h10M7 12h7M7 17h4" /></svg>;
  if (name === "money") return <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M4 7h16v10H4zM8 12h.01M16 12h.01M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" /></svg>;
  if (name === "users") return <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M16 11a4 4 0 1 0-8 0m8 0a4 4 0 0 1-8 0m8 0h1a3 3 0 0 1 3 3v2M8 11H7a3 3 0 0 0-3 3v2" /></svg>;
  if (name === "repair") return <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="m14 7 3 3M5 19l6-6m2-8 6 6-8 8H5v-6l8-8Z" /></svg>;
  if (name === "receipt") return <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M7 3h10a2 2 0 0 1 2 2v16l-3-2-2 2-2-2-2 2-2-2-3 2V5a2 2 0 0 1 2-2Zm3 6h4m-4 4h6m-6 4h3" /></svg>;
  if (name === "send") return <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="m4 12 16-8-5 16-3-7-8-1Zm8 1 8-9" /></svg>;
  return <svg className={cls} fill="currentColor" viewBox="0 0 24 24"><path d="M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 0h7v7h-7v-7Z" /></svg>;
}

function Sidebar({ user, activeTab, setActiveTab }: { user: StoredUser; activeTab: OwnerTab; setActiveTab: (tab: OwnerTab) => void }) {
  const nav = [
    { id: "dashboard" as const, label: "Dashboard", icon: "grid" as const },
    { id: "transactions" as const, label: "Transaksi", icon: "receipt" as const },
    { id: "properties" as const, label: "Daftar Properti", icon: "building" as const },
    { id: "rooms" as const, label: "Manajemen Kamar", icon: "bed" as const },
  ];

  function logout() {
    window.localStorage.removeItem("kosfinderToken");
    window.localStorage.removeItem("kosfinderUser");
    window.location.assign("/login");
  }

  return (
    <aside className="flex flex-col gap-4 border-b border-[#e6e8ea] bg-white px-4 py-4 shadow-[0_4px_20px_rgba(15,23,42,0.04)] lg:min-h-screen lg:w-[240px] lg:shrink-0 lg:border-b-0 lg:border-r lg:px-5 lg:py-8 lg:shadow-[1px_0_3px_rgba(15,23,42,0.04)]">
      <div className="flex min-w-0 items-center gap-3 px-1 lg:px-2">
        <div className="grid h-11 w-11 place-items-center rounded-full bg-[#dbe1ff] text-sm font-bold text-[#004ac6]">
          {user.nama.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0">
          <p className="font-display truncate text-[18px] font-bold leading-6 text-[#004ac6]">{user.nama}</p>
          <p className="text-xs font-medium text-[#434655]">Pemilik Kos</p>
        </div>
      </div>

      <nav className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:mx-0 lg:mt-14 lg:block lg:space-y-3 lg:overflow-visible lg:px-0 lg:pb-0">
        {nav.map((item) => {
          const active = activeTab === item.id;
          return (
            <button key={item.id} onClick={() => setActiveTab(item.id)} className={`flex h-11 shrink-0 items-center gap-3 rounded-xl px-3 text-sm font-bold tracking-[0.4px] transition lg:w-full ${active ? "bg-[#2563eb] text-white" : "text-[#434655] hover:bg-[#f2f4f6]"}`}>
              <Icon name={item.icon} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <button onClick={logout} className="flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-bold tracking-[0.4px] text-[#191c1e] hover:bg-[#f2f4f6] lg:mt-auto">
        <Icon name="logout" />
        Logout
      </button>
    </aside>
  );
}

function DashboardView({ user, bookingRows, showAllBookings, setShowAllBookings, monthLabel, onUpdateStatus }: {
  user: StoredUser;
  bookingRows: BookingRow[];
  showAllBookings: boolean;
  setShowAllBookings: (show: boolean) => void;
  monthLabel: string;
  onUpdateStatus: (id: string, status: BookingActionStatus) => void;
}) {
  const [selectedBooking, setSelectedBooking] = useState<BookingRow | null>(null);
  const pendingRows = bookingRows.filter((booking) => booking.status === "PENDING");
  const visibleRows = showAllBookings ? pendingRows : pendingRows.slice(0, 3);

  function handleUpdateStatus(id: string, status: BookingActionStatus) {
    onUpdateStatus(id, status);
    setSelectedBooking(null);
  }

  return (
    <>
      <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <h1 className="font-display text-[32px] font-semibold leading-10 text-[#191c1e]">Selamat datang, <span className="font-bold">{user.nama}!</span></h1>
        <div className="inline-flex h-10 w-fit items-center gap-2 rounded-lg border border-[#c3c6d7] bg-white px-4 text-sm font-bold text-[#191c1e]"><Icon name="calendar" /> {monthLabel}</div>
      </div>

      <section className="grid gap-6 md:grid-cols-3">
        <div className="rounded-xl border border-[#e0e4eb] bg-white p-6 text-[#191c1e] shadow-[0_8px_22px_rgba(15,23,42,0.08)] transition hover:-translate-y-0.5">
          <Icon name="money" />
          <p className="mt-5 text-sm text-[#64748b]">Total Pendapatan</p>
          <p className="font-display mt-3 text-[26px] font-bold text-[#004ac6]">Rp 142.500.000</p>
        </div>
        <div className="rounded-xl border border-[#e0e4eb] bg-white p-6 shadow-[0_8px_22px_rgba(15,23,42,0.08)] transition hover:-translate-y-0.5">
          <span className="float-right rounded-md bg-[#dcfce7] px-2 py-1 text-[10px] font-bold text-[#16a34a]">Optimal</span>
          <Icon name="users" />
          <p className="mt-5 text-sm text-[#64748b]">Rata-rata Okupansi</p>
          <p className="font-display mt-3 text-[26px] font-bold text-[#191c1e]">94% <span className="text-sm font-normal text-[#64748b]">(58/62 Kamar)</span></p>
        </div>
        <button onClick={() => setShowAllBookings(true)} className="rounded-xl border border-[#e0e4eb] bg-white p-6 text-left shadow-[0_8px_22px_rgba(15,23,42,0.08)] transition hover:-translate-y-0.5">
          <span className="float-right rounded-md bg-[#f2f4f6] px-2 py-1 text-[10px] font-bold text-[#434655]">{pendingRows.length} Menunggu</span>
          <Icon name="calendar" />
          <p className="mt-5 text-sm text-[#64748b]">Booking Baru</p>
          <p className="font-display mt-3 text-[26px] font-bold text-[#191c1e]">{pendingRows.length} <span className="text-sm font-normal text-[#64748b]">Perlu ditinjau</span></p>
        </button>
      </section>

      <section className="mt-9 grid gap-6 xl:grid-cols-[1fr_300px]">
        <div className="rounded-xl bg-white p-4 shadow-[0_8px_22px_rgba(15,23,42,0.06)] sm:p-6">
          <div className="mb-5 flex flex-col justify-between gap-3 border-b border-[#e6e8ea] pb-4 sm:flex-row sm:items-center">
            <h2 className="font-display text-[24px] font-bold text-[#191c1e]">Permintaan Booking</h2>
            <button onClick={() => setShowAllBookings(!showAllBookings)} className="w-fit text-sm font-bold text-[#004ac6]">{showAllBookings ? "Ringkas" : "Lihat Semua"}</button>
          </div>
          <div className="space-y-4">
            {visibleRows.length === 0 && (
              <div className="rounded-lg border border-dashed border-[#d5dbe5] bg-[#f7f9fb] p-8 text-center">
                <p className="font-display text-[20px] font-bold text-[#191c1e]">Belum ada permintaan baru</p>
                <p className="mt-2 text-sm text-[#64748b]">Pengajuan booking dari pencari kos akan muncul di sini untuk ditinjau.</p>
              </div>
            )}
            {visibleRows.map((booking) => (
              <div key={booking.id} className="flex flex-col gap-4 rounded-lg border border-[#eceef0] p-3 sm:flex-row sm:items-center">
                <div className="h-[58px] w-[58px] overflow-hidden rounded-lg bg-[#e6e8ea]">
                  <img src="/images/kost-effata.png" alt="" className="h-full w-full object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-[#191c1e]">{booking.name} <span className="ml-2 rounded-full bg-[#ffedd5] px-2 py-0.5 text-[10px] text-[#f97316]">MENUNGGU TINJAUAN</span></p>
                  <p className="truncate text-xs text-[#64748b]">{booking.email}</p>
                  <p className="truncate text-sm text-[#64748b]">{booking.property} - Room {booking.room}</p>
                  <p className="text-xs text-[#64748b]">Check-in: {booking.checkIn} - {booking.duration}</p>
                </div>
                <div className="grid grid-cols-2 gap-2 sm:block sm:space-y-2">
                  <button onClick={() => setSelectedBooking(booking)} className="h-8 rounded-md bg-[#eef4ff] px-3 text-xs font-bold text-[#0b55d9] sm:w-16 sm:px-0">Tinjau</button>
                  <Link href={`/chat?userId=${booking.userId}&kost=${booking.kosId}&booking=${booking.id}&name=${encodeURIComponent(booking.name)}`} className="flex h-8 items-center justify-center rounded-md border border-[#0b55d9] bg-white px-3 text-xs font-bold text-[#0b55d9] sm:w-16 sm:px-0">Chat</Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        <MaintenancePanel />
      </section>

      {selectedBooking && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/30 px-4">
          <section className="w-full max-w-[560px] rounded-2xl bg-white p-6 shadow-[0_20px_50px_rgba(15,23,42,0.22)]">
            <div className="flex items-start justify-between gap-4 border-b border-[#e6e8ea] pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.7px] text-[#004ac6]">Tinjau Permintaan</p>
                <h2 className="font-display mt-1 text-[26px] font-bold text-[#191c1e]">{selectedBooking.name}</h2>
                <p className="text-sm text-[#64748b]">{selectedBooking.email}</p>
              </div>
              <button onClick={() => setSelectedBooking(null)} className="rounded-lg bg-[#f2f4f6] px-3 py-2 text-sm font-bold text-[#434655]">Tutup</button>
            </div>
            <div className="mt-5 grid gap-3 text-sm text-[#434655]">
              <div className="rounded-xl bg-[#f7f9fb] p-4"><span className="font-bold text-[#191c1e]">Kos:</span> {selectedBooking.property}</div>
              <div className="rounded-xl bg-[#f7f9fb] p-4"><span className="font-bold text-[#191c1e]">Kamar:</span> Room {selectedBooking.room}</div>
              <div className="rounded-xl bg-[#f7f9fb] p-4"><span className="font-bold text-[#191c1e]">Tanggal Masuk:</span> {selectedBooking.checkIn}</div>
              <div className="rounded-xl bg-[#f7f9fb] p-4"><span className="font-bold text-[#191c1e]">Durasi:</span> {selectedBooking.duration}</div>
            </div>
            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <Link href={`/chat?userId=${selectedBooking.userId}&kost=${selectedBooking.kosId}&booking=${selectedBooking.id}&name=${encodeURIComponent(selectedBooking.name)}`} className="inline-flex h-11 items-center justify-center rounded-lg border border-[#0b55d9] px-5 text-sm font-bold text-[#0b55d9]">Chat Dulu</Link>
              <button onClick={() => handleUpdateStatus(selectedBooking.id, "DITOLAK")} className="h-11 rounded-lg bg-[#fee2e2] px-5 text-sm font-bold text-[#dc2626]">Tolak</button>
              <button onClick={() => handleUpdateStatus(selectedBooking.id, "DITERIMA")} className="h-11 rounded-lg bg-[#0b55d9] px-5 text-sm font-bold text-white">Terima & Minta Payment</button>
            </div>
          </section>
        </div>
      )}
    </>
  );
}

function TransactionsView({ bookingRows, paymentIds, bills, setBills, onUpdateStatus }: {
  bookingRows: BookingRow[];
  paymentIds: string[];
  bills: BillRow[];
  setBills: (bills: BillRow[]) => void;
  onUpdateStatus: (id: string, status: BookingActionStatus) => void;
}) {
  const activeRows = bookingRows.filter((booking) => booking.status !== "DITOLAK");
  const waitingPaymentRows = activeRows.filter((booking) => booking.status === "DITERIMA" && !paymentIds.includes(booking.id));
  const pendingRows = activeRows.filter((booking) => booking.status === "PENDING");
  const paidRows = activeRows.filter((booking) => paymentIds.includes(booking.id));
  const billableRows = activeRows.filter((booking) => booking.status === "DITERIMA" && !paymentIds.includes(booking.id));
  const [selectedBookingId, setSelectedBookingId] = useState("");
  const selectedBooking = activeRows.find((booking) => booking.id === selectedBookingId);
  const [billCategory, setBillCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [note, setNote] = useState("");

  function sendBill() {
    if (!selectedBooking || !billCategory || !amount.trim() || !dueDate) return;

    const nextBill: BillRow = {
      id: `bill-${selectedBooking.id}-${bills.length + 1}`,
      bookingId: selectedBooking.id,
      userId: selectedBooking.userId,
      tenantName: selectedBooking.name,
      property: selectedBooking.property,
      room: selectedBooking.room,
      category: billCategory,
      amount: amount.trim(),
      dueDate,
      note: note.trim(),
      status: paymentIds.includes(selectedBooking.id) ? "LUNAS" : "TERKIRIM",
    };
    const nextBills = [nextBill, ...bills];
    setBills(nextBills);
    saveBills(nextBills);
    setSelectedBookingId("");
    setBillCategory("");
    setAmount("");
    setDueDate("");
    setNote("");
  }

  return (
    <>
      <div className="mb-8 flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
        <div>
          <h1 className="font-display text-[32px] font-bold text-[#191c1e]">Transaksi</h1>
          <p className="mt-1 text-[16px] text-[#434655]">Pantau calon penghuni yang masih proses transaksi, menunggu pembayaran, dan tagihan yang sudah dikirim.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-[#ffedd5] bg-[#fff7ed] px-5 py-4">
            <p className="text-xs font-bold uppercase text-[#f97316]">Proses Booking</p>
            <p className="font-display mt-2 text-[26px] font-bold text-[#191c1e]">{pendingRows.length}</p>
          </div>
          <div className="rounded-xl border border-[#bfdbfe] bg-[#eff6ff] px-5 py-4">
            <p className="text-xs font-bold uppercase text-[#004ac6]">Belum Bayar</p>
            <p className="font-display mt-2 text-[26px] font-bold text-[#191c1e]">{waitingPaymentRows.length}</p>
          </div>
          <div className="rounded-xl border border-[#bbf7d0] bg-[#f0fdf4] px-5 py-4">
            <p className="text-xs font-bold uppercase text-[#15803d]">Lunas</p>
            <p className="font-display mt-2 text-[26px] font-bold text-[#191c1e]">{paidRows.length}</p>
          </div>
        </div>
      </div>

      <section className="grid gap-6 xl:grid-cols-[1fr_380px]">
        <div className="rounded-xl bg-white p-6 shadow-[0_8px_22px_rgba(15,23,42,0.06)]">
          <div className="mb-5 flex items-center justify-between border-b border-[#e6e8ea] pb-4">
            <h2 className="font-display text-[24px] font-bold text-[#191c1e]">Antrian Transaksi</h2>
            <span className="text-sm font-semibold text-[#64748b]">{activeRows.length} transaksi aktif</span>
          </div>
          <div className="space-y-4">
            {activeRows.length === 0 && (
              <div className="rounded-lg border border-dashed border-[#d5dbe5] bg-[#f7f9fb] p-8 text-center text-sm text-[#64748b]">Belum ada transaksi aktif dari pencari kos.</div>
            )}
            {activeRows.map((booking) => {
              const isPaid = paymentIds.includes(booking.id);
              const hasBill = bills.some((bill) => bill.bookingId === booking.id);
              const badge = booking.status === "PENDING" ? "PROSES BOOKING" : isPaid ? "LUNAS" : "BELUM BAYAR";

              return (
                <button key={booking.id} onClick={() => setSelectedBookingId(booking.id)} className={`w-full rounded-xl border p-4 text-left transition ${selectedBooking?.id === booking.id ? "border-[#0b55d9] bg-[#eef4ff]" : "border-[#eceef0] bg-white hover:border-[#bfdbfe]"}`}>
                  <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div className="min-w-0">
                      <p className="font-bold text-[#191c1e]">{booking.name}</p>
                      <p className="mt-1 truncate text-sm text-[#64748b]">{booking.property} - Kamar {booking.room}</p>
                      <p className="mt-1 text-xs text-[#64748b]">Check-in {booking.checkIn} - {booking.duration}</p>
                    </div>
                  <div className="flex flex-wrap gap-2 md:justify-end">
                      <span className={`rounded-full px-3 py-1 text-xs font-bold ${isPaid ? "bg-[#dcfce7] text-[#15803d]" : booking.status === "PENDING" ? "bg-[#ffedd5] text-[#f97316]" : "bg-[#dbeafe] text-[#004ac6]"}`}>{badge}</span>
                      {hasBill && <span className="rounded-full bg-[#f2f4f6] px-3 py-1 text-xs font-bold text-[#434655]">TAGIHAN TERKIRIM</span>}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <aside className="rounded-xl bg-white p-6 shadow-[0_8px_22px_rgba(15,23,42,0.06)]">
          {selectedBooking?.status === "PENDING" ? (
            <div>
              <div className="mb-5 border-b border-[#e6e8ea] pb-4">
                <p className="text-xs font-bold uppercase tracking-[0.7px] text-[#f97316]">Tinjau Permintaan Booking</p>
                <h2 className="font-display mt-1 text-[24px] font-bold text-[#191c1e]">{selectedBooking.name}</h2>
                <p className="mt-1 text-sm text-[#64748b]">{selectedBooking.property} - Kamar {selectedBooking.room}</p>
              </div>
              <div className="grid gap-3 text-sm text-[#434655]">
                <div className="rounded-xl bg-[#f7f9fb] p-4"><span className="font-bold text-[#191c1e]">Check-in:</span> {selectedBooking.checkIn}</div>
                <div className="rounded-xl bg-[#f7f9fb] p-4"><span className="font-bold text-[#191c1e]">Durasi:</span> {selectedBooking.duration}</div>
              </div>
              <div className="mt-6 flex flex-col gap-3">
                <button onClick={() => { onUpdateStatus(selectedBooking.id, "DITERIMA"); setSelectedBookingId(""); }} className="h-11 w-full rounded-lg bg-[#0b55d9] text-sm font-bold text-white">Terima & Lanjut Payment</button>
                <button onClick={() => { onUpdateStatus(selectedBooking.id, "DITOLAK"); setSelectedBookingId(""); }} className="h-11 w-full rounded-lg bg-[#fee2e2] text-sm font-bold text-[#dc2626]">Tolak Booking</button>
              </div>
            </div>
          ) : (
            <div>
              <div className="mb-5 border-b border-[#e6e8ea] pb-4">
                <p className="text-xs font-bold uppercase tracking-[0.7px] text-[#004ac6]">Buat Tagihan</p>
                <h2 className="font-display mt-1 text-[24px] font-bold text-[#191c1e]">{selectedBooking?.name ?? "Pilih transaksi"}</h2>
                {selectedBooking && <p className="mt-1 text-sm text-[#64748b]">{selectedBooking.property} - Kamar {selectedBooking.room}</p>}
              </div>
              <label className="block text-xs font-bold uppercase tracking-[0.7px] text-[#64748b]">Ditujukan kepada</label>
              <select
                value={selectedBookingId}
                onChange={(event) => setSelectedBookingId(event.target.value)}
                className="mt-2 h-11 w-full rounded-lg border border-[#c3c6d7] bg-white px-3 text-sm outline-none focus:border-[#004ac6]"
              >
                <option value="">Pilih penghuni / booking</option>
                {billableRows.map((booking) => (
                  <option key={booking.id} value={booking.id}>
                    {booking.name} - {booking.property} - Kamar {booking.room}
                  </option>
                ))}
              </select>
              {billableRows.length === 0 && <p className="mt-2 text-xs leading-5 text-[#dc2626]">Belum ada booking diterima yang menunggu pembayaran. Terima booking terlebih dahulu.</p>}
              {selectedBooking && (
                <div className="mt-3 rounded-xl border border-[#dbeafe] bg-[#eef4ff] p-4 text-sm">
                  <p className="font-bold text-[#191c1e]">{selectedBooking.name}</p>
                  <p className="mt-1 text-[#64748b]">{selectedBooking.property} - Kamar {selectedBooking.room}</p>
                  <p className="mt-1 text-xs text-[#64748b]">Check-in {selectedBooking.checkIn} - {selectedBooking.duration}</p>
                </div>
              )}
              <label className="mt-4 block text-xs font-bold uppercase tracking-[0.7px] text-[#64748b]">Kategori tagihan</label>
              <select
                value={billCategory}
                onChange={(event) => setBillCategory(event.target.value)}
                className="mt-2 h-11 w-full rounded-lg border border-[#c3c6d7] bg-white px-3 text-sm outline-none focus:border-[#004ac6]"
              >
                <option value="">Pilih kategori tagihan</option>
                {BILL_CATEGORIES.map((category) => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
              <label className="mt-4 block text-xs font-bold uppercase tracking-[0.7px] text-[#64748b]">Nominal</label>
              <input value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="Contoh: Rp 900.000" className="mt-2 h-11 w-full rounded-lg border border-[#c3c6d7] px-3 text-sm outline-none focus:border-[#004ac6]" />
              <label className="mt-4 block text-xs font-bold uppercase tracking-[0.7px] text-[#64748b]">Jatuh tempo</label>
              <input value={dueDate} onChange={(event) => setDueDate(event.target.value)} type="date" className="mt-2 h-11 w-full rounded-lg border border-[#c3c6d7] px-3 text-sm outline-none focus:border-[#004ac6]" />
              <label className="mt-4 block text-xs font-bold uppercase tracking-[0.7px] text-[#64748b]">Catatan</label>
              <textarea value={note} onChange={(event) => setNote(event.target.value)} rows={4} placeholder="Contoh: Tagihan sewa bulan Juni, mohon dibayar sebelum jatuh tempo." className="mt-2 w-full resize-none rounded-lg border border-[#c3c6d7] px-3 py-2 text-sm outline-none focus:border-[#004ac6]" />
              <button onClick={sendBill} disabled={!selectedBooking || !billCategory || !amount.trim() || !dueDate} className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#0b55d9] text-sm font-bold text-white disabled:cursor-not-allowed disabled:bg-[#94a3b8]"><Icon name="send" /> Kirim Tagihan</button>
            </div>
          )}
        </aside>
      </section>

      <section className="mt-6 rounded-xl bg-white p-6 shadow-[0_8px_22px_rgba(15,23,42,0.06)]">
        <div className="mb-5 flex items-center justify-between border-b border-[#e6e8ea] pb-4">
          <h2 className="font-display text-[24px] font-bold text-[#191c1e]">Riwayat Tagihan</h2>
          <span className="rounded-md bg-[#f2f4f6] px-3 py-1 text-xs font-bold text-[#434655]">{bills.length} tagihan</span>
        </div>
        <div className="grid gap-4 xl:grid-cols-2">
          {bills.length === 0 && <div className="rounded-lg border border-dashed border-[#d5dbe5] bg-[#f7f9fb] p-6 text-sm text-[#64748b]">Tagihan yang dikirim pemilik akan tampil di sini.</div>}
          {bills.map((bill) => (
            <div key={bill.id} className="rounded-xl border border-[#eceef0] p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-bold text-[#191c1e]">{bill.tenantName}</p>
                  <p className="mt-1 text-sm text-[#64748b]">{bill.property} - Kamar {bill.room}</p>
                  <p className="mt-2 inline-flex rounded-full bg-[#eef4ff] px-3 py-1 text-xs font-bold text-[#004ac6]">{bill.category ?? "Tagihan"}</p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${bill.status === "LUNAS" ? "bg-[#dcfce7] text-[#15803d]" : "bg-[#dbeafe] text-[#004ac6]"}`}>{bill.status}</span>
              </div>
              <p className="font-display mt-4 text-[24px] font-bold text-[#004ac6]">{bill.amount}</p>
              <p className="mt-1 text-sm text-[#64748b]">Jatuh tempo: {bill.dueDate}</p>
              {bill.note && <p className="mt-3 rounded-lg bg-[#f7f9fb] p-3 text-sm leading-6 text-[#434655]">{bill.note}</p>}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function MaintenancePanel() {
  const [items, setItems] = useState([
    ["Keran Bocor - Kamar 5B", "Dilaporkan 2 jam yang lalu", "bg-[#fee2e2] text-[#dc2626]"],
    ["AC Tidak Dingin", "Kos Executive Sudirman", "bg-[#fef3c7] text-[#f97316]"],
    ["Tagihan Internet", "Terjadwal 3 hari lagi.", "bg-[#dbeafe] text-[#004ac6]"],
  ]);
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  function addItem() {
    const nextTitle = title.trim();
    const nextDescription = description.trim();

    if (!nextTitle || !nextDescription) return;

    setItems([[nextTitle, nextDescription, "bg-[#dbeafe] text-[#004ac6]"], ...items]);
    setTitle("");
    setDescription("");
    setIsAdding(false);
  }

  return (
    <div className="rounded-xl bg-white p-6 shadow-[0_8px_22px_rgba(15,23,42,0.06)]">
      <div className="mb-6 flex items-center justify-between border-b border-[#e6e8ea] pb-4">
        <h2 className="font-display text-[24px] font-bold text-[#191c1e]">Pemeliharaan</h2>
        <button onClick={() => setIsAdding(true)} className="text-[#64748b] hover:text-[#004ac6]" aria-label="Tambah pemeliharaan"><Icon name="plus" /></button>
      </div>
      {isAdding && (
        <div className="mb-6 rounded-xl border border-[#d5dbe5] bg-[#f7f9fb] p-4">
          <label className="block text-xs font-bold uppercase tracking-[0.7px] text-[#64748b]">Judul</label>
          <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Contoh: Lampu kamar 03 mati" className="mt-2 h-10 w-full rounded-lg border border-[#c3c6d7] bg-white px-3 text-sm outline-none focus:border-[#004ac6]" />
          <label className="mt-3 block text-xs font-bold uppercase tracking-[0.7px] text-[#64748b]">Keterangan</label>
          <textarea value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Contoh: Dilaporkan pagi ini oleh penghuni." rows={3} className="mt-2 w-full resize-none rounded-lg border border-[#c3c6d7] bg-white px-3 py-2 text-sm outline-none focus:border-[#004ac6]" />
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button onClick={() => { setIsAdding(false); setTitle(""); setDescription(""); }} className="h-9 rounded-lg border border-[#c3c6d7] text-xs font-bold text-[#434655]">Batal</button>
            <button onClick={addItem} disabled={!title.trim() || !description.trim()} className="h-9 rounded-lg bg-[#004ac6] text-xs font-bold text-white disabled:cursor-not-allowed disabled:bg-[#94a3b8]">Simpan</button>
          </div>
        </div>
      )}
      {items.map((item, index) => (
        <div key={`${item[0]}-${index}`} className="mb-6 flex gap-3">
          <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${item[2]}`}><Icon name="repair" /></span>
          <div>
            <p className="font-bold text-[#191c1e]">{item[0]}</p>
            <p className="text-sm text-[#64748b]">{item[1]}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function PropertyCard({ property, onEdit, onDetail, onDelete }: { property: PropertyRow; onEdit: (property: PropertyRow) => void; onDetail: (property: PropertyRow) => void; onDelete: (property: PropertyRow) => void }) {
  return (
    <article className="grid overflow-hidden rounded-xl border border-[#e0e4eb] bg-white shadow-[0_8px_20px_rgba(15,23,42,0.07)] transition hover:border-[#bfdbfe] hover:shadow-[0_12px_26px_rgba(15,23,42,0.1)] lg:grid-cols-[320px_1fr]">
      <div className="relative h-[220px] bg-[#e6e8ea] lg:h-full">
        <img src={property.image} alt={property.name} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.02),rgba(15,23,42,0.34))]" />
        <div className="absolute right-4 top-4 flex flex-col items-end gap-2">
          <span className={`rounded-full px-3 py-1 text-xs font-bold text-white shadow-sm ${property.status === "Penuh" ? "bg-[#ef4444]" : "bg-[#22c55e]"}`}>{property.status}</span>
          <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[#004ac6] shadow-sm">{property.type}</span>
        </div>
        <div className="absolute bottom-4 left-4 rounded-lg bg-white/92 px-3 py-2 text-xs font-bold text-[#191c1e] shadow-sm">{property.availableRooms} dari {property.rooms} kamar kosong</div>
      </div>
      <div className="p-6">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
          <div className="min-w-0">
            <h2 className="font-display text-[20px] font-bold text-[#191c1e]">{property.name}</h2>
            <p className="mt-2 text-sm text-[#64748b]">{property.location}</p>
          </div>
          <p className="shrink-0 text-right font-display text-[24px] font-bold text-[#004ac6]">{property.price}<span className="text-sm font-normal text-[#64748b]">/bln</span></p>
        </div>
        <div className="mt-5 grid gap-3 rounded-xl bg-[#f2f4f6] p-4 md:grid-cols-[1fr_180px]">
          <div>
            <p className="text-[10px] font-bold uppercase text-[#64748b]">Okupansi</p>
            <div className="mt-2 h-1.5 rounded-full bg-[#d9dee5]"><div className={`h-full rounded-full ${property.status === "Penuh" ? "bg-[#ef4444]" : "bg-[#22c55e]"}`} style={{ width: `${property.progress}%` }} /></div>
            <p className="mt-2 text-xs font-semibold text-[#64748b]">{property.occupancy} terisi</p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase text-[#64748b]">Pendapatan (bln)</p>
            <p className="mt-1 text-sm font-bold text-[#004ac6]">{property.income}</p>
          </div>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <button onClick={() => onEdit(property)} className="h-11 rounded-lg border border-[#004ac6] text-sm font-semibold text-[#004ac6] hover:bg-[#eef4ff]">Edit</button>
          <button onClick={() => onDetail(property)} className="h-11 rounded-lg bg-[#0b55d9] text-sm font-semibold text-white hover:bg-[#004ac6]">Detail</button>
          <button onClick={() => onDelete(property)} className="h-11 rounded-lg border border-[#fecaca] text-sm font-semibold text-[#dc2626] hover:bg-[#fef2f2]">Hapus</button>
        </div>
      </div>
    </article>
  );
}

function PropertyWorkspace({ property, mode, onClose, onSave }: {
  property: PropertyRow;
  mode: "detail" | "edit" | "add";
  onClose: () => void;
  onSave: (property: PropertyRow) => void;
}) {
  const [draft, setDraft] = useState(property);
  const isDetail = mode === "detail";

  function updateDraft(key: keyof PropertyRow, value: string | number) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  function importPhoto(file: File | undefined) {
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        updateDraft("image", reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  function save() {
    const totalRooms = Math.max(1, Number(draft.rooms) || 1);
    const available = Math.max(0, Math.min(Number(draft.availableRooms) || 0, totalRooms));
    const occupied = totalRooms - available;

    onSave({
      ...draft,
      occupancy: `${occupied}/${totalRooms}`,
      progress: Math.round((occupied / totalRooms) * 100),
      status: available === 0 ? "Penuh" : available <= 2 ? "Sisa 2 Kamar" : "Tersedia",
      rooms: totalRooms,
      availableRooms: available,
    });
  }

  return (
    <section className="mb-7 overflow-hidden rounded-xl border border-[#c3c6d7] bg-white shadow-[0_10px_25px_rgba(15,23,42,0.08)]">
      <div className="grid lg:grid-cols-[340px_1fr]">
        <div className="relative min-h-[260px] bg-[#e6e8ea]">
          <img src={draft.image} alt={draft.name} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.04),rgba(15,23,42,0.5))]" />
          <div className="absolute bottom-5 left-5 right-5 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.7px]">{mode === "detail" ? "Detail Properti" : mode === "add" ? "Properti Baru" : "Edit Properti"}</p>
            <h2 className="font-display mt-2 text-[26px] font-bold leading-8">{draft.name}</h2>
            <p className="mt-2 text-sm text-white/85">{draft.location}</p>
          </div>
        </div>
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[#64748b]">{draft.occupancy || "Okupansi belum diisi"} {draft.income ? `- ${draft.income}/bulan` : ""}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="rounded-full bg-[#eef4ff] px-3 py-1 text-xs font-bold text-[#004ac6]">{draft.type || "Tipe belum dipilih"}</span>
                <span className="rounded-full bg-[#f2f4f6] px-3 py-1 text-xs font-bold text-[#434655]">{draft.availableRooms} kamar kosong</span>
              </div>
            </div>
            <button onClick={onClose} className="rounded-lg bg-[#f2f4f6] px-4 py-2 text-sm font-semibold text-[#434655]">Tutup</button>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <label>
              <span className="text-xs font-bold uppercase tracking-[0.7px] text-[#64748b]">Nama properti</span>
              <input disabled={isDetail} value={draft.name} onChange={(event) => updateDraft("name", event.target.value)} className="mt-2 h-11 w-full rounded-lg border border-[#c3c6d7] bg-white px-3 text-sm outline-none disabled:bg-[#f7f9fb]" />
            </label>
            <label>
              <span className="text-xs font-bold uppercase tracking-[0.7px] text-[#64748b]">Lokasi</span>
              <input disabled={isDetail} value={draft.location} onChange={(event) => updateDraft("location", event.target.value)} className="mt-2 h-11 w-full rounded-lg border border-[#c3c6d7] bg-white px-3 text-sm outline-none disabled:bg-[#f7f9fb]" />
            </label>
            <label>
              <span className="text-xs font-bold uppercase tracking-[0.7px] text-[#64748b]">Harga bulanan</span>
              <input disabled={isDetail} value={draft.price} onChange={(event) => updateDraft("price", event.target.value)} className="mt-2 h-11 w-full rounded-lg border border-[#c3c6d7] bg-white px-3 text-sm outline-none disabled:bg-[#f7f9fb]" />
            </label>
            <label>
              <span className="text-xs font-bold uppercase tracking-[0.7px] text-[#64748b]">Pendapatan bulanan</span>
              <input disabled={isDetail} value={draft.income} onChange={(event) => updateDraft("income", event.target.value)} className="mt-2 h-11 w-full rounded-lg border border-[#c3c6d7] bg-white px-3 text-sm outline-none disabled:bg-[#f7f9fb]" />
            </label>
            <label>
              <span className="text-xs font-bold uppercase tracking-[0.7px] text-[#64748b]">Tipe kos</span>
              <select disabled={isDetail} value={draft.type} onChange={(event) => updateDraft("type", event.target.value as PropertyRow["type"])} className="mt-2 h-11 w-full rounded-lg border border-[#c3c6d7] bg-white px-3 text-sm outline-none disabled:bg-[#f7f9fb]">
                <option value="">Pilih tipe kos</option>
                <option>Campur</option>
                <option>Putri</option>
                <option>Putra</option>
              </select>
            </label>
            <label>
              <span className="text-xs font-bold uppercase tracking-[0.7px] text-[#64748b]">Total kamar</span>
              <input disabled={isDetail} type="number" value={draft.rooms} onChange={(event) => updateDraft("rooms", Number(event.target.value))} className="mt-2 h-11 w-full rounded-lg border border-[#c3c6d7] bg-white px-3 text-sm outline-none disabled:bg-[#f7f9fb]" />
            </label>
            <label>
              <span className="text-xs font-bold uppercase tracking-[0.7px] text-[#64748b]">Kamar kosong</span>
              <input disabled={isDetail} type="number" value={draft.availableRooms} onChange={(event) => updateDraft("availableRooms", Number(event.target.value))} className="mt-2 h-11 w-full rounded-lg border border-[#c3c6d7] bg-white px-3 text-sm outline-none disabled:bg-[#f7f9fb]" />
            </label>
            {!isDetail && (
              <label className="md:col-span-2">
                <span className="text-xs font-bold uppercase tracking-[0.7px] text-[#64748b]">Foto properti</span>
                <input type="file" accept="image/*" onChange={(event) => importPhoto(event.target.files?.[0])} className="mt-2 block w-full rounded-lg border border-[#c3c6d7] bg-white px-3 py-2 text-sm file:mr-4 file:rounded-md file:border-0 file:bg-[#eef4ff] file:px-4 file:py-2 file:text-sm file:font-bold file:text-[#004ac6]" />
                <p className="mt-2 text-xs leading-5 text-[#64748b]">Import foto kamar, fasad, atau area pendukung kos untuk mengganti gambar properti.</p>
              </label>
            )}
          </div>

          {!isDetail && (
            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button onClick={save} className="h-11 rounded-lg bg-[#0b55d9] px-6 text-sm font-bold text-white">Simpan Properti</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function PropertiesView() {
  const [properties, setProperties] = useState<PropertyRow[]>(baseProperties);
  const [filterAvailable, setFilterAvailable] = useState(false);
  const [sortDesc, setSortDesc] = useState(false);
  const [selected, setSelected] = useState<PropertyRow | null>(null);
  const [mode, setMode] = useState<"detail" | "edit" | "add" | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setProperties(readProperties());
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const visibleProperties = useMemo(() => {
    const filtered = filterAvailable ? properties.filter((property) => property.status !== "Penuh") : properties;
    return [...filtered].sort((a, b) => sortDesc ? b.progress - a.progress : a.progress - b.progress);
  }, [filterAvailable, properties, sortDesc]);

  function addProperty() {
    const next: PropertyRow = {
      id: `p-${properties.length + 1}`,
      name: "",
      location: "",
      price: "",
      income: "",
      occupancy: "",
      progress: 0,
      status: "Tersedia",
      type: "",
      image: "/images/kost-itk.png",
      rooms: 0,
      availableRooms: 0,
    };
    setSelected(next);
    setMode("add");
  }

  function saveProperty(nextProperty: PropertyRow) {
    const exists = properties.some((property) => property.id === nextProperty.id);
    const nextProperties = exists
      ? properties.map((property) => property.id === nextProperty.id ? nextProperty : property)
      : [...properties, nextProperty];

    setProperties(nextProperties);
    saveProperties(nextProperties);
    setSelected(nextProperty);
    setMode("detail");
  }

  function deleteProperty(deletedProperty: PropertyRow) {
    const nextProperties = properties.filter((property) => property.id !== deletedProperty.id);
    setProperties(nextProperties);
    saveProperties(nextProperties);
    if (selected?.id === deletedProperty.id) {
      setSelected(null);
      setMode(null);
    }
  }

  function openWorkspace(nextProperty: PropertyRow, nextMode: "detail" | "edit") {
    if (selected?.id === nextProperty.id && mode === nextMode) {
      setSelected(null);
      setMode(null);
      return;
    }

    setSelected(nextProperty);
    setMode(nextMode);
  }

  return (
    <>
      <div className="mb-8 flex flex-col justify-between gap-5 xl:flex-row xl:items-center">
        <div>
          <h1 className="font-display text-[32px] font-bold text-[#191c1e]">Kelola Properti</h1>
          <p className="mt-1 text-[16px] text-[#434655]">Pantau performa dan ketersediaan unit kos Anda secara real-time.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:flex">
          <button onClick={() => setFilterAvailable(!filterAvailable)} className={`inline-flex h-12 items-center justify-center gap-2 rounded-xl border px-5 text-sm font-semibold ${filterAvailable ? "border-[#004ac6] bg-[#eef4ff] text-[#004ac6]" : "border-[#c3c6d7] bg-white text-[#434655]"}`}><Icon name="filter" /> {filterAvailable ? "Hanya tersedia" : "Semua status"}</button>
          <button onClick={() => setSortDesc(!sortDesc)} className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#c3c6d7] bg-white px-5 text-sm font-semibold text-[#434655]"><Icon name="sort" /> Okupansi {sortDesc ? "tertinggi" : "terendah"}</button>
        </div>
      </div>

      <div className="space-y-6">
        {visibleProperties.map((property) => (
          <div key={property.id}>
            <PropertyCard
              property={property}
              onEdit={(item) => openWorkspace(item, "edit")}
              onDetail={(item) => openWorkspace(item, "detail")}
              onDelete={deleteProperty}
            />
            {mode && mode !== "add" && selected?.id === property.id && (
              <div className="mt-4">
                <PropertyWorkspace key={`${selected.id}-${mode}`} property={selected} mode={mode} onClose={() => { setSelected(null); setMode(null); }} onSave={saveProperty} />
              </div>
            )}
          </div>
        ))}
        <button onClick={addProperty} className="grid min-h-[360px] place-items-center rounded-xl border-2 border-dashed border-[#d5dbe5] bg-white/50 text-center">
          <span>
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#e6e8ea] text-[#434655]"><Icon name="plus" /></span>
            <span className="mt-5 block font-display text-[20px] font-bold text-[#434655]">Tambah Properti Baru</span>
            <span className="mt-1 block text-sm text-[#64748b]">Mulai kelola aset kos Anda yang lain di platform.</span>
          </span>
        </button>
        {mode === "add" && selected && (
          <PropertyWorkspace property={selected} mode={mode} onClose={() => { setSelected(null); setMode(null); }} onSave={saveProperty} />
        )}
      </div>
    </>
  );
}

function RoomCard({ room }: { room: RoomRow }) {
  return (
    <article className="overflow-hidden rounded-xl bg-white shadow-[0_4px_16px_rgba(15,23,42,0.08)]">
      <div className="relative h-[180px]">
        <img src={room.image} alt={room.name} className="h-full w-full object-cover" />
        <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#191c1e]">Star {room.rating}</span>
      </div>
      <div className="p-5">
        <h3 className="font-display text-[20px] font-bold text-[#191c1e]">{room.name}</h3>
        <p className="mt-2 text-sm text-[#64748b]">{room.location}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {room.facilities.map((facility) => <span key={facility} className="rounded-md bg-[#f2f4f6] px-2 py-1 text-xs font-bold text-[#64748b]">{facility}</span>)}
          <span className="rounded-md bg-[#f2f4f6] px-2 py-1 text-xs font-bold text-[#64748b]">{room.status}</span>
        </div>
        <div className="mt-5 border-t border-[#eceef0] pt-4">
          <span className="font-display text-[24px] font-bold text-[#004ac6]">{room.price}</span><span className="text-sm text-[#64748b]"> /bln</span>
        </div>
      </div>
    </article>
  );
}

function RoomsView() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"All" | RoomStatus>("All");
  const rooms = buildRoomRows(0);
  const visibleRooms = rooms.filter((room) => {
    const matchesQuery = room.name.toLowerCase().includes(query.toLowerCase()) || room.id.includes(query.toLowerCase());
    const matchesStatus = status === "All" || room.status === status;
    return matchesQuery && matchesStatus;
  });

  const countByStatus = {
    Available: rooms.filter((room) => room.status === "Available").length,
    Occupied: rooms.filter((room) => room.status === "Occupied").length,
    Maintenance: rooms.filter((room) => room.status === "Maintenance").length,
  };

  return (
    <>
      <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
        <div>
          <h1 className="font-display text-[32px] font-bold text-[#191c1e]">Wisma Aman Sentosa</h1>
          <p className="mt-1 text-[16px] text-[#64748b]">Kec. Coblong, Kota Bandung, Jawa Barat</p>
        </div>

      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Jumlah Kamar", rooms.length.toString(), "bg-white border-[#e0e4eb] text-[#191c1e]"],
          ["Tersedia", countByStatus.Available.toString(), "bg-[#dcfce7] border-[#bbf7d0] text-[#22c55e]"],
          ["Terisi", countByStatus.Occupied.toString(), "bg-[#dbeafe] border-[#bfdbfe] text-[#004ac6]"],
          ["Dalam Perbaikan", countByStatus.Maintenance.toString(), "bg-[#fee2e2] border-[#fecaca] text-[#ef4444]"],
        ].map((item) => (
          <button key={item[0]} onClick={() => item[0] === "Tersedia" ? setStatus("Available") : item[0] === "Terisi" ? setStatus("Occupied") : item[0] === "Dalam Perbaikan" ? setStatus("Maintenance") : setStatus("All")} className={`rounded-xl border p-6 text-left ${item[2]}`}>
            <p className="text-xs font-bold uppercase tracking-[0.7px]">{item[0]}</p>
            <p className="font-display mt-3 text-[28px] font-bold">{item[1]}</p>
          </button>
        ))}
      </section>

      <section className="mt-8 rounded-xl bg-white p-4 shadow-[0_8px_18px_rgba(15,23,42,0.08)] sm:p-6">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center">
          <label className="relative flex-1">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748b]"><Icon name="search" /></span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by Room Number (e.g. 101)..." className="h-12 w-full rounded-lg border border-[#c3c6d7] pl-12 pr-4 outline-none focus:border-[#004ac6]" />
          </label>
          <div className="flex flex-wrap items-center gap-2 text-sm sm:gap-3">
            <span>Status:</span>
            {(["All", "Available", "Occupied", "Maintenance"] as const).map((item) => (
              <button key={item} onClick={() => setStatus(item)} className={`h-8 rounded-full px-4 text-xs font-semibold sm:px-6 ${status === item ? "bg-[#0b55d9] text-white" : "bg-[#e6e8ea] text-[#434655]"}`}>{item}</button>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {visibleRooms.map((room) => <RoomCard key={room.id} room={room} />)}
      </section>
    </>
  );
}

export default function OwnerPage() {
  const [user, setUser] = useState<StoredUser | null>(null);
  const [activeTab, setActiveTab] = useState<OwnerTab>("dashboard");
  const [bookingRows, setBookingRows] = useState<BookingRow[]>([]);
  const [showAllBookings, setShowAllBookings] = useState(false);
  const [monthLabel] = useState("This Month");
  const [paymentIds, setPaymentIds] = useState<string[]>([]);
  const [bills, setBills] = useState<BillRow[]>([]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const savedUser = window.localStorage.getItem("kosfinderUser");
      const parsedUser = savedUser ? (JSON.parse(savedUser) as StoredUser) : null;
      if (!parsedUser || parsedUser.role !== "PEMILIK") {
        window.location.replace("/login");
        return;
      }

      const dummyBookings = readBookings();
      const dummyUsers = readUsers();
      const dummyPaymentIds = readPaymentIds();
      const savedBills = readBills();
      const convertedBookings = dummyBookings.map((booking, index) => ({
        id: booking.id,
        userId: booking.userId,
        name: dummyUsers.find((item) => item.id === booking.userId)?.nama ?? `Calon Penghuni ${index + 1}`,
        email: dummyUsers.find((item) => item.id === booking.userId)?.email ?? `pencari${index + 1}@kosfinder.local`,
        property: booking.kos.nama,
        kosId: booking.kosId,
        room: `${index + 1}`.padStart(2, "0"),
        checkIn: new Date(booking.tanggal).toLocaleDateString("id-ID"),
        duration: "1 Month",
        status: booking.status === "PENDING" ? "PENDING" : booking.status === "DISETUJUI" ? "DITERIMA" : "DITOLAK",
      })) satisfies BookingRow[];

      setUser(parsedUser);
      setBills(savedBills);
      setPaymentIds(dummyPaymentIds);
      setBookingRows(convertedBookings.filter((booking) => booking.status !== "DITOLAK"));
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  function updateBookingStatus(id: string, status: BookingActionStatus) {
    const saved = window.localStorage.getItem("kosfinderDummyBookings");
    if (saved) {
      const bookings = JSON.parse(saved) as BookingWithKos[];
      const nextStatus = status === "DITERIMA" ? "DISETUJUI" : status === "DITOLAK" ? "DITOLAK" : "PENDING";
      window.localStorage.setItem("kosfinderDummyBookings", JSON.stringify(bookings.map((booking) => booking.id === id ? { ...booking, status: nextStatus } : booking)));
    }
    setBookingRows(status === "DITOLAK" ? bookingRows.filter((booking) => booking.id !== id) : bookingRows.map((booking) => booking.id === id ? { ...booking, status } : booking));
  }

  if (!user) return <div className="grid min-h-screen place-items-center bg-[#f4f5f7] text-sm text-[#64748b]">Memuat dashboard pemilik...</div>;

  return (
    <div className="min-h-screen bg-[#eeeeef]">
      <div className="flex min-h-screen flex-col bg-[#f5f6f8] lg:flex-row">
        <Sidebar user={user} activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="min-w-0 flex-1 overflow-auto px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {activeTab === "dashboard" && (
            <DashboardView
              user={user}
              bookingRows={bookingRows}
              showAllBookings={showAllBookings}
              setShowAllBookings={setShowAllBookings}
              monthLabel={monthLabel}
              onUpdateStatus={updateBookingStatus}
            />
          )}
          {activeTab === "transactions" && <TransactionsView bookingRows={bookingRows} paymentIds={paymentIds} bills={bills} setBills={setBills} onUpdateStatus={updateBookingStatus} />}
          {activeTab === "properties" && <PropertiesView />}
          {activeTab === "rooms" && <RoomsView />}
        </main>
      </div>
    </div>
  );
}
