import { useState, useEffect } from "react";
import "./AllProducts.css";
import ProductCard from "./ProductCard.tsx"; // Импортируем новый компонент
import { getProducts, type Product } from "../api";

function Products() {
  // 1. ТИПИЗИРУЕМ СОСТОЯНИЯ
  // <Product[]> говорит TS: "Тут будет массив объектов типа Product"
  const [products, setProducts] = useState<Product[]>([]);

  // <boolean> — здесь будет только true или false
  const [loading, setLoading] = useState<boolean>(true);

  // <string | null> — тут либо текст ошибки, либо ничего (null)
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Используем нашу готовую функцию из api.ts
    getProducts()
      .then((response) => {
        // TS теперь знает, что response.data — это массив Product[]
        setProducts(response.data);
        setError(null);
      })
      .catch((err) => {
        console.error("Ошибка:", err);
        setError("Не удалось загрузить товары.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // 3. Условный рендеринг: отображение статуса (без изменений)
  if (loading) {
    return <h1>Загрузка товаров...</h1>;
  }
  if (error) {
    return <h1 style={{ color: "red" }}>Ошибка: {error}</h1>;
  }

  // 4. Рендеринг данных
  return (
    <div className="main-shop ">
      {/* <h1>Каталог товаров</h1> */}
      {products.length === 0 ? (
        <p>Нет доступных товаров.</p>
      ) : (
        <div className="post sr-spaced">
          {products.map((product) => (
            // Используем новый компонент для каждой карточки
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Products;
