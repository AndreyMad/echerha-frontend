import axios from "axios";

const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

httpClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

httpClient.interceptors.response.use(
  (response) => {
    const { data } = response;

    // Temporary
    // Only unwrap data for non-paginated responses
    if (data && typeof data === "object" && !Array.isArray(data) && Array.isArray(data.data) && !data.meta) {
      response.data = data.data;
    }

    return response;
  },
  (error) => {
    return Promise.reject(error);
  },
);

export default httpClient;
