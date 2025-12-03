"use client";
import React from "react";
import { ArrowLeft, ChevronRight, RotateCcw } from "lucide-react";
import { useRouter } from "next/navigation";

// Types
interface PaymentMethod {
  id: string;
  type: "mastercard" | "visa";
  lastFour: string;
  isPrimary?: boolean;
}

interface Transaction {
  id: string;
  type: string;
  date: string;
  amount: number;
}

const PayDues: React.FC = ({ locale, dict }: any) => {
  const paymentMethods: PaymentMethod[] = [
    { id: "1", type: "mastercard", lastFour: "2520", isPrimary: true },
    { id: "2", type: "visa", lastFour: "3453" },
    { id: "3", type: "mastercard", lastFour: "1503" },
  ];

  const transactions: Transaction[] = [
    {
      id: "1",
      type: `${dict.payDues.transactionTypes.topUp}`,
      date: "17 Sep 2023",
      amount: 300,
    },
    {
      id: "2",
      type: `${dict.payDues.transactionTypes.withdrawal}`,
      date: "16 Sep 2023",
      amount: 200,
    },
  ];

  const router = useRouter();
  const handleCardClick = (data: any) => {
    router.push(`${locale}/pay-dues/${data.id}`);
  };

  return (
    <div
      className="min-h-screen  p-4 md:p-8"
      style={{
        backgroundImage: "url('/images/bgImage.png')",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        // height: "100vh",
      }}
    >
      <div className="max-w-[40rem] mx-auto p-[40px] bg-[#0b2240] rounded-lg ">
        {/* Header */}
        <div className="flex items-center mb-8">
          <button className="text-blue-500 p-2">
            {/* <ArrowLeft className="w-6 h-6" /> */}
          </button>
          <h1 className="text-white text-xl font-medium mx-auto">
            {dict.payDues.title}
          </h1>
        </div>

        {/* Balance Card */}
        <div className="bg-[#1E3A8A] rounded-2xl p-6 mb-4 text-center">
          <p className="text-gray-300 text-sm mb-2">
            {dict.payDues.balanceLabel}
          </p>
          <p className="text-white text-3xl font-semibold">
            {" "}
            ${Number(localStorage.getItem("seaDropWallet"))}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 mb-8">
          <button
            onClick={() => router.push(`/${locale}/pending-payments`)}
            className="w-full bg-red-500 hover:bg-red-600 text-white rounded-xl py-3 transition-colors"
          >
            {dict.payDues.payDuesButton}
          </button>

          {/* <div className="grid grid-cols-2 gap-3"> */}
          <div className="flex justify-center">
            <button
              onClick={() => router.push(`/${locale}/top-up`)}
              className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-3 transition-colors w-full"
            >
              {dict.payDues.topUpButton}
            </button>
            {/* <button
              onClick={() => router.push("/withdraw")}
              className="bg-blue-900 hover:bg-blue-800 text-white rounded-xl py-3 transition-colors"
            >
              Withdraw
            </button> */}
          </div>
        </div>

        {/* Payment Methods */}
        <div className="mb-8">
          {/* <div className="flex justify-between items-center mb-2">
            <h2 className="text-white text-lg">Payment Methods</h2>
            <p className="text-gray-400 text-sm">
              Update your payment details.
            </p>
          </div> */}

          <div className="space-y-2">
            {/* <h3 className="text-gray-400 text-sm">Primary</h3> */}
            {/* {paymentMethods.map((method) => (
              <div
                onClick={() => handleCardClick(method)}
                key={method.id}
                className="flex items-center justify-between bg-[#0B1A31] rounded-xl p-4 cursor-pointer"
              >
                <div className="flex items-center space-x-3 cursor-pointer">
                  {method.type === "mastercard" ? (
                    <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-orange-500 rounded-md" />
                  ) : (
                    <div className="w-8 h-8 bg-blue-600 rounded-md" />
                  )}
                  <span className="text-gray-400">**** **** ****</span>
                  <span className="text-white">{method.lastFour}</span>
                  {method.isPrimary && (
                    <span className="text-green-500 text-xs">Primary</span>
                  )}
                </div>
                <button className="text-gray-400 hover:text-white">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            ))} */}
          </div>

          {/* <button className="w-full mt-4 bg-blue-500 hover:bg-blue-600 text-white rounded-xl py-3 transition-colors">
            Add New Payment Method
          </button> */}
        </div>

        {/* Transaction History */}
        {/* <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-white text-lg">
              {dict.payDues.transactionHistory}
            </h2>
            <button className="text-blue-500 text-sm">
              {dict.payDues.seeAll}
            </button>
          </div>

          <div className="space-y-3">
            {transactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between bg-[#0B1A31] rounded-xl p-4"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-900 rounded-full flex items-center justify-center">
                    <RotateCcw className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-white">{transaction.type}</p>
                    <p className="text-gray-400 text-sm">{transaction.date}</p>
                  </div>
                </div>
                <span className="text-white">
                  ${transaction.amount.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default PayDues;
