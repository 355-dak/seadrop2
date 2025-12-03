"use client"; // ❗ Use only in Client Component

import PayNow from "@/component/Payments/PayNow";
import { use } from "react";

export default function Page({ params }: any) {
  const { slug }: any = use(params); // ✅ Correctly unwraps the params Promise

  return (
    <div>
      <h1>Payment ID: {slug[0]}</h1>
      <PayNow />
    </div>
  );
}
