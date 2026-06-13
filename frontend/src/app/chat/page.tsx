"use client";

import { FormEvent, KeyboardEvent, Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { getKost } from "@/lib/kost-data";
import { getChatConversations, getChatHistory, sendChatMessage, type ChatConversation, type ChatMessage, type ChatUser } from "@/lib/chat-api";

function formatTime(value: string) {
  return new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(value));
}

function getCurrentUserIdFromToken(token: string) {
  try {
    const payload = JSON.parse(window.atob(token.split(".")[1] ?? ""));
    return typeof payload.id === "string" ? payload.id : "";
  } catch {
    return "";
  }
}

function getFallbackChatUser(userId: string, ownerName: string): ChatUser {
  return {
    id: userId,
    nama: ownerName,
    email: `${userId}@kosfinder.local`,
    role: userId.startsWith("owner-") ? "PEMILIK" : "PENCARI",
  };
}

function ChatContent() {
  const searchParams = useSearchParams();
  const receiverIdFromUrl = searchParams.get("userId") ?? "";
  const receiverNameFromUrl = searchParams.get("name") ?? "";
  const bookingCode = searchParams.get("booking");
  const activeKost = getKost(searchParams.get("kost") ?? undefined);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [conversations, setConversations] = useState<ChatConversation[]>([]);
  const [activeReceiverId, setActiveReceiverId] = useState(receiverIdFromUrl);
  const [draft, setDraft] = useState("");
  const [token, setToken] = useState("");
  const [currentUserId, setCurrentUserId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const hasActiveRoom = Boolean(activeReceiverId);

  const otherUser = useMemo(() => {
    const activeConversation = conversations.find((conversation) => conversation.user.id === activeReceiverId);

    if (activeConversation) return activeConversation.user;

    const latest = messages[messages.length - 1];
    if (!latest) return activeReceiverId ? getFallbackChatUser(activeReceiverId, receiverNameFromUrl || activeKost.owner) : null;
    return latest.senderId === currentUserId ? latest.receiver : latest.sender;
  }, [activeKost.owner, activeReceiverId, conversations, currentUserId, messages, receiverNameFromUrl]);

  const latestMessage = messages[messages.length - 1];
  const ownerName = otherUser?.nama ?? activeKost.owner;
  const sidebarConversations = conversations.length > 0
    ? conversations
    : activeReceiverId
      ? [{ user: getFallbackChatUser(activeReceiverId, ownerName), latestMessage: latestMessage ?? null }]
      : [];

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const savedToken = window.localStorage.getItem("kosfinderToken") ?? "";
      setToken(savedToken);
      setCurrentUserId(savedToken ? getCurrentUserIdFromToken(savedToken) : "");

      if (!savedToken) {
        window.location.replace("/login");
        return;
      }

      setIsLoading(true);
      getChatConversations(savedToken)
        .then(async (savedConversations) => {
          const nextReceiverId = receiverIdFromUrl || savedConversations[0]?.user.id || "";
          setConversations(savedConversations);
          setActiveReceiverId(nextReceiverId);

          if (!nextReceiverId) {
            setMessages([]);
            setError("");
            return;
          }

          const history = await getChatHistory(nextReceiverId, savedToken);
          setMessages(history);
          setError("");
        })
        .catch((caughtError) => {
          setMessages([]);
          setConversations([]);
          setError(caughtError instanceof Error ? caughtError.message : "Gagal mengambil riwayat chat.");
        })
        .finally(() => setIsLoading(false));
    }, 0);

    return () => window.clearTimeout(timer);
  }, [receiverIdFromUrl]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isSending]);

  async function sendMessage(event?: FormEvent) {
    event?.preventDefault();
    const text = draft.trim();

    if (!text || !activeReceiverId || !token) return;

    try {
      setIsSending(true);
      setError("");
      const nextMessages = await sendChatMessage(activeReceiverId, text, token);
      setMessages((current) => [...current, ...nextMessages]);
      const nextConversations = await getChatConversations(token);
      setConversations(nextConversations);
      setDraft("");
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Gagal mengirim pesan.");
    } finally {
      setIsSending(false);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  }

  async function openConversation(userId: string) {
    if (!token) {
      setError("Silakan login untuk membuka chat.");
      return;
    }

    try {
      setIsLoading(true);
      setActiveReceiverId(userId);
      const history = await getChatHistory(userId, token);
      setMessages(history);
      setError("");
    } catch (caughtError) {
      setMessages([]);
      setError(caughtError instanceof Error ? caughtError.message : "Gagal membuka percakapan.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="bg-[#f7f9fb]">
      <div className="mx-auto flex h-[100dvh] min-h-[560px] max-w-[1280px] gap-4 overflow-hidden p-3 sm:p-4 md:h-[calc(100vh-104px)] md:min-h-[720px] md:gap-6 md:p-6">
        <aside className="hidden w-[320px] shrink-0 overflow-hidden rounded-xl border border-[rgba(195,198,215,0.3)] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05)] md:flex md:flex-col">
          <div className="flex h-[62px] items-center justify-between border-b border-[rgba(195,198,215,0.3)] bg-[#f2f4f6] px-4">
            <h1 className="font-display text-[20px] font-semibold leading-7 text-[#191c1e]">Pesan</h1>
          </div>
          <div className="flex-1 overflow-auto">
            {sidebarConversations.length === 0 ? (
              <div className="p-6 text-sm leading-6 text-[#64748b]">Belum ada percakapan. Chat akan muncul setelah proses booking berhasil.</div>
            ) : (
              sidebarConversations.map((conversation) => {
                const isActive = conversation.user.id === activeReceiverId;

                return (
                  <button key={conversation.user.id} type="button" onClick={() => openConversation(conversation.user.id)} className={`flex w-full gap-4 border-b border-[rgba(195,198,215,0.2)] px-4 py-4 text-left transition ${isActive ? "bg-[rgba(219,225,255,0.35)]" : "bg-white hover:bg-[#f7f9fb]"}`}>
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#dbe1ff] font-display font-bold text-[#004ac6] shadow-sm">{conversation.user.nama.charAt(0)}</span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2">
                        <span className="truncate text-sm font-semibold tracking-[0.7px] text-[#191c1e]">{conversation.user.nama}</span>
                        <span className="shrink-0 text-xs font-medium text-[#004ac6]">{conversation.latestMessage ? formatTime(conversation.latestMessage.createdAt) : "Baru"}</span>
                      </span>
                      <span className="mt-1 line-clamp-2 block text-sm leading-5 text-[#64748b]">{conversation.latestMessage?.pesan ?? `Booking ${bookingCode ?? ""} untuk ${activeKost.name}`}</span>
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </aside>

        <main className="relative flex min-w-0 flex-1 overflow-hidden rounded-xl border border-[rgba(195,198,215,0.3)] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
          {!hasActiveRoom ? (
            <div className="flex flex-1 flex-col items-center justify-center bg-[#f7f9fb] p-8 text-center">
              <div className="grid h-16 w-16 place-items-center rounded-full bg-white text-[#004ac6] shadow-sm">
                <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h8M8 14h5m-9 6 3.5-3.5H18a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3v6.5a3 3 0 0 0 3 3h.5L4 20Z" />
                </svg>
              </div>
              <h2 className="font-display mt-5 text-[24px] font-bold leading-8 text-[#191c1e]">Belum Ada Chat</h2>
              <p className="mt-2 max-w-[420px] text-sm leading-6 text-[#64748b]">Buka chat dari riwayat booking agar sistem tahu pemilik kos yang ingin Anda hubungi.</p>
              <Link href="/booking" className="mt-6 flex h-11 items-center justify-center rounded-xl bg-[#004ac6] px-6 text-sm font-semibold tracking-[0.7px] text-white">
                Lihat Booking Saya
              </Link>
            </div>
          ) : (
            <>
          <div className="flex min-w-0 flex-1 flex-col">
                <header className="flex min-h-[72px] items-center justify-between gap-3 border-b border-[rgba(195,198,215,0.3)] bg-white px-3 py-3 shadow-[0_1px_1px_rgba(0,0,0,0.05)] sm:h-[81px] sm:px-4 sm:py-0">
                  <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-[#dbe1ff] font-display font-bold text-[#004ac6]">{ownerName.charAt(0)}</span>
                    <div className="min-w-0">
                      <h2 className="truncate font-display text-[18px] font-semibold leading-7 text-[#191c1e] sm:text-[20px]">{ownerName}</h2>
                      <p className="flex items-center gap-1 text-sm text-[#22c55e]"><span className="h-2 w-2 rounded-full bg-[#22c55e]" />Online</p>
                    </div>
                  </div>
                  {bookingCode && <span className="rounded-full bg-[rgba(0,74,198,0.08)] px-3 py-1 text-xs font-semibold text-[#004ac6]">{bookingCode}</span>}
                </header>

                <div className="flex-1 overflow-auto bg-[#f7f9fb] px-3 py-4 sm:px-6 sm:py-5">
                  <div className="mb-8 flex justify-center">
                    <span className="rounded-full bg-[#e6e8ea] px-3 py-1 text-xs font-medium text-[#64748b]">Riwayat chat diurutkan berdasarkan waktu</span>
                  </div>
                  <div className="space-y-4">
                    {isLoading && <div className="text-center text-sm text-[#64748b]">Memuat riwayat chat...</div>}
                    {error && <div className="mx-auto max-w-[460px] rounded-xl border border-[#fecaca] bg-[#fef2f2] p-4 text-center text-sm leading-6 text-[#dc2626]">{error}</div>}
                    {!isLoading && !error && messages.length === 0 && (
                      <div className="mx-auto max-w-[420px] rounded-xl border border-[rgba(195,198,215,0.3)] bg-white p-4 text-center text-sm leading-6 text-[#64748b]">
                        Belum ada pesan. Mulai percakapan dengan {ownerName}.
                      </div>
                    )}
                    {messages.map((message) => {
                      const isSent = message.senderId === currentUserId;

                      return (
                        <div key={message.id} className={`flex ${isSent ? "justify-end" : "justify-start"}`}>
                          <div className={`max-w-[min(460px,82vw)] ${isSent ? "text-right" : "text-left"}`}>
                            <div className={`rounded-2xl px-4 py-3 text-[16px] leading-6 shadow-sm ${isSent ? "rounded-br-sm bg-[#004ac6] text-white shadow-[0_4px_6px_-1px_rgba(0,74,198,0.2)]" : "rounded-bl-sm border border-[rgba(195,198,215,0.3)] bg-white text-[#191c1e]"}`}>
                              {message.pesan}
                            </div>
                            <div className="mt-1 px-1 text-xs font-medium text-[#64748b]">{formatTime(message.createdAt)}</div>
                          </div>
                        </div>
                      );
                    })}
                    <div ref={messagesEndRef} />
                  </div>
                </div>

                <footer className="border-t border-[rgba(195,198,215,0.3)] bg-white p-3 sm:p-4">
                  <form onSubmit={sendMessage} className="flex items-end gap-2 rounded-xl border border-[rgba(195,198,215,0.5)] bg-[#f7f9fb] p-2">
                    <textarea value={draft} onChange={(event) => setDraft(event.target.value)} onKeyDown={handleKeyDown} rows={1} placeholder="Ketik pesan Anda..." className="max-h-32 min-h-10 flex-1 resize-none bg-transparent px-3 py-2 text-[16px] leading-6 outline-none placeholder:text-[#6b7280]" />
                    <button type="submit" disabled={isSending || !draft.trim()} className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#004ac6] px-3 text-sm font-semibold text-white shadow-[0_1px_1px_rgba(0,74,198,0.3)] hover:bg-[#003fa8] disabled:cursor-not-allowed disabled:bg-[#94a3b8] sm:px-4" aria-label="Kirim pesan">
                      <svg className="h-4 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m22 2-7 20-4-9-9-4 20-7Z" />
                      </svg>
                      {isSending ? "Mengirim..." : "Kirim"}
                    </button>
                  </form>
                </footer>
              </div>

              <aside className="hidden w-[288px] shrink-0 border-l border-[rgba(195,198,215,0.3)] bg-white lg:block">
                <div className="border-b border-[rgba(195,198,215,0.3)] bg-[#f2f4f6] px-4 py-4">
                  <h2 className="font-display text-[20px] font-semibold leading-7 text-[#191c1e]">Info Properti</h2>
                </div>
                <div className="space-y-6 p-6">
                  <div className="relative overflow-hidden rounded-xl shadow-sm">
                    <img src={activeKost.imageUrl} alt={activeKost.name} className="h-[134px] w-full object-cover" />
                    <span className="absolute right-2 top-2 rounded-md bg-white/90 px-2 py-1 text-xs font-semibold text-[#191c1e] shadow-sm backdrop-blur">{activeKost.rating}</span>
                  </div>
                  <div>
                    <h3 className="font-display text-[20px] font-bold leading-7 text-[#191c1e]">{activeKost.name}</h3>
                    <p className="mt-1 text-[16px] leading-6 text-[#64748b]">{activeKost.address}</p>
                  </div>
                  <div className="rounded-lg border border-[rgba(195,198,215,0.2)] bg-[#f7f9fb] p-4">
                    <p className="text-xs font-medium text-[#64748b]">Harga Sewa</p>
                    <p className="font-display mt-1 text-[20px] font-bold leading-7 text-[#004ac6]">{activeKost.price}<span className="font-sans text-sm font-normal text-[#64748b]"> /bln</span></p>
                  </div>
                </div>
              </aside>
            </>
          )}
        </main>
      </div>
    </div>
  );
}

export default function ChatPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f7f9fb]" />}>
      <ChatContent />
    </Suspense>
  );
}
