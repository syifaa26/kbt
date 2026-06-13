import { getKost } from "@/lib/kost-data";

type CreateBookingInput = {
  kosId: string;
  tanggalMasuk: string;
  token: string;
};

export type BookingStatus = "PENDING" | "DISETUJUI" | "DITOLAK";

export type BookingWithKos = {
  id: string;
  status: BookingStatus;
  tanggal: string;
  userId: string;
  kosId: string;
  kos: {
    id: string;
    nama: string;
    deskripsi: string;
    harga: number;
    pemilik?: {
      id: string;
      nama: string;
      email: string;
    };
  };
};

export type CreatedBookingResponse = {
  message: string;
  data: BookingWithKos;
};

const BOOKINGS_KEY = "kosfinderDummyBookings";

function decodeUserId(token: string) {
  try {
    const payload = JSON.parse(window.atob(token.split(".")[1] ?? ""));
    return typeof payload.id === "string" ? payload.id : "";
  } catch {
    return "";
  }
}

function getStoredBookings(): BookingWithKos[] {
  const saved = window.localStorage.getItem(BOOKINGS_KEY);
  return saved ? (JSON.parse(saved) as BookingWithKos[]) : [];
}

function saveStoredBookings(bookings: BookingWithKos[]) {
  window.localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
}

function buildBooking(kosId: string, tanggalMasuk: string, token: string): BookingWithKos {
  const kost = getKost(kosId);
  const ownerId = `owner-${kost.owner.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return {
    id: `booking-${Date.now()}`,
    status: "PENDING",
    tanggal: new Date(tanggalMasuk).toISOString(),
    userId: decodeUserId(token),
    kosId: kost.id,
    kos: {
      id: kost.id,
      nama: kost.name,
      deskripsi: kost.description,
      harga: kost.priceValue,
      pemilik: {
        id: ownerId,
        nama: kost.owner,
        email: `${ownerId}@kosfinder.local`,
      },
    },
  };
}

export async function createBooking({ kosId, tanggalMasuk, token }: CreateBookingInput): Promise<CreatedBookingResponse> {
  await new Promise((resolve) => window.setTimeout(resolve, 500));

  if (!token) {
    throw new Error("Silakan login terlebih dahulu sebelum membuat booking.");
  }

  const booking = buildBooking(kosId, tanggalMasuk, token);
  const bookings = getStoredBookings();
  saveStoredBookings([booking, ...bookings]);

  return {
    message: "Booking berhasil dibuat.",
    data: booking,
  };
}

export async function getMyBookings(token: string): Promise<BookingWithKos[]> {
  await new Promise((resolve) => window.setTimeout(resolve, 350));

  if (!token) return [];

  const userId = decodeUserId(token);
  return getStoredBookings().filter((booking) => booking.userId === userId);
}
