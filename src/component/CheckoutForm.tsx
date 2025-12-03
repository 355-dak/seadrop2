'use client'
import { submitPaymentDetails, submitTopUpDetails } from "@/services/apicall";
import { formData$ } from "@/store/formData";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { useRouter, usePathname } from "next/navigation";
import { useState, FormEvent, useEffect } from "react";

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const router = useRouter();
  const pathname = usePathname();

 
  const stripeRestrictedKey = process.env.NEXT_PUBLIC_SECRET_KEY;
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    if (!stripe || !elements) {
      setMessage("Stripe has not loaded yet. Please try again.");
      setLoading(false);
      return;
    }

    const cardElement = elements.getElement(CardElement);

    if (!cardElement) {
      setMessage("Card details are missing. Please try again.");
      setLoading(false);
      return;
    }

    try {
      // const responce = await fetch(
      //   "https://lime-stinkbug-754807.hostingersite.com/seadrop/public/api/payment_keys"
      // );

      const responce = await fetch(
        "https://seadropnew.aspiranttechnologies.net/public/api/payment_keys"
      );
      const res = await responce.json();
      // 📝 1️⃣ Create Payment Intent from Frontend
      const amount = formData$?.payment?.amount?.get(); // Amount in cents ($50.00)
      const amountInCents = amount ? Math.round(parseFloat(amount) * 100) : 0;

      const response = await fetch(
        "https://api.stripe.com/v1/payment_intents",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${res?.data[1]?.key_value}`,
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: new URLSearchParams({
            amount: amountInCents.toString(),
            currency: "usd",
          }),
        }
      );

      const paymentIntent = await response.json();
      if (paymentIntent.error) {
        throw new Error(paymentIntent.error.message);
      }

      // 📝 2️⃣ Confirm Payment
      const { error, paymentIntent: confirmedPaymentIntent } =
        await stripe.confirmCardPayment(paymentIntent.client_secret, {
          payment_method: {
            card: cardElement,
          },
        });

      if (error) {
        setMessage(`Payment failed: ${error.message}`);
      } else if (confirmedPaymentIntent?.status === "succeeded") {
        // Add your logic to handle successful payment here
        const formatDateTime = (timestamp) => {
          const date = new Date(timestamp * 1000); // Stripe timestamp is in seconds, JS needs milliseconds
          const pad = (n) => (n < 10 ? "0" + n : n);

          return (
            `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
              date.getDate()
            )} ` +
            `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(
              date.getSeconds()
            )}`
          );
        };

        if (pathname?.includes("payments")) {
          // Call submitPaymentDetails if URL contains 'payments'
          submitPaymentDetails({
            order_id: formData$?.payment?.id?.get(),
            user_id: localStorage.getItem("seaDropId"),
            payment_type: "online",
            paymentStatus: "completed",
            paymentMethod: "stripe",
            transaction_id: confirmedPaymentIntent?.id,
            amount: confirmedPaymentIntent?.amount,
            currency: "USD",
            payment_gateway: "Stripe",
            payment_date: formatDateTime(confirmedPaymentIntent?.created),
            notes: "Paid via Stripe",
          }).then((res) => {
            if (res?.success == true) {
              setMessage("✅ Payment successful!");
              router.push("/thank-you");
            }
          });
        } else {
          // Otherwise, call submitTopUpDetails
          submitTopUpDetails({
            user_id: localStorage.getItem("seaDropId"),
            amount: confirmedPaymentIntent?.amount,
            currency: "USD",
            status: "completed",
            payment_method: "card",
            transaction_id: confirmedPaymentIntent?.id,
            payment_gateway: "Stripe",
            notes: "Wallet top-up",
          }).then((res) => {
            if (res?.success == true) {
              setMessage("✅ Payment successful!");
              formData$.topUp.set("");
              localStorage.setItem("seaDropWallet", res.new_balance);
              router.push("/thank-you");
            }
          });
        }
      } else {
        setMessage("⚠️ Payment did not complete. Please try again.");
      }
    } catch (err: any) {
      console.error(err?.message);
      setMessage("An unexpected error occurred. Please try again.");
    }

    setLoading(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 w-full max-w-md p-4 border rounded-lg text-white"
    >
      <CardElement
        options={{
          style: {
            base: {
              fontSize: "16px",
              color: "white",
              "::placeholder": { color: "white" },
            },
            invalid: {
              color: "#9e2146",
            },
          },
        }}
        className="p-2 border rounded"
      />

      <button
        className={`bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 w-full ${
          loading ? "opacity-50 cursor-not-allowed" : ""
        }`}
        disabled={!stripe || loading}
      >
        {loading ? "Processing..." : "Pay Now"}
      </button>

      {message && (
        <p
          className={`mt-2 text-sm ${
            message.includes("✅") ? "text-green-500" : "text-red-500"
          }`}
        >
          {message}
        </p>
      )}
    </form>
  );
};

export default CheckoutForm;
