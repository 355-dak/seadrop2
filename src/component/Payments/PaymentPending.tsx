"use client";
import React, { useEffect } from "react";
import { MapPin, Navigation } from "lucide-react";
import { useRouter } from "next/navigation";
import { GetDashboardOrders } from "@/services/apicall";
import { formData$ } from "@/store/formData";
import { observer } from "@legendapp/state/react";

// Types
interface Location {
  point: string;
  port: string;
}

interface Order {
  id: string;
  pickup: string;
  delivery: string;
  amount: string;
  status: string;
  dropA: string;
  type: string;
  time: string;
  numberOfCrew: string;
  agencyName: string;
  agentContact: string;
  supplierCount: number;
  palletsCount: number;
  suppliers: {
    name: string;
    contact: string;
    email: string;
    services: Record<string, any>;
  }[];
}

interface PaymentCardProps {
  order: Order;
  onPayNow: (orderId: string) => void;
}

// Payment Card Component
const PaymentCard: React.FC<PaymentCardProps> = ({
  order,
  onPayNow,
  locale,
  dict,
}) => {
  return (
    <div className="bg-[#0B1A31] rounded-2xl p-6 mb-4">
      <div className="flex justify-between items-start mb-6">
        <h3 className="text-gray-400">
          {dict.payment.order} #{order.id}
        </h3>
        <span className="px-3 py-1 bg-orange-500 bg-opacity-20 text-orange-400 rounded-full text-sm">
          {dict.payment.status}: {order.status}
        </span>
      </div>

      <div className="space-y-4 mb-6">
        <div className="flex items-start gap-3">
          <div className="mt-1">
            <MapPin className="w-4 h-4 text-blue-400" />
          </div>
          <div>
            <p className="text-gray-400 text-sm">{dict.payment.pickupPoint}</p>
            <p className="text-white">{order.pickup}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="mt-1">
            <Navigation className="w-4 h-4 text-green-400" />
          </div>
          <div>
            <p className="text-gray-400 text-sm">{dict.payment.drop}</p>
            <p className="text-white">{order.delivery}</p>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <div>
          <p className="text-gray-400 text-sm">{dict.payment.payment}</p>
          <p className="text-white text-lg font-semibold">{order.amount}</p>
        </div>

        {order.amount != "0" && (
          <button
            onClick={() => onPayNow(order)}
            className="px-6 py-2.5 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors duration-200"
          >
            {dict.payment.payNow}
          </button>
        )}
      </div>
    </div>
  );
};

// Main Payment Pending Component
const PaymentPending: React.FC = ({ locale, dict }: any) => {
  const router = useRouter();
  // Sample orders data

  const handlePayNow = (order: any) => {
    // router.push(`/payments/${order.id} `);
    router.push(`/${locale}/payments/${order.id}`);

    formData$.payment.set(order);
    // Add payment processing logic here
  };

  useEffect(() => {
    GetDashboardOrders(formData$?.formData?.user_id?.get())
      .then((res) => {
        if (res.success) {
          let data = res.data;

          const activeOrders = data.flatMap((item) => {
            const orders = [];

            const parseJSON = (value) => {
              try {
                return value && value !== "null" ? JSON.parse(value) : null;
              } catch {
                return null;
              }
            };

            const boatDataSuppliers = parseJSON(item.launchBoatDataSuppliers);
            const agentDataSuppliers = parseJSON(item.agentsDataSuppliers);
            const supplierData = parseJSON(item.suppliersDataList);

            const boatDataCrew = parseJSON(item.launchBoatDataForCrew);
            const agentDataCrew = parseJSON(item.agentsDataForCrew);

            const status = item.paymentStatus
              ? item.paymentStatus.charAt(0).toUpperCase() +
                item.paymentStatus.slice(1)
              : "";

            if (status !== "Pending") return []; // ⛔ skip non-pending orders
            const baseCommon = {
              id: String(item.id),
              amount: item.amount,
              dropA: "Drop A",
              status,
            };

            // Supplier order
            if (boatDataSuppliers && agentDataSuppliers) {
              orders.push({
                ...baseCommon,
                type: "supplies",
                time: `ETA: ${boatDataSuppliers.timeETA} | Load Time: ${boatDataSuppliers.LoadTime}`,
                pickup: boatDataSuppliers.city,
                delivery: boatDataSuppliers.deliveryLocation,
                numberOfCrew: boatDataSuppliers.numberOfCrew,
                agencyName: agentDataSuppliers.agencyName,
                agentContact: agentDataSuppliers.agencyContact,
                supplierCount: supplierData?.totalSuppliers || 0,
                palletsCount: supplierData?.totalPallets || 0,
                suppliers:
                  supplierData?.suppliers?.map((s) => ({
                    name: s.name,
                    contact: s.contact,
                    email: s.email,
                    services: s.services,
                  })) || [],
              });
            }

            // Crew order
            if (boatDataCrew && agentDataCrew) {
              orders.push({
                ...baseCommon,
                type: "crew",
                time: `ETA: ${boatDataCrew.timeETA} | Load Time: ${boatDataCrew.LoadTime}`,
                pickup: boatDataCrew.city,
                delivery: boatDataCrew.deliveryLocation || "Not specified",
                numberOfCrew: boatDataCrew.numberOfCrew,
                agencyName: agentDataCrew.agencyName,
                agentContact: agentDataCrew.agencyContact,
                supplierCount: 0,
                palletsCount: 0,
                suppliers: [],
              });
            }

            return orders;
          });

          formData$.dashboard.data.set(activeOrders);
        }
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const orders: Order[] = formData$.dashboard.data.get();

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
          {dict.payment.pendingPayment}
        </h1>

        <div className="space-y-4">
          {orders.map((order, index) =>
            order.status === "Pending" ? (
              <PaymentCard
                key={index}
                order={order}
                onPayNow={handlePayNow}
                locale={locale}
                dict={dict}
              />
            ) : null
          )}
        </div>
      </div>
    </div>
  );
};

export default observer(PaymentPending);
