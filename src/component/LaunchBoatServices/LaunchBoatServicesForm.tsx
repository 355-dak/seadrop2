"use client";
import React, { useState } from "react";
import { Info, ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";

const LaunchBoatServicesForm = () => {
  const router = useRouter();
  const [serviceType, setServiceType] = useState({
    supplies: false,
    crewTransfer: true,
  });
  const [deliveryType, setDeliveryType] = useState("portTerminal");
  const [selectedZone, setSelectedZone] = useState("EST");
  const [selectedAmPm, setSelectedAmPm] = useState({
    ETA: "AM",
    ETB: "AM",
    ETD: "AM",
  });

  const getFormData = (e: any) => {
    e.preventDefault();
    router.push("/launch-boat-service-2");
  };
  return (
    <div className="min-h-screen bg-white p-4 md:p-8 flex items-center justify-center">
      <div className="w-full max-w-2xl bg-[#0b2240] rounded-3xl px-20 md:px-20 py-10 md:py-10">
        {/* Progress Bar */}
        <div className="h-1 w-full bg-gray-700 rounded-full mb-6">
          <div className="h-full w-1/3 bg-blue-500 rounded-full"></div>
        </div>

        {/* Title */}
        <h1 className="text-white text-2xl text-center font-semibold mb-2">
          Launch Boat Service
        </h1>
        <p className="text-blue-400 text-sm text-center mb-6">
          Dropoff Details
        </p>

        {/* Form */}
        <form className="space-y-6" onSubmit={(e) => getFormData(e)}>
          {/* Service Type */}
          <div>
            <p className="text-white text-sm mb-2">Launch Boat for:</p>
            <div className="flex gap-4">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={serviceType.supplies}
                  onChange={() =>
                    setServiceType((prev) => ({
                      ...prev,
                      supplies: !prev.supplies,
                    }))
                  }
                  className="form-checkbox h-4 w-4 text-blue-500 rounded border-gray-600 bg-gray-700"
                />
                <span className="ml-2 text-white text-sm">Supplies</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={serviceType.crewTransfer}
                  onChange={() =>
                    setServiceType((prev) => ({
                      ...prev,
                      crewTransfer: !prev.crewTransfer,
                    }))
                  }
                  className="form-checkbox h-4 w-4 text-blue-500 rounded border-gray-600 bg-gray-700"
                />
                <span className="ml-2 text-white text-sm">Crew Transfer</span>
              </label>
            </div>
          </div>

          {/* City Selection */}
          <div>
            <label className="block text-white text-sm uppercase mb-2">
              CITY (OF TRANSFER)
            </label>
            <div className="relative">
              <select className="w-full bg-white text-[#A6A6A6] border border-[#A6A6A6] rounded-lg py-2 px-3 appearance-none ">
                <option>Select</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            </div>
          </div>

          {/* Delivery Location */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <label className="text-white text-sm uppercase">
                Delivery at
              </label>
              <img src="images/info.png" alt="Info" className="w-4 h-4" />
            </div>
            <div className="flex gap-4 mb-2">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="deliveryType"
                  value="portTerminal"
                  checked={deliveryType === "portTerminal"}
                  onChange={(e) => setDeliveryType(e.target.value)}
                  className="form-radio h-4 w-4 text-blue-500"
                />
                <span className="ml-2 text-white text-sm">Port/Terminal</span>
              </label>

              <label className="flex items-center">
                <input
                  type="radio"
                  name="deliveryType"
                  value="anchorage"
                  checked={deliveryType === "anchorage"}
                  onChange={(e) => setDeliveryType(e.target.value)}
                  className="form-radio h-4 w-4 text-blue-500"
                />
                <span className="ml-2 text-white text-sm">Anchorage</span>
              </label>
            </div>
            <div className="relative">
              <select className="w-full bg-white text-[#A6A6A6] border border-[#A6A6A6] rounded-lg py-2 px-3 appearance-none">
                <option>Select</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            </div>
          </div>

          {/* Crew Selection */}
          <div>
            <label className="block text-white text-sm uppercase mb-2">
              Number of crew
            </label>
            <div className="relative">
              <select className="w-full bg-white text-[#A6A6A6] border border-[#A6A6A6] rounded-lg py-2 px-3 appearance-none">
                <option>Select</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            </div>
          </div>

          {/* Date and Time Selection */}
          <div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-white text-sm uppercase mb-2">
                  Date
                </label>
                <input
                  type="date"
                  className="w-full bg-white text-[#A6A6A6] border border-[#A6A6A6] rounded-lg py-2 px-3"
                />
              </div>
              <div>
                <label className="block text-white text-sm uppercase mb-2">
                  Select time zone
                </label>
                <div className="flex flex-col gap-2">
                  <div className="relative inline-flex bg-[#0A1629] rounded-lg p-1 w-fit ">
                    {/* Background slider */}
                    <div
                      className={`absolute h-full w-1/2 bg-blue-500 rounded transition-transform duration-200 ease-in-out ${
                        selectedZone === "PST"
                          ? "translate-x-full"
                          : "translate-x-0"
                      }`}
                      style={{ top: "0", left: "0" }}
                    />

                    {/* Buttons */}
                    <button
                      type="button"
                      className={`relative px-6 py-2 text-sm font-medium transition-colors duration-200 ${
                        selectedZone === "EST" ? "text-white" : "text-gray-400"
                      }`}
                      onClick={() => setSelectedZone("EST")}
                    >
                      EST
                    </button>
                    <button
                      type="button"
                      className={`relative px-6 py-2 text-sm font-medium transition-colors duration-200 ${
                        selectedZone === "PST" ? "text-white" : "text-gray-400"
                      }`}
                      onClick={() => setSelectedZone("PST")}
                    >
                      PST
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Time Slots */}
          <div className="grid grid-cols-2 gap-4">
            {["ETA", "ETB", "ETD"].map((label) => (
              <div key={label}>
                <label className="block text-white text-sm mb-2">{label}</label>
                <div className="flex gap-2 items-center">
                  <input
                    type="number"
                    className="w-16 bg-white text-[#A6A6A6] border border-[#A6A6A6] rounded-lg py-2 px-3"
                    placeholder=""
                  />
                  <span>:</span>
                  <input
                    type="number"
                    defaultValue="00"
                    className="w-16 bg-white font-semibold text-black border border-[#A6A6A6] rounded-lg py-2 px-3"
                    placeholder="00"
                  />
                  <div className="flex flex-col gap-2">
                    <div className="relative inline-flex bg-[#0A1629] rounded-lg p-1 w-fit">
                      {/* Background slider */}
                      <div
                        className={`absolute h-full w-1/2 bg-blue-500 rounded transition-transform duration-200 ease-in-out ${
                          selectedAmPm[label] === "PM"
                            ? "translate-x-full"
                            : "translate-x-0"
                        }`}
                        style={{ top: "0", left: "0" }}
                      />

                      {/* AM Button */}
                      <button
                        type="button"
                        className={`relative px-2 py-2 text-sm font-medium transition-colors duration-200 ${
                          selectedAmPm[label] === "AM"
                            ? "text-white"
                            : "text-gray-400"
                        }`}
                        onClick={() =>
                          setSelectedAmPm((prev) => ({
                            ...prev,
                            [label]: "AM",
                          }))
                        }
                      >
                        AM
                      </button>

                      {/* PM Button */}
                      <button
                        type="button"
                        className={`relative px-2 py-2 text-sm font-medium transition-colors duration-200 ${
                          selectedAmPm[label] === "PM"
                            ? "text-white"
                            : "text-gray-400"
                        }`}
                        onClick={() =>
                          setSelectedAmPm((prev) => ({
                            ...prev,
                            [label]: "PM",
                          }))
                        }
                      >
                        PM
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* If Supplier Selected Show it */}
          {serviceType.supplies && (
            <div>
              <div className="mb-2">
                <label className="block text-white text-sm uppercase mb-2">
                  detail description of services required{" "}
                </label>
                <div className="relative">
                  <textarea
                    placeholder="Enter"
                    rows={5}
                    className="w-full bg-white text-[#A6A6A6] border border-[#A6A6A6] rounded-lg py-2 px-3 appearance-none"
                  ></textarea>
                </div>
              </div>

              {/* Number of palets */}
              <div className="mb-2">
                <label className="block text-white text-sm uppercase mb-2">
                  number of pallets
                </label>
                <div className="relative">
                  <select className="w-full bg-white text-[#A6A6A6] border border-[#A6A6A6] rounded-lg py-2 px-3 appearance-none">
                    <option>Select</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                </div>
              </div>
              {/* Number of palets */}
              <div className="mb-2">
                <label className="block text-white text-sm uppercase mb-2">
                  number of suppliers{" "}
                </label>
                <div className="relative">
                  <select className="w-full bg-white text-[#A6A6A6] border border-[#A6A6A6] rounded-lg py-2 px-3 appearance-none">
                    <option>Select</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                </div>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-500 text-white rounded-lg py-3 font-medium hover:bg-blue-600 transition-colors"
          >
            Next
          </button>
        </form>
      </div>
    </div>
  );
};

export default LaunchBoatServicesForm;
