import React from "react";
import Dashboard from "@/component/Dashboard/Dashboard";
import IsAuthenticatedWrapper from "@/component/IsAuthenticatedWrapper/IsAuthenticatedWrapper";
import { getDictionary } from "@/lib/getDictionary";
import { Locale } from "@/lib/i18n-config";

async function page({ params }: { params: { locale: Locale } }) {
  const dict = await getDictionary(params.locale);
  return (
    <IsAuthenticatedWrapper>
      <Dashboard locale={params.locale} dict={dict} />
    </IsAuthenticatedWrapper>
  );
}

export default page;
