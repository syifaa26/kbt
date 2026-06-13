"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { BookingPageFrame } from "@/components/booking/BookingShell";
import { getKost } from "@/lib/kost-data";

export default function BookingPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const kost = useMemo(() => getKost(params.id), [params.id]);
  const [roomType, setRoomType] = useState("Standard");
  const [duration, setDuration] = useState("1");
  const [startDate, setStartDate] = useState("");
  const [loadedDraft, setLoadedDraft] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const roomFromUrl = searchParams.get("room");
      const durationFromUrl = searchParams.get("duration");
      const startFromUrl = searchParams.get("start");

      if (roomFromUrl || durationFromUrl || startFromUrl) {
        setRoomType(roomFromUrl || "Standard");
        setDuration(durationFromUrl || "1");
        setStartDate(startFromUrl || "");
        setLoadedDraft(true);
        return;
      }

      const savedDraft = window.localStorage.getItem(`kosfinderBookingDraft:${kost.id}`);
      if (savedDraft) {
        try {
          const draft = JSON.parse(savedDraft) as { room?: string; duration?: string; start?: string };
          setRoomType(draft.room || "Standard");
          setDuration(draft.duration || "1");
          setStartDate(draft.start || "");
        } catch {
          window.localStorage.removeItem(`kosfinderBookingDraft:${kost.id}`);
        }
      }
      setLoadedDraft(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, [kost.id, searchParams]);

  useEffect(() => {
    if (!loadedDraft) return;
    window.localStorage.setItem(
      `kosfinderBookingDraft:${kost.id}`,
      JSON.stringify({ room: roomType, duration, start: startDate }),
    );
  }, [duration, kost.id, loadedDraft, roomType, startDate]);

  return (
    <BookingPageFrame kost={kost} activeStep={1} backHref="/dashboard/search" roomType={roomType} duration={duration}>
      <form action={`/booking/${kost.id}/fill-data`} method="get">
        <h1 className="font-display text-[24px] font-bold leading-8 text-[#191c1e]">Pilih Tipe Kamar & Durasi</h1>
        <p className="mt-2 text-sm leading-6 text-[#64748b]">Pilih kamar, durasi, dan tanggal masuk sebelum mengisi data penghuni.</p>

        <div className="mt-6 space-y-4">
          {[
            { value: "Standard", label: "Standard Room", description: "AC, kasur, lemari, meja", price: kost.price },
            { value: "VIP", label: "VIP Room", description: "Standard + TV + kulkas mini", price: `Rp ${(kost.priceValue + 300000).toLocaleString("id-ID")}` },
          ].map((room) => (
            <label key={room.value} className={`block cursor-pointer rounded-xl border p-4 transition ${roomType === room.value ? "border-[#004ac6] bg-[rgba(0,74,198,0.06)] ring-1 ring-[#004ac6]" : "border-[rgba(195,198,215,0.5)] hover:border-[#004ac6]"}`}>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <span className="flex items-center gap-3">
                  <input type="radio" name="room" value={room.value} checked={roomType === room.value} onChange={() => setRoomType(room.value)} className="h-5 w-5 accent-[#004ac6]" />
                  <span>
                    <span className="block font-semibold text-[#191c1e]">{room.label}</span>
                    <span className="text-sm text-[#64748b]">{room.description}</span>
                  </span>
                </span>
                <span className="font-display text-[18px] font-semibold text-[#004ac6]">{room.price}<span className="font-sans text-xs font-normal text-[#64748b]"> /bln</span></span>
              </div>
            </label>
          ))}
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <label>
            <span className="mb-2 block text-sm font-medium text-[#434655]">Durasi Sewa</span>
            <select name="duration" value={duration} onChange={(event) => setDuration(event.target.value)} className="h-12 w-full rounded-lg border border-[#c3c6d7] bg-white px-4 text-sm outline-none focus:border-[#004ac6]">
              <option value="1">1 Bulan</option>
              <option value="3">3 Bulan</option>
              <option value="6">6 Bulan</option>
              <option value="12">1 Tahun</option>
            </select>
          </label>
          <label>
            <span className="mb-2 block text-sm font-medium text-[#434655]">Tanggal Masuk</span>
            <input name="start" required type="date" value={startDate} onChange={(event) => setStartDate(event.target.value)} className="h-12 w-full rounded-lg border border-[#c3c6d7] bg-white px-4 text-sm outline-none focus:border-[#004ac6]" />
          </label>
        </div>

        <div className="mt-8 flex justify-end border-t border-[rgba(195,198,215,0.3)] pt-6">
          <button type="submit" className="h-12 rounded-xl bg-[#004ac6] px-8 text-sm font-semibold tracking-[0.7px] text-white transition hover:bg-[#003fa8]">
            Lanjut Isi Data
          </button>
        </div>
      </form>
    </BookingPageFrame>
  );
}
