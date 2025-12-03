"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { notifictions } from "@/services/apicall";
// adjust the path to wherever you put your sound file
import notificationSound from "@/public/sounds/notification.mp3";

type NotificationItem = {
  orderId?: number | null;
  message: string;
  actionText?: string | null;
  actionLink?: string | null;
};

type TimeGroupedNotifications = {
  title: string; // e.g., "Today", "Yesterday"
  notifications: NotificationItem[];
};

type Props = {
  dict: any;
  notificationsData?: TimeGroupedNotifications[];
};

const Notification: React.FC<Props> = ({ dict }) => {
  const [notificationsData, setNotificationData] = useState<
    TimeGroupedNotifications[]
  >([]);

  // Audio ref
  const audioRef = useRef<HTMLAudioElement | null>(null);
  // track previous total count
  const prevCountRef = useRef(0);

  useEffect(() => {
    // initialize audio once
    audioRef.current = new Audio("/sounds/notification.mp3");
  }, []);

  useEffect(() => {
    notifictions().then((res) => {
      setNotificationData(res);
    });
  }, []);

  useEffect(() => {
    if (!audioRef.current) return;

    // count total notifications
    const total = notificationsData.reduce(
      (sum, group) => sum + group.notifications.length,
      0
    );

    // only play if this isn't the first load, and count increased
    if (prevCountRef.current > 0 && total > prevCountRef.current) {
      audioRef.current.play().catch((e) => {
        // handle play errors if user hasn’t interacted yet
        console.warn("Failed to play notification sound:", e);
      });
    }

    prevCountRef.current = total;
  }, [notificationsData]);

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg mt-10 p-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">
        {dict?.notification?.title || "Notifications"}
      </h2>

      {notificationsData?.length === 0 ? (
        <div className="text-center text-gray-500 py-8">
          {dict?.notification?.empty || "No notifications yet"}
        </div>
      ) : (
        notificationsData.map((group) => (
          <div key={group.title} className="mb-6">
            <h3 className="text-lg font-bold text-gray-700 mb-4">
              {group.title}
            </h3>

            <ul className="space-y-4">
              {group.notifications.map((notification, index) => (
                <li
                  key={index}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition"
                >
                  <div className="mb-1 text-sm text-gray-500">
                    {notification.orderId
                      ? `${dict?.notification?.order || "Order"} #${
                          notification.orderId
                        }`
                      : dict?.notification?.general || "Notification"}
                  </div>
                  <p className="text-gray-800">
                    {notification.message}{" "}
                    {notification.actionLink && (
                      <Link
                        href={notification.actionLink}
                        className="text-blue-600 hover:underline ml-1"
                      >
                        {notification.actionText ||
                          dict?.notification?.viewDetails ||
                          "View Details"}
                      </Link>
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ))
      )}
    </div>
  );
};

export default Notification;
