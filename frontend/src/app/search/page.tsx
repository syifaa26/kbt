"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import KostCard from "@/components/KostCard";
import { KOSTS } from "@/lib/kost-data";
import type { Kost } from "@/lib/kost-data";

const FACILITY_OPTIONS = ["WiFi", "AC", "Kamar Mandi Dalam", "Dapur Bersama", "Parkir Motor", "Laundry", "CCTV"];
const TYPE_OPTIONS: Array<Kost["type"]> = ["PUTRI", "PUTRA", "CAMPUR"];
const MAX_BUDGET = 3000000;

function formatRupiah(value: number) {
  if (value >= 1000000) return `Rp ${(value / 1000000).toLocaleString("id-ID", { maximumFractionDigits: 1 })} jt`;
  return `Rp ${(value / 1000).toLocaleString("id-ID")} rb`;
}

function FilterIcon({ type }: { type: string }) {
  if (type === "calendar") {
    return (
      <svg className="h-5 w-5 text-[#64748b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3M5 11h14M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2Z" />
      </svg>
    );
  }

  if (type === "money") {
    return (
      <svg className="h-4 w-6 text-[#64748b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h.01M11 15h2M5 6h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z" />
      </svg>
    );
  }

  if (type === "users") {
    return (
      <svg className="h-4 w-6 text-[#64748b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11a4 4 0 1 0-8 0m8 0a4 4 0 0 1-8 0m8 0h1a3 3 0 0 1 3 3v2M8 11H7a3 3 0 0 0-3 3v2m4-5a7 7 0 0 0-4 6v2h16v-2a7 7 0 0 0-4-6" />
      </svg>
    );
  }

  return (
    <svg className="h-5 w-4 text-[#64748b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 21s7-5.3 7-12A7 7 0 0 0 5 9c0 6.7 7 12 7 12Z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
    </svg>
  );
}

function getOwnerId(ownerName: string) {
  return `owner-${ownerName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
}

function FacilityGlyph({ label }: { label: string }) {
  const normalized = label.toLowerCase();
  const cls = "h-3.5 w-3.5";

  if (normalized.includes("wifi")) return <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M5 13a10 10 0 0 1 14 0M8.5 16.5a5 5 0 0 1 7 0M12 20h.01" /></svg>;
  if (normalized.includes("ac") || normalized.includes("kipas")) return <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M12 3v18M5 7l14 10M19 7 5 17" /></svg>;
  if (normalized.includes("mandi")) return <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M7 11h10v3a5 5 0 0 1-10 0v-3Zm2-4h4a3 3 0 0 1 3 3v1M6 20h12" /></svg>;
  if (normalized.includes("dapur") || normalized.includes("kulkas")) return <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M6 3v18M10 3v7a4 4 0 0 1-4 4m12-9v16m0-18c-2 2-3 4-3 7h3" /></svg>;
  if (normalized.includes("parkir")) return <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M7 20V4h7a5 5 0 0 1 0 10H7m0 0h8" /></svg>;
  if (normalized.includes("laundry")) return <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M6 3h12v18H6V3Zm4 3h.01M9 14a3 3 0 1 0 6 0 3 3 0 0 0-6 0Z" /></svg>;
  if (normalized.includes("cctv") || normalized.includes("keamanan")) return <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M12 3 5 6v5c0 4 3 8 7 10 4-2 7-6 7-10V6l-7-3Z" /></svg>;
  if (normalized.includes("kasur")) return <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M4 18V9m0 5h16m0 4V9a3 3 0 0 0-3-3h-5v8M4 14V9h5a3 3 0 0 1 3 3v2" /></svg>;
  return <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M5 12h14M12 5v14" /></svg>;
}

function DashboardKostCard({ kost, expanded, onToggle }: { kost: Kost; expanded: boolean; onToggle: () => void }) {
  const chatHref = `/chat?userId=${encodeURIComponent(getOwnerId(kost.owner))}&kost=${encodeURIComponent(kost.id)}&name=${encodeURIComponent(kost.owner)}`;

  return (
    <article className="overflow-hidden rounded-2xl border border-[#e0e4eb] bg-white shadow-[0_8px_20px_rgba(15,23,42,0.06)]">
      <div className="grid gap-0 lg:grid-cols-[260px_1fr]">
        <Link href={`/booking/${kost.id}`} className="relative block h-56 bg-[#e6e8ea] lg:h-full" aria-label={`Booking ${kost.name}`}>
          <img src={kost.imageUrl} alt={kost.name} className="h-full w-full object-cover" />
          <div className="absolute left-3 top-3 rounded-full bg-white/90 px-2 py-1 text-xs font-bold text-[#004ac6]">Rating {kost.rating}</div>
        </Link>
        <div className="p-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <div className="mb-3 flex flex-wrap gap-2">
                <span className="rounded-full bg-[rgba(0,74,198,0.1)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.5px] text-[#004ac6]">{kost.type}</span>
                <span className="rounded-full bg-[rgba(250,204,21,0.1)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.5px] text-[#b99205]">{kost.availability}</span>
              </div>
              <h3 className="font-display text-[24px] font-bold text-[#191c1e]">{kost.name}</h3>
              <p className="mt-1 text-sm text-[#64748b]">{kost.address}</p>
            </div>
            <div className="shrink-0 md:text-right">
              <p className="font-display text-[28px] font-bold text-[#004ac6]">{kost.price}<span className="text-sm font-normal text-[#64748b]">/bln</span></p>
              <p className="mt-1 text-xs font-semibold text-[#64748b]">{kost.reviews} ulasan</p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {kost.facilities.map((facility) => (
              <span key={facility} className="inline-flex items-center gap-1 rounded-md bg-[#f2f4f6] px-2 py-1 text-xs font-bold text-[#434655]">
                <FacilityGlyph label={facility} />
                {facility}
              </span>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <Link href={`/booking/${kost.id}`} className="inline-flex h-10 items-center justify-center rounded-lg bg-[#004ac6] px-4 text-sm font-bold text-white hover:bg-[#003fa8]">
              Pesan Sekarang
            </Link>
            <button onClick={onToggle} className="inline-flex h-10 items-center justify-center rounded-lg border border-[#004ac6] px-4 text-sm font-bold text-[#004ac6] hover:bg-[#eef4ff]">
              {expanded ? "Tutup Detail" : "Lihat Detail"}
            </button>
            <Link href={chatHref} className="inline-flex h-10 items-center justify-center rounded-lg border border-[#004ac6] px-4 text-sm font-bold text-[#004ac6] hover:bg-[#eef4ff]">
              Chat Pemilik
            </Link>
          </div>
        </div>
      </div>

      {expanded && (
        <div className="border-t border-[#eceef0] bg-[#fbfcfe] p-5">
          <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h4 className="font-display text-[20px] font-bold text-[#191c1e]">Detail Kos</h4>
              <p className="mt-2 text-sm leading-6 text-[#64748b]">{kost.description}</p>
              <div className="mt-5">
                <p className="text-xs font-bold uppercase tracking-[0.7px] text-[#64748b]">Fasilitas</p>
                <div className="mt-3 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl bg-white p-4">
                    <p className="text-xs font-bold uppercase text-[#64748b]">Pribadi</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {kost.privateFacilities.map((facility) => (
                        <span key={facility} className="rounded-md bg-[#eef4ff] px-3 py-2 text-sm font-bold text-[#004ac6]">{facility}</span>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-xl bg-white p-4">
                    <p className="text-xs font-bold uppercase text-[#64748b]">Umum</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {kost.sharedFacilities.map((facility) => (
                        <span key={facility} className="rounded-md bg-[#f2f4f6] px-3 py-2 text-sm font-bold text-[#434655]">{facility}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid gap-3 text-sm text-[#434655] sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-xl bg-white p-4">
                <p className="text-xs font-bold uppercase text-[#64748b]">Pemilik</p>
                <p className="mt-1 font-bold text-[#191c1e]">{kost.owner}</p>
              </div>
              <div className="rounded-xl bg-white p-4">
                <p className="text-xs font-bold uppercase text-[#64748b]">Lokasi</p>
                <p className="mt-1 font-bold text-[#191c1e]">{kost.location}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}

export function SearchExperience({ embedded = false }: { embedded?: boolean }) {
  const [location, setLocation] = useState("Balikpapan Utara");
  const [maxBudget, setMaxBudget] = useState(1500000);
  const [selectedTypes, setSelectedTypes] = useState<Array<Kost["type"]>>([]);
  const [selectedFacilities, setSelectedFacilities] = useState<string[]>([]);
  const [moveInDate, setMoveInDate] = useState("2024-06-01");
  const [sort, setSort] = useState<"recommended" | "price-low" | "rating-high">("recommended");
  const [expandedKostId, setExpandedKostId] = useState<string | null>(null);

  const filteredKosts = useMemo(() => {
    const normalizedLocation = location.trim().toLowerCase();
    const rows = KOSTS.filter((kost) => {
      const matchesLocation = !normalizedLocation || `${kost.location} ${kost.address}`.toLowerCase().includes(normalizedLocation);
      const matchesBudget = kost.priceValue <= maxBudget;
      const matchesType = selectedTypes.length === 0 || selectedTypes.includes(kost.type);
      const matchesFacilities = selectedFacilities.every((facility) => kost.facilities.includes(facility));

      return matchesLocation && matchesBudget && matchesType && matchesFacilities;
    });

    return [...rows].sort((a, b) => {
      if (sort === "price-low") return a.priceValue - b.priceValue;
      if (sort === "rating-high") return b.rating - a.rating;
      return b.rating - a.rating || a.priceValue - b.priceValue;
    });
  }, [location, maxBudget, selectedFacilities, selectedTypes, sort]);

  function toggleType(type: Kost["type"]) {
    setSelectedTypes((current) => current.includes(type) ? current.filter((item) => item !== type) : [...current, type]);
  }

  function toggleFacility(facility: string) {
    setSelectedFacilities((current) => current.includes(facility) ? current.filter((item) => item !== facility) : [...current, facility]);
  }

  function resetFilters() {
    setLocation("Balikpapan Utara");
    setMaxBudget(1500000);
    setSelectedTypes([]);
    setSelectedFacilities([]);
    setMoveInDate("2024-06-01");
    setSort("recommended");
  }

  const typeSummary = selectedTypes.length === 0 ? "Semua Tipe" : selectedTypes.join(", ");

  return (
    <div className={embedded ? "" : "min-h-screen bg-[#f7f9fb]"}>
      <div className={embedded ? "" : "mx-auto max-w-[1280px] px-6 py-10"}>
        <section className="w-full rounded-2xl border border-white/20 bg-white/85 p-6 shadow-[0_10px_15px_-3px_rgba(0,0,0,0.05),0_4px_6px_-2px_rgba(0,0,0,0.02)] backdrop-blur-md">
          <div className="grid gap-4 lg:grid-cols-[1fr_1fr_1fr_220px]">
            <label className="space-y-2">
              <span className="block text-xs font-medium leading-4 text-[#434655]">Lokasi</span>
              <span className="flex h-[42px] items-center gap-2 rounded-lg border border-[#c3c6d7] bg-white px-3">
                <FilterIcon type="pin" />
                <input value={location} onChange={(event) => setLocation(event.target.value)} className="min-w-0 flex-1 bg-transparent text-sm text-[#191c1e] outline-none" />
              </span>
            </label>
            <label className="space-y-2">
              <span className="block text-xs font-medium leading-4 text-[#434655]">Budget</span>
              <span className="flex h-[42px] items-center gap-2 rounded-lg border border-[#c3c6d7] bg-white px-3">
                <FilterIcon type="money" />
                <span className="text-sm text-[#191c1e]">Maks. {formatRupiah(maxBudget)} / bulan</span>
              </span>
            </label>
            <label className="space-y-2">
              <span className="block text-xs font-medium leading-4 text-[#434655]">Tipe Kos</span>
              <span className="flex h-[42px] items-center gap-2 rounded-lg border border-[#c3c6d7] bg-white px-3">
                <FilterIcon type="users" />
                <span className="min-w-0 truncate text-sm text-[#191c1e]">{typeSummary}</span>
              </span>
            </label>
            <label className="space-y-2">
              <span className="block text-xs font-medium leading-4 text-[#434655]">Mulai Masuk</span>
              <span className="flex h-[42px] items-center gap-2 rounded-lg border border-[#c3c6d7] bg-white px-3">
                <FilterIcon type="calendar" />
                <input type="date" value={moveInDate} onChange={(event) => setMoveInDate(event.target.value)} className="min-w-0 flex-1 bg-transparent text-sm text-[#191c1e] outline-none" />
              </span>
            </label>
          </div>
        </section>

        <section className="mt-8 grid gap-8 lg:grid-cols-[260px_1fr]">
          <aside className="rounded-xl border border-[#eceef0] bg-white p-5 shadow-[0_8px_18px_rgba(15,23,42,0.05)]">
            <div className="flex items-center justify-between border-b border-[#eceef0] pb-4">
              <h2 className="font-display text-[20px] font-bold text-[#191c1e]">Filter</h2>
              <button onClick={resetFilters} className="text-xs font-bold text-[#004ac6]">Reset</button>
            </div>

            <div className="mt-5 border-b border-[#eceef0] pb-5">
              <div className="flex items-center justify-between text-xs font-semibold text-[#64748b]">
                <span>Harga per Bulan</span>
                <span>{formatRupiah(maxBudget)}</span>
              </div>
              <input type="range" min={500000} max={MAX_BUDGET} step={50000} value={maxBudget} onChange={(event) => setMaxBudget(Number(event.target.value))} className="mt-4 w-full accent-[#004ac6]" />
              <div className="mt-2 flex justify-between text-[11px] text-[#64748b]">
                <span>Rp 500rb</span>
                <span>Rp 3jt</span>
              </div>
            </div>

            <div className="mt-5 border-b border-[#eceef0] pb-5">
              <p className="text-xs font-bold uppercase tracking-[0.7px] text-[#434655]">Tipe Kamar</p>
              <div className="mt-3 space-y-2">
                {TYPE_OPTIONS.map((type) => (
                  <label key={type} className="flex items-center gap-2 text-sm text-[#434655]">
                    <input type="checkbox" checked={selectedTypes.includes(type)} onChange={() => toggleType(type)} className="h-4 w-4 accent-[#004ac6]" />
                    Kamar {type.charAt(0) + type.slice(1).toLowerCase()}
                  </label>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <p className="text-xs font-bold uppercase tracking-[0.7px] text-[#434655]">Fasilitas</p>
              <div className="mt-3 space-y-2">
                {FACILITY_OPTIONS.map((facility) => (
                  <label key={facility} className="flex items-center gap-2 text-sm text-[#434655]">
                    <input type="checkbox" checked={selectedFacilities.includes(facility)} onChange={() => toggleFacility(facility)} className="h-4 w-4 accent-[#004ac6]" />
                    {facility}
                  </label>
                ))}
              </div>
            </div>
          </aside>

          <div>
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h1 className="font-display text-[32px] font-bold leading-10 text-[#191c1e]">Kos tersedia di {location || "semua lokasi"}</h1>
                <p className="mt-1 text-[16px] leading-6 text-[#434655]">Menampilkan {filteredKosts.length} kos sesuai filter Anda.</p>
              </div>
              <select value={sort} onChange={(event) => setSort(event.target.value as typeof sort)} className="h-10 rounded-lg border border-[#c3c6d7] bg-white px-4 text-sm font-medium text-[#434655] outline-none focus:border-[#004ac6]">
                <option value="recommended">Urutkan: Rekomendasi</option>
                <option value="price-low">Harga termurah</option>
                <option value="rating-high">Rating tertinggi</option>
              </select>
            </div>

            {filteredKosts.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#d5dbe5] bg-white p-10 text-center">
                <h2 className="font-display text-[24px] font-bold text-[#191c1e]">Kos tidak ditemukan</h2>
                <p className="mt-2 text-sm text-[#64748b]">Coba naikkan budget atau kurangi filter fasilitas.</p>
              </div>
            ) : (
              <div className={embedded ? "space-y-5" : "grid grid-cols-1 gap-6 md:grid-cols-2"}>
                {filteredKosts.map((kost) => (
                  embedded ? (
                    <DashboardKostCard key={kost.id} kost={kost} expanded={expandedKostId === kost.id} onToggle={() => setExpandedKostId(expandedKostId === kost.id ? null : kost.id)} />
                  ) : (
                    <KostCard key={kost.id} kost={kost} lockActions />
                  )
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return <SearchExperience />;
}
