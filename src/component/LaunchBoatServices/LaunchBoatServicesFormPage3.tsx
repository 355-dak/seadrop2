"use client";
import { ChevronDown } from "lucide-react";
import React, { useState, useEffect } from "react";
import EmailPopOver from "@/component/EmailPopOver/EmailPopOver";
import { formData$ } from "@/store/formData";
import { submitBoatForm } from "@/services/apicall";
import Select from "react-select";
interface Country {
  code: string;
  dial_code: string;
}

const countries: Country[] = [
  { code: "US", dial_code: "+1" }, // Canada
];
interface Supplier {
  name: string;
  pallets: number;
  email: string;
  countryCode: string;
  contact: string;
  address: string;
  secondaryContact: string;
  secondaryCountryCode: string;
  services: {
    provision: boolean;
    bond: boolean;
    TechStore: boolean;
    spares: boolean;
  };
}

const validateUSPhoneNumber = (phone: string): boolean => {
  // Remove all non-digit characters
  const digitsOnly = phone.replace(/\D/g, "");
  // Check if the number has exactly 10 digits
  return digitsOnly.length === 10;
};

const LaunchBoatServicesFormPage2 = ({ locale, dict }: any) => {
  const [showPopover, setShowPopover] = useState(false);
  const [totalSuppliers, setTotalSuppliers] = useState(1);
  const [totalPallets, setTotalPallets] = useState<string>("0"); // changed to string
  const [validationError, setValidationError] = useState("");
  const [isFormValid, setIsFormValid] = useState(false);
  const [suppliers, setSuppliers] = useState<Supplier[]>([
    {
      name: "",
      pallets: 0,
      email: "",
      countryCode: "+1",
      contact: "",
      address: "",
      secondaryContact: "",
      secondaryCountryCode: "+1",
      services: {
        provision: true,
        bond: false,
        TechStore: false,
        spares: false,
      },
    },
  ]);

  useEffect(() => {
    const sumPallets = suppliers.reduce(
      (sum, supplier) => sum + (typeof supplier.pallets === "string" ? parseInt(supplier.pallets || "0") : supplier.pallets),
      0
    );
    const atLeastOneServiceSelected = suppliers.every((supplier) =>
      Object.values(supplier.services).some((service) => service)
    );

    // Only show global error for pallets or services
    if (Number(sumPallets) !== Number(totalPallets)) {
      setValidationError(dict?.lbsPage3?.validationPalletsMismatch);
      setIsFormValid(false);
    } else if (!atLeastOneServiceSelected) {
      setValidationError(dict?.lbsPage3?.validationServiceMissing);
      setIsFormValid(false);
    } else {
      setValidationError("");
      setIsFormValid(true);
    }
  }, [suppliers, totalPallets]);

  const submitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    formData$?.formData?.suppliersDataList?.set({
      totalSuppliers,
      totalPallets: Number(totalPallets),
      suppliers: suppliers.map(s => ({
        ...s,
        pallets: typeof s.pallets === "string" ? Number(s.pallets) : s.pallets,
      })),
    });

    await submitBoatForm(formData$?.formData?.get())
      .then((res) => {
        setShowPopover(true);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const handleTotalSuppliersChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const newTotal = parseInt(e.target.value);
    setTotalSuppliers(newTotal);

    if (newTotal > suppliers.length) {
      const newSuppliers = [...suppliers];
      while (newSuppliers.length < newTotal) {
        newSuppliers.push({
          name: "",
          pallets: 1,
          email: "",
          countryCode: "+1",
          contact: "",
          address: "",
          secondaryContact: "",
          secondaryCountryCode: "+1",
          services: {
            provision: true,
            bond: false,
            TechStore: false,
            spares: false,
          },
        });
      }
      setSuppliers(newSuppliers);
    } else {
      setSuppliers(suppliers.slice(0, newTotal));
    }
  };

  const handleTotalPalletsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Allow empty string, or only digits
    if (/^\d*$/.test(value)) {
      setTotalPallets(value);
    }
  };

  const handleSupplierChange = (
    index: number,
    field: keyof Supplier,
    value: any
  ) => {
    const updatedSuppliers = [...suppliers];
    if (field === "pallets") {
      // Allow empty string or only digits
      if (typeof value === "string" && /^\d*$/.test(value)) {
        updatedSuppliers[index] = {
          ...updatedSuppliers[index],
          [field]: value,
        };
      } else if (typeof value === "number") {
        updatedSuppliers[index] = {
          ...updatedSuppliers[index],
          [field]: value,
        };
      }
    } else {
      updatedSuppliers[index] = {
        ...updatedSuppliers[index],
        [field]: value,
      };
    }
    setSuppliers(updatedSuppliers);
  };

  const handleServiceChange = (
    index: number,
    service: keyof Supplier["services"],
    checked: boolean
  ) => {
    const updatedSuppliers = [...suppliers];
    updatedSuppliers[index] = {
      ...updatedSuppliers[index],
      services: {
        ...updatedSuppliers[index].services,
        [service]: checked,
      },
    };
    setSuppliers(updatedSuppliers);
  };

  const renderSupplierForms = () => {
    return suppliers.map((supplier, index) => (
      <div key={`supplier-${index}`} className="space-y-4 mb-8">
        <h2 className="text-[#96C4FF] text-xl font-small text-center">
          {dict?.lbsPage3?.supplier} {index + 1}
        </h2>

        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
            {/* Supplier Name */}
            <div>
              <label className="block text-white text-xs uppercase mb-2">
                {dict?.lbsPage3?.supplierName}
              </label>
              <input
                type="text"
                className="w-full bg-white border border-gray-700 rounded-lg px-4 py-2.5 text-[#A6A6A6] text-sm focus:border-blue-500 focus:outline-none"
                placeholder="Enter supplier name"
                value={supplier.name}
                onChange={(e) =>
                  handleSupplierChange(index, "name", e.target.value)
                }
                required
              />
            </div>

            {/* Number of Pallets */}
            <div>
              <label className="block text-white text-xs uppercase mb-2">
                {dict?.lbsPage3?.numberOfPallets}
              </label>
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                className="w-full bg-white border border-gray-700 rounded-lg px-4 py-2.5 text-[#A6A6A6] text-sm focus:border-blue-500 focus:outline-none"
                value={supplier.pallets === 0 ? "" : supplier.pallets}
                onChange={(e) =>
                  handleSupplierChange(index, "pallets", e.target.value)
                }
                placeholder="Enter number of pallets"
                required
              />
            </div>

            {/* Supplier Email */}
            <div>
              <label className="block text-white text-xs uppercase mb-2">
                {dict?.lbsPage3?.supplierEmail}
              </label>
              <input
                type="email"
                className="w-full bg-white border border-gray-700 rounded-lg px-4 py-2.5 text-[#A6A6A6] text-sm focus:border-blue-500 focus:outline-none"
                placeholder="Enter supplier email"
                value={supplier.email}
                onChange={(e) =>
                  handleSupplierChange(index, "email", e.target.value)
                }
                required
              />
            </div>

            {/* Supplier Contact Number */}
            <div>
              <label className="block text-white uppercase text-xs mb-2">
                {dict?.lbsPage3?.supplierContactNumber}
              </label>
              <div className="flex flex-col">
                <div className="flex">
                  <select
                    className="bg-[#EDE9E9] border border-gray-700 border-r-0 rounded-l-lg px-3 py-2.5 text-black text-sm focus:outline-none"
                    value={supplier.countryCode}
                    onChange={(e) =>
                      handleSupplierChange(index, "countryCode", e.target.value)
                    }
                    required
                  >
                    {countries.map((country) => (
                      <option key={country.code} value={country.dial_code}>
                        {country.code} {country.dial_code}
                      </option>
                    ))}
                  </select>
                  <input
                    type="tel"
                    className="w-full bg-white border border-gray-700 rounded-r-lg px-4 py-2.5 text-[#A6A6A6] text-sm focus:border-blue-500 focus:outline-none"
                    placeholder="Enter 10-digit number"
                    value={supplier.contact}
                    onChange={(e) => {
                      const sanitizedValue = e.target.value.replace(
                        /[^\d-() ]/g,
                        ""
                      );
                      handleSupplierChange(index, "contact", sanitizedValue);
                    }}
                    pattern="[0-9]{10}"
                    maxLength={14}
                    required
                  />
                </div>
                {/* Show error only if user started typing and it's invalid */}
                {supplier.contact && !validateUSPhoneNumber(supplier.contact) && (
                  <span className="text-red-500 text-xs mt-1">
                    Please enter valid 10-digit phone numbers for all contact fields
                  </span>
                )}
              </div>
            </div>

            {/* Agency Address */}
            {/* <div className="md:col-span-1">
              <label className="block text-white text-xs mb-2 uppercase">
                {dict?.lbsPage3?.agencyAddress}
              </label>
              <input
                type="text"
                className="w-full bg-white border border-gray-700 rounded-lg px-4 py-2.5 text-[#A6A6A6] text-sm focus:border-blue-500 focus:outline-none"
                placeholder="Enter address"
                value={supplier.address}
                onChange={(e) =>
                  handleSupplierChange(index, "address", e.target.value)
                }
              />
            </div> */}

            {/* Secondary Contact Number */}
            <div>
              <label className="block text-white text-xs mb-2 uppercase">
                {dict?.lbsPage3?.secondaryContactNumber}
              </label>
              <div className="flex flex-col">
                <div className="flex">
                  <select
                    className="bg-[#EDE9E9] border border-gray-700 border-r-0 rounded-l-lg px-3 py-2.5 text-black text-sm focus:outline-none"
                    value={supplier.secondaryCountryCode}
                    onChange={(e) =>
                      handleSupplierChange(
                        index,
                        "secondaryCountryCode",
                        e.target.value
                      )
                    }
                  >
                    {countries.map((country) => (
                      <option
                        key={`secondary-${country.code}`}
                        value={country.dial_code}
                      >
                        {country.code} {country.dial_code}
                      </option>
                    ))}
                  </select>
                  <input
                    type="tel"
                    className="w-full bg-white border border-gray-700 rounded-r-lg px-4 py-2.5 text-[#A6A6A6] text-sm focus:border-blue-500 focus:outline-none"
                    placeholder="Enter 10-digit number"
                    value={supplier.secondaryContact}
                    onChange={(e) => {
                      const sanitizedValue = e.target.value.replace(
                        /[^\d-() ]/g,
                        ""
                      );
                      handleSupplierChange(
                        index,
                        "secondaryContact",
                        sanitizedValue
                      );
                    }}
                    pattern="[0-9]{10}"
                    maxLength={14}
                  />
                </div>
                {/* Show error only if user started typing and it's invalid */}
                {supplier.secondaryContact && !validateUSPhoneNumber(supplier.secondaryContact) && (
                  <span className="text-red-500 text-xs mt-1">
                    Please enter valid 10-digit phone numbers for all contact fields
                  </span>
                )}
              </div>
            </div>

            {/* Services Required */}
            <div className="md:col-span-2">
              <label className="block text-white text-xs uppercase mb-2">
                {dict?.lbsPage3?.servicesRequired}
              </label>
              <div className="flex flex-wrap gap-4 text-white">
                {Object.entries(supplier.services).map(([service, checked]) => (
                  <div key={service} className="flex items-center">
                    <input
                      type="checkbox"
                      id={`${index}-${service}`}
                      checked={checked}
                      onChange={(e) =>
                        handleServiceChange(
                          index,
                          service as keyof Supplier["services"],
                          e.target.checked
                        )
                      }
                      className="mr-2"
                      required={Object.values(supplier.services).every(
                        (v) => !v
                      )}
                    />
                    <label
                      htmlFor={`${index}-${service}`}
                      className="text-xs uppercase"
                    >
                      {service}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    ));
  };

  // Prepare options for total suppliers
  const totalSupplierOptions = Array.from({ length: 20 }, (_, i) => ({
    value: i + 1,
    label: (i + 1).toString(),
  }));

  return (
    // <div
    //   className="min-h-screen bg-white p-4 md:p-8 flex items-center justify-center"
    //   style={{
    //     backgroundImage: "url('/images/bgImage.png')",
    //     backgroundSize: "cover",
    //     backgroundRepeat: "no-repeat",
    //   }}
    // >
    //   {showPopover && (
    //     <EmailPopOver
    //       text={dict?.lbsPage3?.popoverMessage}
    //       path="/dashboard"
    //       // path={`${locale}/dashboard`}
    //       btnText={dict?.lbsPage3?.popoverButton}
    //     />
    //   )}
    //   {/* <div className="w-[70%] bg-[#0A1629] rounded-3xl p-32 md:p-32"> */}
    //   <div className=" bg-[#0A1629] rounded-3xl p-32 md:p-32">
    //     {/* Progress Bar */}
    //     <div className="flex text-center w-[65%] mx-auto">
    //       <div className="h-2 w-full bg-gray-700 rounded-full mb-12">
    //         <div className="h-full w-[90%] bg-blue-500 rounded-full"></div>
    //       </div>
    //     </div>

    //     <form onSubmit={submitForm} className="space-y-8">
    //       <div className="p-6 mb-12 text-left w-[70%] mx-auto">
    //         <div>
    //           <label className="block text-white text-xs uppercase mb-2">
    //             {dict?.lbsPage3?.totalSuppliers}
    //           </label>
    //           <div className="relative mb-4">
    //             <Select
    //               classNamePrefix="react-select"
    //               className="w-full"
    //               value={totalSupplierOptions.find((opt) => opt.value === totalSuppliers)}
    //               onChange={(selected) => {
    //                 if (selected) handleTotalSuppliersChange({ target: { value: selected.value } } as any);
    //               }}
    //               options={totalSupplierOptions}
    //               placeholder={dict?.lbsPage3?.totalSuppliers}
    //               isSearchable
    //               required
    //             />
    //           </div>
    //         </div>
    //         <div>
    //           <label className="block text-white text-xs uppercase mb-2">
    //             {dict?.lbsPage3?.totalPallets}
    //           </label>
    //           <input
    //             type="number"
    //             min="1"
    //             className="w-full bg-white border border-gray-700 rounded-lg px-4 py-2.5 text-[#A6A6A6] text-sm focus:border-blue-500 focus:outline-none"
    //             value={totalPallets}
    //             onChange={handleTotalPalletsChange}
    //             required
    //           />
    //         </div>

    //         {/* Validation Error */}
    //         {validationError && (
    //           <div className="text-red-500 text-sm mt-2">{validationError}</div>
    //         )}
    //       </div>

    //       {/* Supplier Forms */}
    //       {renderSupplierForms()}

    //       {/* Submit Button */}
    //       <div className="text-center">
    //         <button
    //           type="submit"
    //           disabled={!isFormValid}
    //           className={`w-[50%] rounded-lg py-3 mt-8 font-medium ${
    //             isFormValid
    //               ? "bg-blue-500 text-white hover:bg-blue-600"
    //               : "bg-gray-500 text-gray-300 cursor-not-allowed"
    //           } transition-colors`}
    //         >
    //           {dict?.lbsPage3?.submitButton}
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
  {showPopover && (
    <EmailPopOver
      text={dict?.lbsPage3?.popoverMessage}
      path="/dashboard"
      // path={`${locale}/dashboard`}
      btnText={dict?.lbsPage3?.popoverButton}
    />
  )}

  <div className="bg-[#0A1629] rounded-3xl w-full max-w-6xl p-6 sm:p-10 md:p-16 lg:p-24">
    {/* Progress Bar */}
    <div className="flex text-center w-full sm:w-4/5 md:w-3/5 mx-auto mb-8">
      <div className="h-2 w-full bg-gray-700 rounded-full">
        <div className="h-full w-[90%] bg-blue-500 rounded-full"></div>
      </div>
    </div>

    <form onSubmit={submitForm} className="space-y-8">
      {/* Total Suppliers & Pallets Section */}
      <div className="p-4 sm:p-6 mb-12 text-left w-full sm:w-3/4 md:w-2/3 mx-auto">
        <div>
          <label className="block text-white text-xs uppercase mb-2">
            {dict?.lbsPage3?.totalSuppliers}
          </label>
          <div className="relative mb-4">
            <Select
              classNamePrefix="react-select"
              className="w-full"
              value={totalSupplierOptions.find((opt) => opt.value === totalSuppliers)}
              onChange={(selected) => {
                if (selected) handleTotalSuppliersChange({ target: { value: selected.value } } as any);
              }}
              options={totalSupplierOptions}
              placeholder={dict?.lbsPage3?.totalSuppliers}
              isSearchable
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-white text-xs uppercase mb-2">
            {dict?.lbsPage3?.totalPallets}
          </label>
          <input
            type="number"
            min="0"
            className="w-full bg-white border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-[#A6A6A6] focus:border-blue-500 focus:outline-none"
            value={totalPallets}
            onChange={handleTotalPalletsChange}
            required
          />
        </div>

        {/* Validation Error */}
        {validationError && (
          <div className="text-red-500 text-sm mt-2">{validationError}</div>
        )}
      </div>

      {/* Supplier Forms */}
      {renderSupplierForms()}

      {/* Submit Button */}
      <div className="text-center">
        <button
          type="submit"
          disabled={!isFormValid}
          className={`w-full sm:w-3/4 md:w-1/2 rounded-lg py-3 mt-8 font-medium ${
            isFormValid
              ? "bg-blue-500 text-white hover:bg-blue-600"
              : "bg-gray-500 text-gray-300 cursor-not-allowed"
          } transition-colors`}
        >
          {dict?.lbsPage3?.submitButton}
        </button>
      </div>
    </form>
  </div>
</div>

  );
};

export default LaunchBoatServicesFormPage2;
