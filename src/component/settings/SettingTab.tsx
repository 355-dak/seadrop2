"use client";
import React, { useState } from "react";
import GenratSettingTab from "./GenratSettingTab";
import PaymentAndBillingTab from "./PaymentAndBillingTab";
import SecurityTab from "./SecurityTab";
import { payment$ } from "@/store/setting";
import { observer } from "@legendapp/state/react";

const SettingTab = ({ locale, dict }: any) => {
  const [activeTab, setActiveTab] = useState("general");

  const isShow = () => {
    payment$.showBackButton.set(false);
    payment$.showHistory.set(true);
  };

  return (
    <div className="min-h-screen bg-[#01285c] p-3 sm:p-6 md:p-8 flex items-center justify-center">
      <div className="w-full max-w-4xl rounded-2xl border border-gray-400 bg-[#091f3d] p-4 sm:p-6 md:p-8">
        {/* Back Button */}
        {payment$.showBackButton.get() && (
          <img
            src="/images/backButton.png"
            alt="back"
            className="w-8 h-8 cursor-pointer mb-4"
            onClick={() => isShow()}
          />
        )}

        {/* Header */}
        <div className="mx-auto mb-6 text-center">
          <h2 className="text-xs sm:text-sm text-gray-400 mb-1">
            {dict.setting.clientDashboard}
          </h2>
          <h1 className="text-xl sm:text-2xl md:text-3xl text-white font-semibold mb-6">
            {dict.setting.settings}
          </h1>

          {/* Tabs */}
          <div className="flex flex-col sm:flex-row mb-8 gap-2 sm:gap-4 justify-center">
            <button
              onClick={() => setActiveTab("general")}
              className={`flex-1 px-4 py-2 text-sm rounded-md border ${
                activeTab === "general"
                  ? "bg-blue-500 text-white border-white"
                  : "text-gray-400 border-gray-700 hover:text-white"
              }`}
            >
              {dict.setting.generalSettings}
            </button>

            {/* Uncomment if you enable payment tab later */}
            {/* <button
              onClick={() => setActiveTab("payment")}
              className={`flex-1 px-4 py-2 text-sm rounded-md border ${
                activeTab === "payment"
                  ? "bg-blue-500 text-white border-white"
                  : "text-gray-400 border-gray-700 hover:text-white"
              }`}
            >
              {dict.setting.paymentBilling}
            </button> */}

            <button
              onClick={() => setActiveTab("security")}
              className={`flex-1 px-4 py-2 text-sm rounded-md border ${
                activeTab === "security"
                  ? "bg-blue-500 text-white border-white"
                  : "text-gray-400 border-gray-700 hover:text-white"
              }`}
            >
              {dict.setting.security}
            </button>
          </div>

          {/* Content Sections */}
          <div className="text-left">
            {activeTab === "general" && (
              <GenratSettingTab locale={locale} dict={dict} />
            )}
            {activeTab === "payment" && (
              <PaymentAndBillingTab locale={locale} dict={dict} />
            )}
            {activeTab === "security" && (
              <SecurityTab locale={locale} dict={dict} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default observer(SettingTab);
