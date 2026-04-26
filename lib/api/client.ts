import axios from "axios";

const mealDbApiBaseUrl = process.env.NEXT_PUBLIC_MEALDB_API_BASE_URL;

if (!mealDbApiBaseUrl) {
  throw new Error("Missing environment variable: NEXT_PUBLIC_MEALDB_API_BASE_URL");
}

export const mealDbClient = axios.create({
  baseURL: mealDbApiBaseUrl,
  timeout: 15000,
});
