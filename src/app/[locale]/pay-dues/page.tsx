import IsAuthenticatedWrapper from "@/component/IsAuthenticatedWrapper/IsAuthenticatedWrapper";
import PayDues from "@/component/Payments/PayDues";
import React from "react";

import { getDictionary } from "@/lib/getDictionary";
import { Locale } from "@/lib/i18n-config";
import Navbar from "@/component/Navbar/Navbar";

type Props = {
  children: React.ReactNode;
  params: { locale: Locale };
};

export default async function page({ params: { locale } }: Props) {
  const dict = await getDictionary(locale);

  return (
    <div>
      <Navbar locale={locale} dict={dict} />
      <IsAuthenticatedWrapper>
        <PayDues locale={locale} dict={dict} />
      </IsAuthenticatedWrapper>{" "}
    </div>
  );
}
