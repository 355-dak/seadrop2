import React from "react";
import Support from "@/component/Support/Support";
import { getDictionary } from "@/lib/getDictionary";
import { Locale } from "@/lib/i18n-config";
import Navbar from "@/component/Navbar/Navbar";

type Props = {
  children: React.ReactNode;
  params: { locale: Locale };
};

export default async function Layout({ children, params: { locale } }: Props) {
  const dict = await getDictionary(locale);

  return (
    <div>
      <Navbar locale={locale} dict={dict} />
      <Support locale={locale} dict={dict} />
    </div>
  );
}
