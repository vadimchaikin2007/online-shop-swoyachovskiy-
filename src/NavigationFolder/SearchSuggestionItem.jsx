// SearchSuggestionItem.jsx

import React from "react";
import { useNavigate } from "react-router-dom";

function SearchSuggestionItem({ product, onClick }) {
  // Нам нужен navigate для программного перехода, если мы захотим использовать его здесь
  // Но в нашем случае логика перехода вынесена в LiveSearchBar через пропс onClick.
  const navigate = useNavigate();

  // Убедимся, что у нас есть изображение. Используем первый URL из массива.
  const imageUrl =
    product.images && product.images.length > 0
      ? product.images[0]
      : "/path/to/default-image.png"; // Замените на путь к вашему дефолтному изображению

  // Обработчик, который вызывается при клике
  const handleClick = () => {
    // Вызываем функцию onClick, переданную из родительского компонента (LiveSearchBar),
    // которая выполнит навигацию и очистку поля.
    if (onClick) {
      onClick();
    }
  };

  return (
    // Этот div будет одной строкой в выпадающем списке подсказок
    <div
      className="suggestion-item"
      onClick={handleClick}
      // Временные стили (для быстрой демонстрации, перенесите в CSS!)
      style={{
        display: "flex",
        alignItems: "center",
        padding: "10px",
        borderBottom: "1px solid #eee",
        cursor: "pointer",
        transition: "background-color 0.2s",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#f0f0f0")}
      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "white")}
    >
      {/* 1. Изображение товара */}
      <img
        src={imageUrl}
        alt={product.name}
        style={{
          width: "50px",
          height: "50px",
          objectFit: "cover",
          marginRight: "15px",
          borderRadius: "4px",
        }}
      />

      {/* 2. Название и цена */}
      <div className="item-details">
        <div
          className="item-name"
          style={{ fontWeight: "bold", fontSize: "1em" }}
        >
          {product.name}
        </div>
        <div
          className="item-price"
          style={{ color: "#888", fontSize: "0.9em" }}
        >
          €{product.price.toFixed(2)} EUR
        </div>
      </div>
    </div>
  );
}

export default SearchSuggestionItem;
