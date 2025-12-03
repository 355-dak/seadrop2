"use client";
import React, { useState } from "react";
import Navbar from "../Navbar/Navbar";
import LaunchBoatServices from "../LaunchBoatServices/LaunchBoatServices";

type Props = {
  dict: any;
  locale: string;
  className?: string;
};

const HomeScreen = ({ dict, locale, className }: Props) => {
  return (
    <div className="relative w-full h-screen flex flex-col">
      {/* Navbar */}
      <Navbar dict={dict} locale={locale} />
      {/* Launch Boat Services */}
      <LaunchBoatServices dict={dict} locale={locale} />
    </div>
  );
};

export default HomeScreen;
