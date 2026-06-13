"use client";

import { useEffect, useState } from "react";
import UserSidebar from "@/components/dashboard/UserSidebar";
import { SearchExperience } from "@/app/search/page";

type StoredUser = {
  nama?: string;
  role?: "PENCARI" | "PEMILIK";
};

export default function DashboardSearchPage() {
  const [user, setUser] = useState<StoredUser | null>(null);
  const [canAccess, setCanAccess] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const token = window.localStorage.getItem("kosfinderToken");
      const savedUser = window.localStorage.getItem("kosfinderUser");
      const parsedUser = savedUser ? (JSON.parse(savedUser) as StoredUser) : null;

      if (!token || parsedUser?.role !== "PENCARI") {
        window.location.replace("/login");
        return;
      }

      setUser(parsedUser);
      setCanAccess(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  if (!canAccess || !user?.nama) {
    return <div className="grid min-h-screen place-items-center bg-[#f7f9fb] text-sm font-medium text-[#64748b]">Memeriksa akses cari kos...</div>;
  }

  return (
    <div className="min-h-screen bg-[#f7f9fb]">
      <div className="grid min-h-screen lg:grid-cols-[280px_1fr]">
        <UserSidebar user={{ nama: user.nama }} active="search" />
        <main className="min-w-0 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
          <SearchExperience embedded />
        </main>
      </div>
    </div>
  );
}
