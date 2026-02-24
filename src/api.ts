import axios from "axios";
export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  images: string[];
  amountInStock: number;
}

// МЕНЯЕМ ПОРТ ТОЛЬКО ЗДЕСЬ
const PORT = 4033;

const API = axios.create({
  baseURL: `http://localhost:${PORT}/api`,
});

// Теперь создаем типизированные функции для запросов
export const getProducts = () => API.get<Product[]>("/products");
// TS теперь знает, что тут вернется МАССИВ товаров

export const getProductById = (id: number) =>
  API.get<Product>(`/products/${id}`);
// TS знает, что тут вернется ОДИН товар
export default API;
