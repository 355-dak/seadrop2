"use client";
import { notifictions } from "@/services/apicall";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

type Props = {
  dict: any;
  locale: string;
};

export default function Navbar({ dict, locale }: Props) {
  const [newAmount, setNewAmount] = useState(0);
  const [showNotificationDot, setShowNotificationDot] = useState(false);
  // const [soundEnabled, setSoundEnabled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  // const prevTotalCount = useRef<number | null>(null);
  const router = useRouter();

  // const audioRef = useRef<HTMLAudioElement>(
  //   typeof Audio !== "undefined"
  //     ? new Audio("/sounds/notification.mp3")
  //     : (null as any)
  // );

  // useEffect(() => {
  //   if (typeof window === "undefined") return;

  //   const amt = localStorage.getItem("seaDropWallet");
  //   setNewAmount(Number(amt) || 0);

  //   if (localStorage.getItem("soundEnabled") === "true") {
  //     setSoundEnabled(true);
  //   }

  //   if ("Notification" in window && Notification.permission === "default") {
  //     Notification.requestPermission().then((perm) => {
  //       if (perm === "granted") {
  //         audioRef
  //           .current!.play()
  //           .catch(() => {})
  //           .finally(() => {
  //             audioRef.current!.pause();
  //             audioRef.current!.currentTime = 0;
  //             setSoundEnabled(true);
  //             localStorage.setItem("soundEnabled", "true");
  //           });
  //       }
  //     });
  //   } else if (Notification.permission === "granted") {
  //     audioRef
  //       .current!.play()
  //       .catch(() => {})
  //       .finally(() => {
  //         audioRef.current!.pause();
  //         audioRef.current!.currentTime = 0;
  //         setSoundEnabled(true);
  //       });
  //   }
  // }, []);

  // useEffect(() => {
  //   const interval = setInterval(async () => {
  //     try {
  //       const groups = await notifictions();
  //       const currentCount =
  //         groups?.reduce((sum, g) => sum + (g.notifications?.length || 0), 0) ||
  //         0;

  //       if (prevTotalCount.current === null) {
  //         prevTotalCount.current = currentCount;
  //       } else if (currentCount > prevTotalCount.current) {
  //         setShowNotificationDot(true);
  //         prevTotalCount.current = currentCount;

  //         if (soundEnabled) {
  //           audioRef.current!.currentTime = 0;
  //           audioRef
  //             .current!.play()
  //             .catch((e) =>
  //               console.warn("Playback prevented despite unlocked:", e)
  //             );
  //         }
  //       } else {
  //         prevTotalCount.current = currentCount;
  //       }
  //     } catch (err) {
  //       console.error("Failed to poll notifications:", err);
  //     }
  //   }, 10000);

  //   return () => clearInterval(interval);
  // }, [soundEnabled]);

  const isRTL = locale === "ar";

  return (
    <div dir={isRTL ? "rtl" : "ltr"}>
      <nav className="w-full bg-[#0058cc] text-white py-3 px-4 md:px-10 flex justify-between items-center">
        {/* Logo */}
        <Link href={`/${locale}/dashboard`}>
          <img src="/images/logo.svg" alt="Logo" className="h-8 w-auto" />
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6">
          <Link href={`/${locale}/dashboard`} className="text-sm font-semibold">
            {dict?.nav?.dashboard}
          </Link>
          <a
            href="https://www.marinetraffic.com/en/ais/home/centerx:2.7/centery:51.2/zoom:6"
            target="_blank"
            className="text-sm font-semibold"
          >
            {dict?.nav?.shipTracking}
          </a>
          <Link
            href={`/${locale}/order-history`}
            className="text-sm font-semibold"
          >
            {dict?.nav?.orderHistory}
          </Link>
          <Link href={`/${locale}/support`} className="text-sm font-semibold">
            {dict?.nav?.support}
          </Link>
          <Link href={`/${locale}/setting`} className="text-sm font-semibold">
            {dict?.nav?.settings}
          </Link>
        </div>

        {/* Wallet + Notification + Profile */}
        <div className="flex items-center gap-4">
          <div
            onClick={() => router.push(`/${locale}/pay-dues`)}
            className="hidden md:flex bg-[#0093f5] w-[180px] rounded-[10px] justify-between py-2 px-4 items-center cursor-pointer"
          >
            <img src="/images/wallet.png" alt="Wallet" className="w-6 h-6" />
            <span className="text-sm">$ {newAmount}</span>
            <img src="/images/AddAmount.png" alt="Add" className="w-5 h-5" />
          </div>

          <div
            className="relative w-7 h-7 cursor-pointer"
            onClick={() => {
              setShowNotificationDot(false);
              router.push(`/${locale}/notification`);
            }}
          >
            <img
              src={
                showNotificationDot
                  ? "/images/notification.png"
                  : "/images/noNotification.png"
              }
              alt="Notifications"
              className="w-7 h-7"
            />
            {showNotificationDot && (
              <span className="absolute -top-1 -right-1 bg-red-500 w-3 h-3 rounded-full" />
            )}
          </div>

          <img
            onClick={() => router.push(`/${locale}/setting`)}
            src="/images/profile.png"
            alt="Profile"
            className="w-7 h-7 rounded-full cursor-pointer"
          />

          {/* Hamburger (mobile only) */}
          <button
            className="md:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#0049aa] text-white px-6 py-4 space-y-4">
          <Link
            href={`/${locale}/dashboard`}
            className="block text-sm font-semibold"
            onClick={() => setMenuOpen(false)}
          >
            {dict?.nav?.dashboard}
          </Link>
          <a
            href="https://www.marinetraffic.com/en/ais/home/centerx:2.7/centery:51.2/zoom:6"
            target="_blank"
            className="block text-sm font-semibold"
            onClick={() => setMenuOpen(false)}
          >
            {dict?.nav?.shipTracking}
          </a>
          <Link
            href={`/${locale}/order-history`}
            className="block text-sm font-semibold"
            onClick={() => setMenuOpen(false)}
          >
            {dict?.nav?.orderHistory}
          </Link>
          <Link
            href={`/${locale}/support`}
            className="block text-sm font-semibold"
            onClick={() => setMenuOpen(false)}
          >
            {dict?.nav?.support}
          </Link>
          <Link
            href={`/${locale}/setting`}
            className="block text-sm font-semibold"
            onClick={() => setMenuOpen(false)}
          >
            {dict?.nav?.settings}
          </Link>
          {/* Wallet on mobile */}
          <div
            onClick={() => {
              setMenuOpen(false);
              router.push(`/${locale}/pay-dues`);
            }}
            className="bg-[#0093f5] w-full rounded-[10px] flex justify-between py-2 px-4 items-center cursor-pointer"
          >
            <img src="/images/wallet.png" alt="Wallet" className="w-6 h-6" />
            <span className="text-sm">$ {newAmount}</span>
            <img src="/images/AddAmount.png" alt="Add" className="w-5 h-5" />
          </div>
        </div>
      )}
    </div>
  );
}
