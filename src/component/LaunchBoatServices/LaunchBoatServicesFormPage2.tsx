"use client";
import { formData$ } from "@/store/formData";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { Locale } from "@/lib/i18n-config";

interface Country {
  code: string;
  dial_code: string;
  // name: sting;
}

const countries: Country[] = [
  { code: "US", dial_code: "+1" }, // Canada
];

const validateUSPhoneNumber = (phone: string): boolean => {
  // Remove all non-digit characters
  const digitsOnly = phone.replace(/\D/g, "");
  // Check if the number has exactly 10 digits
  return digitsOnly.length === 10;
};

const LaunchBoatServicesFormPage2 = ({
  locale,
  dict,
}: {
  locale: Locale;
  dict: any;
}) => {
  const router = useRouter();
  const [needCorrespondence, setNeedCorrespondence] = useState("yes");
  const [showCharterDetails, setShowCharterDetails] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [phoneValidationErrors, setPhoneValidationErrors] = useState<{[key: string]: string}>({});

  // Form data state
  const [formData, setFormData] = useState({
    agencyName: "",
    agencyCountryCode: "+1",
    agencyContact: "",
    agencyEmail: "",
    representativeName: "",
    secondaryCountryCode: "+1",
    secondaryContact: "",
    agentEmail: "",
    supplierName: "",
    supplierCountryCode: "+1",
    supplierContact: "",
    supplierEmail: "",
    supplierAgentEmail: "",
    supplierSecondaryCountryCode: "+1",
    supplierSecondaryContact: "",
    supplierAddress: "",
    correspondence: needCorrespondence,
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    // Phone number validation for contact fields
    if (name.toLowerCase().includes("contact")) {
      // Allow only digits and common separators
      const sanitizedValue = value.replace(/[^\d-() ]/g, "");

      setFormData((prev) => ({
        ...prev,
        [name]: sanitizedValue,
      }));

      // Real-time phone number validation
      if (sanitizedValue && !validateUSPhoneNumber(sanitizedValue)) {
        setPhoneValidationErrors((prev) => ({
          ...prev,
          [name]: "Please enter a valid 10-digit phone number"
        }));
      } else {
        setPhoneValidationErrors((prev) => {
          const newErrors = { ...prev };
          delete newErrors[name];
          return newErrors;
        });
      }
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const jumpToNextPage = (e: React.FormEvent) => {
    e.preventDefault();

    // Check if there are any phone validation errors
    if (Object.keys(phoneValidationErrors).length > 0) {
      setValidationErrors([
        "Please enter valid 10-digit phone numbers for all contact fields",
      ]);
      return;
    }

    // Validate all phone numbers
    const phoneFields = [
      "agencyContact",
      "secondaryContact",
      showCharterDetails && "supplierContact",
      showCharterDetails && "supplierSecondaryContact",
    ].filter(Boolean);

    const invalidPhones = phoneFields.filter(
      (field) =>
        !validateUSPhoneNumber(formData[field as keyof typeof formData])
    );

    if (invalidPhones.length > 0) {
      setValidationErrors([
        "Please enter valid 10-digit phone numbers for all contact fields",
      ]);
      return;
    }

    // Clear any existing validation errors
    setValidationErrors([]);

    // Existing code for form submission
    if (formData$.formData?.DataFor.get() == "crew") {
      formData$.formData?.agentsDataForCrew?.set(JSON.stringify(formData));
    } else if (formData$.formData?.DataFor.get() == "supplies") {
      formData$.formData?.agentsDataSuppliers?.set(JSON.stringify(formData));
    } else {
      formData$.formData?.agentsDataForCrew?.set(JSON.stringify(formData));
      formData$.formData?.agentsDataSuppliers?.set(JSON.stringify(formData));
    }
    router.push("/launch-boat-service-3");
  };

  return (
    // <div
    //   className="min-h-screen bg-white p-4 md:p-8 flex items-center justify-center"
    //   style={{
    //     backgroundImage: "url('/images/bgImage.png')",
    //     backgroundSize: "cover",
    //     backgroundRepeat: "no-repeat",
    //   }}
    // >
    //   {/* <div className="w-[70%] bg-[#0A1629] rounded-3xl p-32 md:p-32"> */}
    //   <div className="bg-[#0A1629] rounded-3xl p-32 md:p-32">
    //     {/* Progress Bar */}
    //     <div className="flex text-center w-[65%] mx-auto">
    //       <div className="h-2 w-full bg-gray-700 rounded-full mb-12">
    //         <div className="h-full w-[60%] bg-blue-500 rounded-full"></div>
    //       </div>
    //     </div>

    //     {/* Validation Errors */}
    //     {validationErrors.length > 0 && (
    //       <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
    //         <h3 className="font-bold mb-2">
    //           {dict?.lbsPage2?.validationHeader}
    //         </h3>
    //         <ul className="list-disc pl-5">
    //           {validationErrors.map((error, index) => (
    //             <li key={index}>{error}</li>
    //           ))}
    //         </ul>
    //       </div>
    //     )}

    //     {/* Correspondence Section */}
    //     <div className="bg-[#0044C1] rounded-xl p-6 mb-12 text-center max-w-[40%] mx-auto border border-gray-600">
    //       <h2 className="text-white text-center text-lg font-medium mb-4">
    //         {dict?.lbsPage2?.correspondenceTitle}
    //       </h2>
    //       <div className="space-y-3">
    //         <label className="flex items-start space-x-3 cursor-pointer">
    //           <input
    //             type="radio"
    //             name="correspondence"
    //             value="yes"
    //             checked={needCorrespondence === "yes"}
    //             onChange={(e) => setNeedCorrespondence(e.target.value)}
    //             className="form-radio text-blue-500 h-4 w-4 mt-1"
    //           />
    //           <div className="flex flex-row gap-6">
    //             <p className="text-white">
    //               {dict?.lbsPage2?.correspondenceYes}
    //             </p>
    //             <p className="text-blue-200 text-sm text-left w-[80%]">
    //               {dict?.lbsPage2?.correspondenceYesDetails}
    //             </p>
    //           </div>
    //         </label>
    //         <label className="flex items-start space-x-3 cursor-pointer">
    //           <input
    //             type="radio"
    //             name="correspondence"
    //             value="no"
    //             checked={needCorrespondence === "no"}
    //             onChange={(e) => setNeedCorrespondence(e.target.value)}
    //             className="form-radio text-blue-500 h-4 w-4 mt-1"
    //           />
    //           <div className="flex flex-row gap-6">
    //             <p className="text-white">No</p>
    //             <p className="text-blue-200 text-sm text-left">
    //               {dict?.lbsPage2?.correspondenceNoDetails}
    //             </p>
    //           </div>
    //         </label>
    //       </div>
    //     </div>

    //     {/* Vessel Handling Section */}
    //     <form onSubmit={jumpToNextPage} className="space-y-8">
    //       <h2 className="text-[#96C4FF] text-xl font-small text-center">
    //         {dict?.lbsPage2?.handlingTitle}{" "}
    //       </h2>

    //       {/* Owner's Agent Details */}
    //       <div className="space-y-4">
    //         <h3 className="text-white text-sm font-medium">
    //           {dict?.lbsPage2?.ownerAgentDetails}
    //         </h3>
    //         <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
    //           <div>
    //             <label className="block text-white text-xs mb-2">
    //               {dict?.lbsPage2?.agencyName} *
    //             </label>
    //             <input
    //               type="text"
    //               name="agencyName"
    //               value={formData.agencyName}
    //               onChange={handleInputChange}
    //               className="w-full bg-white border border-gray-700 rounded-lg px-4 py-2.5 text-[#A6A6A6] text-sm focus:border-blue-500 focus:outline-none"
    //               placeholder="Enter"
    //               required
    //             />
    //           </div>
    //           <div>
    //             <label className="block text-white text-xs mb-2">
    //               {dict?.lbsPage2?.agencyEmail} *
    //             </label>
    //             <input
    //               type="email"
    //               name="agencyEmail"
    //               value={formData.agencyEmail}
    //               onChange={handleInputChange}
    //               className="w-full bg-white border border-gray-700 rounded-lg px-4 py-2.5 text-[#A6A6A6] text-sm focus:border-blue-500 focus:outline-none"
    //               placeholder="Enter"
    //               required
    //             />
    //           </div>
    //           <div>
    //             <label className="block text-white text-xs mb-2">
    //               {dict?.lbsPage2?.agencyContactNumber} *
    //             </label>
    //             <div className="flex flex-col">
    //               <div className="flex">
    //                 <select
    //                   name="agencyCountryCode"
    //                   value={formData.agencyCountryCode}
    //                   onChange={handleInputChange}
    //                   className="bg-[#EDE9E9] border border-gray-700 border-r-0 rounded-l-lg px-3 py-2.5 text-black text-sm focus:outline-none"
    //                 >
    //                   {countries.map((country) => (
    //                     <option
    //                       key={`agency-${country.code}`}
    //                       value={country.dial_code}
    //                     >
    //                       {country.code} {country.dial_code}
    //                     </option>
    //                   ))}
    //                 </select>
    //                 <input
    //                   type="tel"
    //                   name="agencyContact"
    //                   value={formData.agencyContact}
    //                   onChange={handleInputChange}
    //                   className="w-full bg-white border border-gray-700 rounded-r-lg px-4 py-2.5 text-[#A6A6A6] text-sm focus:border-blue-500 focus:outline-none"
    //                   placeholder="Enter 10-digit number"
    //                   pattern="[0-9]{10}"
    //                   maxLength={14}
    //                   required
    //                 />
    //               </div>
    //               <span
    //                 id="agencyContact-error"
    //                 className="text-red-500 text-xs mt-1"
    //               ></span>
    //             </div>
    //           </div>
    //           <div>
    //             <label className="block text-white text-xs mb-2 uppercase">
    //               {dict?.lbsPage2?.representativeName} *
    //             </label>
    //             <input
    //               type="text"
    //               name="representativeName"
    //               value={formData.representativeName}
    //               onChange={handleInputChange}
    //               className="w-full bg-white border border-gray-700 rounded-lg px-4 py-2.5 text-[#A6A6A6] text-sm focus:border-blue-500 focus:outline-none"
    //               placeholder="Enter"
    //               required
    //             />
    //           </div>
    //           <div>
    //             <label className="block text-white text-xs mb-2 uppercase">
    //               {dict?.lbsPage2?.agentEmail} *
    //               {/* <span className="text-[#6F9FDE]">(OPTIONAL)</span> */}
    //             </label>
    //             <input
    //               type="text"
    //               name="agentEmail"
    //               value={formData.agentEmail}
    //               onChange={handleInputChange}
    //               className="w-[100%] bg-white border border-gray-700 rounded-lg px-4 py-2.5 text-[#A6A6A6] text-sm focus:border-blue-500 focus:outline-none"
    //               placeholder="Enter address"
    //             />
    //           </div>

    //           <div>
    //             <label className="block text-white text-xs mb-2">
    //               {dict?.lbsPage2?.secondaryContactNumber} *
    //             </label>
    //             <div className="flex flex-col">
    //               <div className="flex">
    //                 <select
    //                   name="secondaryCountryCode"
    //                   value={formData.secondaryCountryCode}
    //                   onChange={handleInputChange}
    //                   className="bg-[#EDE9E9] border border-gray-700 border-r-0 rounded-l-lg px-3 py-2.5 text-black text-sm focus:outline-none"
    //                 >
    //                   {countries.map((country) => (
    //                     <option
    //                       key={`secondary-${country.code}`}
    //                       value={country.dial_code}
    //                     >
    //                       {country.code} {country.dial_code}
    //                     </option>
    //                   ))}
    //                 </select>
    //                 <input
    //                   type="tel"
    //                   name="secondaryContact"
    //                   value={formData.secondaryContact}
    //                   onChange={handleInputChange}
    //                   className="w-full bg-white border border-gray-700 rounded-r-lg px-4 py-2.5 text-[#A6A6A6] text-sm focus:border-blue-500 focus:outline-none"
    //                   placeholder="Enter phone number"
    //                   required
    //                 />
    //               </div>
    //               <span
    //                 id="secondaryContact-error"
    //                 className="text-red-500 text-xs mt-1"
    //               ></span>
    //             </div>
    //           </div>
    //         </div>
    //       </div>

    //       {/* Charter's Agent Toggle */}
    //       <div className="flex items-center space-x-2">
    //         <label className="inline-flex items-center cursor-pointer">
    //           <input
    //             type="checkbox"
    //             className="sr-only peer"
    //             checked={showCharterDetails}
    //             onChange={(e) => setShowCharterDetails(e.target.checked)}
    //           />
    //           <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600 dark:peer-checked:bg-blue-600"></div>
    //         </label>
    //         <span className="text-white text-sm">
    //           {dict?.lbsPage2?.charterToggle}
    //         </span>
    //       </div>

    //       {/* Charter's Agent Details */}
    //       {showCharterDetails && (
    //         <div className="space-y-4">
    //           <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
    //             <div>
    //               <label className="block text-white text-xs mb-2 uppercase">
    //                 {dict?.lbsPage2?.agencyName} *
    //               </label>
    //               <input
    //                 type="text"
    //                 name="supplierName"
    //                 value={formData.supplierName}
    //                 onChange={handleInputChange}
    //                 className="w-full bg-white border border-gray-700 rounded-lg px-4 py-2.5 text-[#A6A6A6] text-sm focus:border-blue-500 focus:outline-none"
    //                 placeholder="Enter"
    //                 required={showCharterDetails}
    //               />
    //             </div>

    //             <div>
    //               <label className="block text-white text-xs mb-2 uppercase">
    //                 {dict?.lbsPage2?.agencyEmail} *
    //               </label>
    //               <input
    //                 type="email"
    //                 name="supplierEmail"
    //                 value={formData.supplierEmail}
    //                 onChange={handleInputChange}
    //                 className="w-full bg-white border border-gray-700 rounded-lg px-4 py-2.5 text-[#A6A6A6] text-sm focus:border-blue-500 focus:outline-none"
    //                 placeholder="Enter"
    //                 required={showCharterDetails}
    //               />
    //             </div>

    //             <div>
    //               <label className="block text-white text-xs mb-2">
    //                 {dict?.lbsPage2?.charterContactNumber} *
    //               </label>
    //               <div className="flex flex-col">
    //                 <div className="flex">
    //                   <select
    //                     name="supplierCountryCode"
    //                     value={formData.supplierCountryCode}
    //                     onChange={handleInputChange}
    //                     className="bg-[#EDE9E9] border border-gray-700 border-r-0 rounded-l-lg px-3 py-2.5 text-black text-sm focus:outline-none"
    //                   >
    //                     {countries.map((country) => (
    //                       <option
    //                         key={`supplier-${country.code}`}
    //                         value={country.dial_code}
    //                       >
    //                         {country.code} {country.dial_code}
    //                       </option>
    //                     ))}
    //                   </select>
    //                   <input
    //                     type="tel"
    //                     name="supplierContact"
    //                     value={formData.supplierContact}
    //                     onChange={handleInputChange}
    //                     className="w-full bg-white border border-gray-700 rounded-r-lg px-4 py-2.5 text-[#A6A6A6] text-sm focus:border-blue-500 focus:outline-none"
    //                     placeholder="Enter phone number"
    //                     required={showCharterDetails}
    //                   />
    //                 </div>
    //                 <span
    //                   id="supplierContact-error"
    //                   className="text-red-500 text-xs mt-1"
    //                 ></span>
    //               </div>
    //             </div>
    //             <div>
    //               <label className="block text-white text-xs mb-2 uppercase">
    //                 {dict?.lbsPage2?.representativeName} *
    //               </label>
    //               <input
    //                 type="text"
    //                 name="supplierAddress"
    //                 value={formData.supplierAddress}
    //                 onChange={handleInputChange}
    //                 className="w-[100%] bg-white border border-gray-700 rounded-lg px-4 py-2.5 text-[#A6A6A6] text-sm focus:border-blue-500 focus:outline-none"
    //                 placeholder="Enter address"
    //               />
    //             </div>

    //             <div>
    //               <label className="block text-white text-xs mb-2 uppercase">
    //                 {dict?.lbsPage2?.agentEmail} *
    //                 {/* <span className="text-[#6F9FDE]">(OPTIONAL)</span> */}
    //               </label>
    //               <input
    //                 type="text"
    //                 name="supplierAgentEmail"
    //                 value={formData.supplierAgentEmail}
    //                 onChange={handleInputChange}
    //                 className="w-[100%] bg-white border border-gray-700 rounded-lg px-4 py-2.5 text-[#A6A6A6] text-sm focus:border-blue-500 focus:outline-none"
    //                 placeholder="Enter address"
    //               />
    //             </div>

    //             <div>
    //               <label className="block text-white text-xs mb-2">
    //                 {dict?.lbsPage2?.charterSecondaryContact} *
    //               </label>
    //               <div className="flex flex-col">
    //                 <div className="flex">
    //                   <select
    //                     name="supplierSecondaryCountryCode"
    //                     value={formData.supplierSecondaryCountryCode}
    //                     onChange={handleInputChange}
    //                     className="bg-[#EDE9E9] border border-gray-700 border-r-0 rounded-l-lg px-3 py-2.5 text-black text-sm focus:outline-none"
    //                   >
    //                     {countries.map((country) => (
    //                       <option
    //                         key={`supplier-secondary-${country.code}`}
    //                         value={country.dial_code}
    //                       >
    //                         {country.code} {country.dial_code}
    //                       </option>
    //                     ))}
    //                   </select>
    //                   <input
    //                     type="tel"
    //                     name="supplierSecondaryContact"
    //                     value={formData.supplierSecondaryContact}
    //                     onChange={handleInputChange}
    //                     className="w-full bg-white border border-gray-700 rounded-r-lg px-4 py-2.5 text-[#A6A6A6] text-sm focus:border-blue-500 focus:outline-none"
    //                     placeholder="Enter phone number"
    //                     required={showCharterDetails}
    //                   />
    //                 </div>
    //                 <span
    //                   id="supplierSecondaryContact-error"
    //                   className="text-red-500 text-xs mt-1"
    //                 ></span>
    //               </div>
    //             </div>
    //           </div>
    //         </div>
    //       )}

    //       {/* Next Button */}
    //       <div className="text-center">
    //         <button
    //           type="submit"
    //           className="w-[50%] bg-blue-500 text-white rounded-lg py-3 mt-8 hover:bg-blue-600 transition-colors font-medium"
    //         >
    //           {dict?.lbsPage2?.nextButton}
    //         </button>
    //       </div>
    //     </form>
    //   </div>
    // </div>

    <div
  className="min-h-screen bg-white p-4 sm:p-6 md:p-8 flex items-center justify-center"
  style={{
    backgroundImage: "url('/images/bgImage.png')",
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
  }}
>
  <div className="bg-[#0A1629] rounded-3xl w-full max-w-6xl p-6 sm:p-10 md:p-16 lg:p-24">
    {/* Progress Bar */}
    <div className="flex text-center w-full sm:w-4/5 md:w-3/5 mx-auto mb-8">
      <div className="h-2 w-full bg-gray-700 rounded-full">
        <div className="h-full w-[60%] bg-blue-500 rounded-full"></div>
      </div>
    </div>

    {/* Validation Errors */}
    {validationErrors.length > 0 && (
      <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
        <h3 className="font-bold mb-2">{dict?.lbsPage2?.validationHeader}</h3>
        <ul className="list-disc pl-5">
          {validationErrors.map((error, index) => (
            <li key={index}>{error}</li>
          ))}
        </ul>
      </div>
    )}

    {/* Correspondence Section */}
    <div className="bg-[#0044C1] rounded-xl p-6 mb-12 text-center w-full sm:max-w-md mx-auto border border-gray-600">
      <h2 className="text-white text-lg font-medium mb-4">
        {dict?.lbsPage2?.correspondenceTitle}
      </h2>
      <div className="space-y-4 text-left">
        <label className="flex flex-col sm:flex-row sm:items-start gap-3 cursor-pointer">
          <input
            type="radio"
            name="correspondence"
            value="yes"
            checked={needCorrespondence === "yes"}
            onChange={(e) => setNeedCorrespondence(e.target.value)}
            className="form-radio text-blue-500 h-4 w-4 mt-1"
          />
          <div>
            <p className="text-white">{dict?.lbsPage2?.correspondenceYes}</p>
            <p className="text-blue-200 text-sm">{dict?.lbsPage2?.correspondenceYesDetails}</p>
          </div>
        </label>
        <label className="flex flex-col sm:flex-row sm:items-start gap-3 cursor-pointer">
          <input
            type="radio"
            name="correspondence"
            value="no"
            checked={needCorrespondence === "no"}
            onChange={(e) => setNeedCorrespondence(e.target.value)}
            className="form-radio text-blue-500 h-4 w-4 mt-1"
          />
          <div>
            <p className="text-white">No</p>
            <p className="text-blue-200 text-sm">{dict?.lbsPage2?.correspondenceNoDetails}</p>
          </div>
        </label>
      </div>
    </div>

    {/* Vessel Handling Section */}
    <form onSubmit={jumpToNextPage} className="space-y-8">
      <h2 className="text-[#96C4FF] text-xl text-center">
        {dict?.lbsPage2?.handlingTitle}
      </h2>

      {/* Owner's Agent Details */}
      <div className="space-y-4">
        <h3 className="text-white text-sm font-medium">{dict?.lbsPage2?.ownerAgentDetails}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
          {/* Agency Name */}
          <div>
            <label className="block text-white text-xs mb-2">{dict?.lbsPage2?.agencyName} *</label>
            <input
              type="text"
              name="agencyName"
              value={formData.agencyName}
              onChange={handleInputChange}
              className="w-full bg-white border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-[#A6A6A6] focus:border-blue-500 focus:outline-none"
              placeholder="Enter"
              required
            />
          </div>
          {/* Agency Email */}
          <div>
            <label className="block text-white text-xs mb-2">{dict?.lbsPage2?.agencyEmail} *</label>
            <input
              type="email"
              name="agencyEmail"
              value={formData.agencyEmail}
              onChange={handleInputChange}
              className="w-full bg-white border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-[#A6A6A6] focus:border-blue-500 focus:outline-none"
              placeholder="Enter"
              required
            />
          </div>
          {/* Agency Contact */}
          <div>
            <label className="block text-white text-xs mb-2">{dict?.lbsPage2?.agencyContactNumber} *</label>
            <div className="flex flex-col">
              <div className="flex">
                <select
                  name="agencyCountryCode"
                  value={formData.agencyCountryCode}
                  onChange={handleInputChange}
                  className="bg-[#EDE9E9] border border-gray-700 border-r-0 rounded-l-lg px-3 py-2.5 text-sm text-black"
                >
                  {countries.map((country) => (
                    <option key={`agency-${country.code}`} value={country.dial_code}>
                      {country.code} {country.dial_code}
                    </option>
                  ))}
                </select>
                <input
                  type="tel"
                  name="agencyContact"
                  value={formData.agencyContact}
                  onChange={handleInputChange}
                  className="w-full bg-white border border-gray-700 rounded-r-lg px-4 py-2.5 text-sm text-[#A6A6A6] focus:border-blue-500 focus:outline-none"
                  placeholder="Enter number"
                  required
                />
              </div>
              {phoneValidationErrors.agencyContact && (
                <span className="text-red-500 text-xs mt-1">
                  {phoneValidationErrors.agencyContact}
                </span>
              )}
            </div>
          </div>
          {/* Representative */}
          <div>
            <label className="block text-white text-xs mb-2">{dict?.lbsPage2?.representativeName} *</label>
            <input
              type="text"
              name="representativeName"
              value={formData.representativeName}
              onChange={handleInputChange}
              className="w-full bg-white border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-[#A6A6A6] focus:border-blue-500 focus:outline-none"
              placeholder="Enter"
              required
            />
          </div>
          {/* Agent Email */}
          <div>
            <label className="block text-white text-xs mb-2">{dict?.lbsPage2?.agentEmail} *</label>
            <input
              type="text"
              name="agentEmail"
              value={formData.agentEmail}
              onChange={handleInputChange}
              className="w-full bg-white border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-[#A6A6A6] focus:border-blue-500 focus:outline-none"
              placeholder="Enter address"
            />
          </div>
          {/* Secondary Contact */}
          <div>
            <label className="block text-white text-xs mb-2">{dict?.lbsPage2?.secondaryContactNumber} *</label>
            <div className="flex flex-col">
              <div className="flex">
                <select
                  name="secondaryCountryCode"
                  value={formData.secondaryCountryCode}
                  onChange={handleInputChange}
                  className="bg-[#EDE9E9] border border-gray-700 border-r-0 rounded-l-lg px-3 py-2.5 text-sm text-black"
                >
                  {countries.map((country) => (
                    <option key={`secondary-${country.code}`} value={country.dial_code}>
                      {country.code} {country.dial_code}
                    </option>
                  ))}
                </select>
                <input
                  type="tel"
                  name="secondaryContact"
                  value={formData.secondaryContact}
                  onChange={handleInputChange}
                  className="w-full bg-white border border-gray-700 rounded-r-lg px-4 py-2.5 text-sm text-[#A6A6A6] focus:border-blue-500 focus:outline-none"
                  placeholder="Enter phone number"
                  required
                />
              </div>
              {phoneValidationErrors.secondaryContact && (
                <span className="text-red-500 text-xs mt-1">
                  {phoneValidationErrors.secondaryContact}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Charter's Agent Toggle */}
      <div className="flex items-center gap-2">
        <label className="inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            className="sr-only peer"
            checked={showCharterDetails}
            onChange={(e) => setShowCharterDetails(e.target.checked)}
          />
          <div className="relative w-11 h-6 bg-gray-200 rounded-full peer-checked:bg-blue-600 transition"></div>
        </label>
        <span className="text-white text-sm">{dict?.lbsPage2?.charterToggle}</span>
      </div>

      {/* Charter's Agent Details */}
      {showCharterDetails && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
          <div>
            <label className="block text-white text-xs mb-2">{dict?.lbsPage2?.agencyName} *</label>
            <input
              type="text"
              name="supplierName"
              value={formData.supplierName}
              onChange={handleInputChange}
              className="w-full bg-white border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-[#A6A6A6] focus:border-blue-500 focus:outline-none"
              placeholder="Enter"
              required={showCharterDetails}
            />
          </div>
          <div>
            <label className="block text-white text-xs mb-2">{dict?.lbsPage2?.agencyEmail} *</label>
            <input
              type="email"
              name="supplierEmail"
              value={formData.supplierEmail}
              onChange={handleInputChange}
              className="w-full bg-white border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-[#A6A6A6] focus:border-blue-500 focus:outline-none"
              placeholder="Enter"
              required={showCharterDetails}
            />
          </div>
          <div>
            <label className="block text-white text-xs mb-2">{dict?.lbsPage2?.charterContactNumber} *</label>
            <div className="flex flex-col">
              <div className="flex">
                <select
                  name="supplierCountryCode"
                  value={formData.supplierCountryCode}
                  onChange={handleInputChange}
                  className="bg-[#EDE9E9] border border-gray-700 border-r-0 rounded-l-lg px-3 py-2.5 text-sm text-black"
                >
                  {countries.map((country) => (
                    <option key={`supplier-${country.code}`} value={country.dial_code}>
                      {country.code} {country.dial_code}
                    </option>
                  ))}
                </select>
                <input
                  type="tel"
                  name="supplierContact"
                  value={formData.supplierContact}
                  onChange={handleInputChange}
                  className="w-full bg-white border border-gray-700 rounded-r-lg px-4 py-2.5 text-sm text-[#A6A6A6] focus:border-blue-500 focus:outline-none"
                  placeholder="Enter phone number"
                  required={showCharterDetails}
                />
              </div>
              {phoneValidationErrors.supplierContact && (
                <span className="text-red-500 text-xs mt-1">
                  {phoneValidationErrors.supplierContact}
                </span>
              )}
            </div>
          </div>
          <div>
            <label className="block text-white text-xs mb-2">{dict?.lbsPage2?.representativeName} *</label>
            <input
              type="text"
              name="supplierAddress"
              value={formData.supplierAddress}
              onChange={handleInputChange}
              className="w-full bg-white border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-[#A6A6A6] focus:border-blue-500 focus:outline-none"
              placeholder="Enter address"
            />
          </div>
          <div>
            <label className="block text-white text-xs mb-2">{dict?.lbsPage2?.agentEmail} *</label>
            <input
              type="text"
              name="supplierAgentEmail"
              value={formData.supplierAgentEmail}
              onChange={handleInputChange}
              className="w-full bg-white border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-[#A6A6A6] focus:border-blue-500 focus:outline-none"
              placeholder="Enter address"
            />
          </div>
          <div>
            <label className="block text-white text-xs mb-2">{dict?.lbsPage2?.charterSecondaryContact} *</label>
            <div className="flex flex-col">
              <div className="flex">
                <select
                  name="supplierSecondaryCountryCode"
                  value={formData.supplierSecondaryCountryCode}
                  onChange={handleInputChange}
                  className="bg-[#EDE9E9] border border-gray-700 border-r-0 rounded-l-lg px-3 py-2.5 text-sm text-black"
                >
                  {countries.map((country) => (
                    <option key={`supplier-secondary-${country.code}`} value={country.dial_code}>
                      {country.code} {country.dial_code}
                    </option>
                  ))}
                </select>
                <input
                  type="tel"
                  name="supplierSecondaryContact"
                  value={formData.supplierSecondaryContact}
                  onChange={handleInputChange}
                  className="w-full bg-white border border-gray-700 rounded-r-lg px-4 py-2.5 text-sm text-[#A6A6A6] focus:border-blue-500 focus:outline-none"
                  placeholder="Enter phone number"
                  required={showCharterDetails}
                />
              </div>
              {phoneValidationErrors.supplierSecondaryContact && (
                <span className="text-red-500 text-xs mt-1">
                  {phoneValidationErrors.supplierSecondaryContact}
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Next Button */}
      <div className="text-center">
        <button
          type="submit"
          className="w-full sm:w-3/4 md:w-1/2 bg-blue-500 text-white rounded-lg py-3 mt-8 hover:bg-blue-600 transition-colors font-medium"
        >
          {dict?.lbsPage2?.nextButton}
        </button>
      </div>
    </form>
  </div>
</div>

  );
};

export default LaunchBoatServicesFormPage2;
