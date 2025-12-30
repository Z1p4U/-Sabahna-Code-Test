import axios from "axios";
import { environment } from "./environment";

export const http = axios.create({
  baseURL: environment.API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});
