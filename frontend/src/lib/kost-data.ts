export type Kost = {
  id: string;
  name: string;
  location: string;
  address: string;
  type: "PUTRA" | "PUTRI" | "CAMPUR";
  availability: string;
  price: string;
  priceValue: number;
  rating: number;
  reviews: number;
  facilities: string[];
  privateFacilities: string[];
  sharedFacilities: string[];
  imageUrl: string;
  description: string;
  owner: string;
};

export const KOSTS: Kost[] = [
  {
    id: "1",
    name: "Kost Effata",
    location: "Balikpapan Utara",
    address: "Jl. Sein Wain No. 12, Gg. Swadaya, Balikpapan Utara.",
    type: "PUTRI",
    availability: "SISA 3 KAMAR",
    price: "Rp 1jt",
    priceValue: 1000000,
    rating: 4.8,
    reviews: 24,
    facilities: ["WiFi", "AC", "Kamar Mandi Dalam", "Lemari", "Dapur Bersama", "Parkir Motor"],
    privateFacilities: ["AC", "Kamar Mandi Dalam", "Lemari", "Meja Belajar"],
    sharedFacilities: ["WiFi", "Dapur Bersama", "Parkir Motor", "Area Jemur"],
    imageUrl: "/images/kost-effata.png",
    description: "Kost nyaman di Balikpapan Utara dengan fasilitas utama lengkap, lingkungan tenang, dan akses mudah ke area kampus serta perkantoran.",
    owner: "Bapak Ridwan",
  },
  {
    id: "2",
    name: "Kost 3G Tipe Standart",
    location: "Balikpapan Utara",
    address: "Jl. Proklamasi No. 7, Balikpapan Utara.",
    type: "PUTRI",
    availability: "SISA 2 KAMAR",
    price: "Rp 850rb",
    priceValue: 850000,
    rating: 4.9,
    reviews: 31,
    facilities: ["AC", "Kasur", "Dapur Bersama", "CCTV", "Laundry"],
    privateFacilities: ["AC", "Kasur", "Lemari Kecil"],
    sharedFacilities: ["Dapur Bersama", "CCTV", "Laundry", "Ruang Santai"],
    imageUrl: "/images/kost-3g.png",
    description: "Kamar rapi dengan dapur bersama, AC, dan pengelolaan kost yang transparan untuk penyewa bulanan.",
    owner: "Ibu Sari",
  },
  {
    id: "3",
    name: "Kost Rumah ITK Tipe B",
    location: "Balikpapan Utara",
    address: "Jl. Kampus ITK, Karang Joang, Balikpapan Utara.",
    type: "PUTRI",
    availability: "SISA 2 KAMAR",
    price: "Rp 650rb",
    priceValue: 650000,
    rating: 4.5,
    reviews: 18,
    facilities: ["Kipas Angin", "Kasur", "Dapur Bersama", "Parkir Motor", "WiFi"],
    privateFacilities: ["Kipas Angin", "Kasur", "Meja Lipat"],
    sharedFacilities: ["Dapur Bersama", "Parkir Motor", "WiFi", "Mushola"],
    imageUrl: "/images/kost-itk.png",
    description: "Pilihan ekonomis dekat area ITK dengan fasilitas esensial, kamar bersih, dan akses transportasi lokal.",
    owner: "Bapak Ridwan",
  },
  {
    id: "4",
    name: "Kost Kartika",
    location: "Balikpapan Utara",
    address: "Jl. Kartika Raya, Balikpapan Utara.",
    type: "PUTRI",
    availability: "SISA 2 KAMAR",
    price: "Rp 1.2 Jt",
    priceValue: 1200000,
    rating: 4.5,
    reviews: 16,
    facilities: ["WiFi", "AC", "Kamar Mandi Luar", "Kulkas Bersama", "Keamanan 24 Jam"],
    privateFacilities: ["AC", "Kasur", "Lemari"],
    sharedFacilities: ["WiFi", "Kamar Mandi Luar", "Kulkas Bersama", "Keamanan 24 Jam"],
    imageUrl: "/images/kost-effata.png",
    description: "Kost dengan suasana lebih privat, koneksi internet cepat, dan fasilitas kamar yang siap huni.",
    owner: "Ibu Kartika",
  },
];

export function getKost(id: string | string[] | undefined) {
  const normalizedId = Array.isArray(id) ? id[0] : id;
  return KOSTS.find((kost) => kost.id === normalizedId) ?? KOSTS[0];
}
