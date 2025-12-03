"use client";
import React, { useState } from "react";
import { loginUser } from "@/services/apicall";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { login$ } from "@/store/auth";

const Login = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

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
    localStorage.setItem("isGuest", "false");

    try {
      const response = await loginUser(formData);
      const { token, id, email, fullName, wallet } = response?.data || {};

      console.log("✅ Login response:", response?.data); // Debugging for Safari

      try {
        if (token) localStorage.setItem("seaDropToken", String(token));
        if (id) localStorage.setItem("seaDropId", String(id));
        if (email) localStorage.setItem("seaDropEmail", String(email));
        if (fullName) localStorage.setItem("seaDropName", String(fullName));

        // Wallet: store only if it's a string
        if (wallet && typeof wallet === "string") {
          localStorage.setItem("seaDropWallet", wallet);
        }
      } catch (storageErr) {
        console.error("❌ LocalStorage error:", storageErr);
      }

      // Store only minimal safe user info in global state
      login$.data.set({ id, email, fullName });

      // Redirect AFTER successful storage
      router.push("/dashboard");
    } catch (err: any) {
      console.error("❌ Login error:", err);
      setError(err.message || "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-gray-100">
      {/* Image Section */}
      <div
        className="w-full h-[30vh] lg:h-screen lg:w-1/2 lg:order-last bg-cover bg-center lg:sticky lg:top-0"
        style={{ backgroundImage: "url('/images/login.png')" }}
      />

      {/* Form Section */}
      <div className="w-full lg:w-1/2 flex flex-col">
        <div className="flex-1 py-6 lg:py-10 px-6 lg:px-16 overflow-y-auto">
          <div className="max-w-md mx-auto lg:mx-0">
            <div className="flex justify-center lg:justify-start">
              <h1 className="text-3xl font-bold text-blue-700 flex items-center space-x-2">
                <img
                  src="/images/logo_3.png"
                  alt="Portify Logo"
                  className="h-10 w-auto"
                />
              </h1>
            </div>

            <div className="text-center lg:text-left mt-8 lg:mt-20">
              <h2 className="text-xl font-semibold mb-4 text-[#32556D] font-['Plus_Jakarta_Sans']">
                Please login to your account
              </h2>
            </div>

            {error && <div className="mt-4 text-red-500 text-sm">{error}</div>}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-black text-xs tracking-[0.1em] mb-2 font-semibold">
                  EMAIL / MOBILE NUMBER
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-[#32556D]"
                  required
                />
              </div>

              <div>
                <label className="block text-black text-xs tracking-[0.1em] mb-2 font-semibold">
                  PASSWORD
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="Enter"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-[#32556D]"
                    required
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-3 flex items-center"
                    onClick={togglePasswordVisibility}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-gray-500" />
                    ) : (
                      <Eye className="h-4 w-4 text-gray-500" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <Link
                  href="/forgot-password"
                  className="text-[#0061E0] hover:underline text-sm font-semibold"
                >
                  Forgot your password?
                </Link>

                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={(e) =>
                      setFormData({ ...formData, rememberMe: e.target.checked })
                    }
                    className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-xs text-gray-700 font-semibold">
                    Remember Me
                  </span>
                </label>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`flex-1 py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-xs font-semibold ${
                    isLoading ? "opacity-70 cursor-not-allowed" : ""
                  }`}
                >
                  {isLoading ? "LOGGING IN..." : "LOGIN"}
                </button>
                <button
                  type="button"
                  onClick={() => router.push("/signup")}
                  className="flex-1 py-2 px-4 bg-blue-200 text-black rounded-md hover:bg-blue-300 text-xs font-semibold"
                >
                  SIGN UP
                </button>
              </div>

              {/* WhatsApp Button */}
              <div className="flex w-full flex-col items-center gap-2 mt-4">
                <button
                  type="button"
                  onClick={() =>
                    window.open("https://wa.me/18329978640", "_blank")
                  }
                  className="flex-1 w-full py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-xs font-semibold"
                >
                  Place Order via WhatsApp
                </button>
                <span className="text-xs text-gray-700 mt-2 text-center font-semibold">
                  You can order directly without login/Signup
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
