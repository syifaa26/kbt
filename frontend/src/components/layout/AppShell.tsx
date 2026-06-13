"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAuthPage = pathname === "/login" || pathname === "/register";
  const isOwnerPage = pathname.startsWith("/owner");
  const isDashboardPage = pathname.startsWith("/dashboard");
  const isBookingPage = pathname.startsWith("/booking");
  const isChatPage = pathname === "/chat";
  const isBookingSuccessPage = pathname.startsWith("/booking/") && pathname.endsWith("/success");
  const isPaymentPage = pathname.startsWith("/payment");

  if (isAuthPage || isOwnerPage || isDashboardPage || isBookingPage || isChatPage || isBookingSuccessPage || isPaymentPage) {
    return <main className="flex-grow">{children}</main>;
  }

  return (
    <>
      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer />
    </>
  );
}
