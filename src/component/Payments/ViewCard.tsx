"use client";
import React, { useState } from "react";
import { WifiHigh } from "lucide-react";

interface PaymentCardProps {
  cardHolder: string;
  lastFour: string;
  expiryDate: string;
  isPrimary?: boolean;
  onSetPrimary: () => void;
  onDelete: () => void;
}

const ViewCard: React.FC<PaymentCardProps> = ({
  cardHolder,
  lastFour,
  expiryDate,
  isPrimary = false,
  onSetPrimary,
  onDelete,
}) => {
  const [isPrimaryToggled, setIsPrimaryToggled] = useState(isPrimary);

  const handlePrimaryToggle = () => {
    setIsPrimaryToggled(!isPrimaryToggled);
    onSetPrimary();
  };

  return (
    <div className="max-w-md mx-auto p-4">
      {/* Card Display */}
      <div className="relative w-full aspect-[1.586/1] mb-8">
        <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-200 rounded-2xl p-6 shadow-lg">
          {/* Contactless Icon */}
          <div className="flex justify-end">
            <WifiHigh className="w-6 h-6 text-gray-600 transform rotate-90" />
          </div>

          {/* Card Details */}
          <div className="absolute bottom-6 left-6 right-6">
            <div className="mb-6">
              <p className="text-gray-800 text-lg tracking-wider uppercase">
                {cardHolder}
              </p>
            </div>

            <div className="flex justify-between items-end">
              <div>
                <p className="text-gray-600 tracking-[0.3em] mb-1">
                  **** **** **** {lastFour}
                </p>
                <p className="text-gray-600">{expiryDate}</p>
              </div>
              <div className="w-12 h-12">
                <div className="w-8 h-8">
                  <div className="w-8 h-8 rounded-full bg-red-500 opacity-80" />
                  <div className="w-8 h-8 rounded-full bg-orange-500 opacity-80 -mt-6 ml-4" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Card Controls */}
      <div className="space-y-6">
        {/* Primary Toggle */}
        <div className="flex items-center justify-between px-1">
          <label className="text-white text-sm font-medium">
            Set as Primary
          </label>
          <button
            onClick={handlePrimaryToggle}
            className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200"
            style={{
              backgroundColor: isPrimaryToggled ? "#3B82F6" : "#1E293B",
            }}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ease-in-out ${
                isPrimaryToggled ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        {/* Delete Option */}
        <div className="px-1">
          <p className="text-white text-sm font-medium mb-3">
            Delete Payment Method
          </p>
          <button
            onClick={onDelete}
            className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl transition-colors duration-200"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

// Example usage
const PaymentMethodPage: React.FC = () => {
  const handleSetPrimary = () => {
    console.log("Setting as primary payment method");
  };

  const handleDelete = () => {
    console.log("Deleting payment method");
  };

  return (
    <div
      className="min-h-screen py-8"
      style={{
        backgroundImage: "url('/images/bgImage.png')",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        // height: "100vh",
      }}
    >
      <div className="max-w-lg mx-auto bg-[transparent] rounded-lg shadow-lg p-6">
        <ViewCard
          cardHolder="Habib Ur Reehman"
          lastFour="1234"
          expiryDate="06/28"
          isPrimary={false}
          onSetPrimary={handleSetPrimary}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
};

export default PaymentMethodPage;
