export type ChatUser = {
  id: string;
  nama: string;
  email: string;
  role: "PENCARI" | "PEMILIK";
};

export type ChatMessage = {
  id: string;
  pesan: string;
  createdAt: string;
  senderId: string;
  receiverId: string;
  sender: ChatUser;
  receiver: ChatUser;
};

export type ChatConversation = {
  user: ChatUser;
  latestMessage: ChatMessage;
};

const CHATS_KEY = "kosfinderDummyChats";

export function getCurrentChatUser(token: string): ChatUser {
  try {
    const payload = JSON.parse(window.atob(token.split(".")[1] ?? ""));
    return {
      id: payload.id,
      nama: payload.nama,
      email: payload.email,
      role: payload.role,
    };
  } catch {
    return {
      id: "",
      nama: "Pengguna",
      email: "",
      role: "PENCARI",
    };
  }
}

function getFallbackUser(userId: string): ChatUser {
  const demoUsers: Record<string, ChatUser> = {
    "demo-andi": { id: "demo-andi", nama: "Andi Pratama", email: "andi@kosfinder.local", role: "PENCARI" },
    "demo-siti": { id: "demo-siti", nama: "Siti Nurhaliza", email: "siti@kosfinder.local", role: "PENCARI" },
    "demo-raka": { id: "demo-raka", nama: "Raka Firmansyah", email: "raka@kosfinder.local", role: "PENCARI" },
  };

  if (demoUsers[userId]) {
    return demoUsers[userId];
  }

  if (typeof window !== "undefined") {
    const users = JSON.parse(window.localStorage.getItem("kosfinderDummyUsers") ?? "[]") as ChatUser[];
    const savedUser = users.find((user) => user.id === userId);

    if (savedUser) {
      return savedUser;
    }
  }

  if (!userId.startsWith("owner-")) {
    return {
      id: userId,
      nama: "Pengguna KosFinder",
      email: "user@kosfinder.local",
      role: "PENCARI",
    };
  }

  const name = userId
    .replace(/^owner-/, "")
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");

  return {
    id: userId,
    nama: name || "Pemilik Kos",
    email: `${userId}@kosfinder.local`,
    role: "PEMILIK",
  };
}

function getStoredMessages(): ChatMessage[] {
  const saved = window.localStorage.getItem(CHATS_KEY);
  return saved ? (JSON.parse(saved) as ChatMessage[]) : [];
}

function saveStoredMessages(messages: ChatMessage[]) {
  window.localStorage.setItem(CHATS_KEY, JSON.stringify(messages));
}

function buildSmartReply(message: string) {
  const text = message.toLowerCase();

  if (["halo", "hallo", "hai", "hi", "hello", "selamat pagi", "pagi", "selamat siang", "siang", "selamat sore", "sore", "selamat malam", "malam"].some((keyword) => text.includes(keyword))) {
    return "Halo, selamat datang. Ada yang bisa saya bantu terkait kos ini?";
  }

  if (["terima kasih", "terimakasih", "makasih", "thanks", "thank you", "oke", "ok", "baik", "sip", "mantap"].some((keyword) => text.includes(keyword))) {
    return "Sama-sama. Kalau nanti ada yang ingin ditanyakan lagi, kabari saya di sini ya.";
  }

  if (["harga", "biaya", "sewa", "berapa", "bayar"].some((keyword) => text.includes(keyword))) {
    return "Untuk harga sewanya mengikuti info di detail kos ya. Pembayaran bisa dibahas setelah jadwal survei atau setelah booking dikonfirmasi.";
  }

  if (["kosong", "tersedia", "kamar", "ready", "availability"].some((keyword) => text.includes(keyword))) {
    return "Untuk saat ini kamar masih tersedia, tapi jumlahnya terbatas. Kalau cocok, sebaiknya lanjutkan booking agar kamarnya saya tahan dulu.";
  }

  if (["survei", "survey", "lihat", "datang", "kunjung"].some((keyword) => text.includes(keyword))) {
    return "Bisa survei kamar. Biasanya jadwal paling aman sore hari atau akhir pekan. Silakan kirim waktu yang kamu inginkan.";
  }

  if (["fasilitas", "ac", "wifi", "dapur", "kasur", "mandi"].some((keyword) => text.includes(keyword))) {
    return "Fasilitas utama sudah termasuk kamar siap huni, akses listrik, dan fasilitas sesuai detail kos. Kalau ada fasilitas tertentu yang kamu butuhkan, tanya saja.";
  }

  if (["alamat", "lokasi", "dimana", "dekat", "kampus", "jalan"].some((keyword) => text.includes(keyword))) {
    return "Lokasinya sesuai alamat di halaman detail kos. Kalau kamu mau survei, nanti saya bantu arahkan patokan jalannya.";
  }

  if (["dp", "deposit", "uang muka", "transfer"].some((keyword) => text.includes(keyword))) {
    return "Untuk DP atau deposit bisa dibicarakan setelah kamar dipastikan cocok. Jangan transfer sebelum detailnya jelas ya.";
  }

  if (["aturan", "jam malam", "tamu", "parkir"].some((keyword) => text.includes(keyword))) {
    return "Aturan kos cukup standar: menjaga kebersihan, ketenangan, dan konfirmasi dulu kalau membawa tamu. Detailnya bisa saya jelaskan saat survei.";
  }

  return "Baik, saya bantu cek dulu ya. Kalau ada pertanyaan soal harga, fasilitas, lokasi, survei, atau ketersediaan kamar, langsung tanyakan saja di sini.";
}

export async function getChatHistory(userId: string, token: string): Promise<ChatMessage[]> {
  await new Promise((resolve) => window.setTimeout(resolve, 350));

  const currentUser = getCurrentChatUser(token);
  return getStoredMessages()
    .filter((message) => (message.senderId === currentUser.id && message.receiverId === userId) || (message.senderId === userId && message.receiverId === currentUser.id))
    .sort((first, second) => new Date(first.createdAt).getTime() - new Date(second.createdAt).getTime());
}

export async function getChatConversations(token: string): Promise<ChatConversation[]> {
  await new Promise((resolve) => window.setTimeout(resolve, 150));

  const currentUser = getCurrentChatUser(token);
  const conversations = new Map<string, ChatConversation>();
  const messages = getStoredMessages()
    .filter((message) => message.senderId === currentUser.id || message.receiverId === currentUser.id)
    .sort((first, second) => new Date(second.createdAt).getTime() - new Date(first.createdAt).getTime());

  messages.forEach((message) => {
    const otherUser = message.senderId === currentUser.id ? message.receiver : message.sender;

    if (!conversations.has(otherUser.id)) {
      conversations.set(otherUser.id, {
        user: otherUser,
        latestMessage: message,
      });
    }
  });

  return Array.from(conversations.values());
}

export async function sendChatMessage(receiverId: string, pesan: string, token: string): Promise<ChatMessage[]> {
  await new Promise((resolve) => window.setTimeout(resolve, 250));

  const sender = getCurrentChatUser(token);
  const receiver = getFallbackUser(receiverId);
  const message: ChatMessage = {
    id: `chat-${Date.now()}`,
    pesan,
    createdAt: new Date().toISOString(),
    senderId: sender.id,
    receiverId,
    sender,
    receiver,
  };

  saveStoredMessages([...getStoredMessages(), message]);

  if (receiver.role !== "PEMILIK") {
    return [message];
  }

  const reply: ChatMessage = {
    id: `chat-${Date.now()}-reply`,
    pesan: buildSmartReply(pesan),
    createdAt: new Date(Date.now() + 800).toISOString(),
    senderId: receiverId,
    receiverId: sender.id,
    sender: receiver,
    receiver: sender,
  };
  saveStoredMessages([...getStoredMessages(), reply]);

  return [message, reply];
}
