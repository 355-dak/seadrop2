"use client";
import React, { useState } from "react";
import EmailPopOver from "@/component/EmailPopOver/EmailPopOver";
import { updateUserPassword } from "@/services/apicall";

const ForgotPassword = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPopover, setShowPopover] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      
      updateUserPassword(localStorage.getItem("seaDropEmail")).then((res) => {
        console.log('res',res);
        if (res.success=='true') {

          setShowPopover(true);
        }
      }).catch((err) => {
        setError(err.message || "Login failed");
      });
    } catch (err: any) {
      setError(err.message || "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row h-screen overflow-y-auto">
      {/* Image Section - Shows first on mobile, with 30% height */}
      <div
        className="w-full h-[30vh] lg:h-auto lg:w-1/2 bg-cover bg-center order-first lg:order-last"
        style={{ backgroundImage: "url('/images/login.png')" }}
      />
      {showPopover && (
        <EmailPopOver
          text="Your password is sent to your registered email address."
          path="/login"
          btnText="Back"
        />
      )}

      {/* Form Section */}
      <div className="w-full lg:w-1/2 flex flex-col justify-start pt-6 lg:pt-10 px-6 lg:px-16 bg-gray-100 ">
        <div className="flex justify-center lg:justify-start">
          <h1 className="text-3xl font-bold text-blue-700 flex items-center space-x-2">
            <img
              src="/images/logo_3.png"
              alt="Portify Logo"
              className="h-10 w-auto"
            />
          </h1>
        </div>
        <div className="text-center lg:text-left">
          <h2 className="text-xl font-semibold mt-8 mb-4 lg:mt-20 text-[#32556D] font-['Plus_Jakarta_Sans'] text-center lg:text-left">
            Forgot Password
          </h2>
        </div>

        {error && (
          <div className="mt-4 text-red-500 text-sm text-center lg:text-left">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="max-w-md mx-auto lg:mx-0 w-full"
        >
          <div className="mt-6">
            <label className="block text-black text-sm  mb-2 font-semibold">
              Enter your email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Enter"
              className="w-full lg:w-4/5 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-[#32556D]"
              required
            />
          </div>

          <div className="mt-6 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full sm:w-1/2 lg:w-1/5 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 text-xs font-semibold"
            >
              {isLoading ? "CONTINUE..." : "CONTINUE"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
