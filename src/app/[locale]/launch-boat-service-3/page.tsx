import IsAuthenticatedWrapper from "@/component/IsAuthenticatedWrapper/IsAuthenticatedWrapper";
import LaunchBoatServicesFormPage3 from "@/component/LaunchBoatServices/LaunchBoatServicesFormPage3";
import React from "react";

import { getDictionary } from "@/lib/getDictionary";

async function page({ params }: { params: { locale: any } }) {
  const dict = await getDictionary(params.locale);
  return (
    <div>
      <IsAuthenticatedWrapper>
        <LaunchBoatServicesFormPage3 locale={params.locale} dict={dict} />
      </IsAuthenticatedWrapper>
    </div>
  );
}

export default page;
