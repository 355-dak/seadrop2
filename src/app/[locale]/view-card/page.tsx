import IsAuthenticatedWrapper from "@/component/IsAuthenticatedWrapper/IsAuthenticatedWrapper";
import ViewCard from "@/component/Payments/ViewCard";
import React from "react";

function page() {
  return (
    <IsAuthenticatedWrapper>
      <ViewCard />
    </IsAuthenticatedWrapper>
  );
}

export default page;
