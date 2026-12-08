import axios, {
    AxiosError,
    type AxiosResponse,
    type InternalAxiosRequestConfig,
} from "axios";

import { API_HEADERS, API_TIMEOUT } from "./api.constants";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const apiClient = axios.create({
    baseURL: API_BASE_URL,
    timeout: API_TIMEOUT,
    headers: API_HEADERS,
});

/*
|--------------------------------------------------------------------------
| Request Interceptor
|--------------------------------------------------------------------------
*/

apiClient.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        // Future authentication token integration will go here.
        // Example:
        // const token = localStorage.getItem("accessToken");
        // if (token) config.headers.Authorization = `Bearer ${token}`;

        return config;
    },
    (error: AxiosError) => {
        return Promise.reject(error);
    },
);

/*
|--------------------------------------------------------------------------
| Response Interceptor
|--------------------------------------------------------------------------
*/

apiClient.interceptors.response.use(
    (response: AxiosResponse) => {
        return response;
    },
    (error: AxiosError) => {
        if (error.response) {
            // Server returned an HTTP error response
            console.error("API Error:", {
                status: error.response.status,
                data: error.response.data,
            });
        } else if (error.request) {
            // Request was sent but no response received
            console.error("Network Error: No response received");
        } else {
            // Request configuration error
            console.error("Request Error:", error.message);
        }

        return Promise.reject(error);
    },
);