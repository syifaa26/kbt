import Link from "next/link";
import { getKost } from "@/lib/kost-data";

export default async function KostDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const kost = getKost(id);
  const gallery = [
    kost.imageUrl,
    "/images/kost-effata.png",
    "/images/kost-3g.png",
    "/images/kost-itk.png",
  ];

  return (
    <div className="bg-[#f7f9fb]">
      <div className="mx-auto max-w-[1120px] px-6 py-10">
        <div className="mb-6 text-sm font-medium text-[#64748b]">
          <Link href="/" className="hover:text-[#004ac6]">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/search" className="hover:text-[#004ac6]">Cari Kos</Link>
          <span className="mx-2">/</span>
          <span className="text-[#191c1e]">{kost.name}</span>
        </div>

        <section className="grid h-auto grid-cols-1 gap-4 overflow-hidden rounded-2xl md:h-[400px] md:grid-cols-4">
          <div className="relative min-h-[300px] overflow-hidden rounded-2xl bg-[#e6e8ea] md:col-span-2 md:rounded-l-2xl md:rounded-r-none">
            <img src={gallery[0]} alt={kost.name} className="h-full w-full object-cover" />
            <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#004ac6] backdrop-blur">{kost.type}</span>
            <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#191c1e] shadow-sm backdrop-blur">{kost.rating}</span>
          </div>
          <div className="hidden grid-rows-2 gap-4 md:grid">
            <img src={gallery[1]} alt="Kamar mandi" className="h-full w-full object-cover" />
            <img src={gallery[2]} alt="Fasilitas kos" className="h-full w-full object-cover" />
          </div>
          <div className="relative hidden overflow-hidden rounded-r-2xl md:block">
            <img src={gallery[3]} alt="Area bersama" className="h-full w-full object-cover" />
            <button className="absolute bottom-4 right-4 rounded-lg bg-white/90 px-4 py-2 text-sm font-semibold text-[#191c1e] shadow-sm backdrop-blur">
              Lihat Semua Foto
            </button>
          </div>
        </section>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_350px]">
          <main className="space-y-6">
            <section className="rounded-2xl border border-[rgba(195,198,215,0.3)] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <h1 className="font-display text-[32px] font-bold leading-10 text-[#191c1e]">{kost.name}</h1>
                  <p className="mt-2 flex items-start gap-2 text-[16px] leading-6 text-[#64748b]">
                    <svg className="mt-1 h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 21s7-5.3 7-12A7 7 0 0 0 5 9c0 6.7 7 12 7 12Z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
                    </svg>
                    {kost.address}
                  </p>
                </div>
                <div className="inline-flex items-center gap-1 rounded-full bg-[rgba(0,74,198,0.08)] px-3 py-1 text-sm font-semibold text-[#004ac6]">
                  <svg className="h-4 w-4 fill-[#facc15] text-[#facc15]" viewBox="0 0 20 20">
                    <path d="m10 1.5 2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8L10 1.5Z" />
                  </svg>
                  {kost.rating} <span className="font-normal text-[#64748b]">({kost.reviews})</span>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-[rgba(195,198,215,0.3)] bg-white p-6">
              <h2 className="font-display text-[20px] font-semibold leading-7 text-[#191c1e]">Deskripsi Kos</h2>
              <p className="mt-3 text-[16px] leading-7 text-[#434655]">{kost.description}</p>
            </section>

            <section className="rounded-2xl border border-[rgba(195,198,215,0.3)] bg-white p-6">
              <h2 className="font-display text-[20px] font-semibold leading-7 text-[#191c1e]">Fasilitas Kamar</h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {Array.from(new Set(["AC", "WiFi Cepat", "Kasur Queen Size", "Kamar Mandi Dalam", ...kost.facilities])).slice(0, 6).map((facility) => (
                  <div key={facility} className="flex items-center gap-3 text-sm text-[#434655]">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-[rgba(0,74,198,0.08)] text-[#004ac6]">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m5 13 4 4L19 7" />
                      </svg>
                    </span>
                    {facility}
                  </div>
                ))}
              </div>
            </section>

            <section className="flex flex-col gap-4 rounded-2xl border border-[rgba(195,198,215,0.3)] bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="grid h-14 w-14 place-items-center rounded-full bg-[#dbe1ff] font-display text-xl font-bold text-[#004ac6]">
                  {kost.owner.charAt(0)}
                </div>
                <div>
                  <h3 className="font-display text-[20px] font-semibold leading-7 text-[#191c1e]">{kost.owner}</h3>
                  <p className="text-sm text-[#64748b]">Pemilik aktif, respons cepat</p>
                </div>
              </div>
            </section>
          </main>

          <aside>
            <div className="rounded-2xl border border-[rgba(195,198,215,0.3)] bg-white p-6 shadow-[0_10px_25px_-12px_rgba(0,0,0,0.22)]">
              <p className="text-xs font-medium uppercase tracking-[0.7px] text-[#64748b]">Harga Sewa</p>
              <div className="mt-1">
                <span className="font-display text-[32px] font-bold leading-10 text-[#004ac6]">{kost.price}</span>
                <span className="ml-1 text-sm text-[#64748b]">/bln</span>
              </div>
              <div className="mt-6 rounded-lg border border-[rgba(195,198,215,0.3)] bg-[#f7f9fb] p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#191c1e]">Ketersediaan</span>
                  <span className="rounded-full bg-[rgba(34,197,94,0.12)] px-2 py-1 text-xs font-semibold text-[#15803d]">{kost.availability}</span>
                </div>
                <p className="mt-2 text-sm text-[#64748b]">Harga dan status kamar ditampilkan transparan.</p>
              </div>
              <Link href="/login" className="mt-6 flex h-12 items-center justify-center rounded-xl bg-[#004ac6] text-sm font-semibold tracking-[0.7px] text-white shadow-[0_1px_1px_rgba(0,74,198,0.3)] hover:bg-[#003fa8]">
                Pesan Sekarang
              </Link>
              <Link href="/login" className="mt-3 flex h-12 items-center justify-center rounded-xl border border-[#004ac6] text-sm font-semibold tracking-[0.7px] text-[#004ac6] hover:bg-[rgba(0,74,198,0.06)]">
                Chat Pemilik
              </Link>
              <p className="mt-5 border-t border-[rgba(195,198,215,0.3)] pt-4 text-center text-sm text-[#64748b]">
                Belum termasuk deposit keamanan.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
