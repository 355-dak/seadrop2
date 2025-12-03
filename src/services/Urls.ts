export const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://seadropbackend.hexafume.com/api";
  // "https://seadropnew.aspiranttechnologies.net/public/api";
// export const BASE_URL =
//   "https://lime-stinkbug-754807.hostingersite.com/seadrop/public/api";

export const API_URLS = {
  SIGNUP: `${BASE_URL}/register`,
  LOGIN: `${BASE_URL}/login`,
  updatePassword: `${BASE_URL}/reset-password`,
  submitForm: `${BASE_URL}/shipments`,
  submitPayment: `${BASE_URL}/payment`,
  submitTopUp: `${BASE_URL}/topup`,
  notifications: `${BASE_URL}/notifications`,
  deleteAccount:`${BASE_URL}/deleteAccount`,
  genralSettingForm: (user_id: any) => `${BASE_URL}/users/${user_id}/settings`,
  getGenralSettingForm: (user_id: any) =>
    `${BASE_URL}/users/${user_id}/settings`,
  getOrderCount: (user_id: any) => `${BASE_URL}/count/${user_id}`,
  getOorders: (user_id: any) => `${BASE_URL}/shipments/data/${user_id}`,
};












