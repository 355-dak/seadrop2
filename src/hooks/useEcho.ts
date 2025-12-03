"use client";
import { useEffect, useState } from "react";
import echo from "../lib/echo";

export function useEcho<T = any>(
  channelName: string,
  eventName: string
): T | null {
  const [payload, setPayload] = useState<T | null>(null);

  useEffect(() => {
    if (!echo) return;

    // 1️⃣ Subscribe to a public channel
    const ordersChannel = echo.channel(channelName);

    // 2️⃣ Catch subscribe success / errors
    ordersChannel.subscribed(() =>
      console.log("✅ joined public channel: orders")
    );
    ordersChannel.error((err: any) =>
      console.error("❌ public-orders subscription_error:", err)
    );

    // 3️⃣ Listen for your event
    ordersChannel.listen(eventName, (data: any) => {
      console.log("📦 OrderUpdated payload:", data);
      // …update your state…
      setPayload(data);
    });
    return () => {
      // ordersChannel.stopListening(eventName);
      // echo?.leaveChannel(channelName);
    };
  }, [channelName, eventName]);

  return payload;
}
