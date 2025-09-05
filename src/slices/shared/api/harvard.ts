import { HARVARD_API_BASE_URL, HARVARD_API_KEY } from "@/slices/shared/config";
import axios from "axios";

export const harvardAPI = axios.create({
  baseURL: HARVARD_API_BASE_URL,
  params: {
    apikey: HARVARD_API_KEY,
  },
});
