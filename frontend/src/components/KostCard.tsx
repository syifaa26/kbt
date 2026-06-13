import Link from "next/link";
import type { Kost } from "@/lib/kost-data";

function FacilityIcon({ label }: { label: string }) {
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

function getOwnerId(ownerName: string) {
  return `owner-${ownerName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
}

export default function KostCard({ kost, compact = false, lockActions = false }: { kost: Kost; compact?: boolean; lockActions?: boolean }) {
  const chatHref = `/chat?userId=${encodeURIComponent(getOwnerId(kost.owner))}&kost=${encodeURIComponent(kost.id)}&name=${encodeURIComponent(kost.owner)}`;
  const actionHref = lockActions ? "/login" : chatHref;
  const detailHref = lockActions ? "/login" : `/kost/${kost.id}`;

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-[#eceef0] bg-white shadow-[0_10px_15px_-3px_rgba(0,0,0,0.05),0_4px_6px_-2px_rgba(0,0,0,0.02)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_35px_-12px_rgba(0,74,198,0.22)]">
      <Link href={detailHref} className="block">
        <div className="relative h-48 overflow-hidden bg-[#e6e8ea]">
          <img src={kost.imageUrl} alt={kost.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
          <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-xs font-medium text-[#004ac6] shadow-sm backdrop-blur">
            <svg className="h-3.5 w-3.5 fill-[#facc15] text-[#facc15]" viewBox="0 0 20 20">
              <path d="m10 1.5 2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8L10 1.5Z" />
            </svg>
            {kost.rating}
          </div>
          <button className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-[#004ac6] shadow-sm backdrop-blur" aria-label={`Simpan ${kost.name}`}>
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 1 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z" />
            </svg>
          </button>
        </div>
      </Link>

      <div className="flex min-h-[196px] flex-col p-4">
        {!compact && (
          <div className="mb-3 flex gap-1">
            <span className="rounded-full bg-[rgba(0,74,198,0.1)] px-2 py-0.5 text-[10px] uppercase tracking-[0.5px] text-[#004ac6]">{kost.type}</span>
            <span className="rounded-full bg-[rgba(250,204,21,0.1)] px-2 py-0.5 text-[10px] uppercase tracking-[0.5px] text-[#b99205]">{kost.availability}</span>
          </div>
        )}
        <h3 className="font-display text-[20px] font-semibold leading-7 text-[#191c1e]">
          <Link href={detailHref} className="hover:text-[#004ac6]">{kost.name}</Link>
        </h3>
        <p className="mt-1 flex items-center gap-1 text-sm leading-5 text-[#64748b]">
          <svg className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 21s7-5.3 7-12A7 7 0 0 0 5 9c0 6.7 7 12 7 12Z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
          </svg>
          {kost.location}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {kost.facilities.map((facility) => (
            <span key={facility} className="inline-flex items-center gap-1 rounded-md bg-[#f2f4f6] px-2 py-1 text-xs font-medium text-[#434655]">
              <FacilityIcon label={facility} />
              {facility}
            </span>
          ))}
        </div>
        <div className="mt-auto border-t border-[rgba(195,198,215,0.3)] pt-3">
          <div>
            <span className="font-display text-[24px] font-semibold leading-8 text-[#004ac6]">{kost.price}</span>
            <span className="ml-1 text-sm leading-5 text-[#64748b]">/bln</span>
          </div>
          {!compact && (
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <Link href={actionHref} className="inline-flex h-10 items-center justify-center rounded-lg border border-[#004ac6] px-3 text-sm font-semibold text-[#004ac6] transition hover:bg-[#eef4ff]">
                Chat Pemilik
              </Link>
              <Link href={detailHref} className="inline-flex h-10 items-center justify-center rounded-lg bg-[#004ac6] px-3 text-sm font-semibold text-white transition hover:bg-[#003fa8]">
                Detail
              </Link>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
