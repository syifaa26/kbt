"use client";

import Link from "next/link";

export type DashboardUser = {
  nama: string;
};

function Icon({ name }: { name: "grid" | "search" | "receipt" | "logout" }) {
  const cls = "h-5 w-5";
  if (name === "search") return <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="m21 21-5.8-5.8M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z" /></svg>;
  if (name === "receipt") return <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M7 3h10a2 2 0 0 1 2 2v16l-3-2-2 2-2-2-2 2-2-2-3 2V5a2 2 0 0 1 2-2Zm3 6h4m-4 4h6m-6 4h3" /></svg>;
  if (name === "logout") return <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M10 17l5-5-5-5M15 12H3m6 9h9a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3H9" /></svg>;
  return <svg className={cls} fill="currentColor" viewBox="0 0 24 24"><path d="M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 0h7v7h-7v-7Z" /></svg>;
}

export default function UserSidebar({ user, active }: { user: DashboardUser; active: "dashboard" | "search" | "booking" }) {
  const items = [
    { href: "/dashboard", label: "Dashboard", icon: "grid" as const, id: "dashboard" as const },
    { href: "/dashboard/search", label: "Cari Kos", icon: "search" as const, id: "search" as const },
    { href: "/booking", label: "Booking Saya", icon: "receipt" as const, id: "booking" as const },
  ];

  function logout() {
    window.localStorage.removeItem("kosfinderToken");
    window.localStorage.removeItem("kosfinderUser");
    window.location.assign("/login");
  }

  return (
    <aside className="flex flex-col gap-4 border-b border-[#e0e4eb] bg-white p-4 shadow-[0_4px_20px_rgba(15,23,42,0.04)] lg:min-h-screen lg:border-b-0 lg:border-r lg:p-6 lg:shadow-[4px_0_24px_rgba(15,23,42,0.04)]">
      <div className="flex min-w-0 items-center justify-between gap-4 lg:block">
        <p className="font-display text-[22px] font-bold text-[#004ac6]">KosFinder</p>
        <div className="flex min-w-0 items-center gap-3 lg:mt-6">
          <div className="grid h-11 w-11 place-items-center rounded-full bg-[#dbeafe] font-bold text-[#004ac6]">{user.nama.charAt(0).toUpperCase()}</div>
          <div className="min-w-0">
            <p className="truncate font-bold text-[#191c1e]">{user.nama}</p>
            <p className="text-xs font-medium text-[#64748b]">Pencari Kos</p>
          </div>
        </div>
      </div>

      <nav className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:mx-0 lg:mt-9 lg:block lg:space-y-2 lg:overflow-visible lg:px-0 lg:pb-0">
        {items.map((item) => (
          <Link key={item.id} href={item.href} className={`flex h-11 shrink-0 items-center gap-3 rounded-xl px-3 text-sm font-bold lg:w-full ${active === item.id ? "bg-[#0b55d9] text-white" : "text-[#434655] hover:bg-[#f2f4f6]"}`}>
            <Icon name={item.icon} />
            {item.label}
          </Link>
        ))}
      </nav>

      <button onClick={logout} className="flex h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-bold text-[#191c1e] hover:bg-[#f2f4f6] lg:mt-auto">
        <Icon name="logout" />
        Logout
      </button>
    </aside>
  );
}
