"use client";
import React, { useState } from "react";

interface PaymentMethodData {
  type: "credit" | "skrill" | "stripe";
  cardNumber: string;
  amount: string;
  billingAddress: string;
  expiryDate: string;
  cvv: string;
  isDefault: boolean;
}

interface FormErrors {
  amount?: string;
  cardNumber?: string;
  expiryDate?: string;
  cvv?: string;
  billingAddress?: string;
}

const Withdraw: React.FC = () => {
  const [walletAmount, setWalletAmount] = useState(25000);
  const [formData, setFormData] = useState<PaymentMethodData>({
    type: "credit",
    cardNumber: "",
    amount: "",
    billingAddress: "",
    expiryDate: "",
    cvv: "",
    isDefault: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  // Validate card number using Luhn algorithm
  const isValidCardNumber = (cardNumber: string): boolean => {
    const cleaned = cardNumber.replace(/\D/g, "");
    if (!/^\d{13,19}$/.test(cleaned)) return false;

    let sum = 0;
    for (let i = 0; i < cleaned.length; i++) {
      let digit = parseInt(cleaned.charAt(i));
      if ((cleaned.length - i) % 2 === 0) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      sum += digit;
    }
    return sum % 10 === 0;
  };

  // Validate expiry date (MM/YYYY)
  const isValidExpiryDate = (expiryDate: string): boolean => {
    if (!/^\d{2}\/\d{4}$/.test(expiryDate)) return false;

    const [month, year] = expiryDate.split("/").map(Number);
    if (month < 1 || month > 12) return false;

    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth() + 1;

    if (year < currentYear) return false;
    if (year === currentYear && month < currentMonth) return false;

    return true;
  };

  // Validate CVV based on card type (3-4 digits)
  const isValidCVV = (cvv: string, cardNumber: string): boolean => {
    if (!/^\d{3,4}$/.test(cvv)) return false;

    // American Express cards typically have 4-digit CVV
    if (cardNumber.startsWith("34") || cardNumber.startsWith("37")) {
      return cvv.length === 4;
    }

    return cvv.length === 3;
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Amount validation
    if (!formData.amount) {
      newErrors.amount = "Amount is required";
    } else if (!/^\d+(\.\d{1,2})?$/.test(formData.amount)) {
      newErrors.amount = "Invalid amount format";
    } else if (parseFloat(formData.amount) <= 0) {
      newErrors.amount = "Amount must be greater than 0";
    } else if (parseFloat(formData.amount) > walletAmount) {
      newErrors.amount = "Amount exceeds wallet balance";
    }

    // Card number validation
    if (!formData.cardNumber) {
      newErrors.cardNumber = "Card number is required";
    } else if (!/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, ""))) {
      newErrors.cardNumber = "Card number must be 16 digits";
    } else if (!isValidCardNumber(formData.cardNumber)) {
      newErrors.cardNumber = "Invalid card number";
    }

    // Expiry date validation
    if (!formData.expiryDate) {
      newErrors.expiryDate = "Expiry date is required";
    } else if (!isValidExpiryDate(formData.expiryDate)) {
      newErrors.expiryDate = "Invalid expiry date (use MM/YYYY format)";
    }

    // CVV validation
    if (!formData.cvv) {
      newErrors.cvv = "CVV is required";
    } else if (!isValidCVV(formData.cvv, formData.cardNumber)) {
      newErrors.cvv =
        formData.cardNumber.startsWith("34") ||
        formData.cardNumber.startsWith("37")
          ? "American Express cards require 4-digit CVV"
          : "CVV must be 3 digits";
    }

    // Billing address validation
    if (!formData.billingAddress) {
      newErrors.billingAddress = "Billing address is required";
    } else if (formData.billingAddress.length < 5) {
      newErrors.billingAddress = "Address is too short";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      console.log("Withdrawal submitted:", {
        ...formData,
        amount: parseFloat(formData.amount),
        cardNumber: formData.cardNumber.replace(/\s/g, ""),
      });

      // Update wallet amount (in a real app, this would come from the backend)
      setWalletAmount((prev) => prev - parseFloat(formData.amount));
      setIsSubmitting(false);
      setSuccessMessage(
        `Successfully withdrew $${parseFloat(formData.amount).toFixed(2)}`
      );

      // Reset form
      setFormData({
        type: "credit",
        cardNumber: "",
        amount: "",
        billingAddress: "",
        expiryDate: "",
        cvv: "",
        isDefault: false,
      });

      // Clear success message after 5 seconds
      setTimeout(() => setSuccessMessage(""), 5000);
    }, 1000);
  };

  // Format card number as user types (adds spaces every 4 digits)
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 16) value = value.substring(0, 16);
    value = value.replace(/(\d{4})(?=\d)/g, "$1 ");
    setFormData({ ...formData, cardNumber: value });
  };

  // Format expiry date as user types (adds slash after 2 digits)
  const handleExpiryDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 2)
      value = value.substring(0, 2) + "/" + value.substring(2);
    if (value.length > 7) value = value.substring(0, 7);
    setFormData({ ...formData, expiryDate: value });
  };

  // Validate amount input (only numbers and decimal point)
  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9.]/g, "");
    // Ensure only one decimal point
    if ((value.match(/\./g) || []).length <= 1) {
      setFormData({ ...formData, amount: value });
    }
  };

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-2xl mx-auto text-left bg-[#01285c] rounded-lg p-8">
        <div className="flex items-center justify-center mb-4">
          <h1 className="text-2xl font-bold text-white">Withdraw Money</h1>
        </div>

        <div>
          <p className="text-green-400 font-semibold text-center">
            Wallet amount: ${walletAmount.toFixed(2)}
          </p>
        </div>

        {successMessage && (
          <div className="mb-4 p-3 bg-green-100 text-green-700 rounded">
            {successMessage}
          </div>
        )}

        <div className="mt-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-white text-xs mb-2 uppercase">
                Enter Amount ($)
              </label>
              <input
                type="text"
                placeholder="Amount"
                value={formData.amount}
                onChange={handleAmountChange}
                className={`w-full bg-white border ${
                  errors.amount ? "border-red-500" : "border-gray-700"
                } rounded-lg px-4 py-3 text-gray-600 placeholder-gray-600 focus:border-blue-500 focus:outline-none`}
              />
              {errors.amount && (
                <p className="text-red-500 text-xs mt-1">{errors.amount}</p>
              )}
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-white text-xs mb-2">
                  16 DIGIT CARD NUMBER
                </label>
                <input
                  type="text"
                  placeholder="XXXX XXXX XXXX XXXX"
                  value={formData.cardNumber}
                  onChange={handleCardNumberChange}
                  className={`w-full bg-white border ${
                    errors.cardNumber ? "border-red-500" : "border-gray-700"
                  } rounded-lg px-4 py-3 text-gray-600 placeholder-gray-600 focus:border-blue-500 focus:outline-none`}
                  maxLength={19}
                />
                {errors.cardNumber && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.cardNumber}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-white text-xs mb-2">
                    MM/YYYY
                  </label>
                  <input
                    type="text"
                    placeholder="MM/YYYY"
                    value={formData.expiryDate}
                    onChange={handleExpiryDateChange}
                    className={`w-full bg-white border ${
                      errors.expiryDate ? "border-red-500" : "border-gray-700"
                    } rounded-lg px-4 py-3 text-gray-600 placeholder-gray-600 focus:border-blue-500 focus:outline-none`}
                    maxLength={7}
                  />
                  {errors.expiryDate && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.expiryDate}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-white text-xs mb-2 uppercase">
                    CVV
                  </label>
                  <input
                    type="text"
                    placeholder="Enter CVV"
                    value={formData.cvv}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, "");
                      setFormData({ ...formData, cvv: value });
                    }}
                    className={`w-full bg-white border ${
                      errors.cvv ? "border-red-500" : "border-gray-700"
                    } rounded-lg px-4 py-3 text-gray-600 placeholder-gray-600 focus:border-blue-500 focus:outline-none`}
                    maxLength={4}
                  />
                  {errors.cvv && (
                    <p className="text-red-500 text-xs mt-1">{errors.cvv}</p>
                  )}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-white text-xs mb-2 uppercase">
                Billing Address
              </label>
              <input
                type="text"
                placeholder="Enter Billing Address"
                value={formData.billingAddress}
                onChange={(e) =>
                  setFormData({ ...formData, billingAddress: e.target.value })
                }
                className={`w-full bg-white border ${
                  errors.billingAddress ? "border-red-500" : "border-gray-700"
                } rounded-lg px-4 py-3 text-gray-600 placeholder-gray-600 focus:border-blue-500 focus:outline-none`}
              />
              {errors.billingAddress && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.billingAddress}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full bg-blue-500 hover:bg-blue-600 text-white rounded-lg py-3 transition-colors duration-200 mt-8 uppercase ${
                isSubmitting ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {isSubmitting ? "Processing..." : "Withdraw"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Withdraw;
