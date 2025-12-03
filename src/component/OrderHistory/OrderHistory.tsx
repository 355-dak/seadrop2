"use client";
import { GetDashboardOrders } from "@/services/apicall";
import { formData$ } from "@/store/formData";
import { observer } from "@legendapp/state/react";
import React, { useEffect } from "react";

const OrderHistory = ({ showActiveOnly, dict }: any) => {
  useEffect(() => {
    GetDashboardOrders(formData$?.formData?.user_id?.get())
      .then((res) => {
        if (res.success) {
          let data = res.data;

          const activeOrders = data.flatMap((item: any) => {
            const orders = [];

            const parseJSON = (value: any) => {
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

            const baseCommon = {
              id: String(item.id),
              amount: item.amount,
              dropA: "Drop A",
              status:
                item.shipmentStatus.charAt(0).toUpperCase() +
                item.shipmentStatus.slice(1),
            };

            const formatTime = (t: any) =>
              t
                ? (t.time
                    ? `${t.date ? t.date + " " : ""}${t.time}`
                    : typeof t === "string"
                    ? t
                    : "")
                : "";

            if (boatDataSuppliers && agentDataSuppliers) {
              orders.push({
                ...baseCommon,
                type: "supplies",
                time: `ETA: ${formatTime(boatDataSuppliers.timeETA)} | Load Time: ${formatTime(
                  boatDataSuppliers.LoadTime
                )}`,
                pickup: boatDataSuppliers.city,
                delivery: boatDataSuppliers.deliveryLocation,
                numberOfCrew: boatDataSuppliers.numberOfCrew,
                agencyName: agentDataSuppliers.agencyName,
                agentContact: agentDataSuppliers.agencyContact,
                supplierCount: supplierData?.totalSuppliers || 0,
                palletsCount: supplierData?.totalPallets || 0,
                suppliers:
                  supplierData?.suppliers?.map((s: any) => ({
                    name: s.name,
                    contact: s.contact,
                    email: s.email,
                    services: s.services,
                  })) || [],
              });
            }

            if (boatDataCrew && agentDataCrew) {
              orders.push({
                ...baseCommon,
                type: "crew",
                time: `ETA: ${formatTime(boatDataCrew.timeETA)} | Load Time: ${formatTime(
                  boatDataCrew.LoadTime
                ) || "--:--"}`,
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

  const allOrders = formData$.dashboard.data.get() ?? [];
  const ongoingOrders = allOrders.filter(
    (order: any) => order?.status === "Ongoing"
  );
  const pendingOrders = allOrders.filter(
    (order: any) => order?.status === "Pending"
  );
  const completedOrders = allOrders.filter(
    (order: any) => (order?.status?.toLowerCase() ?? "") === "paid"
  );

  const renderOrderCard = (
    order: any,
    index: any,
    bgColor: string,
    statusColor: string
  ) => (
    <div
      key={index}
      className="rounded-lg bg-blue-50 shadow-sm overflow-hidden"
    >
      <div
        className={`flex flex-col md:flex-row md:items-center justify-between gap-4 ${bgColor} p-4 sm:p-6`}
      >
        {/* Left side: order info */}
        <div className="flex flex-col gap-2 flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 flex-wrap">
            <span className="text-sm font-medium text-[#232323]">
              {dict?.orderHistory?.order} {order?.id ?? "N/A"}
            </span>
            <span
              className={`text-[10px] sm:text-xs px-2 py-1 rounded ${statusColor}`}
            >
              {order?.status ?? "Unknown"}
            </span>
            <span
              className={`text-[10px] sm:text-xs px-2 py-1 rounded ${statusColor}`}
            >
              {dict?.orderHistory?.type}: {order?.type ?? "N/A"}
            </span>
          </div>
          <div className="text-left">
            <span className="text-[#232323] text-[11px] sm:text-[12px]">
              {order?.time ?? "--:--"}
            </span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-xs sm:text-sm">
            <div className="flex flex-col">
              <span className="text-[#232323] font-medium">
                {order?.pickup ?? "Unknown"}
              </span>
              <span className="text-[#232323]">
                {dict?.orderHistory?.pickup}
              </span>
            </div>
            <span className="hidden sm:block">
              <img src="/images/Arrow.png" alt="Arrow" className="w-6 h-4" />
            </span>
            <div className="flex flex-col">
              <span className="text-[#232323] font-medium">
                {order?.delivery ?? "Unknown"}
              </span>
              <span className="text-[#232323]">{dict?.orderHistory?.drop}</span>
            </div>
          </div>
        </div>

        {/* Right side: payment */}
        <div className="text-left md:text-right mt-2 md:mt-0 text-[#232323] flex flex-col gap-1">
          <span className="text-xs sm:text-sm text-[#424242]">
            {dict?.orderHistory?.payment}
          </span>
          <span className="font-semibold text-sm sm:text-base">
            ${order?.amount ?? "N/A"}
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-3 sm:p-6 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {ongoingOrders.length > 0 && (
          <>
            <div className="bg-[#0058cc] py-2 px-3 rounded-md inline-block">
              <span className="text-white text-sm font-semibold">
                {dict?.orderHistory?.ongoing}
              </span>
            </div>
            <div className="space-y-3">
              {ongoingOrders.map((order, index) =>
                renderOrderCard(
                  order,
                  index,
                  "bg-[#AFCDF6]",
                  "bg-[#ECF862] text-[#323533]"
                )
              )}
            </div>
          </>
        )}

        {!showActiveOnly && pendingOrders.length > 0 && (
          <>
            <div className="bg-yellow-500 py-2 px-3 rounded-md inline-block">
              <span className="text-white text-sm font-semibold">
                {dict?.orderHistory?.pending}
              </span>
            </div>
            <div className="space-y-3">
              {pendingOrders.map((order, index) =>
                renderOrderCard(
                  order,
                  index,
                  "bg-[#FFF6DA]",
                  "bg-[#FCD34D] text-[#333]"
                )
              )}
            </div>
          </>
        )}

        {!showActiveOnly && completedOrders.length > 0 && (
          <>
            <div className="bg-green-600 py-2 px-3 rounded-md inline-block">
              <span className="text-white text-sm font-semibold">
                {dict?.orderHistory?.completed}
              </span>
            </div>
            <div className="space-y-3">
              {completedOrders.map((order, index) =>
                renderOrderCard(
                  order,
                  index,
                  "bg-[#E8E8E8]",
                  "bg-[#78E88A] text-[#323533]"
                )
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default observer(OrderHistory);
