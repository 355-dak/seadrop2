import IsAuthenticatedWrapper from "@/component/IsAuthenticatedWrapper/IsAuthenticatedWrapper";
import LaunchBoatServicesForm from "@/component/LaunchBoatServices/LaunchBoatServicesForm";
import React from "react";

function page() {
  return (
    <IsAuthenticatedWrapper>
      <LaunchBoatServicesForm />;
    </IsAuthenticatedWrapper>
  );
}

export default page;
