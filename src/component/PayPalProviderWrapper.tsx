"use client";

import { PayPalScriptProvider } from "@paypal/react-paypal-js";

export default function PayPalProviderWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PayPalScriptProvider
    // deferLoading={false}
      options={{

        "clientId": "sb", // sandbox shortcut OR your real Sandbox Client ID
        currency: "USD",
        components: "buttons",
      }}
    >
      {children}
    </PayPalScriptProvider>
    // {children}
  );
}
