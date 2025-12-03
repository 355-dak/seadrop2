import Navbar from "@/component/Navbar/Navbar";
import React from "react";
import { getDictionary } from "@/lib/getDictionary";
import { Locale } from "@/lib/i18n-config";

type Props = {
  children: React.ReactNode;
  params: { locale: Locale };
};

export default async function Layout({ children, params: { locale } }: Props) {
  const dict = await getDictionary(locale);

  return (
    <div>
      <Navbar locale={locale} dict={dict} />
      {children}
    </div>
  );
}
