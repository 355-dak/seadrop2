"use client";
import React from "react";

// Types
interface Transaction {
  id: string;
  type: "transfer" | "credit" | "wallet";
  recipient?: string;
  amount: number;
  status: "pending" | "cancelled" | "confirmed";
  date: string;
  time: string;
}

interface TransactionCardProps {
  transaction: Transaction;
}

// Transaction Card Component
const TransactionCard: React.FC<TransactionCardProps> = ({ transaction }) => {
  // Helper function to get status style
  const getStatusStyle = (status: string) => {
    switch (status) {
      case "pending":
        return "text-amber-500 bg-amber-100 px-2 pb-1 rounded-lg w-fit";
      case "cancelled":
        return "text-red-500 bg-red-100 px-2 pb-1 rounded-lg w-fit";
      case "confirmed":
        return "text-emerald-400 bg-emerald-100 px-2 pb-1 rounded-lg w-fit";
      default:
        return "text-gray-500 bg-gray-100 px-2 pb-1 rounded-lg w-fit";
    }
  };

  // Helper function to get transaction title
  const getTransactionTitle = (type: string, recipient?: string) => {
    switch (type) {
      case "transfer":
        return `Transfer to ${recipient}`;
      case "credit":
        return "Credit request";
      case "wallet":
        return "Wallet Top-up";
      default:
        return "";
    }
  };

  return (
    <div className="bg-white  rounded-2xl p-4 flex items-center justify-between  transition-all duration-200">
      <div className="flex items-center gap-4">
        {/* Transaction Icon */}
        <div className="w-16 h-16 bg-[#B3C5F7]  rounded-xl flex items-center justify-center">
          {/* <div className="w-8 h-8 bg-blue-200 rounded-lg"></div> */}
        </div>

        {/* Transaction Details */}
        <div className="flex flex-col">
          <h3 className="text-black  font-bold text-base ">
            {getTransactionTitle(transaction.type, transaction.recipient)}
          </h3>
          <div className="flex  gap-2 mt-1 flex-col text-left">
            <span className="text-gray-400 text-sm text-[#26273A99]">
              Transaction ID
            </span>
            <span className="text-[#26273A] text-sm">{transaction.id}</span>
          </div>
        </div>
      </div>

      {/* Amount and Status */}
      <div className="flex flex-col items-end">
        <span className="text-black  font-bold">
          $ {transaction.amount.toFixed(2)}
        </span>
        <div className="flex gap-2 mt-1 flex-col text-right">
          <div className="text-right">
            <span className={`text-sm ${getStatusStyle(transaction.status)}`}>
              {transaction.status}
            </span>
          </div>
          <span className="text-gray-400 text-sm">
            {transaction.date} {transaction.time}
          </span>
        </div>
      </div>
    </div>
  );
};

// Main Transaction History Component
const TransactionHistory: React.FC = () => {
  // Sample transaction data
  const transactions: Transaction[] = [
    {
      id: "698094554317",
      type: "transfer",
      recipient: "John Tyler",
      amount: 350.0,
      status: "pending",
      date: "17 Sep 2023",
      time: "11:21 AM",
    },
    {
      id: "698094554317",
      type: "transfer",
      recipient: "John Tyler",
      amount: 350.0,
      status: "cancelled",
      date: "17 Sep 2023",
      time: "11:21 AM",
    },
    {
      id: "698094554317",
      type: "transfer",
      recipient: "Haley An...",
      amount: 350.0,
      status: "confirmed",
      date: "17 Sep 2023",
      time: "11:21 AM",
    },
    {
      id: "698094554317",
      type: "credit",
      amount: 350.0,
      status: "pending",
      date: "17 Sep 2023",
      time: "11:21 AM",
    },
    {
      id: "698094554317",
      type: "wallet",
      amount: 350.0,
      status: "pending",
      date: "17 Sep 2023",
      time: "11:21 AM",
    },
  ];

  return (
    // <div className="min-h-screen bg-[#0A1629] p-4 md:p-8">
    <div className="max-w-3xl mx-auto px-8 md:px-8">
      <h1 className="text-white text-2xl font-semibold mb-8">
        Transaction History
      </h1>

      <div className="space-y-4">
        {transactions.map((transaction, index) => (
          <TransactionCard key={index} transaction={transaction} />
        ))}
      </div>
    </div>
    // </div>
  );
};

export default TransactionHistory;
