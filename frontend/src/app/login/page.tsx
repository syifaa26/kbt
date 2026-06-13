"use client";

import Link from "next/link";
import { FormEvent, Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import AppLogo from "@/components/AppLogo";
import { loginUser } from "@/lib/auth-api";

function LoginContent() {
  const searchParams = useSearchParams();
  const registered = searchParams.get("registered") === "1";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    try {
      setIsSubmitting(true);
      const { token, user } = await loginUser({ email, password });
      window.localStorage.setItem("kosfinderToken", token);
      window.localStorage.setItem("kosfinderUser", JSON.stringify(user));
      window.location.assign(user.role === "PEMILIK" ? "/owner" : "/dashboard");
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Login gagal.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#f7f9fb]">
      <main className="mx-auto grid min-h-screen max-w-[1280px] gap-8 px-6 py-6 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="relative hidden overflow-hidden rounded-[28px] bg-[#0f172a] lg:block">
          <img src="/images/hero-kost.png" alt="" className="absolute inset-0 h-full w-full object-cover opacity-70" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.12),rgba(15,23,42,0.78))]" />
          <div className="relative flex h-full flex-col justify-between p-10 text-white">
            <AppLogo imageClassName="h-10 w-auto grayscale brightness-[0.45] contrast-125" textClassName="text-[#111827]" accentClassName="text-[#4b5563]" />
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.7px] text-[#dbeafe]">Safe Haven Living</p>
              <h1 className="font-display mt-3 max-w-[620px] text-[48px] font-bold leading-[58px]">Kelola pencarian kos dan booking dari satu akun.</h1>
              <div className="mt-8 grid max-w-[620px] grid-cols-3 gap-3">
                {["Booking rapi", "Chat pemilik", "Kos terkurasi"].map((item) => (
                  <div key={item} className="rounded-xl bg-white/12 px-4 py-3 text-sm font-semibold backdrop-blur">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="flex items-center justify-center">
          <div className="w-full max-w-[500px]">
            <div className="mb-8 lg:hidden">
              <AppLogo imageClassName="h-10 w-auto" />
            </div>
            <div className="rounded-2xl border border-[rgba(195,198,215,0.35)] bg-white p-6 shadow-[0_10px_25px_-12px_rgba(0,0,0,0.18)] md:p-8">
              <h2 className="font-display mt-2 text-[32px] font-bold leading-10 text-[#191c1e]">Selamat datang kembali</h2>
              <p className="mt-2 text-sm leading-6 text-[#64748b]">Masuk sebagai pencari atau pemilik kos untuk melanjutkan aktivitas.</p>

              {registered && <p className="mt-5 rounded-lg bg-[rgba(34,197,94,0.1)] px-4 py-3 text-sm font-medium text-[#15803d]">Registrasi berhasil. Silakan login.</p>}

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <label>
                  <span className="mb-2 block text-sm font-medium text-[#434655]">Email</span>
                  <input value={email} onChange={(event) => setEmail(event.target.value)} required type="email" placeholder="nama@email.com" className="h-12 w-full rounded-lg border border-[#c3c6d7] bg-white px-4 text-sm outline-none focus:border-[#004ac6]" />
                </label>

                <label>
                  <span className="mb-2 block text-sm font-medium text-[#434655]">Password</span>
                  <input value={password} onChange={(event) => setPassword(event.target.value)} required type="password" placeholder="Masukkan password" className="h-12 w-full rounded-lg border border-[#c3c6d7] bg-white px-4 text-sm outline-none focus:border-[#004ac6]" />
                </label>

                {error && <p className="rounded-lg bg-[#fef2f2] px-4 py-3 text-sm font-medium text-[#dc2626]">{error}</p>}

                <button type="submit" disabled={isSubmitting} className="h-12 w-full rounded-xl bg-[#004ac6] text-sm font-semibold tracking-[0.7px] text-white hover:bg-[#003fa8] disabled:cursor-not-allowed disabled:bg-[#94a3b8]">
                  {isSubmitting ? "Masuk..." : "Masuk"}
                </button>
              </form>

              <p className="mt-5 text-center text-sm text-[#64748b]">
                Belum punya akun? <Link href="/register" className="font-semibold text-[#004ac6] hover:text-[#003fa8]">Daftar sekarang</Link>
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f7f9fb]" />}>
      <LoginContent />
    </Suspense>
  );
}
