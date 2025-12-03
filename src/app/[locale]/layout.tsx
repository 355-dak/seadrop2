import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { i18n, Locale } from "@/lib/i18n-config";
import WhatsappIcon from "@/component/WhatsappIcon";
import Script from "next/script";
import PayPalProviderWrapper from "@/component/PayPalProviderWrapper";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"], // Include all weights you need
});

// export const metadata: Metadata = {
//   title: "SeaDrop",
//   description: "SeaDrop",
// };

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ locale }));
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: Locale };
}) {
  const isArabic = params.locale === "ar";

  return (
    <html lang={params.locale} dir={isArabic ? "rtl" : "ltr"}>
      <body
        style={{
          backgroundImage: "url('/images/bgImage.png')",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div>
          <WhatsappIcon />
        </div>

        {/* <Script
  id="paypal-script"
  // src="https://www.paypal.com/sdk/js?client-id=ARxmNkC8YxecEh4j5PfE7XXUWEsoHG_vbozTQJX11Q7gVUTQshRG7MPSfvN_391FYJSHO8wcevm8t_QW&currency=USD&components=buttons"
src="https://www.paypal.com/sdk/js?client-id=sb&currency=USD&components=buttons"

  strategy="afterInteractive"
/> */}

 {/* <PayPalProviderWrapper>{children}</PayPalProviderWrapper> */}

        {children}
      </body>
    </html>
  );
}
