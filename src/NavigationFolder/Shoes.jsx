import React, { useState, useEffect } from "react";
import axios from "axios";
import "../App.css";
import ProductCard from "../AllProductsPage_Folder/ProductCard";
// Импортируем новый компонент

function Shoes() {
  // 1. Оставляем только состояния, связанные с загрузкой и списком товаров
  const [allShoes, setAllShoes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // !!! УДАЛЯЕМ ВСЕ, ЧТО КАСАЕТСЯ HOVER-ЭФФЕКТА:
  // const [isHovered, setIsHovered] = useState(false);
  // const imageFolderPath = `/images/${product.name}`;
  // const currentImage = isHovered ? product.image2 : product.image1;
  // const imageSrc = `${imageFolderPath}/${currentImage}`;

  // 2. Хук useEffect для выполнения запроса
  useEffect(() => {
    // Указываем правильный адрес и порт бэкенда!
    // const API_URL = "http://localhost:4029/api/products/shoes";
    const API_URL = "http://localhost:4032/api/products?search=Кроссовки";

    axios
      .get(API_URL)
      .then((response) => {
        // Если запрос успешен (статус 200 OK)
        setAllShoes(response.data);
        setError(null); // Сбрасываем ошибку, если она была
      })
      .catch((err) => {
        // Если возникла ошибка (например, сервер не отвечает)
        console.error("Ошибка при получении данных:", err);
        setError("Не удалось загрузить товары с сервера.");
      })
      .finally(() => {
        // Этот блок выполняется после .then или .catch
        setLoading(false);
      });
  }, []); // Пустой массив зависимостей означает, что запрос выполнится один раз при загрузке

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
      {allShoes.length === 0 ? (
        <p>Нет доступных товаров.</p>
      ) : (
        <div className="post sr-spaced">
          {allShoes.map((product) => (
            // Используем новый компонент для каждой карточки
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Shoes;
