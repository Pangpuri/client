import axios from "axios";

const api = axios.create({
  baseURL: "/api", // ใช้ proxy ที่เราตั้ง
});

export default api;
