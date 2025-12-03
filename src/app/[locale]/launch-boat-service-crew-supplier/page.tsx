import IsAuthenticatedWrapper from "@/component/IsAuthenticatedWrapper/IsAuthenticatedWrapper";
import CrewSupplierForm from "@/component/LaunchBoatServices/CrewSupplierForm";
import React from "react";

import { getDictionary } from "@/lib/getDictionary";

async function page({ params }: { params: { locale: Locale } }) {
  const dict = await getDictionary(params.locale);
  return (
    <div>
      <IsAuthenticatedWrapper>
        <CrewSupplierForm locale={params.locale} dict={dict} />
      </IsAuthenticatedWrapper>
    </div>
  );
}

export default page;
