import IsAuthenticatedWrapper from "@/component/IsAuthenticatedWrapper/IsAuthenticatedWrapper";
import LaunchBoatServicesFormPage2 from "@/component/LaunchBoatServices/LaunchBoatServicesFormPage2";
import React from "react";

import { getDictionary } from "@/lib/getDictionary";

async function page({ params }: { params: { locale: Locale } }) {
  const dict = await getDictionary(params.locale);
  return (
    <div>
      <IsAuthenticatedWrapper>
        <LaunchBoatServicesFormPage2 locale={params.locale} dict={dict} />
      </IsAuthenticatedWrapper>
    </div>
  );
}

export default page;
