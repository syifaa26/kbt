"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import AppLogo from "@/components/AppLogo";
import { registerUser, type UserRole } from "@/lib/auth-api";

const ROLE_OPTIONS: { value: UserRole; title: string; description: string }[] = [
  { value: "PENCARI", title: "Saya ingin mencari kos", description: "Cari kos, ajukan booking, dan chat dengan pemilik." },
  { value: "PEMILIK", title: "Saya memiliki kos", description: "Kelola kos, pantau booking, dan balas calon penghuni." },
];

export default function RegisterPage() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole | "">("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    try {
      if (!role) {
        setError("Pilih role terlebih dahulu.");
        return;
      }

      setIsSubmitting(true);
      await registerUser({ nama, email, password, role });
      window.location.assign("/login?registered=1");
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Registrasi gagal.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#f7f9fb]">
      <main className="mx-auto grid min-h-screen max-w-[1280px] gap-8 px-6 py-6 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="relative hidden overflow-hidden rounded-[28px] bg-[#0f172a] lg:block">
          <img src="/images/kost-3g.png" alt="" className="absolute inset-0 h-full w-full object-cover opacity-75" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.16),rgba(15,23,42,0.82))]" />
          <div className="relative flex h-full flex-col justify-between p-10 text-white">
            <AppLogo imageClassName="h-10 w-auto grayscale brightness-[0.45] contrast-125" textClassName="text-[#111827]" accentClassName="text-[#4b5563]" />
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.7px] text-[#dbeafe]">Cari & Kelola Kos</p>
              <h2 className="font-display mt-3 max-w-[560px] text-[42px] font-bold leading-[52px]">Temukan Hunian Idealmu dengan Mudah.</h2>
              <p className="mt-4 max-w-[520px] text-[16px] leading-7 text-[#e2e8f0]">Satu Platform untuk Segala Kebutuhan Kos. Mudahkan pencarian atau optimalkan pengelolaan kos Anda hari ini.</p>
            </div>
          </div>
        </section>

        <section className="flex items-center justify-center">
          <div className="w-full max-w-[560px] rounded-2xl border border-[rgba(195,198,215,0.35)] bg-white p-6 shadow-[0_10px_25px_-12px_rgba(0,0,0,0.18)] md:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.7px] text-[#004ac6]"></p>
            <h1 className="font-display mt-2 text-[32px] font-bold leading-10 text-[#191c1e]">Buat akun sesuai kebutuhanmu</h1>
            <p className="mt-2 text-sm leading-6 text-[#64748b]">Pilih peran Anda dan daftar untuk akses fitur lengkap.</p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <label>
                <span className="mb-2 block text-sm font-medium text-[#434655]">Nama</span>
                <input value={nama} onChange={(event) => setNama(event.target.value)} required placeholder="Masukkan nama lengkap" className="h-12 w-full rounded-lg border border-[#c3c6d7] bg-white px-4 text-sm outline-none focus:border-[#004ac6]" />
              </label>

              <label>
                <span className="mb-2 block text-sm font-medium text-[#434655]">Email</span>
                <input value={email} onChange={(event) => setEmail(event.target.value)} required type="email" placeholder="nama@email.com" className="h-12 w-full rounded-lg border border-[#c3c6d7] bg-white px-4 text-sm outline-none focus:border-[#004ac6]" />
              </label>

              <label>
                <span className="mb-2 block text-sm font-medium text-[#434655]">Password</span>
                <input value={password} onChange={(event) => setPassword(event.target.value)} required minLength={8} type="password" placeholder="Minimal 8 karakter" className="h-12 w-full rounded-lg border border-[#c3c6d7] bg-white px-4 text-sm outline-none focus:border-[#004ac6]" />
              </label>

              <fieldset>
                <legend className="mb-3 text-sm font-medium text-[#434655]">Pilih Role</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  {ROLE_OPTIONS.map((option) => (
                    <label key={option.value} className={`flex cursor-pointer gap-3 rounded-xl border p-4 transition ${role === option.value ? "border-[#004ac6] bg-[rgba(0,74,198,0.06)] ring-1 ring-[#004ac6]" : "border-[rgba(195,198,215,0.6)] hover:border-[#004ac6]"}`}>
                      <input type="radio" name="role" value={option.value} checked={role === option.value} onChange={() => setRole(option.value)} required className="mt-1 h-4 w-4 shrink-0 accent-[#004ac6]" />
                      <span>
                        <span className="block text-sm font-semibold text-[#191c1e]">{option.title}</span>
                        <span className="mt-1 block text-xs leading-5 text-[#64748b]">{option.description}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {error && <p className="rounded-lg bg-[#fef2f2] px-4 py-3 text-sm font-medium text-[#dc2626]">{error}</p>}

              <button type="submit" disabled={isSubmitting} className="h-12 w-full rounded-xl bg-[#004ac6] text-sm font-semibold tracking-[0.7px] text-white hover:bg-[#003fa8] disabled:cursor-not-allowed disabled:bg-[#94a3b8]">
                {isSubmitting ? "Mendaftarkan..." : "Daftar"}
              </button>
            </form>

            <p className="mt-5 text-center text-sm text-[#64748b]">
              Sudah punya akun? <Link href="/login" className="font-semibold text-[#004ac6] hover:text-[#003fa8]">Masuk</Link>
            </p>
          </div>
        </section>

      </main>
    </div>
  );
}
