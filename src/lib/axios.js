import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL||"http://localhost:5000/api",
  withCredentials: true, // by adding this field browser will send the cookies to server automatically, on every single req
});
