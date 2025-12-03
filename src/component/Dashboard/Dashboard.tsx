"use client";
import React from "react";
import HomeScreen from "@/component/Main/HomeScreen";
import IsAuthenticatedWrapper from "@/component/IsAuthenticatedWrapper/IsAuthenticatedWrapper";

type Props = {
  dict: any;
  locale: string;
};

const Dashboard = ({ dict, locale }: Props) => {
  return (
    <IsAuthenticatedWrapper>
      <div className="flex h-screen">
        <HomeScreen className="flex-1" dict={dict} locale={locale} />
      </div>
    </IsAuthenticatedWrapper>
  );
};

export default Dashboard;
