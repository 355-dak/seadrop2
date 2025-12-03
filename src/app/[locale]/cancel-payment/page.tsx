import IsAuthenticatedWrapper from "@/component/IsAuthenticatedWrapper/IsAuthenticatedWrapper";
import CancelledPaymets from "@/component/Payments/CancelledPaymets";
import React from "react";

import { getDictionary } from "@/lib/getDictionary";
import { Locale } from "@/lib/i18n-config";
import Navbar from "@/component/Navbar/Navbar";

async function page({ params }: { params: { locale: Locale } }) {
  const dict = await getDictionary(params.locale);
  return (
    <div>
      <Navbar locale={params.locale} dict={dict} />
      <IsAuthenticatedWrapper>
        <CancelledPaymets locale={params.locale} dict={dict} />
      </IsAuthenticatedWrapper>
    </div>
  );
}

export default page;
