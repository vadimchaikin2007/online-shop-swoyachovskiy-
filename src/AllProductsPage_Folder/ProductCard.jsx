// ProductCard.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import AddToCart from "../AddToCart"; // Если используется

function ProductCard({ product }) {
  // 1. Состояние для отслеживания наведения (useState) - уникальное для этой карточки
  const [isHovered, setIsHovered] = useState(false);

  // // 2. Выбираем, какое изображение показать
  // const currentImage = isHovered ? product.image2 : product.image1;

  // ✅ Бэкенд отправляет: product.images = [url_1, url_2, url_3, url_4]
  const mainImageUrl = product.images?.[0]; // Первый URL
  const hoverImageUrl = product.images?.[1] || mainImageUrl; // Второй URL (или первый, если второго нет)

  // Выбираем URL на основе наведения
  const imageSrc = isHovered ? hoverImageUrl : mainImageUrl;

  // 3. Формируем полный SRC
  // Путь использует динамические значения из пропса 'product'
  // const imageSrc = `/images/${product.name}/${currentImage}`;

  return (
    <div
      className="shop-item-inner"
      key={product.id}
      style={{
        padding: "15px",
        width: "450px", // Ваш стиль
      }}
    >
      <div className="product-media">
        {product.images && product.images.length > 0 && (
          <Link to={`/item/${product.id}`} className="thumb-hover">
            <span
              className="main-image"
              // 4. Обработчики событий на родительском элементе
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <img
                src={imageSrc} // ✅ Используем готовый URL Cloudinary
                alt={product.name}
                style={{
                  width: "100%",
                  height: "400px",
                  marginBottom: "10px",
                  transition: "opacity 0.2s ease-in-out", // Плавный переход
                }}
              />
            </span>
          </Link>
        )}
      </div>
      <div className="product-meta">
        <h2 className="product-name">
          <Link to={`/item/${product.id}`}>{product.name}</Link>
        </h2>
        <span className="price">
          <span className="woocomerce-Price-amount">{product.price}$</span>
        </span>
      </div>
      <div className="buy-btn">
        <AddToCart product={product} />
      </div>
    </div>
  );
}

export default ProductCard;
