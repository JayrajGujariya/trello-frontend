import { VITE_API_URL } from "@/config/env";
import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: VITE_API_URL,
  withCredentials: true,
});


// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });