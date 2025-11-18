import axios from "axios";

const API = axios.create({
  baseURL: "https://app.tablecrm.com/api/v1",
});

export const apiGet = async (url, token, params = {}) => {
  const res = await API.get(url, {
    params: {
      token,
      ...params,
    },
  });
  return res.data;
};

export const apiPost = async (url, token, data) => {
  const res = await API.post(url, data, {
    params: { token },
  });
  return res.data;
};
