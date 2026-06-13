"use client";

import { useState } from "react";
import { createBooking } from "@/lib/booking-api";

type SubmitBookingButtonProps = {
  kosId: string;
  tanggalMasuk: string;
  successHref: string;
};

export default function SubmitBookingButton({ kosId, tanggalMasuk, successHref }: SubmitBookingButtonProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmitBooking() {
    setError("");

    const token = window.localStorage.getItem("kosfinderToken");

    if (!token) {
      setError("Silakan login terlebih dahulu sebelum membuat booking.");
      return;
    }

    try {
      setIsSubmitting(true);
      const result = await createBooking({
        kosId,
        tanggalMasuk,
        token,
      });
      const ownerId = result.data.kos.pemilik?.id;
      const separator = successHref.includes("?") ? "&" : "?";
      window.location.assign(ownerId ? `${successHref}${separator}userId=${ownerId}&bookingId=${result.data.id}` : successHref);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Gagal membuat booking.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="flex flex-col items-end gap-2">
      <button
        type="button"
        onClick={handleSubmitBooking}
        disabled={isSubmitting}
        className="flex h-12 items-center rounded-xl bg-[#22c55e] px-8 text-sm font-semibold tracking-[0.7px] text-white shadow-[0_4px_10px_rgba(34,197,94,0.18)] disabled:cursor-not-allowed disabled:bg-[#94d3aa]"
      >
        {isSubmitting ? "Mengirim..." : "Kirim Booking"}
      </button>
      {error && <p className="max-w-[280px] text-right text-xs font-medium text-[#dc2626]">{error}</p>}
    </div>
  );
}
