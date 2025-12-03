'use client'

import axios from "axios";
import { API_URLS } from "./Urls";

const getAuthToken = () => {
  return localStorage.getItem("seaDropToken");
};

export const signupUser = async (formData: FormData) => {
  try {
    const response = await axios.post(API_URLS.SIGNUP, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error: any) {
    throw error.response?.data || { message: "Something went wrong" };
  }
};

export const loginUser = async (credentials: {
  email: string;
  password: string;
}) => {
  try {
    const response = await axios.post(API_URLS.LOGIN, credentials);
    return response.data;
  } catch (error: any) {
    throw error.response?.data || { message: "Login failed" };
  }
};
export const submitBoatForm = async (formData: any) => {
  try {
    const response = await axios.post(API_URLS.submitForm, formData, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getAuthToken()}`,
      },
    });
    return response.data;
  } catch (error: any) {
    throw error.response?.data;
  }
};
export const updateUserForm = async (userId: Number, payload: any) => {
  try {
    const response = await axios.post(
      API_URLS.genralSettingForm(userId),
      payload,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getAuthToken()}`,
        },
      }
    );
    return response.data;
  } catch (error: any) {
    throw error.response?.data || { message: "Update failed" };
  }
};
// Update User Password
export const updateUserPassword = async (email: any,) => {
  try {
    const response = await axios.post(
      API_URLS.updatePassword,
      {email},
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getAuthToken()}`,
        },
      }
    );
    return response.data;
  } catch (error: any) {
    throw error.response?.data || { message: "Update failed" };
  }
};
export const getUserData = async (userId: number) => {
  try {
    const response = await axios.get(API_URLS.getGenralSettingForm(userId), {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getAuthToken()}`,
      },
    });
    return response.data;
  } catch (error: any) {
    throw error.response?.data || { message: "Failed to fetch user data" };
  }
};

// Delete Account
export const deleteUserAccount = async () => {
  try {
    const response = await axios.get(API_URLS.deleteAccount, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getAuthToken()}`,
      },
    });
    return response.data;
  } catch (error: any) {
    throw error.response?.data || { message: "Failed to fetch user data" };
  }
};
export const notifictions = async () => {
  try {
    const response = await axios.get(API_URLS.notifications, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getAuthToken()}`,
      },
    });
    return response.data;
  } catch (error: any) {
    throw error.response?.data || { message: "Failed to fetch user data" };
  }
};

export const GetDashboardOrderCount = async (user_id: any) => {
  try {
    const response = await axios.get(API_URLS.getOrderCount(user_id), {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getAuthToken()}`,
      },
    });
    return response.data;
  } catch (error: any) {
    throw error.response?.data;
  }
};

export const GetDashboardOrders = async (user_id: any) => {
  try {
    const response = await axios.get(API_URLS.getOorders(user_id), {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getAuthToken()}`,
      },
    });
    return response.data;
  } catch (error: any) {
    throw error.response?.data;
  }
};

export const submitPaymentDetails = async (paymentDetails: any) => {
  try {
    const response = await axios.post(API_URLS.submitPayment, paymentDetails, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getAuthToken()}`,
      },
    });
    return response.data;
  } catch (error: any) {
    throw error.response?.data;
  }
};

export const submitTopUpDetails = async (paymentDetails: any) => {
  try {
    const response = await axios.post(API_URLS.submitTopUp, paymentDetails, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getAuthToken()}`,
      },
    });
    return response.data;
  } catch (error: any) {
    throw error.response?.data;
  }
};
