"use client";
import React from "react";
import Navbar from "../Navbar/Navbar";

export default function ShipTracking() {
  return (
    <div className="w-full h-[100vh] flex flex-col">
      {/* Navbar stays fixed at top */}
      <div className="h-[80px]">
        <Navbar />
      </div>

      {/* Embedded MarineTraffic Map */}
      <div className="flex-1 bg-gray-100">
        <iframe
          src="https://www.marinetraffic.com/embed/map?centerx=2.7&centery=51.2&zoom=6"
          className="w-full h-full border-0"
          allowFullScreen
        />
      </div>
    </div>
  );
}
