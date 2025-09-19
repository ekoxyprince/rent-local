import axios from "axios";
export const baseURL = "https://www.rentlocalhawaii.com";

const request = axios.create({
  baseURL: baseURL,
});
request.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    console.log("Request:", config);
    return config;
  },
  (error) => {
    console.log("Request Error:", error);
    return Promise.reject(error);
  }
);
export const fetchApi = async (path, options) => {
  try {
    const resp = await request.get(path, options);
    return resp.data;
  } catch (error) {
    throw new Error(error.response?.data.data.msg || error.message);
  }
};

export const postApi = async (path, data, options) => {
  try {
    const resp = await request.post(path, data, options);
    return resp.data;
  } catch (error) {
    console.log(error);
    throw new Error(error.response?.data.data.msg || error.message);
  }
};
export const patchApi = async (path, data, options) => {
  try {
    const resp = await request.patch(path, data, options);
    return resp.data;
  } catch (error) {
    throw new Error(error.response?.data.data.msg || error.message);
  }
};
export const deleteApi = async (path, options) => {
  try {
    const resp = await request.delete(path, options);
    return resp.data;
  } catch (error) {
    throw new Error(error.response?.data.data.msg || error.message);
  }
};
