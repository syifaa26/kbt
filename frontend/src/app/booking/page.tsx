"use client";

import { useEffect, useState } from "react";
import BookingList from "@/components/booking/BookingList";
import UserSidebar from "@/components/dashboard/UserSidebar";

type StoredUser = {
  nama?: string;
  role?: "PENCARI" | "PEMILIK";
};

export default function BookingPage() {
  const [canAccess, setCanAccess] = useState(false);
  const [user, setUser] = useState<StoredUser | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const token = window.localStorage.getItem("kosfinderToken");
      const savedUser = window.localStorage.getItem("kosfinderUser");
      const user = savedUser ? (JSON.parse(savedUser) as StoredUser) : null;

      if (!token) {
        window.location.replace("/login");
        return;
      }

      if (user?.role === "PEMILIK") {
        window.location.replace("/owner");
        return;
      }

      setUser(user);
      setCanAccess(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  if (!canAccess || !user?.nama) {
    return <div className="grid min-h-[70vh] place-items-center bg-[#f7f9fb] text-sm font-medium text-[#64748b]">Memeriksa akses booking...</div>;
  }

  return (
    <div className="min-h-screen bg-[#f7f9fb]">
      <div className="grid min-h-screen lg:grid-cols-[280px_1fr]">
        <UserSidebar user={{ nama: user.nama }} active="booking" />
        <main className="min-w-0 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
        <div className="mb-6">
          <h1 className="font-display text-[28px] font-bold leading-9 text-[#191c1e] sm:text-[32px] sm:leading-10">Booking Saya</h1>
          <p className="mt-2 text-[16px] leading-6 text-[#64748b]">Pantau pengajuan booking yang sudah Anda kirim.</p>
        </div>
        <BookingList />
        </main>
      </div>
    </div>
  );
}
