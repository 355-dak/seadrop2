"use client";
import React, { useState, useRef } from "react";
import { signupUser } from "@/services/apicall";
import { useRouter } from "next/navigation";
import EmailPopOver from "@/component/EmailPopOver/EmailPopOver";
import { Eye, EyeOff } from "lucide-react";

interface Country {
  code: string;
  dial_code: string;
}

interface FormData {
  fullName: string;
  email: string;
  password: string;
  mobileNumber: string;
  companyName: string;
  designation: string;
  profilePicture: string;
  website: string;
}

const countries: Country[] = [
  { code: "US", dial_code: "+1" }, // Canada
];

const validateUSPhoneNumber = (phoneNumber: string): boolean => {
  // Remove any non-digit characters
  const digitsOnly = phoneNumber.replace(/\D/g, "");
  // Check if it's exactly 10 digits
  return digitsOnly.length === 10;
};

const Signup: React.FC = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [showPopover, setShowPopover] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [phoneError, setPhoneError] = useState<string>("");

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    password: "",
    mobileNumber: "",
    companyName: "",
    designation: "",
    profilePicture: "",
    website: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.name === "mobileNumber") {
      // Allow only digits
      const value = e.target.value.replace(/\D/g, "");
      if (value.length <= 10) {
        setFormData({
          ...formData,
          [e.target.name]: value,
        });
        // Clear error when input is valid
        if (value.length === 10) {
          setPhoneError("");
        } else {
          setPhoneError("Please enter a valid 10-digit phone number");
        }
      }
    } else {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value,
      });
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setFormData({
        ...formData,
        profilePicture: URL.createObjectURL(file),
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateUSPhoneNumber(formData.mobileNumber)) {
      setPhoneError("Please enter a valid 10-digit phone number");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const mobileWithCode = selectedCountry.dial_code + formData.mobileNumber;
      const formDataToSend = new FormData();
      formDataToSend.append("fullName", formData.fullName);
      formDataToSend.append("email", formData.email);
      formDataToSend.append("password", formData.password);
      formDataToSend.append("mobileNumber", mobileWithCode);
      formDataToSend.append("companyName", formData.companyName || "");
      formDataToSend.append("operationRegion", formData.designation);
      formDataToSend.append("website", formData.website || "");

      if (selectedFile) {
        formDataToSend.append("profilePicture", selectedFile);
      }
      // else {
      //   formDataToSend.append("profilePicture", "profile.png");
      // }

      const response = await signupUser(formDataToSend);

      if (response.success) {
        setShowPopover(true);
        // router.push("/dashboard");
      }
    } catch (error: any) {
      setError(error.message || "Something went wrong during signup");
      console.error("Signup error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-gray-100">
      {/* Image Section - Shows first on mobile */}
      <div
        className="w-full h-[30vh] lg:h-screen lg:w-1/2 bg-cover bg-center lg:sticky lg:top-0 lg:order-last"
        style={{ backgroundImage: "url('/images/signup.png')" }}
      />
      {showPopover && (
        <EmailPopOver
          text="Account created successfully!"
          path="/login"
          btnText="Login"
        />
      )}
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

            <h2 className="text-xl font-semibold mt-6 lg:mt-3 text-[#32556D] font-['Plus_Jakarta_Sans'] text-center lg:text-left">
              Sign Up
            </h2>

           

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-black font-semibold text-xs tracking-[0.1em] mb-1">
                  FULL NAME*
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="Enter"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-[#32556D]"
                  required
                />
              </div>

              <div>
                <label className="block text-black font-semibold text-xs tracking-[0.1em] mb-1">
                  EMAIL*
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
              <div className="relative">
                <label className="block text-black font-semibold text-xs tracking-[0.1em] mb-1 uppercase">
                  Password*
                </label>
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
                  className="absolute inset-y-0 right-3 top-5 flex items-center"
                  onClick={togglePasswordVisibility}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-gray-500" />
                  ) : (
                    <Eye className="h-4 w-4 text-gray-500" />
                  )}
                </button>
              </div>
              <div>
                <label className="block text-black font-semibold text-xs tracking-[0.1em] mb-1">
                  MOBILE NUMBER*
                </label>
                <div className="flex gap-0.5">
                  <select
                    className="w-28 px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-[#32556D] bg-gray-50"
                    value={selectedCountry.code}
                    onChange={(e) => {
                      const country = countries.find(
                        (c) => c.code === e.target.value
                      );
                      if (country) setSelectedCountry(country);
                    }}
                  >
                    {countries.map((country) => (
                      <option key={country.code} value={country.code}>
                        {country.code} {country.dial_code}
                      </option>
                    ))}
                  </select>
                  <input
                    type="tel"
                    name="mobileNumber"
                    value={formData.mobileNumber}
                    onChange={handleInputChange}
                    placeholder="Enter phone number"
                    className={`flex-1 px-4 py-2 border border-l-0 border-gray-300 rounded-r-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-[#32556D] ${
                      phoneError ? "border-red-500" : ""
                    }`}
                    required
                  />
                </div>
                {phoneError && (
                  <p className="mt-1 text-red-500 text-xs">{phoneError}</p>
                )}
              </div>

              <div>
                <label className="block text-black font-semibold text-xs tracking-[0.1em] mb-1">
                  COMPANY NAME*
                </label>
                <input
                  required
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleInputChange}
                  placeholder="Enter"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-[#32556D]"
                />
              </div>

              <div>
                <label className="block text-black font-semibold text-xs tracking-[0.1em] mb-1">
                  DESIGNATION*
                </label>
                <input
                  type="text"
                  name="designation"
                  value={formData.designation}
                  onChange={handleInputChange}
                  placeholder="Enter"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-[#32556D]"
                  required
                />
              </div>

              <div className="pt-2 flex items-center gap-3">
                <label className="block text-black font-semibold text-xs tracking-[0.1em] mb-1">
                  PROFILE PICTURE
                </label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleUploadClick}
                    className="px-4 py-2 bg-blue-100 text-black rounded-md text-sm font-medium hover:bg-blue-200 transition-colors"
                  >
                    {selectedFile ? "Change" : "Upload"}
                  </button>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/*"
                    className="hidden"
                  />
                  {selectedFile && (
                    <span className="text-sm text-gray-600 truncate max-w-xs">
                      {selectedFile.name}
                    </span>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-black font-semibold text-xs tracking-[0.1em] mb-1">
                  WEBSITE
                </label>
                <input
                  type="text"
                  name="website"
                  value={formData.website}
                  onChange={handleInputChange}
                  placeholder="Enter"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-[#32556D]"
                />
              </div>

              <div className="pt-2 text-xs text-black">
                <p>
                  Disclaimer: By signing up, I confirm that I have read and
                  agree to the{" "}
                  <a href="/terms" className="text-blue-600 hover:underline">
                    Terms and Conditions
                  </a>{" "}
                  of SeaDrop.
                </p>

                <p className="mt-2 text-black">
                  By signing up, you consent to receive a confirmation email
                  containing your email address and password for account setup
                  purposes. Please ensure the security of your email account to
                  prevent unauthorized access.
                </p>
              </div>
 {error && (
              <div className="text-red-600 text-sm text-center lg:text-left">
                {error}
              </div>
            )}
              <button
                type="submit"
                disabled={isLoading}
                className={`w-full mt-6 py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium ${
                  isLoading ? "opacity-70 cursor-not-allowed" : ""
                }`}
              >
                {isLoading ? "Signing up..." : "SIGN UP"}
              </button>
              
               <div className="flex w-full flex-col items-center gap-2 mt-4">
                <button
                  type="button"
                  onClick={() => window.open("https://wa.me/18329978640", "_blank")}
                  className="flex-1 w-full py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700  font-medium"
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

export default Signup;
