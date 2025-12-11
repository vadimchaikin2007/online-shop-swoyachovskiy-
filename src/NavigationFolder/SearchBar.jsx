// SearchBar.jsx

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function SearchBar() {
  const [query, setQuery] = useState("");
  // Хук для программной навигации
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault(); // Предотвращаем перезагрузку страницы
    if (query.trim()) {
      // Перенаправляем на /search и передаем запрос как параметр URL
      navigate(`/search?query=${query.trim()}`);
      setQuery(""); // Очищаем поле ввода после поиска
    }
  };

  return (
    <form onSubmit={handleSearch} className="search-bar">
      <input
        type="text"
        placeholder="Поиск по товарам..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button type="submit" style={{ marginLeft: "10px" }}>
        🔍
      </button>
    </form>
  );
}

export default SearchBar;
