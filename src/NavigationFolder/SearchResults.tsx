import { useState, useEffect } from "react";
import API from "../api";
import { useSearchParams } from "react-router-dom"; // Для чтения параметра из URL
import ProductCard from "../AllProductsPage_Folder/ProductCard";
import { type Product } from "../api";

function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("query"); // Получаем значение 'query' из URL

  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Останавливаемся, если поисковый запрос пуст
    if (!query) {
      setTimeout(() => {
        setResults((prev) => (prev.length > 0 ? [] : prev));
        setLoading(false);
      }, 0);
      return;
    }

    const timerId = setTimeout(() => {
      setLoading(true);
      setError(null);

      API.get("/products", {
        params: { search: query },
      })
        .then((response) => {
          setResults(response.data);
        })
        .catch((err) => {
          console.error("Ошибка при получении данных поиска:", err);
          setError("Не удалось выполнить поиск. Ошибка сервера.");
        })
        .finally(() => {
          setLoading(false);
        });
    }, 0);

    return () => clearTimeout(timerId);
  }, [query]); // Зависимость: перезапускать поиск при изменении query в URL

  if (loading) {
    return <h1>Ищем товары по запросу "{query}"...</h1>;
  }
  if (error) {
    return <h1 style={{ color: "red" }}>Ошибка: {error}</h1>;
  }

  return (
    <div className="main-shop">
      <h1>Результаты поиска для: "{query}"</h1>
      {results.length === 0 ? (
        <p>К сожалению, по вашему запросу ничего не найдено.</p>
      ) : (
        <div className="post sr-spaced">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchResults;
