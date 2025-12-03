"use client";
import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";
import { formData$ } from "@/store/formData";
import { Toaster, toast } from "react-hot-toast";
import Select from "react-select";
import CreatableSelect from "react-select/creatable";
import { Locale } from "@/lib/i18n-config";

// Define proper types for form data
interface TimeData {
  hours: string;
  minutes: string;
  date: string;
}

interface SuppliesFormData {
  city: string;
  deliveryLocation: string;
  numberOfCrew: string;
  date: string;
  LoadTime: { hours: string; minutes: string };
  timeETA: TimeData;
  timeETB: TimeData;
  timeETC: TimeData;
  timeETD: TimeData;
  description: string;
  numberOfPallets: string;
  numberOfSuppliers: string;
}

interface CrewTransferFormData {
  city: string;
  deliveryLocation: string;
  numberOfCrew: string;
  date: string;
  BoatTime: { hours: string; minutes: string };
  LoadTime: { hours: string; minutes: string };
  timeETA: TimeData;
  timeETB: TimeData;
  timeETC: TimeData;
  timeETD: TimeData;
  companyName: string;
}

const CrewSupplierForm = ({ locale, dict }: { locale: string; dict: any }) => {
  const [serviceType, setServiceType] = useState({
    supplies: true,
    crewTransfer: false,
  });
  const [deliveryType, setDeliveryType] = useState("portTerminal");
  const [crewDeliveryType, setCrewDeliveryType] = useState("portTerminal");

  const [selectedZone, setSelectedZone] = useState("EST");
  const [selectedBoatTime, setSelectedBoatTime] = useState("AM");
  const [selectedLoadTime, setSelectedLoadTime] = useState("AM");
  const [suppliesSelectedAmPm, setSuppliesSelectedAmPm] = useState({
    ETA: "AM",
    ETB: "AM",
    ETC: "AM",
    ETD: "AM",
  });
  const [crewSelectedAmPm, setCrewSelectedAmPm] = useState({
    ETA: "AM",
    ETB: "AM",
    ETC: "AM",
    ETD: "AM",
  });
  const [copySuppliesDetails, setCopySuppliesDetails] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  
  // Field-level validation errors for visual highlighting
  const [suppliesFieldErrors, setSuppliesFieldErrors] = useState<{[key: string]: boolean}>({});
  const [crewFieldErrors, setCrewFieldErrors] = useState<{[key: string]: boolean}>({});

  // Separate form data for Supplies and Crew Transfer
  const [suppliesFormData, setSuppliesFormData] = useState<SuppliesFormData>({
    city: "",
    deliveryLocation: "",
    numberOfCrew: "",
    date: "",
    LoadTime: { hours: "", minutes: "" },
    timeETA: { hours: "", minutes: "", date: "" },
    timeETB: { hours: "", minutes: "", date: "" },
    timeETC: { hours: "", minutes: "", date: "" },
    timeETD: { hours: "", minutes: "", date: "" },
    description: "",
    numberOfPallets: "",
    numberOfSuppliers: "",
  });

  const [crewTransferFormData, setCrewTransferFormData] = useState<CrewTransferFormData>({
    city: "",
    deliveryLocation: "",
    numberOfCrew: "",
    date: "",
    BoatTime: {
      hours: "",
      minutes: "",
    },
    LoadTime: { hours: "", minutes: "" },
    timeETA: { hours: "", minutes: "", date: "" },
    timeETB: { hours: "", minutes: "", date: "" },
    timeETC: { hours: "", minutes: "", date: "" },
    timeETD: { hours: "", minutes: "", date: "" },
    companyName: "",
  });

  // Port/Terminal options data
  const portTerminalOptions = [
    {
      location: "Baton Rouge",
      sections: [
        {
          type: "PORT/TERMINAL",
          options: ["Port of Greater Baton Rouge"],
        },
        {
          type: "REFINERY",
          options: [
            "ExxonMobil Baton Rouge Refinery",
            "Placid Refining Company",
          ],
        },
      ],
    },
    {
      location: "Brownsville",
      sections: [
        {
          type: "PORT/TERMINAL",
          options: [
            "International Shipbreaking Terminal",
            "Keppel AmFELS Terminal",
            "Port of Brownsville",
            "Seabulk Brownsville Terminal",
            "Southport Marine Terminal",
          ],
        },
        {
          type: "REFINERY",
          options: [
            "Burkmann Feeds Terminal (industrial use)",
            "Valero Brownsville Terminal",
          ],
        },
      ],
    },
    {
      location: "Corpus Christi",
      sections: [
        {
          type: "PORT/TERMINAL",
          options: [
            "Buckeye Texas Hub Terminal",
            "Magellan Midstream Corpus Christi Terminal",
            "Port of Corpus Christi",
          ],
        },
        {
          type: "REFINERY",
          options: [
            "Citgo Corpus Christi Refinery",
            "Flint Hills Resources Corpus Christi",
            "Valero Corpus Christi Refinery",
          ],
        },
      ],
    },
    {
      location: "Freeport",
      sections: [
        {
          type: "PORT/TERMINAL",
          options: [
            "Enterprise Crude Oil Terminal Freeport",
            "Freeport LNG Terminal",
            "NuStar Freeport Terminal",
            "Phillips 66 Freeport Terminal",
            "Port of Freeport",
          ],
        },
        {
          type: "REFINERY",
          options: [
            "BASF Freeport Site",
            "Dow Texas Operations Freeport",
            "Shintech Freeport Plant",
          ],
        },
      ],
    },
    {
      location: "Galveston",
      sections: [
        {
          type: "PORT/TERMINAL",
          options: [
            "Galveston Wharves Terminal",
            "Pelican Island Terminal",
            "Port of Galveston",
            "Texas International Terminal",
          ],
        },
      ],
    },
    {
      location: "Houston",
      sections: [
        {
          type: "PORT/TERMINAL",
          options: [
            "Barbours Cut Terminal",
            "Bayport Container Terminal",
            "Enterprise Houston Ship Channel Terminal",
            "Houston Fuel Oil Terminal",
            "ITC Houston",
            "Kinder Morgan Pasadena Terminal",
            "Magellan Houston Terminal",
            "Oiltanking Houston Terminal",
            "Port of Houston",
            "Vopak Terminal Deer Park",
          ],
        },
        {
          type: "REFINERY",
          options: [
            "Chevron Pasadena Refinery",
            "ExxonMobil Baytown Refinery",
            "INEOS Olefins & Polymers",
            "LyondellBasell Houston Refinery",
            "Shell Deer Park Refinery",
            "TotalEnergies Petrochemicals & Refining",
            "Valero Houston Refinery",
          ],
        },
      ],
    },
    {
      location: "Lake Charles",
      sections: [
        {
          type: "PORT/TERMINAL",
          options: [
            "Calcasieu Refining Terminal",
            "City Docks Terminal",
            "Industrial Canal Terminal",
            "Port of Lake Charles",
            "Trunkline LNG Terminal",
          ],
        },
        {
          type: "REFINERY",
          options: [
            "Calcasieu Refining Company",
            "LyondellBasell Lake Charles Polymers Plant",
            "Phillips 66 Lake Charles Refinery",
            "Sasol North America Plant",
          ],
        },
      ],
    },
    {
      location: "Mobile",
      sections: [
        {
          type: "PORT/TERMINAL",
          options: [
            "Alabama State Docks",
            "Austal USA Terminal",
            "Port of Mobile",
          ],
        },
        {
          type: "REFINERY",
          options: [
            "Arcosa Marine Products Terminal",
            "Coastal Refining & Marketing Terminal",
          ],
        },
      ],
    },
    {
      location: "New Orleans",
      sections: [
        {
          type: "PORT/TERMINAL",
          options: ["NOLA Bulk Terminal", "Port of New Orleans"],
        },
        {
          type: "REFINERY",
          options: ["Chalmette Refining LLC"],
        },
      ],
    },
    {
      location: "Pascagoula",
      sections: [
        {
          type: "PORT/TERMINAL",
          options: ["Port of Pascagoula"],
        },
        {
          type: "REFINERY",
          options: ["Chevron Pascagoula Refinery"],
        },
        {
          type: "TERMINAL",
          options: [
            "Huntington Ingalls Shipbuilding Terminal",
            "VT Halter Marine Terminal",
          ],
        },
      ],
    },
    {
      location: "Point Comfort",
      sections: [
        {
          type: "PORT/TERMINAL",
          options: ["Port of Point Comfort"],
        },
        {
          type: "REFINERY",
          options: [
            "Formosa Plastics Point Comfort Complex",
            "INEOS Nitriles Point Comfort Plant",
          ],
        },
      ],
    },
    {
      location: "Port Arthur",
      sections: [
        {
          type: "PORT/TERMINAL",
          options: [
            "GT Omniport Terminal",
            "Jefferson Energy Terminal",
            "Port of Port Arthur",
          ],
        },
        {
          type: "REFINERY",
          options: [
            "Chevron Phillips Chemical Port Arthur Facility",
            "Motiva Port Arthur Refinery",
            "TotalEnergies Port Arthur Refinery",
            "Valero Port Arthur Refinery",
          ],
        },
      ],
    },
    {
      location: "Port Fourchon",
      sections: [
        {
          type: "PORT/TERMINAL",
          options: ["Port Fourchon"],
        },
      ],
    },
    {
      location: "Venice",
      sections: [
        {
          type: "PORT/TERMINAL",
          options: ["Venice Port Complex"],
        },
      ],
    },
  ];
  // Anchorage options data
  const anchorageOptions = [
    {
      location: "Houston",
      options: [
        "Bolivar Anchorage",
        "Galveston Anchorage",
        "Texas City Anchorage",
        "Barbours Cut Anchorage",
      ],
    },
    {
      location: "Galveston",
      options: ["Galveston Anchorage", "Bolivar Roads Anchorage", "Freeport"],
    },
    {
      location: "Freeport",
      options: ["Freeport Offshore Anchorage Port Arthur"],
    },
    {
      location: "Port Arthur",
      options: ["Sabine Anchorage", "Sabine Pass Anchorage"],
    },
    {
      location: "Corpus Christi",
      options: ["Corpus Christi Offshore Anchorage", "Aransas Pass Anchorage"],
    },
    {
      location: "Point Comfort",
      options: ["Port Lavaca Anchorage"],
    },
    {
      location: "Port Lavaca Anchorage",
      options: ["Port Lavaca Anchorage"],
    },
    {
      location: "Baton Rouge",
      options: ["Baton Rouge Anchorage"],
    },
  ];

  const router = useRouter();

  const validateForm = () => {
    const errors: string[] = [];

    // Common validations
    if (!suppliesFormData.city) errors.push("City is required");
    if (!suppliesFormData.deliveryLocation)
      errors.push("Delivery location is required");
    if (!suppliesFormData.numberOfCrew)
      errors.push("Number of crew is required");
    if (!suppliesFormData.date) errors.push("Date is required");

    // Time validations
    if (deliveryType === "portTerminal") {
      if (!suppliesFormData.timeETA.hours) errors.push("ETA time is required");
      if (!suppliesFormData.LoadTime.hours) errors.push("Launch Loadout time is required");
      if (!suppliesFormData.timeETB.hours) errors.push("ETB time is required");
      if (!suppliesFormData.timeETD.hours) errors.push("ETD time is required");
    } else {
      if (!suppliesFormData.timeETA.hours) errors.push("ETA time is required");
    }

    // Supplies specific validations
    if (serviceType.supplies) {
      if (!suppliesFormData.description) errors.push("Description is required");
      if (!suppliesFormData.numberOfPallets)
        errors.push("Number of pallets is required");
      if (!suppliesFormData.numberOfSuppliers)
        errors.push("Number of suppliers is required");

      // Validate time sequence for supplies
      const suppliesTimeErrors = validateTimeSequence(suppliesFormData, true);
      errors.push(...suppliesTimeErrors);
    }

    // Crew Transfer specific validations
    if (serviceType.crewTransfer) {
      if (!crewTransferFormData.companyName)
        errors.push("Company name is required");
      if (
        !crewTransferFormData.BoatTime.hours ||
        !crewTransferFormData.BoatTime.minutes
      )
        errors.push("Boat time is required");
      
      // Validate LoadTime for crew transfer
      if (crewDeliveryType === "portTerminal") {
        if (!crewTransferFormData.LoadTime.hours) errors.push("Launch Loadout time is required");
      }

      // Validate time sequence for crew transfer
      const crewTimeErrors = validateTimeSequence(crewTransferFormData, false);
      errors.push(...crewTimeErrors);
    }

    setValidationErrors(errors);
    return errors.length === 0;
  };

  const handleNextClick = (e: any) => {
    e.preventDefault();

    // Helper to convert time object to "hh:mm"
    const formatTime = (timeObj?: { hours?: string; minutes?: string }) => {
      const h = timeObj?.hours?.padStart?.(2, "0") ?? "00";
      const m = timeObj?.minutes?.padStart?.(2, "0") ?? "00";
      return `${h}:${m}`;
    };

    const formatDateTime = (obj?: {
      date?: string;
      hours?: string;
      minutes?: string;
    }) => {
      const d = obj?.date ?? "";
      const h = obj?.hours?.padStart?.(2, "0") ?? "00";
      const m = obj?.minutes?.padStart?.(2, "0") ?? "00";
      return { date: d, time: `${h}:${m}` };
    };
    // Format all time fields in supplies form
    const formattedSuppliesFormData = {
      ...suppliesFormData,
      LoadTime: formatTime(suppliesFormData.LoadTime),
      timeETA: formatDateTime(suppliesFormData.timeETA),
      timeETB: formatDateTime(suppliesFormData.timeETB),
      timeETC: formatDateTime(suppliesFormData.timeETC),
      timeETD: formatDateTime(suppliesFormData.timeETD),
    };

    // Format all time fields in crew transfer form
    const formattedCrewTransferFormData = {
      ...crewTransferFormData,
      BoatTime: formatTime(crewTransferFormData.BoatTime),
      LoadTime: formatTime(crewTransferFormData.LoadTime), // <-- Add this line
      timeETA: formatDateTime(crewTransferFormData.timeETA),
      timeETB: formatDateTime(crewTransferFormData.timeETB),
      timeETC: formatDateTime(crewTransferFormData.timeETC),
      timeETD: formatDateTime(crewTransferFormData.timeETD),
    };

    const data = {
      serviceType,
      deliveryType,
      selectedZone,
      suppliesSelectedAmPm,
      crewSelectedAmPm,
      copySuppliesDetails,
      suppliesFormData: formattedSuppliesFormData,
      crewTransferFormData: formattedCrewTransferFormData,
    };

    // Set data based on selected services
    if (serviceType.supplies) {
      formData$.formData?.launchBoatDataSuppliers.set(JSON.stringify(formattedSuppliesFormData));
    }
    if (serviceType.crewTransfer) {
      formData$.formData?.launchBoatDataForCrew?.set(JSON.stringify(formattedCrewTransferFormData));
    }

    // Set DataFor
    if (serviceType.supplies && serviceType.crewTransfer) {
      formData$.formData?.DataFor?.set("both");
    } else if (serviceType.supplies) {
      formData$.formData?.DataFor?.set("supplies");
    } else if (serviceType.crewTransfer) {
      formData$.formData?.DataFor?.set("crew");
    }

    router.push("/launch-boat-service-2");
    // router.push(`${locale}/launch-boat-service-2`);
  };

  // Add these helper functions at the top of your component
  const getDateTimeValue = (
    dateStr: string,
    hours: string,
    minutes: string
  ) => {
    if (!dateStr || !hours || !minutes) return null;
    const date = new Date(dateStr);
    date.setHours(parseInt(hours), parseInt(minutes));
    return date;
  };

  const getLaunchLoadoutDateTime = (date: string, hours: string, minutes: string) => {
    if (!date || !hours || !minutes) return null;
    const loadoutDate = new Date(date);
    loadoutDate.setHours(parseInt(hours), parseInt(minutes));
    return loadoutDate;
  };

  const isValidDateTime = (
    currentDateTime: Date | null,
    previousDateTime: Date | null,
    requireNextDay: boolean = false
  ) => {
    if (!currentDateTime || !previousDateTime) return true;

    if (requireNextDay) {
      // Get dates without time
      const currentDate = new Date(
        currentDateTime.getFullYear(),
        currentDateTime.getMonth(),
        currentDateTime.getDate()
      );
      const previousDate = new Date(
        previousDateTime.getFullYear(),
        previousDateTime.getMonth(),
        previousDateTime.getDate()
      );

      // Check if it's at least next day
      return currentDate >= previousDate;
    }

    // Compare full datetime - should be greater than previous
    return currentDateTime > previousDateTime;
  };

  // Helper function to validate date sequence when times are not provided
  const isValidDateSequence = (currentDate: string, previousDate: string) => {
    if (!currentDate || !previousDate) return true;
    return new Date(currentDate) >= new Date(previousDate);
  };

  // Helper function to validate time sequence with fallback to date validation
  const validateTimeSequenceWithFallback = (
    currentDateTime: Date | null,
    previousDateTime: Date | null,
    currentDate: string,
    previousDate: string,
    errorMessage: string,
    dateErrorMessage: string,
    fieldName?: string,
    isSupplies: boolean = true
  ) => {
    let hasError = false;
    
    if (currentDateTime && previousDateTime) {
      // Full datetime validation
      if (!isValidDateTime(currentDateTime, previousDateTime)) {
        toast.error(errorMessage, {
          duration: 3000,
          position: "top-center",
        });
        hasError = true;
      }
    } else if (currentDate && previousDate) {
      // Date-only validation when times are not provided
      if (!isValidDateSequence(currentDate, previousDate)) {
        toast.error(dateErrorMessage, {
          duration: 3000,
          position: "top-center",
        });
        hasError = true;
      }
    }
    
    // Set field error state for visual highlighting
    if (fieldName && hasError) {
      if (isSupplies) {
        setSuppliesFieldErrors(prev => ({ ...prev, [fieldName]: true }));
      } else {
        setCrewFieldErrors(prev => ({ ...prev, [fieldName]: true }));
      }
    } else if (fieldName) {
      // Clear error if validation passes
      if (isSupplies) {
        setSuppliesFieldErrors(prev => ({ ...prev, [fieldName]: false }));
      } else {
        setCrewFieldErrors(prev => ({ ...prev, [fieldName]: false }));
      }
    }
    
    return !hasError;
  };

  const validateTimeSequence = (formData: SuppliesFormData | CrewTransferFormData, isSupplies: boolean = true) => {
    const errors: string[] = [];

    if (isSupplies ? deliveryType === "portTerminal" : crewDeliveryType === "portTerminal") {
      const etaDateTime = getDateTimeValue(
        formData.timeETA.date,
        formData.timeETA.hours,
        formData.timeETA.minutes
      );

      const launchLoadoutDateTime = getDateTimeValue(
        formData.date,
        formData.LoadTime.hours,
        formData.LoadTime.minutes
      );

      const etbDateTime = getDateTimeValue(
        formData.timeETB.date,
        formData.timeETB.hours,
        formData.timeETB.minutes
      );

      const etcDateTime = getDateTimeValue(
        formData.timeETC.date,
        formData.timeETC.hours,
        formData.timeETC.minutes
      );

      const etdDateTime = getDateTimeValue(
        formData.timeETD.date,
        formData.timeETD.hours,
        formData.timeETD.minutes
      );

      // Validate ETA < Launch Loadout Time
      if (etaDateTime && launchLoadoutDateTime) {
        // Full datetime validation
        if (!isValidDateTime(launchLoadoutDateTime, etaDateTime)) {
          errors.push("Launch Loadout Time must be after ETA");
        }
      } else if (formData.timeETA.date && formData.date) {
        // Date-only validation when times are not provided
        if (!isValidDateSequence(formData.date, formData.timeETA.date)) {
          errors.push("Launch Loadout Date must be after or equal to ETA Date");
        }
      }

      // ETB validation removed - ETB is not dependent on Launch Loadout Time & Date

      // Validate ETB < ETC
      if (etbDateTime && etcDateTime) {
        // Full datetime validation
        if (!isValidDateTime(etcDateTime, etbDateTime)) {
          errors.push("ETC must be after ETB");
        }
      } else if (formData.timeETB.date && formData.timeETC.date) {
        // Date-only validation when times are not provided
        if (!isValidDateSequence(formData.timeETC.date, formData.timeETB.date)) {
          errors.push("ETC Date must be after or equal to ETB Date");
        }
      }

      // Validate ETC < ETD
      if (etcDateTime && etdDateTime) {
        // Full datetime validation
        if (!isValidDateTime(etdDateTime, etcDateTime)) {
        errors.push("ETD must be after ETC");
        }
      } else if (formData.timeETC.date && formData.timeETD.date) {
        // Date-only validation when times are not provided
        if (!isValidDateSequence(formData.timeETD.date, formData.timeETC.date)) {
          errors.push("ETD Date must be after or equal to ETC Date");
        }
      }
    }

    return errors;
  };

  // Modified time change handlers
  const handleSuppliesTimeChange = (
    field: keyof SuppliesFormData,
    type: string,
    value: string
  ) => {
    const currentData = { ...suppliesFormData };
    if (field in currentData && typeof currentData[field] === 'object' && currentData[field] !== null) {
      (currentData[field] as any) = {
        ...(currentData[field] as any),
      [type]: value,
    };
    }

    if (deliveryType === "portTerminal") {
      const etaDateTime = getDateTimeValue(
        currentData.timeETA.date,
        currentData.timeETA.hours,
        currentData.timeETA.minutes
      );

      const launchLoadoutDateTime = getDateTimeValue(
        currentData.date,
        currentData.LoadTime.hours,
        currentData.LoadTime.minutes
      );

      const etbDateTime = getDateTimeValue(
        currentData.timeETB.date,
        currentData.timeETB.hours,
        currentData.timeETB.minutes
      );

      const etcDateTime = getDateTimeValue(
        currentData.timeETC.date,
        currentData.timeETC.hours,
        currentData.timeETC.minutes
      );

      const etdDateTime = getDateTimeValue(
        currentData.timeETD.date,
        currentData.timeETD.hours,
        currentData.timeETD.minutes
      );

      // Validate based on which field is being updated
      switch (field) {
        case "LoadTime":
          // Validate Launch Loadout is after ETA
          if (!validateTimeSequenceWithFallback(
            launchLoadoutDateTime,
            etaDateTime,
            currentData.date,
            currentData.timeETA.date,
            "Launch Loadout time must be after ETA time",
            "Launch Loadout date must be after or equal to ETA date"
          )) {
            return;
          }
          // ETB validation with Launch Loadout removed - ETB is not dependent on Launch Loadout
          break;
        case "timeETA":
          // Validate ETA is before Launch Loadout Time
          if (!validateTimeSequenceWithFallback(
            launchLoadoutDateTime,
            etaDateTime,
            currentData.date,
            currentData.timeETA.date,
            "ETA time must be before Launch Loadout time",
            "ETA date must be before or equal to Launch Loadout date"
          )) {
            return;
          }
          // Validate ETA is before ETB
          if (!validateTimeSequenceWithFallback(
            etbDateTime,
            etaDateTime,
            currentData.timeETB.date,
            currentData.timeETA.date,
            "ETA time must be before ETB time",
            "ETA date must be before or equal to ETB date"
          )) {
            return;
          }
          break;
        case "timeETB":
          // Validate ETB is after ETA
          if (etaDateTime && !isValidDateTime(etbDateTime, etaDateTime)) {
            toast.error("ETB time must be after ETA time", {
              duration: 3000,
              position: "top-center",
            });
            return;
          }
          // ETB validation with Launch Loadout removed - ETB is not dependent on Launch Loadout
          break;
        case "timeETC":
          // Validate ETC is after ETB
          if (etbDateTime && !isValidDateTime(etcDateTime, etbDateTime)) {
            toast.error("ETC time must be after ETB time", {
              duration: 3000,
              position: "top-center",
            });
            return;
          }
          break;
        case "timeETD":
          if (!isValidDateTime(etdDateTime, etcDateTime)) {
            toast.error("ETD time must be after ETC time", {
              duration: 3000,
              position: "top-center",
            });
            return;
          }
          break;
      }
    }

    setSuppliesFormData(currentData);
  };

  const handleCrewTransferTimeChange = (
    field: keyof CrewTransferFormData,
    type: string,
    value: string
  ) => {
    const currentData = { ...crewTransferFormData };
    if (field in currentData && typeof currentData[field] === 'object' && currentData[field] !== null) {
      (currentData[field] as any) = {
        ...(currentData[field] as any),
      [type]: value,
    };
    }

    if (crewDeliveryType === "portTerminal") {
      const etaDateTime = getDateTimeValue(
        currentData.timeETA.date,
        currentData.timeETA.hours,
        currentData.timeETA.minutes
      );

      const launchLoadoutDateTime = getDateTimeValue(
        currentData.date,
        currentData.LoadTime.hours,
        currentData.LoadTime.minutes
      );

      const etbDateTime = getDateTimeValue(
        currentData.timeETB.date,
        currentData.timeETB.hours,
        currentData.timeETB.minutes
      );

      const etcDateTime = getDateTimeValue(
        currentData.timeETC.date,
        currentData.timeETC.hours,
        currentData.timeETC.minutes
      );

      const etdDateTime = getDateTimeValue(
        currentData.timeETD.date,
        currentData.timeETD.hours,
        currentData.timeETD.minutes
      );

      // Validate based on which field is being updated
      switch (field) {
        case "LoadTime":
          // Validate Launch Loadout is after ETA
          if (!validateTimeSequenceWithFallback(
            launchLoadoutDateTime,
            etaDateTime,
            currentData.date,
            currentData.timeETA.date,
            "Launch Loadout time must be after ETA time",
            "Launch Loadout date must be after or equal to ETA date"
          )) {
            return;
          }
          // ETB validation with Launch Loadout removed - ETB is not dependent on Launch Loadout
          break;
        case "timeETA":
          // Validate ETA is before Launch Loadout Time
          if (!validateTimeSequenceWithFallback(
            launchLoadoutDateTime,
            etaDateTime,
            currentData.date,
            currentData.timeETA.date,
            "ETA time must be before Launch Loadout time",
            "ETA date must be before or equal to Launch Loadout date"
          )) {
            return;
          }
          // Validate ETA is before ETB
          if (!validateTimeSequenceWithFallback(
            etbDateTime,
            etaDateTime,
            currentData.timeETB.date,
            currentData.timeETA.date,
            "ETA time must be before ETB time",
            "ETA date must be before or equal to ETB date"
          )) {
            return;
          }
          break;
        case "timeETB":
          // Validate ETB is after ETA
          if (etaDateTime && !isValidDateTime(etbDateTime, etaDateTime)) {
            toast.error("ETB time must be after ETA time", {
              duration: 3000,
              position: "top-center",
            });
            return;
          }
          // ETB validation with Launch Loadout removed - ETB is not dependent on Launch Loadout
          break;
        case "timeETC":
          // Validate ETC is after ETB
          if (etbDateTime && !isValidDateTime(etcDateTime, etbDateTime)) {
            toast.error("ETC time must be after ETB time", {
              duration: 3000,
              position: "top-center",
            });
            return;
          }
          break;
        case "timeETD":
          if (!isValidDateTime(etdDateTime, etcDateTime)) {
            toast.error("ETD time must be after ETC time", {
              duration: 3000,
              position: "top-center",
            });
            return;
          }
          break;
      }
    }

    setCrewTransferFormData(currentData);
  };

  // Helper function to safely access time fields
  const getTimeField = (formData: SuppliesFormData | CrewTransferFormData, fieldName: string): TimeData => {
    return (formData as any)[fieldName] || { hours: "", minutes: "", date: "" };
  };

  // Helper function to get input styling based on validation state
  const getInputStyling = (fieldName: string, isSupplies: boolean = true) => {
    const hasError = isSupplies ? suppliesFieldErrors[fieldName] : crewFieldErrors[fieldName];
    return hasError 
      ? "border-red-500 bg-red-50" 
      : "border-[#A6A6A6] bg-white";
  };

  // Helper function to restrict input to 2 digits with range validation and zero-padding
  const handleDigitInput = (e: React.ChangeEvent<HTMLInputElement>, maxLength: number = 2, type: 'hours' | 'minutes' = 'hours') => {
    const value = e.target.value;
    
    // Only allow digits and max length
    if (value.length <= maxLength && /^\d*$/.test(value)) {
      // Additional range validation
      if (value && value !== '') {
        const numValue = parseInt(value);
        if (type === 'hours' && (numValue > 23 || numValue < 1)) {
          return ''; // Don't allow invalid hours
        }
        if (type === 'minutes' && (numValue > 59 || numValue < 0)) {
          return ''; // Don't allow invalid minutes (now allows 0)
        }
        
        // Auto-pad with zero for single digits when user finishes typing (2 digits or loses focus)
        if (value.length === 2 && numValue < 10) {
          return value; // Keep as is if user typed 2 digits
        }
        if (value.length === 1 && numValue < 10) {
          // Don't auto-pad while typing, let user continue
          return value;
        }
      }
      return value;
    }
    return value.slice(0, maxLength);
  };

  // Helper function to format time value with zero-padding
  const formatTimeValue = (value: string): string => {
    if (value && value !== '' && !isNaN(parseInt(value))) {
      const numValue = parseInt(value);
      return numValue < 10 ? `0${numValue}` : value;
    }
    return value;
  };

  // Helper function to check if previous fields are filled before allowing current field
  const checkSequenceRequirement = (fieldName: string, formData: SuppliesFormData | CrewTransferFormData, isSupplies: boolean = true) => {
    const deliveryTypeCheck = isSupplies ? deliveryType === "portTerminal" : crewDeliveryType === "portTerminal";
    
    if (!deliveryTypeCheck) return true; // Only check for portTerminal delivery
    
    switch (fieldName) {
      case "timeETB":
        // ETB requires ETA to be filled first
        if (!formData.timeETA.date || !formData.timeETA.hours) {
          toast.error("Please fill ETA date and time before entering ETB", {
            duration: 3000,
            position: "top-center",
          });
          return false;
        }
        break;
      case "timeETC":
        // ETC requires ETB to be filled first
        if (!formData.timeETB.date || !formData.timeETB.hours) {
          toast.error("Please fill ETB date and time before entering ETC", {
            duration: 3000,
            position: "top-center",
          });
          return false;
        }
        break;
      case "timeETD":
        // ETD requires ETC to be filled first
        if (!formData.timeETC.date || !formData.timeETC.hours) {
          toast.error("Please fill ETC date and time before entering ETD", {
            duration: 3000,
            position: "top-center",
          });
          return false;
        }
        break;
    }
    return true;
  };

  const handleSuppliesInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setSuppliesFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Validate time sequence when date changes
    if (name === "date" && deliveryType === "portTerminal") {
      const currentData = { ...suppliesFormData, [name]: value };
      const timeErrors = validateTimeSequence(currentData, true);
      if (timeErrors.length > 0) {
        toast.error(timeErrors[0], {
          duration: 3000,
          position: "top-center",
        });
      }
    }
  };

  const handleCrewTransferInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCrewTransferFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Validate time sequence when date changes
    if (name === "date" && crewDeliveryType === "portTerminal") {
      const currentData = { ...crewTransferFormData, [name]: value };
      const timeErrors = validateTimeSequence(currentData, false);
      if (timeErrors.length > 0) {
        toast.error(timeErrors[0], {
          duration: 3000,
          position: "top-center",
        });
      }
    }
  };

  // Prepare options for react-select
  const cityOptions = anchorageOptions.map((location) => ({
    value: location.location,
    label: location.location,
  }));

  // Prepare grouped options for portTerminalOptions (for react-select)
  const getPortTerminalGroupedOptions = (selectedCity: string) =>
    portTerminalOptions
      .filter((location) => location.location === selectedCity)
      .map((location) => ({
        label: location.location,
        options: location.sections.flatMap((section) =>
          section.options.map((option) => ({
            value: option,
            label: `${option}`,
          }))
        ),
      }));

  // Prepare anchorage options for react-select
  const getAnchorageOptions = (selectedCity: string) =>
    anchorageOptions
      .filter((location) => location.location === selectedCity)
      .flatMap((location) =>
        location.options.map((option) => ({
          value: option,
          label: option,
        }))
      );

  // Number of crew options
  const numberOfCrewOptions = Array.from({ length: 100 }, (_, i) => ({
    value: (i + 1).toString(),
    label: (i + 1).toString(),
  }));

  return (
    <div
      className="min-h-screen bg-white p-4 md:p-8 flex items-center justify-center"
      style={{
        backgroundImage: "url('/images/bgImage.png')",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
      }}
    >
      <Toaster />
      <div className="sm:w-full md:w-auto max-w-5xl bg-[#0b2240] rounded-3xl p-6 sm:p-10 md:p-16 lg:p-24">
        <div className="flex text-center w-full sm:w-4/5 md:w-3/5 mx-auto mb-8">
          <div className="h-2 w-full bg-gray-700 rounded-full">
            <div className="h-full w-[30%] bg-blue-500 rounded-full"></div>
          </div>
        </div>

        <h1 className="text-white text-xl sm:text-2xl md:text-3xl font-medium text-center mb-8">
          {dict?.lbs?.title}
        </h1>

        <form onSubmit={handleNextClick}>
          <div className="mb-8">
            <label className="text-white text-sm mb-3 block">
              {dict?.lbs?.launchBoatFor}*
            </label>
            <div className="flex gap-4">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={serviceType.supplies}
                  onChange={() =>
                    setServiceType((prev) => ({
                      ...prev,
                      supplies: !prev.supplies,
                    }))
                  }
                  className="form-checkbox h-4 w-4 text-blue-500 rounded border-gray-700 bg-transparent"
                />
                <span className="text-white text-sm">
                  {" "}
                  {dict?.lbs?.supplies}
                </span>
              </label>
              <label className="flex items-center space-x-2 ">
                <input
                  type="checkbox"
                  checked={serviceType.crewTransfer}
                  onChange={() =>
                    setServiceType((prev) => ({
                      ...prev,
                      crewTransfer: !prev.crewTransfer,
                    }))
                  }
                  className="form-checkbox h-4 w-4 text-blue-500 rounded border-gray-700 bg-transparent"
                />
                <span className="text-white text-sm">
                  {" "}
                  {dict?.lbs?.crewTransfer}
                </span>
              </label>
            </div>
          </div>
          {/* Supplies & Crew Transfer sections */}

          <div className="flex  flex-col lg:flex-row gap-8 ">
            {/* Supplies Section */}
            {serviceType.supplies && (
              <div className="space-y-6 lg:w-[556px]">
                <div>
                  <h3 className="text-[#96C4FF] text-lg">
                    {" "}
                    {dict?.lbs?.supplies}
                  </h3>
                </div>

                <div>
                  <label className="block text-white text-sm uppercase mb-2">
                    {dict?.lbs?.cityOfTransfer}*
                  </label>
                  <div className="relative">
                    <CreatableSelect
                      options={cityOptions}
                      value={cityOptions.find((opt) => opt.value === suppliesFormData.city) || (suppliesFormData.city ? { value: suppliesFormData.city, label: suppliesFormData.city } : null)}
                      onChange={(selected) =>
                        setSuppliesFormData((prev) => ({
                          ...prev,
                          city: selected?.value || "",
                        }))
                      }
                      onCreateOption={(inputValue) =>
                        setSuppliesFormData((prev) => ({
                          ...prev,
                          city: inputValue,
                        }))
                      }
                      placeholder={dict?.lbs?.selectPlaceholder}
                      className="react-select-container text-black"
                      classNamePrefix="react-select"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <label className="text-white text-sm uppercase">
                      {dict?.lbs?.destination}
                    </label>
                    <img
                      src="/images/info.png"
                      alt="Info"
                      className="w-4 h-4"
                    />
                  </div>
                  <div className="flex gap-4 mb-2">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="deliveryType"
                        value="portTerminal"
                        checked={deliveryType === "portTerminal"}
                        onChange={(e) => {
                          setDeliveryType(e.target.value);
                          // Clear validation errors when switching delivery types
                          setValidationErrors([]);
                        }}
                        className="form-radio h-4 w-4 text-blue-500"
                      />
                      <span className="ml-2 text-white text-sm">
                        {dict?.lbs?.portTerminal}
                      </span>
                    </label>

                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="deliveryType"
                        value="anchorage"
                        checked={deliveryType === "anchorage"}
                        onChange={(e) => {
                          setDeliveryType(e.target.value);
                          // Clear validation errors when switching delivery types
                          setValidationErrors([]);
                        }}
                        className="form-radio h-4 w-4 text-blue-500"
                      />
                      <span className="ml-2 text-white text-sm">
                        {" "}
                        {dict?.lbs?.anchorage}
                      </span>
                    </label>
                  </div>
                  <div className="relative">
                    <label className="block text-white text-sm uppercase mb-2">
                      {deliveryType == "portTerminal"
                        ? `${dict?.lbs?.selectPortTerminal}*`
                        : `${dict?.lbs?.selectAnchorage}*`}
                    </label>
                    {deliveryType === "portTerminal" ? (
                      <CreatableSelect
                        required
                        name="deliveryLocation"
                        value={
                          getPortTerminalGroupedOptions(suppliesFormData.city)
                            .flatMap((group) => group.options)
                            .find((opt) => opt.value === suppliesFormData.deliveryLocation) ||
                          (suppliesFormData.deliveryLocation
                            ? { value: suppliesFormData.deliveryLocation, label: suppliesFormData.deliveryLocation }
                            : null)
                        }
                        onChange={(selected) =>
                          setSuppliesFormData((prev) => ({
                            ...prev,
                            deliveryLocation: selected?.value || "",
                          }))
                        }
                        onCreateOption={(inputValue) =>
                          setSuppliesFormData((prev) => ({
                            ...prev,
                            deliveryLocation: inputValue,
                          }))
                        }
                        options={getPortTerminalGroupedOptions(suppliesFormData.city)}
                        placeholder={dict?.lbs?.selectPlaceholder}
                        className="react-select-container text-black"
                        classNamePrefix="react-select"
                        isSearchable
                      />
                    ) : (
                      <CreatableSelect
                        required
                        name="deliveryLocation"
                        value={
                          getAnchorageOptions(suppliesFormData.city).find(
                            (opt) => opt.value === suppliesFormData.deliveryLocation
                          ) ||
                          (suppliesFormData.deliveryLocation
                            ? { value: suppliesFormData.deliveryLocation, label: suppliesFormData.deliveryLocation }
                            : null)
                        }
                        onChange={(selected) =>
                          setSuppliesFormData((prev) => ({
                            ...prev,
                            deliveryLocation: selected?.value || "",
                          }))
                        }
                        onCreateOption={(inputValue) =>
                          setSuppliesFormData((prev) => ({
                            ...prev,
                            deliveryLocation: inputValue,
                          }))
                        }
                        options={getAnchorageOptions(suppliesFormData.city)}
                        placeholder={dict?.lbs?.selectPlaceholder}
                        className="react-select-container text-black"
                        classNamePrefix="react-select"
                        isSearchable
                      />
                    )}
                    <ChevronDown className="absolute right-3 top-[70%] transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  </div>
                </div>

                <div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Date */}
                    <div>
                      <label className="block text-white text-sm uppercase mb-2">
                        {dict?.lbs?.date}*
                      </label>
                      <input
                        required
                        type="date"
                        name="date"
                        value={suppliesFormData.date}
                        onChange={handleSuppliesInputChange}
                        className="w-full bg-white text-[#A6A6A6] border border-[#A6A6A6] rounded-lg py-2 px-3"
                      />
                    </div>

                    {/* Loadout Time */}
                    <div>
                      <label className="block text-white text-sm uppercase mb-2">
                        {dict?.lbs?.launchLoadoutTime}*
                      </label>


                      <div className="flex gap-2 sm:justify-end">
                        <input
                          required
                          type="number"
                          name="LoadTime.hours"
                          value={suppliesFormData.LoadTime.hours}
                          onChange={(e) => {
                            const restrictedValue = handleDigitInput(e, 2, 'hours');
                            e.target.value = restrictedValue;
                            handleSuppliesTimeChange("LoadTime", "hours", restrictedValue);
                            // Additional validation for launch load out time sequence
                            if (deliveryType === "portTerminal") {
                              const currentData = { ...suppliesFormData, LoadTime: { ...suppliesFormData.LoadTime, hours: restrictedValue } };
                              const timeErrors = validateTimeSequence(currentData, true);
                              if (timeErrors.length > 0) {
                                toast.error(timeErrors[0], {
                                  duration: 3000,
                                  position: "top-center",
                                });
                              }
                            }
                          }}
                          onBlur={(e) => {
                            const paddedValue = formatTimeValue(e.target.value);
                            if (paddedValue !== e.target.value) {
                              e.target.value = paddedValue;
                              handleSuppliesTimeChange("LoadTime", "hours", paddedValue);
                            }
                          }}
                          className={`flex-1 sm:w-16 text-[#A6A6A6] border rounded-lg py-2 px-3 ${getInputStyling("LoadTime", true)}`}
                          placeholder="HH"
                          min="0"
                          max="23"
                        />
                        <span className="flex items-center">:</span>
                        <input
                          required
                          type="number"
                          name="LoadTime.minutes"
                          value={suppliesFormData.LoadTime.minutes}
                          onChange={(e) => {
                            const restrictedValue = handleDigitInput(e, 2, 'minutes');
                            e.target.value = restrictedValue;
                            handleSuppliesTimeChange("LoadTime", "minutes", restrictedValue);
                            // Additional validation for launch load out time sequence
                            if (deliveryType === "portTerminal") {
                              const currentData = { ...suppliesFormData, LoadTime: { ...suppliesFormData.LoadTime, minutes: restrictedValue } };
                              const timeErrors = validateTimeSequence(currentData, true);
                              if (timeErrors.length > 0) {
                                toast.error(timeErrors[0], {
                                  duration: 3000,
                                  position: "top-center",
                                });
                              }
                            }
                          }}
                          onBlur={(e) => {
                            const paddedValue = formatTimeValue(e.target.value);
                            if (paddedValue !== e.target.value) {
                              e.target.value = paddedValue;
                              handleSuppliesTimeChange("LoadTime", "minutes", paddedValue);
                            }
                          }}
                          className={`flex-1 sm:w-[4.3rem] font-semibold text-black border rounded-lg py-2 px-3 ${getInputStyling("LoadTime", true)}`}
                          placeholder="MM"
                          min="0"
                          max="59"
                        />
                      </div>
                      {/* {deliveryType === "portTerminal" && (
      <p className="text-xs text-blue-300 mt-2">
        Note: Time sequence must be ETA &lt; ETB &lt; Launch Loadout &lt; ETC &lt; ETD
      </p>
    )} */}
                    </div>
                  </div>

                </div>

                {/* <div className="grid grid-cols-1 gap-4">
                  {deliveryType == "portTerminal" && (
                    <>
                      {["ETA", "ETB", "ETC", "ETD"].map((label) => (
                        <div key={label}>
                          <label className="block text-white text-sm mb-2 uppercase">
                            vessel's {label}{["ETA", "ETB"].includes(label) ? '*' : ''}
                          </label>
                          <div>
                            <div className="flex gap-2">
                              <input
                                required={["ETA", "ETB"].includes(label)}
                                type="date"
                                name={`time${label}.date`}
                                value={getTimeField(suppliesFormData, `time${label}`).date}
                                min={
                                  label === "ETB"
                                    ? suppliesFormData.timeETA.date
                                    : label === "ETC"
                                      ? suppliesFormData.timeETB.date
                                      : label === "ETD"
                                        ? suppliesFormData.timeETC.date
                                        : undefined
                                }
                                onChange={(e) =>
                                  handleSuppliesTimeChange(
                                    `time${label}`,
                                    "date",
                                    e.target.value
                                  )
                                }
                                className="w-full bg-white text-[#A6A6A6] border border-[#A6A6A6] rounded-lg py-2 px-3"
                              />

                              <div className="flex gap-2 items-center">
                                <input
                                  required={["ETA", "ETB"].includes(label)}
                                  type="number"
                                  name={`time${label}.hours`}
                                  value={getTimeField(suppliesFormData, `time${label}`).hours}
                                  onChange={(e) => {
                                    // Check sequence requirement first
                                    if (!checkSequenceRequirement(`time${label}`, suppliesFormData, true)) {
                                      return;
                                    }
                                    const restrictedValue = handleDigitInput(e, 2, 'hours');
                                    e.target.value = restrictedValue;
                                    handleSuppliesTimeChange(
                                      `time${label}` as keyof SuppliesFormData,
                                      "hours",
                                      restrictedValue
                                    );
                                  }}
                                  onBlur={(e) => {
                                    const paddedValue = formatTimeValue(e.target.value);
                                    if (paddedValue !== e.target.value) {
                                      e.target.value = paddedValue;
                                      handleSuppliesTimeChange(
                                        `time${label}` as keyof SuppliesFormData,
                                        "hours",
                                        paddedValue
                                      );
                                    }
                                  }}
                                  className={`w-16 text-[#A6A6A6] border rounded-lg py-2 px-3 ${getInputStyling(`time${label}`, true)}`}
                                  placeholder="HH"
                                  min="0"
                                  max="23"
                                />
                                <span>:</span>
                                <input
                                  required={["ETA", "ETB"].includes(label)}
                                  type="number"
                                  name={`time${label}.minutes`}
                                  value={
                                    getTimeField(suppliesFormData, `time${label}`).minutes
                                  }
                                  onChange={(e) => {
                                    // Check sequence requirement first
                                    if (!checkSequenceRequirement(`time${label}`, suppliesFormData, true)) {
                                      return;
                                    }
                                    const restrictedValue = handleDigitInput(e, 2, 'minutes');
                                    e.target.value = restrictedValue;
                                    handleSuppliesTimeChange(
                                      `time${label}` as keyof SuppliesFormData,
                                      "minutes",
                                      restrictedValue
                                    );
                                  }}
                                  onBlur={(e) => {
                                    const paddedValue = formatTimeValue(e.target.value);
                                    if (paddedValue !== e.target.value) {
                                      e.target.value = paddedValue;
                                      handleSuppliesTimeChange(
                                        `time${label}` as keyof SuppliesFormData,
                                        "minutes",
                                        paddedValue
                                      );
                                    }
                                  }}
                                  className={`w-[4.3rem] font-semibold text-black border rounded-lg py-2 px-3 ${getInputStyling(`time${label}`, true)}`}
                                  placeholder="MM"
                                  min="0"
                                  max="59"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </>
                  )}

                  {deliveryType == "anchorage" && (
                    <>
                      {["ETA"].map((label) => (
                        <div key={label}>
                          <label className="block text-white text-sm mb-2 uppercase">
                            vessel's {label}{["ETA", "ETB"].includes(label) ? '*' : ''}
                          </label>
                          <div className="flex gap-2 items-center">
                            <input
                              required
                              type="date"
                              name={`time${label}.date`}
                              value={getTimeField(suppliesFormData, `time${label}`).date}
                              min={
                                label === "ETB"
                                  ? suppliesFormData.timeETA.date
                                  : label === "ETC"
                                    ? suppliesFormData.timeETB.date
                                    : label === "ETD"
                                      ? suppliesFormData.timeETC.date
                                      : undefined
                              }
                              onChange={(e) =>
                                handleSuppliesTimeChange(
                                  `time${label}`,
                                  "date",
                                  e.target.value
                                )
                              }
                              className="w-full bg-white text-[#A6A6A6] border border-[#A6A6A6] rounded-lg py-2 px-3"
                            />
                            <input
                              required
                              type="number"
                              name={`time${label}.hours`}
                              value={getTimeField(suppliesFormData, `time${label}`).hours}
                              onChange={(e) => {
                                const restrictedValue = handleDigitInput(e, 2, 'hours');
                                e.target.value = restrictedValue;
                                handleSuppliesTimeChange(
                                  `time${label}` as keyof SuppliesFormData,
                                  "hours",
                                  restrictedValue
                                );
                              }}
                              onBlur={(e) => {
                                const paddedValue = formatTimeValue(e.target.value);
                                if (paddedValue !== e.target.value) {
                                  e.target.value = paddedValue;
                                  handleSuppliesTimeChange(
                                    `time${label}` as keyof SuppliesFormData,
                                    "hours",
                                    paddedValue
                                  );
                                }
                              }}
                              className={`w-16 text-[#A6A6A6] border rounded-lg py-2 px-3 ${getInputStyling(`time${label}`, true)}`}
                              placeholder="HH"
                              min="1"
                              max="23"
                            />
                            <span>:</span>
                            <input
                              required
                              type="number"
                              name={`time${label}.minutes`}
                              value={
                                getTimeField(suppliesFormData, `time${label}`).minutes
                              }
                              onChange={(e) => {
                                const restrictedValue = handleDigitInput(e, 2, 'minutes');
                                e.target.value = restrictedValue;
                                handleSuppliesTimeChange(
                                  `time${label}` as keyof SuppliesFormData,
                                  "minutes",
                                  restrictedValue
                                );
                              }}
                              onBlur={(e) => {
                                const paddedValue = formatTimeValue(e.target.value);
                                if (paddedValue !== e.target.value) {
                                  e.target.value = paddedValue;
                                  handleSuppliesTimeChange(
                                    `time${label}` as keyof SuppliesFormData,
                                    "minutes",
                                    paddedValue
                                  );
                                }
                              }}
                              className={`w-[4.3rem] font-semibold text-black border rounded-lg py-2 px-3 ${getInputStyling(`time${label}`, true)}`}
                              placeholder="MM"
                              min="0"
                              max="59"
                            />
                          </div>
                        </div>
                      ))}
                    </>
                  )}
                </div> */}

                <div className="grid grid-cols-1 gap-4">
                  {deliveryType == "portTerminal" && (
                    <>
                      <div className="mb-4 p-3 bg-blue-900/30 border border-blue-500/50 rounded-lg">
                        <p className="text-sm text-blue-300">
                          <strong>Time Sequence Requirement:</strong> ETA → Launch Loadout Time → ETB → ETC → ETD
                        </p>
                        <p className="text-xs text-blue-200 mt-1">
                          Each time must be after the previous one in the sequence
                        </p>
                      </div>
                      {["ETA", "ETB", "ETC", "ETD"].map((label) => (
                        <div key={label}>
                          <label className="block text-white text-sm mb-2 uppercase">
                            vessel's {label}{["ETA", "ETB"].includes(label) ? '*' : ''}
                          </label>

                          <div className="flex flex-wrap gap-2">
                            {/* Date */}
                            <input
                              required={["ETA", "ETB"].includes(label)}
                              type="date"
                              name={`time${label}.date`}
                              value={getTimeField(suppliesFormData, `time${label}`).date}
                              min={
                                label === "ETB"
                                  ? suppliesFormData.timeETA.date
                                  : label === "ETC"
                                    ? suppliesFormData.timeETB.date
                                    : label === "ETD"
                                      ? suppliesFormData.timeETC.date
                                      : undefined
                              }
                              onChange={(e) =>
                                  handleSuppliesTimeChange(`time${label}` as keyof SuppliesFormData, "date", e.target.value)
                              }
                              className="flex-1 min-w-[8rem] bg-white text-[#A6A6A6] border border-[#A6A6A6] rounded-lg py-2 px-3"
                            />

                            {/* Time HH : MM */}
                            <div className="flex flex-1 gap-2 items-center">
                              <input
                                required={["ETA", "ETB"].includes(label)}
                                type="number"
                                name={`time${label}.hours`}
                                value={getTimeField(suppliesFormData, `time${label}`).hours}
                                onChange={(e) => {
                                  const restrictedValue = handleDigitInput(e, 2, 'hours');
                                  e.target.value = restrictedValue;
                                  handleSuppliesTimeChange(`time${label}` as keyof SuppliesFormData, "hours", restrictedValue);
                                }}
                                onBlur={(e) => {
                                  const paddedValue = formatTimeValue(e.target.value);
                                  if (paddedValue !== e.target.value) {
                                    e.target.value = paddedValue;
                                    handleSuppliesTimeChange(`time${label}` as keyof SuppliesFormData, "hours", paddedValue);
                                  }
                                }}
                                className={`flex-1 sm:w-16 text-[#A6A6A6] border rounded-lg py-2 px-3 ${getInputStyling(`time${label}`, true)}`}
                                placeholder="HH"
                                min="1"
                                max="23"
                              />
                              <span>:</span>
                              <input
                                required={["ETA", "ETB"].includes(label)}
                                type="number"
                                name={`time${label}.minutes`}
                                value={getTimeField(suppliesFormData, `time${label}`).minutes}
                                onChange={(e) => {
                                  const restrictedValue = handleDigitInput(e, 2, 'minutes');
                                  e.target.value = restrictedValue;
                                  handleSuppliesTimeChange(`time${label}` as keyof SuppliesFormData, "minutes", restrictedValue);
                                }}
                                onBlur={(e) => {
                                  const paddedValue = formatTimeValue(e.target.value);
                                  if (paddedValue !== e.target.value) {
                                    e.target.value = paddedValue;
                                    handleSuppliesTimeChange(`time${label}` as keyof SuppliesFormData, "minutes", paddedValue);
                                  }
                                }}
                                className={`flex-1 sm:w-[4.3rem] font-semibold text-black border rounded-lg py-2 px-3 ${getInputStyling(`time${label}`, true)}`}
                                placeholder="MM"
                                min="0"
                                max="59"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </>
                  )}

                  {deliveryType == "anchorage" && (
                    <>
                      {["ETA"].map((label) => (
                        <div key={label}>
                          <label className="block text-white text-sm mb-2 uppercase">
                            vessel's {label}{["ETA", "ETB"].includes(label) ? '*' : ''}
                          </label>

                          <div className="flex flex-wrap gap-2">
                            {/* Date */}
                            <input
                              required
                              type="date"
                              name={`time${label}.date`}
                              value={getTimeField(suppliesFormData, `time${label}`).date}
                              min={
                                label === "ETB"
                                  ? suppliesFormData.timeETA.date
                                  : label === "ETC"
                                    ? suppliesFormData.timeETB.date
                                    : label === "ETD"
                                      ? suppliesFormData.timeETC.date
                                      : undefined
                              }
                              onChange={(e) =>
                                  handleSuppliesTimeChange(`time${label}` as keyof SuppliesFormData, "date", e.target.value)
                              }
                              className="flex-1 min-w-[8rem] bg-white text-[#A6A6A6] border border-[#A6A6A6] rounded-lg py-2 px-3"
                            />

                            {/* Time HH : MM */}
                            <div className="flex flex-1 gap-2 items-center">
                              <input
                                required
                                type="number"
                                name={`time${label}.hours`}
                                value={getTimeField(suppliesFormData, `time${label}`).hours}
                                onChange={(e) => {
                                  const restrictedValue = handleDigitInput(e, 2, 'hours');
                                  e.target.value = restrictedValue;
                                  handleSuppliesTimeChange(`time${label}` as keyof SuppliesFormData, "hours", restrictedValue);
                                }}
                                onBlur={(e) => {
                                  const paddedValue = formatTimeValue(e.target.value);
                                  if (paddedValue !== e.target.value) {
                                    e.target.value = paddedValue;
                                    handleSuppliesTimeChange(`time${label}` as keyof SuppliesFormData, "hours", paddedValue);
                                  }
                                }}
                                className={`flex-1 sm:w-16 text-[#A6A6A6] border rounded-lg py-2 px-3 ${getInputStyling(`time${label}`, true)}`}
                                placeholder="HH"
                                min="1"
                                max="23"
                              />
                              <span>:</span>
                              <input
                                required
                                type="number"
                                name={`time${label}.minutes`}
                                value={getTimeField(suppliesFormData, `time${label}`).minutes}
                                onChange={(e) => {
                                  const restrictedValue = handleDigitInput(e, 2, 'minutes');
                                  e.target.value = restrictedValue;
                                  handleSuppliesTimeChange(`time${label}` as keyof SuppliesFormData, "minutes", restrictedValue);
                                }}
                                onBlur={(e) => {
                                  const paddedValue = formatTimeValue(e.target.value);
                                  if (paddedValue !== e.target.value) {
                                    e.target.value = paddedValue;
                                    handleSuppliesTimeChange(`time${label}` as keyof SuppliesFormData, "minutes", paddedValue);
                                  }
                                }}
                                className={`flex-1 sm:w-[4.3rem] font-semibold text-black border rounded-lg py-2 px-3 ${getInputStyling(`time${label}`, true)}`}
                                placeholder="MM"
                                min="0"
                                max="59"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </>
                  )}
                </div>


                <div>
                  <div className="mb-2">
                    <label className="block text-white text-sm uppercase mb-2">
                      {dict?.lbs?.detailDescription}*
                    </label>
                    <div className="relative">
                      <textarea
                        required={serviceType.supplies}
                        name="description"
                        value={suppliesFormData.description}
                        onChange={handleSuppliesInputChange}
                        placeholder={dict?.lbs?.placeholderEnter}
                        rows={5}
                        className="w-full bg-white text-[#A6A6A6] border border-[#A6A6A6] rounded-lg py-2 px-3 appearance-none"
                      ></textarea>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Crew Transfer Section */}
            {serviceType.crewTransfer && (
              <div className="space-y-6 border-l-2 border-[#224471] pl-4 lg:w-[556px]">
                <h3 className="text-[#96C4FF] text-lg">
                  {" "}
                  {dict?.lbs?.crewTransfer}
                </h3>



                <div>
                  <label className="block text-white text-sm uppercase mb-2">
                    {dict?.lbs?.cityOfTransfer}*
                  </label>
                  <div className="relative">
                    <CreatableSelect
                      options={cityOptions}
                      value={
                        cityOptions.find((opt) => opt.value === crewTransferFormData.city) ||
                        (crewTransferFormData.city
                          ? { value: crewTransferFormData.city, label: crewTransferFormData.city }
                          : null)
                      }
                      onChange={(selected) =>
                        setCrewTransferFormData((prev) => ({
                          ...prev,
                          city: selected?.value || "",
                        }))
                      }
                      onCreateOption={(inputValue) =>
                        setCrewTransferFormData((prev) => ({
                          ...prev,
                          city: inputValue,
                        }))
                      }
                      placeholder={dict?.lbs?.selectPlaceholder}
                      className="react-select-container text-black"
                      classNamePrefix="react-select"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <label className="text-white text-sm uppercase">
                      {dict?.lbs?.destination}
                    </label>
                    <img
                      src="/images/info.png"
                      alt="Info"
                      className="w-4 h-4"
                    />
                  </div>
                  <div className="flex gap-4 mb-2">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="crewDeliveryType"
                        value="portTerminal"
                        checked={crewDeliveryType === "portTerminal"}
                        onChange={(e) => {
                          setCrewDeliveryType(e.target.value);
                          // Clear validation errors when switching delivery types
                          setValidationErrors([]);
                        }}
                        className="form-radio h-4 w-4 text-blue-500"
                      />
                      <span className="ml-2 text-white text-sm">
                        {dict?.lbs?.portTerminal}
                      </span>
                    </label>

                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="crewDeliveryType"
                        value="anchorage"
                        checked={crewDeliveryType === "anchorage"}
                        onChange={(e) => {
                          setCrewDeliveryType(e.target.value);
                          // Clear validation errors when switching delivery types
                          setValidationErrors([]);
                        }}
                        className="form-radio h-4 w-4 text-blue-500"
                      />
                      <span className="ml-2 text-white text-sm">
                        {" "}
                        {dict?.lbs?.anchorage}
                      </span>
                    </label>
                  </div>
                  <div className="relative">
                    <label className="block text-white text-sm uppercase mb-2">
                      {crewDeliveryType == "portTerminal"
                        ? `${dict?.lbs?.selectPortTerminal}*`
                        : `${dict?.lbs?.selectAnchorage}*`}
                    </label>
                    {crewDeliveryType === "portTerminal" ? (
                      <CreatableSelect
                        required
                        name="deliveryLocation"
                        value={
                          getPortTerminalGroupedOptions(crewTransferFormData.city)
                            .flatMap((group) => group.options)
                            .find((opt) => opt.value === crewTransferFormData.deliveryLocation) ||
                          (crewTransferFormData.deliveryLocation
                            ? { value: crewTransferFormData.deliveryLocation, label: crewTransferFormData.deliveryLocation }
                            : null)
                        }
                        onChange={(selected) =>
                          setCrewTransferFormData((prev) => ({
                            ...prev,
                            deliveryLocation: selected?.value || "",
                          }))
                        }
                        onCreateOption={(inputValue) =>
                          setCrewTransferFormData((prev) => ({
                            ...prev,
                            deliveryLocation: inputValue,
                          }))
                        }
                        options={getPortTerminalGroupedOptions(crewTransferFormData.city)}
                        placeholder={dict?.lbs?.selectPlaceholder}
                        className="react-select-container text-black"
                        classNamePrefix="react-select"
                        isSearchable
                      />
                    ) : (
                      <CreatableSelect
                        required
                        name="deliveryLocation"
                        value={
                          getAnchorageOptions(crewTransferFormData.city).find(
                            (opt) => opt.value === crewTransferFormData.deliveryLocation
                          ) ||
                          (crewTransferFormData.deliveryLocation
                            ? { value: crewTransferFormData.deliveryLocation, label: crewTransferFormData.deliveryLocation }
                            : null)
                        }
                        onChange={(selected) =>
                          setCrewTransferFormData((prev) => ({
                            ...prev,
                            deliveryLocation: selected?.value || "",
                          }))
                        }
                        onCreateOption={(inputValue) =>
                          setCrewTransferFormData((prev) => ({
                            ...prev,
                            deliveryLocation: inputValue,
                          }))
                        }
                        options={getAnchorageOptions(crewTransferFormData.city)}
                        placeholder={dict?.lbs?.selectPlaceholder}
                        className="react-select-container text-black"
                        classNamePrefix="react-select"
                        isSearchable
                      />
                    )}
                    <ChevronDown className="absolute right-3 top-[70%] transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  </div>
                </div>
                <div>
                  <label className="block text-white text-sm uppercase mb-2">
                    {dict?.lbs?.numberOfCrew}*
                  </label>
                  <div className="relative">
                    <CreatableSelect
                      required
                      name="numberOfCrew"
                      value={
                        numberOfCrewOptions.find(
                          (opt) => opt.value === crewTransferFormData.numberOfCrew
                        ) ||
                        (crewTransferFormData.numberOfCrew
                          ? { value: crewTransferFormData.numberOfCrew, label: crewTransferFormData.numberOfCrew }
                          : null)
                      }
                      onChange={(selected) =>
                        setCrewTransferFormData((prev) => ({
                          ...prev,
                          numberOfCrew: selected?.value || "",
                        }))
                      }
                      onCreateOption={(inputValue) =>
                        setCrewTransferFormData((prev) => ({
                          ...prev,
                          numberOfCrew: inputValue,
                        }))
                      }
                      options={numberOfCrewOptions}
                      className="react-select-container text-black"
                      classNamePrefix="react-select"
                      placeholder={dict?.lbs?.selectPlaceholder}
                      isSearchable
                    />
                  </div>
                </div>
                <div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-2">
                    {/* Date */}
                    <div>
                      <label className="block text-white text-sm uppercase mb-2">
                        {dict?.lbs?.date}*
                      </label>
                      <input
                        required
                        type="date"
                        name="date"
                        value={crewTransferFormData.date}
                        onChange={handleCrewTransferInputChange}
                        className="w-full min-w-[8rem] bg-white text-[#A6A6A6] border border-[#A6A6A6] rounded-lg py-2 px-3"
                      />
                    </div>

                    {/* Load Time */}
                    <div>
                      <label className="block text-white text-sm uppercase mb-2">
                        {dict?.lbs?.launchLoadoutTime}*
                      </label>
                      {/* {crewDeliveryType === "portTerminal" && (
        <p className="text-xs text-blue-300 mb-2">
          Note: Time sequence must be ETA &lt; ETB &lt; Launch Loadout &lt; ETC &lt; ETD
        </p>
      )} */}
                      <div className="flex gap-2 sm:justify-end">
                        <input
                          required
                          type="number"
                          name="LoadTime.hours"
                          value={crewTransferFormData.LoadTime.hours}
                          onChange={(e) => {
                            const restrictedValue = handleDigitInput(e, 2, 'hours');
                            e.target.value = restrictedValue;
                            handleCrewTransferTimeChange("LoadTime", "hours", restrictedValue);
                            // Additional validation for launch load out time sequence
                            if (crewDeliveryType === "portTerminal") {
                              const currentData = { ...crewTransferFormData, LoadTime: { ...crewTransferFormData.LoadTime, hours: restrictedValue } };
                              const timeErrors = validateTimeSequence(currentData, false);
                              if (timeErrors.length > 0) {
                                toast.error(timeErrors[0], {
                                  duration: 3000,
                                  position: "top-center",
                                });
                              }
                            }
                          }}
                          onBlur={(e) => {
                            const paddedValue = formatTimeValue(e.target.value);
                            if (paddedValue !== e.target.value) {
                              e.target.value = paddedValue;
                              handleCrewTransferTimeChange("LoadTime", "hours", paddedValue);
                            }
                          }}
                          className={`flex-1 sm:w-16 text-[#A6A6A6] border rounded-lg py-2 px-3 ${getInputStyling("LoadTime", false)}`}
                          placeholder="HH"
                          min="0"
                          max="23"
                        />
                        <span>:</span>
                        <input
                          required
                          type="number"
                          name="LoadTime.minutes"
                          value={crewTransferFormData.LoadTime.minutes}
                          onChange={(e) => {
                            const restrictedValue = handleDigitInput(e, 2, 'minutes');
                            e.target.value = restrictedValue;
                            handleCrewTransferTimeChange("LoadTime", "minutes", restrictedValue);
                            // Additional validation for launch load out time sequence
                            if (crewDeliveryType === "portTerminal") {
                              const currentData = { ...crewTransferFormData, LoadTime: { ...crewTransferFormData.LoadTime, minutes: restrictedValue } };
                              const timeErrors = validateTimeSequence(currentData, false);
                              if (timeErrors.length > 0) {
                                toast.error(timeErrors[0], {
                                  duration: 3000,
                                  position: "top-center",
                                });
                              }
                            }
                          }}
                          onBlur={(e) => {
                            const paddedValue = formatTimeValue(e.target.value);
                            if (paddedValue !== e.target.value) {
                              e.target.value = paddedValue;
                              handleCrewTransferTimeChange("LoadTime", "minutes", paddedValue);
                            }
                          }}
                          className={`flex-1 sm:w-[4.3rem] font-semibold text-black border rounded-lg py-2 px-3 ${getInputStyling("LoadTime", false)}`}
                          placeholder="MM"
                          min="0"
                          max="59"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Vessel Times */}
                  <div className="grid grid-cols-1 gap-4">
                    {crewDeliveryType == "portTerminal" && (
                      <>
                        <div className="mb-4 p-3 bg-blue-900/30 border border-blue-500/50 rounded-lg">
                          <p className="text-sm text-blue-300">
                            <strong>Time Sequence Requirement:</strong> ETA → Launch Loadout Time → ETB → ETC → ETD
                          </p>
                          <p className="text-xs text-blue-200 mt-1">
                            Each time must be after the previous one in the sequence
                          </p>
                        </div>
                        {["ETA", "ETB", "ETC", "ETD"].map((label) => (
                          <div key={label}>
                            <label className="block text-white text-sm mb-2 uppercase">
                              vessel's {label}{["ETA", "ETB"].includes(label) ? "*" : ""}
                            </label>
                            <div className="flex flex-wrap gap-2 items-center">
                              {/* Date */}
                              <input
                                required={["ETA", "ETB"].includes(label)}
                                type="date"
                                name={`time${label}.date`}
                                value={getTimeField(crewTransferFormData, `time${label}`).date}
                                min={
                                  label === "ETB"
                                    ? crewTransferFormData.timeETA.date
                                    : label === "ETC"
                                      ? crewTransferFormData.timeETB.date
                                      : label === "ETD"
                                        ? crewTransferFormData.timeETC.date
                                        : undefined
                                }
                                onChange={(e) =>
                                  handleCrewTransferTimeChange(
                                    `time${label}` as keyof CrewTransferFormData,
                                    "date",
                                    e.target.value
                                  )
                                }
                                className="flex-1 min-w-[8rem] bg-white text-[#A6A6A6] border border-[#A6A6A6] rounded-lg py-2 px-3"
                              />

                              {/* Time HH : MM */}
                              <div className="flex flex-1 gap-2 items-center">
                                <input
                                  required={["ETA", "ETB"].includes(label)}
                                  type="number"
                                  name={`time${label}.hours`}
                                  value={getTimeField(crewTransferFormData, `time${label}`).hours}
                                  onChange={(e) => {
                                    // Check sequence requirement first
                                    if (!checkSequenceRequirement(`time${label}`, crewTransferFormData, false)) {
                                      return;
                                    }
                                    const restrictedValue = handleDigitInput(e, 2, 'hours');
                                    e.target.value = restrictedValue;
                                    handleCrewTransferTimeChange(
                                      `time${label}` as keyof CrewTransferFormData,
                                      "hours",
                                      restrictedValue
                                    );
                                  }}
                                  onBlur={(e) => {
                                    const paddedValue = formatTimeValue(e.target.value);
                                    if (paddedValue !== e.target.value) {
                                      e.target.value = paddedValue;
                                      handleCrewTransferTimeChange(
                                        `time${label}` as keyof CrewTransferFormData,
                                        "hours",
                                        paddedValue
                                      );
                                    }
                                  }}
                                  className={`flex-1 sm:w-16 text-[#A6A6A6] border rounded-lg py-2 px-3 ${getInputStyling(`time${label}`, false)}`}
                                  placeholder="HH"
                                  min="0"
                                  max="23"
                                />
                                <span>:</span>
                                <input
                                  required={["ETA", "ETB"].includes(label)}
                                  type="number"
                                  name={`time${label}.minutes`}
                                  value={getTimeField(crewTransferFormData, `time${label}`).minutes}
                                  onChange={(e) => {
                                    // Check sequence requirement first
                                    if (!checkSequenceRequirement(`time${label}`, crewTransferFormData, false)) {
                                      return;
                                    }
                                    const restrictedValue = handleDigitInput(e, 2, 'minutes');
                                    e.target.value = restrictedValue;
                                    handleCrewTransferTimeChange(
                                      `time${label}` as keyof CrewTransferFormData,
                                      "minutes",
                                      restrictedValue
                                    );
                                  }}
                                  onBlur={(e) => {
                                    const paddedValue = formatTimeValue(e.target.value);
                                    if (paddedValue !== e.target.value) {
                                      e.target.value = paddedValue;
                                      handleCrewTransferTimeChange(
                                        `time${label}` as keyof CrewTransferFormData,
                                        "minutes",
                                        paddedValue
                                      );
                                    }
                                  }}
                                  className={`flex-1 sm:w-[4.3rem] font-semibold text-black border rounded-lg py-2 px-3 ${getInputStyling(`time${label}`, false)}`}
                                  placeholder="MM"
                                  min="0"
                                  max="59"
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </>
                    )}

                    {crewDeliveryType == "anchorage" && (
                      <>
                        {["ETA"].map((label) => (
                          <div key={label}>
                            <label className="block text-white text-sm mb-2 uppercase">
                              vessel's {label}{["ETA", "ETB"].includes(label) ? "*" : ""}
                            </label>
                            <div className="flex flex-wrap gap-2 items-center">
                              {/* Date */}
                              <input
                                required
                                type="date"
                                name={`time${label}.date`}
                                value={getTimeField(crewTransferFormData, `time${label}`).date}
                                min={
                                  label === "ETB"
                                    ? crewTransferFormData.timeETA.date
                                    : label === "ETC"
                                      ? crewTransferFormData.timeETB.date
                                      : label === "ETD"
                                        ? crewTransferFormData.timeETC.date
                                        : undefined
                                }
                                onChange={(e) =>
                                  handleCrewTransferTimeChange(
                                    `time${label}` as keyof CrewTransferFormData,
                                    "date",
                                    e.target.value
                                  )
                                }
                                className="flex-1 min-w-[8rem] bg-white text-[#A6A6A6] border border-[#A6A6A6] rounded-lg py-2 px-3"
                              />

                              {/* Time HH : MM */}
                              <div className="flex flex-1 gap-2 items-center">
                                <input
                                  required
                                  type="number"
                                  name={`time${label}.hours`}
                                  value={getTimeField(crewTransferFormData, `time${label}`).hours}
                                  onChange={(e) => {
                                    const restrictedValue = handleDigitInput(e, 2, 'hours');
                                    e.target.value = restrictedValue;
                                    handleCrewTransferTimeChange(
                                      `time${label}` as keyof CrewTransferFormData,
                                      "hours",
                                      restrictedValue
                                    );
                                  }}
                                  onBlur={(e) => {
                                    const paddedValue = formatTimeValue(e.target.value);
                                    if (paddedValue !== e.target.value) {
                                      e.target.value = paddedValue;
                                      handleCrewTransferTimeChange(
                                        `time${label}` as keyof CrewTransferFormData,
                                        "hours",
                                        paddedValue
                                      );
                                    }
                                  }}
                                  className={`flex-1 sm:w-16 text-[#A6A6A6] border rounded-lg py-2 px-3 ${getInputStyling(`time${label}`, false)}`}
                                  placeholder="HH"
                                  min="1"
                                  max="23"
                                />
                                <span>:</span>
                                <input
                                  required
                                  type="number"
                                  name={`time${label}.minutes`}
                                  value={getTimeField(crewTransferFormData, `time${label}`).minutes}
                                  onChange={(e) => {
                                    const restrictedValue = handleDigitInput(e, 2, 'minutes');
                                    e.target.value = restrictedValue;
                                    handleCrewTransferTimeChange(
                                      `time${label}` as keyof CrewTransferFormData,
                                      "minutes",
                                      restrictedValue
                                    );
                                  }}
                                  onBlur={(e) => {
                                    const paddedValue = formatTimeValue(e.target.value);
                                    if (paddedValue !== e.target.value) {
                                      e.target.value = paddedValue;
                                      handleCrewTransferTimeChange(
                                        `time${label}` as keyof CrewTransferFormData,
                                        "minutes",
                                        paddedValue
                                      );
                                    }
                                  }}
                                  className={`flex-1 sm:w-[4.3rem] font-semibold text-black border rounded-lg py-2 px-3 ${getInputStyling(`time${label}`, false)}`}
                                  placeholder="MM"
                                  min="0"
                                  max="59"
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </>
                    )}
                  </div>
                </div>


              </div>
            )}
          </div>

          {validationErrors.length > 0 && (
            <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
              <h3 className="font-bold mb-2">{dict?.lbs?.validationHeader}</h3>
              <ul className="list-disc pl-5">
                {validationErrors.map((error, index) => (
                  <li key={index}>{error}</li>
                ))}
              </ul>
            </div>
          )}
          <div className="flex justify-center">
            <button
              type="submit"
              // onClick={handleNextClick}
              className="w-[50%] bg-blue-500 text-white rounded-lg py-3 mt-8 hover:bg-blue-600 transition-colors font-medium"
            >
              {dict?.lbs?.nextButton}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CrewSupplierForm;
