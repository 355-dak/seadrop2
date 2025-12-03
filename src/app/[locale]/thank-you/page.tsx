// app/thank-you/page.tsx
"use client";

import { useRouter } from "next/navigation";
import { CheckCircle } from "lucide-react";

export default function ThankYouPage() {
  const router = useRouter();

  const handleBackHome = () => {
    router.push("/"); // Change to your home/dashboard route
  };

  return (
    <div
      className="min-h-screen bg-white flex flex-col items-center justify-center p-6"
      style={{
        backgroundImage: "url('/images/bgImage.png')",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        // height: "100vh",
      }}
    >
      <CheckCircle className="text-green-500 w-20 h-20 mb-4" />
      <h1 className="text-3xl font-bold text-white mb-2">Thank You!</h1>
      <p className="text-lg text-white mb-6">Your payment was successful.</p>
      <button
        onClick={() => router.push("/dashboard")}
        className="bg-blue-600 text-white font-medium py-2 px-6 rounded-lg shadow-md transition"
      >
        Go to Dashboard
      </button>
    </div>
  );
}
