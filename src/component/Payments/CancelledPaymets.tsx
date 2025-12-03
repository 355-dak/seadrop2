"use client";
import React, { useEffect, useState } from "react";
import { MapPin, Navigation } from "lucide-react";
import { formData$ } from "@/store/formData";
import { GetDashboardOrders } from "@/services/apicall";

interface Location {
  point: string;
  port: string;
}

interface Order {
  id: string;
  pickup: Location;
  dropoff: Location;
  amount: number;
  currency: string;
  shipmentStatus: string;
}

interface PaymentCardProps {
  order: Order;
  onPayNow: (orderId: string) => void;
  dict: any;
}

const PaymentCard: React.FC<PaymentCardProps> = ({ order, onPayNow, dict }) => {
  const status = order.shipmentStatus ?? "";
  const isCanceled =
    status.toLowerCase() === "canceled" || status.toLowerCase() === "cancelled";

  return (
    <div className="bg-[#0B1A31] rounded-2xl p-6 mb-4">
      <div className="flex justify-between items-start mb-6">
        <h3 className="text-gray-400">
          {dict?.cancelledPayments?.order} #{order.id}
        </h3>
        <span
          className={`px-3 py-1 rounded-full text-sm ${
            isCanceled
              ? "bg-red-500 bg-opacity-20 text-red-400"
              : "bg-green-500 bg-opacity-20 text-green-400"
          }`}
        >
          {dict?.cancelledPayments?.statusCanceled}
        </span>
      </div>

      <div className="space-y-4 mb-6">
        {/* Pickup Location */}
        <div className="flex items-start gap-3">
          <MapPin className="w-4 h-4 text-blue-400 mt-1" />
          <div>
            <p className="text-gray-400 text-sm">
              {dict?.cancelledPayments?.pickup}
            </p>
            <p className="text-white">{order.pickup?.port ?? "—"}</p>
          </div>
        </div>

        {/* Dropoff Location */}
        <div className="flex items-start gap-3">
          <Navigation className="w-4 h-4 text-green-400 mt-1" />
          <div>
            <p className="text-gray-400 text-sm">
              {dict?.cancelledPayments?.dropoff}
            </p>
            <p className="text-white">{order.dropoff?.port ?? "—"}</p>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <div>
          <p className="text-gray-400 text-sm">
            {dict?.cancelledPayments?.payment}
          </p>
          <p className="text-white text-lg font-semibold">
            {order.currency ?? "$"}
            {(order.amount ?? 0).toLocaleString()}
          </p>
        </div>
        {!isCanceled && (
          <button
            onClick={() => onPayNow(order.id)}
            className="px-6 py-2.5 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors duration-200"
          >
            {dict?.cancelledPayments?.payNow}
          </button>
        )}
      </div>
    </div>
  );
};

interface CancelledPaymentsProps {
  locale: string;
  dict: any;
}

const CancelledPayments: React.FC<CancelledPaymentsProps> = ({
  locale,
  dict,
}) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const userId = formData$?.formData?.user_id?.get() ?? "";
    GetDashboardOrders(userId)
      .then((res) => {
        const allData = res.data ?? [];
        if (res.success) {
          const filtered = allData.filter(
            (o: any) =>
              o?.shipmentStatus?.toLowerCase() === "canceled" ||
              o?.shipmentStatus?.toLowerCase() === "Canceled"
          );

          const mapped: Order[] = filtered.map((o: any) => ({
            id: o?.id ?? "",
            pickup: {
              point: o?.pickup?.point ?? "",
              port: o?.pickup?.port ?? "",
            },
            dropoff: {
              point: o?.dropoff?.point ?? "",
              port: o?.dropoff?.port ?? "",
            },
            amount: o?.amount ?? 0,
            currency: o?.currency ?? "$",
            shipmentStatus: o?.shipmentStatus ?? "",
          }));

          setOrders(mapped);
        }
      })
      .catch((err) => {
        console.error("Error fetching orders:", err);
      })
      .finally(() => setLoading(false));
  }, []);

  const handlePayNow = (orderId: string) => {
    console.log(`Processing payment for order: ${orderId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        {dict?.cancelledPayments?.loading}
      </div>
    );
  }

  return (
    <div
      className="min-h-screen p-4 md:p-8"
      style={{
        backgroundImage: "url('/images/bgImage.png')",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="max-w-2xl mx-auto">
        <h1 className="text-white text-2xl font-semibold mb-8">
          {dict?.cancelledPayments?.title}
        </h1>

        {orders.length > 0 ? (
          <div className="space-y-4">
            {orders.map((order) => (
              <PaymentCard
                key={order.id}
                order={order}
                onPayNow={handlePayNow}
                dict={dict}
              />
            ))}
          </div>
        ) : (
          <p className="text-gray-400">{dict?.cancelledPayments?.noPayments}</p>
        )}
      </div>
    </div>
  );
};

export default CancelledPayments;
