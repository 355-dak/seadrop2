
'use client'
import { observable } from "@legendapp/state";
export const formData$ = observable({
  formData: {
    launchBoatDataSuppliers: "",
    launchBoatDataForCrew: "",
    agentsDataSuppliers: "",
    agentsDataForCrew: "",
    suppliersDataList: [],
    user_id: localStorage.getItem("seaDropId"),
    DataFor: "",
    shipmentStatus: "",
    payment_type: "",
    paymentStatus: "",
    paymentMethod: "",
  },
  dashboard: {
    ordrerCount: {},
    data: [],
  },
  payment: {},
  topUp: "topUp",
});
