"use client";
import { Elements } from "@stripe/react-stripe-js";
import React, { useState } from "react";
import CheckoutForm from "../CheckoutForm";
import { loadStripe } from "@stripe/stripe-js";
import { formData$ } from "@/store/formData";

interface FormErrors {
  amount?: string;
}

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ||
    "pk_test_51RNryKIdjktgQ6T96W26K7kmrzknxUwyauujj2pLYQtKkPZHpdV6qti2HOqRnKIZbhvgCblXasEUM5AoRD3XEAcG00NTj78yge"
);

const TopUp: React.FC = ({ locale, dict }: any) => {
  const [walletAmount, setWalletAmount] = useState(1000);
  const [amount, setAmount] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);

  const validateAmount = (value: string): string | null => {
    if (!value) return "Amount is required";
    const num = parseFloat(value);
    if (isNaN(num) || num <= 0) return "Enter a valid amount greater than 0";
    if (!/^\d+(\.\d{1,2})?$/.test(value)) return "Invalid amount format";
    return null;
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9.]/g, "");
    if ((value.match(/\./g) || []).length <= 1) {
      setAmount(value);
      setErrors({});
      setShowCheckout(false); // Hide form if amount changes
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const error = validateAmount(amount);
    if (error) {
      setErrors({ amount: error });
      setShowCheckout(false);
      return;
    }

    formData$?.payment?.amount?.set(amount);
    setShowCheckout(true); // Show Stripe form
  };

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-md mx-auto text-left bg-[#01285c] rounded-lg p-8">
        <div className="flex items-center justify-center mb-4">
          <h1 className="text-2xl font-bold text-white">{dict.topUp.title}</h1>
        </div>

        <p className="text-green-400 font-semibold text-center">
          {dict.topUp.walletAmount} $
          {Number(localStorage.getItem("seaDropWallet"))}
        </p>

        <form
          onSubmit={handleSubmit}
          dir={locale === "ar" ? "rtl" : "ltr"}
          className={`space-y-6 mt-8 ${
            locale === "ar" ? "text-right" : "text-left"
          }`}
        >
          <div>
            <label className="block text-white text-xs mb-2 uppercase">
              {dict.topUp.enterAmount}
            </label>
            <input
              type="number"
              placeholder={`${dict.topUp.enterAmount}`}
              value={amount}
              onChange={handleAmountChange}
              className={`w-full bg-white border ${
                errors.amount ? "border-red-500" : "border-gray-700"
              } rounded-lg px-4 py-3 text-gray-600 placeholder-gray-600 focus:border-blue-500 focus:outline-none`}
            />
            {errors.amount && (
              <p className="text-red-500 text-xs mt-1">{errors.amount}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            {dict.topUp.confirmAmount}
          </button>
        </form>

        {showCheckout && (
          <div className="mt-8 justify-center">
            <Elements stripe={stripePromise}>
              <CheckoutForm />
            </Elements>
          </div>
        )}
      </div>
    </div>
  );
};

export default TopUp;
