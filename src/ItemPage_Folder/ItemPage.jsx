// ItemPage.jsx
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom"; // Хук для получения ID из URL
import axios from "axios";
import AddToCart from "../AddToCart";
import ChooseSize from "./ChooseSize";
import AddAmountOfItem from "./AddAmountOfItem";
import "../App.css";

function ItemPage() {
  // Получаем динамический параметр 'id' из маршрута /item/:id
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ✅ НОВОЕ СОСТОЯНИЕ: Хранит имя файла, отображаемого как главное изображение
  const [mainImage, setMainImage] = useState(null);

  useEffect(() => {
    // Запрос конкретного товара по его ID
    const API_URL = `http://localhost:4032/api/products/${id}`;

    axios
      .get(API_URL)
      .then((response) => {
        const productData = response.data;
        setProduct(productData);
        setError(null);

        // ✅ ИСПРАВЛЕНИЕ: Используем первый URL из массива images
        if (productData.images && productData.images.length > 0) {
          setMainImage(productData.images[0]);
        }
      })
      .catch((err) => {
        console.error(`Ошибка при получении товара ID ${id}:`, err);
        setError("Товар не найден или ошибка сервера.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]); // Зависимость от 'id' гарантирует, что запрос повторится, если ID изменится

  // // ✅ ФУНКЦИЯ-ОБРАБОТЧИК: меняет главное изображение
  // const handleThumbnailClick = (imageName) => {
  //   setMainImage(imageName);
  // };

  if (loading) return <h1>Загрузка деталей товара...</h1>;
  if (error) return <h1 style={{ color: "red" }}>Ошибка: {error}</h1>;
  if (!product) return <h1>Товар не найден.</h1>;

  // Собираем полный URL для главного изображения
  // const mainImageUrl = mainImage ? `/images/${product.name}/${mainImage}` : "";

  // const allImages = [
  //   product.image1,
  //   product.image2,
  //   product.image3,
  //   product.image4,
  // ].filter((name) => name);

  // ✅ 1. МЫ ИСПОЛЬЗУЕМ МАССИВ ГОТОВЫХ URL: product.images
  const allImageUrls = product.images || [];

  // ✅ 2. СОСТОЯНИЕ mainImage должно хранить *URL*, а не имя файла.
  // Если product загружен, но mainImage (URL) не установлен, берем первый URL.
  // Эту логику лучше перенести в useEffect, но для простоты:
  const currentMainImage = mainImage || allImageUrls[0];

  // ✅ 3. ФУНКЦИЯ-ОБРАБОТЧИК: теперь принимает URL
  const handleThumbnailClick = (imageUrl) => {
    setMainImage(imageUrl);
  };

  return (
    <div>
      <div className="itemdisplay">
        {/* 1. КОНТЕЙНЕР ДЛЯ ВСЕХ ИЗОБРАЖЕНИЙ */}
        <div className="ImgsContainer">
          {/* 1. ГЛАВНОЕ ИЗОБРАЖЕНИЕ (ИСПОЛЬЗУЕТ СОСТОЯНИЕ) */}
          <div className="MainImageWrapper">
            {currentMainImage && (
              <img
                src={currentMainImage} // ✅ Используем готовый URL
                alt={product.name}
                className="main-product-image"
              />
            )}
          </div>

          {/* 2. СЕТКА МИНИАТЮР (ИСПОЛЬЗУЕТ .map) */}
          <div className="ThumbnailsGrid">
            {allImageUrls.map(
              (
                imageUrl,
                index // ✅ Проходим по URL
              ) => (
                <img
                  key={index} // Используем индекс как ключ, если нет уникальных ID
                  src={imageUrl} // ✅ Используем готовый URL Cloudinary
                  alt={product.name + index}
                  className={`thumbnail-img ${
                    imageUrl === currentMainImage ? "active" : "" // ✅ Сравниваем по URL
                  }`}
                  onClick={() => handleThumbnailClick(imageUrl)} // ✅ Обработчик клика!
                />
              )
            )}
          </div>
        </div>

        {/* 2. БЛОК ОПИСАНИЯ (остается в том же виде) */}
        <div className="description">
          <h1>{product.name}</h1>
          <span className="money">€{product.price} EUR</span>

          <div className="product_tax">
            <a href="">Стоимость доставки </a>
            рассчитывается при оформлении заказа.
          </div>

          <p>{product.be}</p>
          {/* ... остальное описание и кнопка ... */}
          <ChooseSize />
          <AddAmountOfItem />
          <AddToCart product={product} />
        </div>
      </div>
    </div>
  );
}

export default ItemPage;
