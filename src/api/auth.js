import { axiosInstance } from "../lib/axios";

import { loginSchema, registerSchema } from "../validations/auth.schema";

export const login = async (email, password) => {
  const validatedData = loginSchema.parse({ email, password });
  const response = await axiosInstance.post("/auth/login", validatedData);
  return response.data;
};

export const register = async (userData) => {
  const validatedData = registerSchema.parse(userData);
  const response = await axiosInstance.post("/auth/signup", validatedData);
  return response.data;
};

export const completeProfile = async ({ phone, address, profileImage }) => {
  const formData = new FormData();
  formData.append("phone", phone);
  formData.append("address", address);
  if (profileImage) {
    formData.append("profileImage", profileImage);
  }

  const response = await axiosInstance.put("/auth/complete-profile", formData);
  return response.data;
};

export const updateProfile = async ({ fullname, email, phoneNumber, profileImage }) => {
  const formData = new FormData();
  formData.append("fullname", fullname);
  formData.append("email", email);
  if (phoneNumber) {
    formData.append("phoneNumber", phoneNumber);
  }
  if (profileImage) {
    formData.append("profileImage", profileImage);
  }

  const response = await axiosInstance.put("/auth/profile", formData);
  return response.data;
};

export const logout = async () => {
  await axiosInstance.post("/auth/logout");
};

export const getCurrentUser = async () => {
  const response = await axiosInstance.get("/auth/me");
  return response.data.user;
};
