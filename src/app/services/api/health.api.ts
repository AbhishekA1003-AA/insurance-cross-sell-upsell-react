import axios from "axios";

export interface HealthResponse {
    status: string;
    message?: string;
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const BACKEND_BASE_URL = API_BASE_URL.replace(/\/api\/?$/, "");

export const healthApi = {
    check: async (): Promise<HealthResponse> => {
        const response = await axios.get<HealthResponse>(
            `${BACKEND_BASE_URL}/health`,
            {
                timeout: 5000,
            },
        );

        return response.data;
    },
};