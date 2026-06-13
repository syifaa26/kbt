import Link from "next/link";
import AppLogo from "@/components/AppLogo";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[rgba(195,198,215,0.5)] bg-[#e0e3e5] pb-16 pt-16">
      <div className="mx-auto max-w-[1120px] px-6">
        <div className="mb-16 grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:pr-8">
            <div className="mb-4">
              <AppLogo imageClassName="h-[88px] w-auto" />
            </div>
            <p className="max-w-[260px] text-sm leading-5 text-[#434655]">
              Platform pencarian kos terpercaya untuk hunian yang nyaman dan aman. Safe Haven Living.
            </p>
          </div>

          <div>
            <h3 className="font-display mb-4 text-[20px] font-semibold leading-7 text-[#191c1e]">Perusahaan</h3>
            <ul className="space-y-2 text-sm leading-5 text-[#434655]">
              <li><Link href="/about" className="hover:text-[#004ac6]">Tentang Kami</Link></li>
              <li><Link href="/contact" className="hover:text-[#004ac6]">Hubungi Kami</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display mb-4 text-[20px] font-semibold leading-7 text-[#191c1e]">Bantuan</h3>
            <ul className="space-y-2 text-sm leading-5 text-[#434655]">
              <li><Link href="/help" className="hover:text-[#004ac6]">Pusat Bantuan</Link></li>
              <li><Link href="/terms" className="hover:text-[#004ac6]">Syarat & Ketentuan</Link></li>
              <li><Link href="/privacy" className="hover:text-[#004ac6]">Kebijakan Privasi</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display mb-4 text-[20px] font-semibold leading-7 text-[#191c1e]">Ikuti Kami</h3>
            <button className="rounded-full bg-[#f2f4f6] p-3 text-[#434655] transition hover:bg-white" aria-label="Bagikan KosFinder">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 1 1 0-2.684m0 2.684 6.632 3.316m-6.632-6 6.632-3.316m0 0a3 3 0 1 1 5.367-2.684 3 3 0 0 1-5.367 2.684Zm0 9.316a3 3 0 1 1 5.368 2.684 3 3 0 0 1-5.368-2.684Z" />
              </svg>
            </button>
          </div>
        </div>

        <div className="border-t border-[rgba(195,198,215,0.3)] pt-4 text-center text-sm leading-5 text-[#434655]">
          &copy; 2024 Kos Finder Indonesia. Safe Haven Living.
        </div>
      </div>
    </footer>
  );
}
