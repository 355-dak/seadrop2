"use client";
import { ChevronDown } from "lucide-react";
import React, { useState, useRef, useEffect } from "react";
import { updateUserForm, getUserData } from "@/services/apicall";
import { formData$ } from "@/store/formData";
import { useRouter, usePathname, useParams } from "next/navigation";
import toast, { Toaster } from "react-hot-toast";

function GenratSettingTab({ locale, dict }: any) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const currentLocale = params?.locale || "en";

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    countryCode: "+1",
    mobile_number: "",
    companyName: "",
    operationRegion: "USA",
    website: "",
    notifications: true,
    timeZone: "pst",
    language: currentLocale,
  });

  const [profileImage, setProfileImage] = useState(
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYM6M62jAxkvFbwaP82969MMdYKFsF5v8Iu83lE6c5s3O1hUcQucziBNE&s"
  );
  const fileInputRef = useRef(null);

  useEffect(() => {
    const savedLang = localStorage.getItem("preferredLang") || currentLocale;

    setFormData((prev) => ({
      ...prev,
      language: savedLang,
    }));

    getUserData(localStorage.getItem("seaDropId"))
      .then((res) => {
        if (res?.data) {
          setFormData((prev) => ({
            ...prev,
            fullName: res.data.fullName || "",
            email: res.data.email || "",
            countryCode: res.data.countryCode || "+1",
            mobile_number: res.data.mobileNumber || "",
            companyName: res.data.companyName || "",
            operationRegion: res.data.operationRegion || "USA",
            website: res.data.website || "",
            notifications: res.data.notificationsEnabled != 0,
            timeZone: res.data.timeZone || "pst",
            language: savedLang,
          }));

          if (res.data.profileImage) {
            setProfileImage(res.data.profileImage);
          }
        }
      })
      .catch(console.error);
  }, [currentLocale]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "language") {
      localStorage.setItem("preferredLang", value);
      const segments = pathname.split("/");
      segments[1] = value;
      window.location.href = segments.join("/");
      return;
    }

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await updateUserForm(
        formData$?.formData?.id?.get() || 1,
        {
          ...formData,
          profileImage,
        }
      );
      console.log("Form submitted successfully:", response);
    } catch (error) {
      console.error("Error submitting form:", error);
      const reason =
        error?.response?.data?.reason ||
        error?.message?.split(".")[0]?.trim() ||
        "Unknown error";
      toast.error(`${reason}`);
    }
  };

  return (
    <div className="space-y-6 px-3 sm:px-6 md:px-16">
      <h2 className="text-white text-base text-center sm:text-lg">
        {dict.setting.companyProfile}
      </h2>

      {/* Profile Image */}
      <div className="flex flex-col items-center space-y-3">
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden bg-gray-700">
          <img
            src={profileImage}
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </div>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleImageUpload}
          accept="image/*"
          className="hidden"
        />
        <button
          type="button"
          onClick={triggerFileInput}
          className="text-xs text-blue-400 hover:underline"
        >
          {dict.setting.changeProfile}
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        dir={formData.language === "ar" ? "rtl" : "ltr"}
        className={`space-y-6 ${formData.language === "ar" ? "text-right" : "text-left"}`}
      >
        {/* Full Name */}
        <div>
          <label className="block text-white text-xs sm:text-sm mb-1">
            {dict.setting.fullName}
          </label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            required
            className="w-full bg-white border border-gray-700 rounded-lg px-3 py-2 text-black text-sm"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-white text-xs sm:text-sm mb-1">
            {dict.setting.email}
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full bg-white border border-gray-700 rounded-lg px-3 py-2 text-black text-sm"
          />
        </div>

        {/* Phone Number */}
        <div>
          <label className="block text-white text-xs sm:text-sm mb-1">
            {dict.setting.MobileNumber}
          </label>
          <input
            type="tel"
            name="mobile_number"
            value={formData.mobile_number}
            onChange={handleChange}
            required
            className="w-full bg-white border border-gray-700 rounded-lg px-3 py-2 text-black text-sm"
          />
        </div>

        {/* Company Name */}
        <div>
          <label className="block text-white text-xs sm:text-sm mb-1">
            {dict.setting.companyName}
          </label>
          <input
            type="text"
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
            required
            className="w-full bg-white border border-gray-700 rounded-lg px-3 py-2 text-black text-sm"
          />
        </div>

        {/* Operation Region */}
        <div>
          <label className="block text-white text-xs sm:text-sm mb-1">
            {dict.setting.operationRegion}
          </label>
          <input
            type="text"
            name="operationRegion"
            value={formData.operationRegion}
            onChange={handleChange}
            required
            className="w-full bg-white border border-gray-700 rounded-lg px-3 py-2 text-black text-sm"
          />
        </div>

        {/* Website */}
        <div>
          <label className="block text-white text-xs sm:text-sm mb-1">
            {dict.setting.website}
          </label>
          <input
            type="url"
            name="website"
            value={formData.website}
            onChange={handleChange}
            className="w-full bg-white border border-gray-700 rounded-lg px-3 py-2 text-black text-sm"
          />
        </div>

        {/* Language & Time Zone */}
        <div>
          <h2 className="text-white text-base sm:text-lg mb-3">
            {dict.setting.timezoneLanguage}
          </h2>

          {/* Time Zone */}
          <div className="mb-3">
            <label className="block text-white text-xs sm:text-sm mb-1">
              {dict.setting.timeZone}
            </label>
            <select
              name="timeZone"
              value={formData.timeZone}
              onChange={handleChange}
              required
              className="w-full bg-white text-black border border-gray-700 rounded-lg px-3 py-2 text-sm"
            >
              <option value="PST">{dict.setting.PST}</option>
              <option value="EST">{dict.setting.EST}</option>
              <option value="CST">{dict.setting.CST}</option>
              <option value="MST">{dict.setting.MST}</option>
            </select>
          </div>

          {/* Language */}
          <div>
            <label className="block text-white text-xs sm:text-sm mb-1">
              {dict.setting.language}
            </label>
            <select
              name="language"
              value={formData.language}
              onChange={handleChange}
              required
              className="w-full bg-white text-black border border-gray-700 rounded-lg px-3 py-2 text-sm"
            >
              <option value="en">English</option>
              <option value="ar">العربية</option>
              <option value="hi">हिन्दी</option>
              <option value="nl">Nederlands</option>
              <option value="el">Ελληνικά</option>
            </select>
          </div>
        </div>

        {/* Save */}
        <div>
          <button
            type="submit"
            className="w-full bg-[#0061E0] hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg text-sm"
          >
            {dict.setting.save}
          </button>
        </div>

        {/* Reset */}
        <div>
          <button
            type="button"
            onClick={() => {
              setFormData({
                fullName: "",
                email: "",
                countryCode: "+1",
                mobile_number: "",
                companyName: "",
                operationRegion: "",
                website: "",
                notifications: true,
                timeZone: "pst",
                language: currentLocale,
              });
              setProfileImage(
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYM6M62jAxkvFbwaP82969MMdYKFsF5v8Iu83lE6c5s3O1hUcQucziBNE&s"
              );
            }}
            className="uppercase text-gray-400 hover:text-white text-xs sm:text-sm"
          >
            {dict.setting.resetSettings}
          </button>
        </div>
      </form>
      <Toaster />
    </div>
  );
}

export default GenratSettingTab;
