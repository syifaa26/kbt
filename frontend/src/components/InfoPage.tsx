import Link from "next/link";

type InfoPageProps = {
  title: string;
  description: string;
  points: string[];
};

export default function InfoPage({ title, description, points }: InfoPageProps) {
  return (
    <div className="bg-[#f7f9fb]">
      <main className="mx-auto max-w-[880px] px-6 py-12">
        <div className="rounded-2xl border border-[rgba(195,198,215,0.3)] bg-white p-8 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
          <p className="text-xs font-medium uppercase tracking-[0.7px] text-[#004ac6]">KosFinder</p>
          <h1 className="font-display mt-2 text-[32px] font-bold leading-10 text-[#191c1e]">{title}</h1>
          <p className="mt-3 text-[16px] leading-7 text-[#64748b]">{description}</p>

          <div className="mt-8 space-y-4">
            {points.map((point) => (
              <div key={point} className="flex gap-3 rounded-xl bg-[#f7f9fb] p-4 text-sm leading-6 text-[#434655]">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[rgba(0,74,198,0.08)] text-[#004ac6]">
                  <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m5 13 4 4L19 7" />
                  </svg>
                </span>
                <span>{point}</span>
              </div>
            ))}
          </div>

          <Link href="/" className="mt-8 inline-flex h-11 items-center justify-center rounded-xl border border-[#c3c6d7] px-5 text-sm font-semibold text-[#434655] hover:border-[#004ac6] hover:text-[#004ac6]">
            Kembali ke Beranda
          </Link>
        </div>
      </main>
    </div>
  );
}
