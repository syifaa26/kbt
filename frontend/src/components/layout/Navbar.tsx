"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import AppLogo from "@/components/AppLogo";

type StoredUser = {
  nama?: string;
  role?: "PENCARI" | "PEMILIK";
};

const PUBLIC_NAV_ITEMS = [
  { href: "/", label: "Home", match: (path: string) => path === "/" },
  { href: "/search", label: "Cari Kos", match: (path: string) => path.startsWith("/search") || path.startsWith("/kost") },
];

const PENCARI_NAV_ITEMS = [
  ...PUBLIC_NAV_ITEMS,
  { href: "/dashboard", label: "Dashboard", match: (path: string) => path.startsWith("/dashboard") },
  { href: "/booking", label: "Booking Saya", match: (path: string) => path.startsWith("/booking") },
  { href: "/chat", label: "Chat Pemilik", match: (path: string) => path.startsWith("/chat") },
];

const PEMILIK_NAV_ITEMS = [
  { href: "/owner", label: "Dashboard", match: (path: string) => path.startsWith("/owner") },
  { href: "/chat", label: "Pesan", match: (path: string) => path.startsWith("/chat") },
];

export default function Navbar() {
  const pathname = usePathname();
  const [user, setUser] = useState<StoredUser | null>(null);
  const [authMenuOpen, setAuthMenuOpen] = useState(false);
  const isPublicBrowsingPage = pathname === "/" || pathname.startsWith("/search") || pathname.startsWith("/kost");
  const visibleUser = isPublicBrowsingPage ? null : user;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const savedUser = window.localStorage.getItem("kosfinderUser");
      setUser(savedUser ? (JSON.parse(savedUser) as StoredUser) : null);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const isOwnerContext = pathname.startsWith("/owner") || (pathname.startsWith("/chat") && visibleUser?.role === "PEMILIK");
  const navItems = isOwnerContext ? PEMILIK_NAV_ITEMS : visibleUser?.role === "PENCARI" ? PENCARI_NAV_ITEMS : PUBLIC_NAV_ITEMS;

  function handleLogout() {
    window.localStorage.removeItem("kosfinderToken");
    window.localStorage.removeItem("kosfinderUser");
    window.location.assign("/login");
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-[rgba(195,198,215,0.2)] bg-white/80 shadow-[0_1px_2px_rgba(0,0,0,0.05)] backdrop-blur-md">
      <div className="mx-auto flex min-h-[76px] max-w-[1280px] flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-3 sm:px-6 md:min-h-[104px] md:flex-nowrap md:py-0">
        <AppLogo imageClassName="h-10 w-auto" />

        <div className="order-3 -mx-4 flex w-[calc(100%+2rem)] items-center gap-4 overflow-x-auto px-4 pb-1 text-sm sm:-mx-6 sm:w-[calc(100%+3rem)] sm:px-6 md:order-none md:mx-0 md:w-auto md:gap-6 md:overflow-visible md:px-0 md:pb-0 md:text-[16px]">
          {navItems.map((item) => {
            const active = item.match(pathname);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`shrink-0 border-b-2 pb-1.5 transition ${
                  active
                    ? "border-[#004ac6] font-bold text-[#004ac6]"
                    : "border-transparent text-[#434655] hover:text-[#004ac6]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        {visibleUser ? (
          <button onClick={handleLogout} className="flex items-center gap-2 rounded-full border border-[#c3c6d7] px-4 py-2 text-[#434655] transition hover:bg-[#f7f9fb]" aria-label="Keluar akun">
            <span className="hidden max-w-28 truncate text-sm font-semibold sm:inline">{visibleUser.nama}</span>
            <span className="grid h-7 w-7 place-items-center rounded-full bg-[#f2f4f6]">
              <svg className="h-5 w-5 text-[#64748b]" viewBox="0 0 24 24" fill="currentColor">
                <path fillRule="evenodd" d="M12 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10ZM5 19.2C5 16.3 8.1 14 12 14s7 2.3 7 5.2V20H5v-.8Z" clipRule="evenodd" />
              </svg>
            </span>
          </button>
        ) : (
          <div className="relative">
            <button onClick={() => setAuthMenuOpen((open) => !open)} className="flex items-center gap-2 rounded-full border border-[#c3c6d7] px-4 py-2 text-[#434655] transition hover:bg-[#f7f9fb]" aria-expanded={authMenuOpen} aria-label="Buka menu akun">
              <svg className="h-4 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7h16M4 12h16M4 17h16" />
              </svg>
              <span className="grid h-7 w-7 place-items-center rounded-full bg-[#f2f4f6]">
                <svg className="h-5 w-5 text-[#64748b]" viewBox="0 0 24 24" fill="currentColor">
                  <path fillRule="evenodd" d="M12 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10ZM5 19.2C5 16.3 8.1 14 12 14s7 2.3 7 5.2V20H5v-.8Z" clipRule="evenodd" />
                </svg>
              </span>
            </button>

            {authMenuOpen && (
              <div className="absolute right-0 mt-3 w-44 overflow-hidden rounded-xl border border-[#e0e4eb] bg-white shadow-[0_16px_35px_rgba(15,23,42,0.14)]">
                <Link href="/login" className="block px-4 py-3 text-sm font-semibold text-[#191c1e] hover:bg-[#f7f9fb]" onClick={() => setAuthMenuOpen(false)}>
                  Masuk
                </Link>
                <Link href="/register" className="block border-t border-[#eceef0] px-4 py-3 text-sm font-semibold text-[#004ac6] hover:bg-[#eef4ff]" onClick={() => setAuthMenuOpen(false)}>
                  Daftar
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
