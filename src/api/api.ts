import axios from "axios";

const CreateInstance = () => {
  const instance = axios.create({
    baseURL: process.env.API_URL,
    headers: {
      "Content-Type": "application/json",
    },
  });

  instance.interceptors.response.use(
    (response) => response,
    (error) => {
      throw error;
    },
  );

  instance.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem("token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => {
      throw error;
    },
  );
  return instance;
};

const defaultApi = CreateInstance();

export class InstanceDefaultApi {
  static api = defaultApi;
}
