import Link from "next/link";
import KostCard from "@/components/KostCard";
import { KOSTS } from "@/lib/kost-data";

export default function HomeExperience() {
  return (
    <div className="bg-white">
      <section className="relative mx-auto h-auto max-w-[1280px] px-6 py-12 md:h-[596px]">
        <div className="absolute left-[10%] right-[10%] top-12 hidden h-[500px] overflow-hidden rounded-[32px] bg-[#f2f4f6] opacity-50 md:block">
          <img src="/images/hero-kost.png" alt="" className="h-full w-full object-cover" />
        </div>

        <div className="relative mx-auto flex max-w-[900px] flex-col items-center pt-8 text-center md:pt-12">
          <h1 className="font-display text-[38px] font-bold leading-[48px] text-[#191c1e] md:text-[48px] md:leading-[60px]">
            Temukan Kos Impianmu dengan <span className="text-[#004ac6]">Mudah</span>
            <br className="hidden md:block" />
            <span className="md:hidden"> </span>dan <span className="text-[#004ac6]">Transparan</span>
          </h1>
          <p className="mt-6 max-w-[680px] text-[18px] leading-7 text-[#434655]">
            Cari, bandingkan, dan pesan kost dengan harga jujur, fasilitas lengkap, serta ketersediaan kamar real-time.
          </p>

          <div className="mt-12 w-full max-w-[768px] rounded-[20px] border border-white/30 bg-white/85 p-4 shadow-[0_10px_15px_-3px_rgba(0,0,0,0.05),0_4px_6px_-2px_rgba(0,0,0,0.02)] backdrop-blur-md">
            <div className="flex flex-col gap-3 md:flex-row md:items-center">
              <label className="flex min-h-[55px] flex-1 items-center gap-4 border-[rgba(195,198,215,0.3)] px-4 md:border-r">
                <svg className="h-5 w-4 shrink-0 text-[#64748b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 21s7-5.3 7-12A7 7 0 0 0 5 9c0 6.7 7 12 7 12Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
                </svg>
                <input className="min-w-0 flex-1 bg-transparent text-[16px] text-[#191c1e] outline-none placeholder:text-[#64748b]" placeholder="Pilih kota atau area..." defaultValue="" />
              </label>

              <label className="flex min-h-[55px] flex-1 items-center gap-4 px-4">
                <svg className="h-5 w-5 shrink-0 text-[#64748b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3M5 11h14M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2Z" />
                </svg>
                <input className="min-w-0 flex-1 bg-transparent text-[16px] text-[#191c1e] outline-none placeholder:text-[#64748b]" placeholder="Tanggal masuk" type="text" />
              </label>

              <Link href="/search" className="inline-flex h-[50px] items-center justify-center gap-2 rounded-xl bg-[#004ac6] px-10 text-sm font-semibold tracking-[0.7px] text-white shadow-[0_1px_1px_rgba(0,0,0,0.05)] transition hover:bg-[#003fa8]">
                <svg className="h-[18px] w-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m21 21-5.8-5.8M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z" />
                </svg>
                Cari Kos
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1024px] px-6 py-16">
        <div className="mb-6 flex items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-[32px] font-bold leading-10 text-[#191c1e]">Rekomendasi Teratas</h2>
            <p className="mt-1 text-[16px] leading-6 text-[#434655]">Pilihan kost terbaik dengan rating tinggi.</p>
          </div>
          <Link href="/search" className="hidden items-center gap-2 text-sm font-semibold tracking-[0.7px] text-[#004ac6] sm:flex">
            Lihat Semua
            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {KOSTS.slice(0, 3).map((kost) => (
            <KostCard key={kost.id} kost={kost} compact />
          ))}
        </div>
      </section>
    </div>
  );
}
