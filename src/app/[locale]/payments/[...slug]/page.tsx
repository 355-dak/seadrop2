// app/pay-dues/[...slug]/page.tsx
import IsAuthenticatedWrapper from "@/component/IsAuthenticatedWrapper/IsAuthenticatedWrapper";
import Navbar from "@/component/Navbar/Navbar";
import Payments from "@/component/Payments/Payments";
import { getDictionary } from "@/lib/getDictionary";

async function page({ params }: { params: { locale: Locale } }) {
  const dict = await getDictionary(params.locale);
  return (
    <div>
      <Navbar locale={params.locale} dict={dict} />
      <IsAuthenticatedWrapper>
        <Payments locale={params.locale} dict={dict} />
      </IsAuthenticatedWrapper>
    </div>
  );
}

export default page;
