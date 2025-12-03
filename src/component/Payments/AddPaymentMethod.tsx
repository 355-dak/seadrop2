import React, { useState, useEffect } from "react";
import EmailPopOver from "@/component/EmailPopOver/EmailPopOver";

interface PaymentMethodFormProps {
  onSubmit: (data: PaymentMethodData) => void;
  onBack: () => void;
}

interface PaymentMethodData {
  type: "credit" | "skrill" | "stripe";
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  isDefault: boolean;
}

interface FormErrors {
  cardNumber?: string;
  expiryDate?: string;
  cvv?: string;
}

const AddPaymentMethod: React.FC<PaymentMethodFormProps> = ({
  onSubmit,
  onBack,
}) => {
  const [showPopover, setShowPopover] = useState(false);
  const [formData, setFormData] = useState<PaymentMethodData>({
    type: "credit",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    isDefault: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validate card number using Luhn algorithm
  const isValidCardNumber = (cardNumber: string): boolean => {
    // Remove all non-digit characters
    const cleaned = cardNumber.replace(/\D/g, "");

    // Check if it's all digits and has correct length (13-19 digits)
    if (!/^\d{13,19}$/.test(cleaned)) return false;

    // Luhn algorithm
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

    // Card is expired if year is in past, or same year but month is past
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

    // Most other cards have 3-digit CVV
    return cvv.length === 3;
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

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

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Format card number with spaces for display
      const formattedCardNumber = formData.cardNumber
        .replace(/(\d{4})/g, "$1 ")
        .trim();

      // Submit formatted data
      onSubmit({
        ...formData,
        cardNumber: formattedCardNumber,
      });

      console.log("Form submitted:", formData);
      setShowPopover(true);
    } catch (error) {
      console.error("Submission error:", error);
      // Handle submission error (e.g., show error message)
    } finally {
      setIsSubmitting(false);
    }
  };

  // Format card number as user types (adds spaces every 4 digits)
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");

    // Limit to 16 digits
    if (value.length > 16) {
      value = value.substring(0, 16);
    }

    // Add space every 4 digits
    value = value.replace(/(\d{4})(?=\d)/g, "$1 ");

    setFormData({ ...formData, cardNumber: value });
  };

  // Format expiry date as user types (adds slash after 2 digits)
  const handleExpiryDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");

    // Add slash after 2 digits
    if (value.length > 2) {
      value = value.substring(0, 2) + "/" + value.substring(2);
    }

    // Limit to 7 characters (MM/YYYY)
    if (value.length > 7) {
      value = value.substring(0, 7);
    }

    setFormData({ ...formData, expiryDate: value });
  };

  // Validate CVV as user types (only allow digits)
  const handleCVVChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "");
    setFormData({ ...formData, cvv: value });
  };

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-2xl mx-auto text-left">
        {/* Header */}
        {showPopover && (
          <EmailPopOver
            text="Card Added Successfully"
            path="/setting"
            btnText="Back to Settings"
          />
        )}

        {/* Form Section */}
        <div className="mt-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Card Details */}
            <div className="space-y-4">
              <div>
                <label className="block text-white text-xs mb-2">
                  16 DIGIT CARD NUMBER
                </label>
                <input
                  required
                  type="text"
                  placeholder="XXXX XXXX XXXX XXXX"
                  value={formData.cardNumber}
                  onChange={handleCardNumberChange}
                  className={`w-full bg-white border ${
                    errors.cardNumber ? "border-red-500" : "border-gray-700"
                  } rounded-lg px-4 py-3 text-gray-600 placeholder-gray-600 focus:border-blue-500 focus:outline-none`}
                  maxLength={19} // 16 digits + 3 spaces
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
                    required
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
                  <label className="block text-white text-xs mb-2">CVV</label>
                  <input
                    required
                    type="text"
                    placeholder="CVV"
                    value={formData.cvv}
                    onChange={handleCVVChange}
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

            {/* Terms Text */}
            <p className="text-white text-sm">
              By providing your card information, you allow us to charge your
              card for future payments in accordance with their terms.
            </p>

            {/* Default Payment Toggle */}
            <div className="flex items-center justify-between">
              <span className="text-white">
                Make this default payment option
              </span>
              <button
                type="button"
                onClick={() =>
                  setFormData({ ...formData, isDefault: !formData.isDefault })
                }
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
                  formData.isDefault ? "bg-blue-500" : "bg-gray-700"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                    formData.isDefault ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full bg-blue-500 hover:bg-blue-600 text-white rounded-lg py-3 transition-colors duration-200 mt-8 ${
                isSubmitting ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {isSubmitting ? "Processing..." : "Save"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddPaymentMethod;
