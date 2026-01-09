import axios from "axios";

// МЕНЯЕМ ПОРТ ТОЛЬКО ЗДЕСЬ
const PORT = 4033;

const API = axios.create({
  baseURL: `http://localhost:${PORT}/api`,
});

export default API;
