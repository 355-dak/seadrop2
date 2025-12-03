'use client'
import { login$ } from "@/store/auth";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import OrderHistory from "../OrderHistory/OrderHistory";
import { GetDashboardOrderCount, GetDashboardOrders } from "@/services/apicall";
import { formData$ } from "@/store/formData";
import { observer } from "@legendapp/state/react";

type Props = {
  dict: any;
  locale: string;
};

const LaunchBoatServices = ({ dict, locale }: Props) => {
  const router = useRouter();
  const [showActiveOnly, setShowActiveOnly] = useState(false);
  const [dashboardData, setDashboardData] = useState([]);

  useEffect(() => {
    GetDashboardOrderCount(localStorage.getItem("seaDropId"))
      .then((res) => {
        if (res.success) {
          formData$?.dashboard?.ordrerCount?.set(res);
          localStorage.setItem("seaDropWallet", res.wallet);
        }
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div
      className="p-4 sm:p-6 md:p-8"
      style={{
        backgroundImage: "url('/images/bgImage.png')",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8 text-center">
          <h1 className="text-xl sm:text-2xl font-semibold text-white">
            {dict.welcome} {localStorage.getItem("seaDropName") || "SeaDrop"}
          </h1>
          <p className="text-white text-sm sm:text-base">{dict.tagline}</p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
          {/* Launch Boat Button */}
          <button
            onClick={() => {
              // localStorage.getItem("isGuest") === "true"
              //   ? router.push("/guest")
              //   :
              // router.push("/launch-boat-service-crew-supplier");
                router.push(`/${locale}/launch-boat-service-crew-supplier`);

              // router.push(`${locale}/launch-boat-service-crew-supplier`);
            }}
            className="bg-blue-600 text-white px-4 sm:px-6 py-3 sm:py-4 rounded-[20px] flex items-center gap-2 w-full max-w-[280px] sm:w-full mx-auto justify-between"
          >
            <div className="flex flex-col gap-2 sm:gap-4">
              <img
                src="/images/launchBoat.png"
                alt="Launch Boat"
                className="w-16 h-16 sm:w-[100px] sm:h-[100px]"
              />
              <span className="text-white font-semibold text-sm sm:text-base">
                {dict.launchBoat}
              </span>
            </div>
            <div className="flex text-center justify-center w-[30%]">
              <img
                src="/images/AddLaunchBoat.png"
                alt="Add Launch Boat"
                className="w-10 h-10 sm:w-10 sm:h-10"
              />
            </div>
          </button>

          {/* Active Orders */}
          <button
            onClick={() => setShowActiveOnly(!showActiveOnly)}
            className="bg-white text-black px-4 sm:px-6 py-3 sm:py-4 rounded-[20px] flex items-center gap-2 w-full max-w-[280px] sm:w-full mx-auto justify-between"
          >
            <div className="flex flex-col gap-2 sm:gap-4">
              <img
                src="/images/ActiveOrder.png"
                alt="Active Order"
                className="w-16 h-16 sm:w-[100px] sm:h-[100px]"
              />
              <span className="text-[#235DA6] font-semibold text-sm sm:text-base">
                {dict.activeOrders}
              </span>
            </div>
            <div className="flex text-center text-[#235DA6] font-semibold">
              <span className="text-3xl sm:text-[50px]">
                {formData$?.dashboard?.ordrerCount?.active.get()}
              </span>
            </div>
          </button>

          {/* Payments Pending */}
          <button
            // onClick={() => router.push("/pending-payments")}
            onClick={() => router.push(`/${locale}/pending-payments`)}
            className="bg-white text-black px-4 sm:px-6 py-3 sm:py-4 rounded-[20px] flex items-center gap-2 w-full max-w-[280px] sm:w-full mx-auto justify-between"
          >
            <div className="flex flex-col gap-2 sm:gap-4">
              <img
                src="/images/PaymentPending.png"
                alt="Pending"
                className="w-16 h-16 sm:w-[100px] sm:h-[100px]"
              />
              <span className="text-[#235DA6] font-semibold text-sm sm:text-base">
                {dict.paymentsPending}
              </span>
            </div>
            <div className="flex text-center text-[#235DA6] font-semibold">
              <span className="text-3xl sm:text-[50px]">
                {formData$?.dashboard?.ordrerCount?.pending.get()}
              </span>
            </div>
          </button>

          {/* Cancelled Orders */}
          <button
            // onClick={() => router.push("/cancel-payment")}
            onClick={() => router.push(`/${locale}/cancel-payment`)}
            className="bg-white text-black px-4 sm:px-6 py-3 sm:py-4 rounded-[20px] flex items-center gap-2 w-full max-w-[280px] sm:w-full mx-auto justify-between"
          >
            <div className="flex flex-col gap-2 sm:gap-4">
              <img
                src="/images/CanceledOrders.png"
                alt="Canceled"
                className="w-16 h-16 sm:w-[100px] sm:h-[100px]"
              />
              <span className="text-[#235DA6] font-semibold text-sm sm:text-base">
                {dict.cancelledOrders}
              </span>
            </div>
            <div className="flex text-center text-[#235DA6] font-semibold">
              <span className="text-3xl sm:text-[50px]">
                {formData$?.dashboard?.ordrerCount?.canceled.get()}
              </span>
            </div>
          </button>
        </div>

        {/* Order History */}
        <div className="mb-4 text-center">
          <h2 className="text-4xl text-white font-semibold mb-3 sm:mb-4">
            {dict.orderHistoryNav}
          </h2>
          <OrderHistory
            showActiveOnly={showActiveOnly}
            dict={dict}
            locale={locale}
          />
        </div>
      </div>
    </div>
  );
};

export default observer(LaunchBoatServices);
