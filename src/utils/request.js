import axios from "axios";
import store from "@/store";

const service = axios.create({
  baseURL: process.env.VUE_APP_BASE_API,
  timeout: 23000,
});

service.interceptors.request.use(
  function (config) {
    config.headers = {};

    return config;
  },
  function (error) {
    return error;
  }
);
service.interceptors.response.use(
  function (res) {
    if (res.data.code === 200) {
      return res.data;
    } else {
      if (res.data.msg == "Token error") {
        store.dispatch("warningd", true);
      } else {
      }
      return Promise.reject(res.data.msg);
    }
  },
  function (error) {
    return Promise.reject(error);
  }
);

export default service;
