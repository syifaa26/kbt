"use client";

import { useEffect } from "react";
import type { Kost } from "@/lib/kost-data";

type BookingSuccessRecorderProps = {
  kost: Kost;
  bookingCode: string;
  roomType: string;
  duration: string;
  startDate: string;
  tenantName: string;
  tenantPhone: string;
  tenantEmail: string;
  tenantNik: string;
  emergencyName: string;
  emergencyPhone: string;
};

type SavedBooking = {
  bookingCode: string;
  kostId: string;
  kostName: string;
  imageUrl: string;
  roomType: string;
  duration: string;
  startDate: string;
  tenantName: string;
  tenantPhone: string;
  tenantEmail: string;
  tenantNik: string;
  emergencyName: string;
  emergencyPhone: string;
  status: string;
  createdAt: string;
};

export default function BookingSuccessRecorder({
  kost,
  bookingCode,
  roomType,
  duration,
  startDate,
  tenantName,
  tenantPhone,
  tenantEmail,
  tenantNik,
  emergencyName,
  emergencyPhone,
}: BookingSuccessRecorderProps) {
  const kostId = kost.id;
  const kostName = kost.name;
  const imageUrl = kost.imageUrl;

  useEffect(() => {
    const saved = window.localStorage.getItem("kosfinderBookings");
    let existingBookings: SavedBooking[] = [];

    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        existingBookings = Array.isArray(parsed) ? (parsed as SavedBooking[]) : [];
      } catch {
        existingBookings = [];
      }
    }

    const nextBooking: SavedBooking = {
      bookingCode,
      kostId,
      kostName,
      imageUrl,
      roomType,
      duration,
      startDate,
      tenantName,
      tenantPhone,
      tenantEmail,
      tenantNik,
      emergencyName,
      emergencyPhone,
      status: "Menunggu konfirmasi pemilik",
      createdAt: new Date().toISOString(),
    };

    const withoutDuplicate = existingBookings.filter((booking) => booking.bookingCode !== bookingCode);
    window.localStorage.setItem("kosfinderBookings", JSON.stringify([nextBooking, ...withoutDuplicate]));
    window.localStorage.removeItem(`kosfinderBookingDraft:${kostId}`);
  }, [bookingCode, duration, emergencyName, emergencyPhone, imageUrl, kostId, kostName, roomType, startDate, tenantEmail, tenantName, tenantNik, tenantPhone]);

  return null;
}
