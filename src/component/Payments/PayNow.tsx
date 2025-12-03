"use client";
import React from "react";
import { Elements } from "@stripe/react-stripe-js";
import CheckoutForm from "@/component/CheckoutForm";
import { loadStripe } from "@stripe/stripe-js";

function PayNow() {
  const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ||
    "pk_test_51RNryKIdjktgQ6T96W26K7kmrzknxUwyauujj2pLYQtKkPZHpdV6qti2HOqRnKIZbhvgCblXasEUM5AoRD3XEAcG00NTj78yge"
);
  return (
    <div
      className="flex flex-col items-center justify-center space-y-4"
      style={{
        backgroundImage: "url('/images/bgImage.png')",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        height: "100vh",
      }}
    >
      <Elements stripe={stripePromise}>
        <CheckoutForm />
      </Elements>
    </div>
  );
}

export default PayNow;
