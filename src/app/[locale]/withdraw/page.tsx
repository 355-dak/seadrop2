import IsAuthenticatedWrapper from "@/component/IsAuthenticatedWrapper/IsAuthenticatedWrapper";
import Withdraw from "@/component/Payments/Withdraw";
import React from "react";

function page() {
  return (
    <IsAuthenticatedWrapper>
      <Withdraw />
    </IsAuthenticatedWrapper>
  );
}

export default page;
