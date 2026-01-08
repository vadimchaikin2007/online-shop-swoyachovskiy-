import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import SearchSuggestionItem from "./SearchSuggestionItem"; // Создадим на следующем шаге

const DEBOUNCE_DELAY = 300; // Задержка в миллисекундах перед отправкой запроса

function LiveSearchBar() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [isFocused, setIsFocused] = useState(false); // Для отслеживания фокуса
  const navigate = useNavigate();

  // =================================================================
  // ЛОГИКА DEBOUNCING (Задержка запроса)
  // =================================================================
  useEffect(() => {
    // Если запрос пустой, очищаем подсказки и выходим
    if (query.trim() === "") {
      setSuggestions([]);
      return;
    }

    // Устанавливаем таймер
    const handler = setTimeout(async () => {
      try {
        const response = await API.get("/products", {
          params: {
            search: query,
            limit: 8,
          },
        });

        // ==========================================================
        // НОВОЕ: СОРТИРОВКА ПО РЕЛЕВАНТНОСТИ НА ФРОНТЕНДЕ
        // ==========================================================
        const rawSuggestions = response.data;
        const queryLower = query.toLowerCase();

        const sortedSuggestions = rawSuggestions.sort((a, b) => {
          const aNameLower = a.name.toLowerCase();
          const bNameLower = b.name.toLowerCase();

          // 1. Приоритет: Товары, имя которых начинается на введенный запрос (query)
          const aStarts = aNameLower.startsWith(queryLower);
          const bStarts = bNameLower.startsWith(queryLower);

          if (aStarts && !bStarts) return -1; // a идет первым (a начинается, b — нет)
          if (!aStarts && bStarts) return 1; // b идет первым (b начинается, a — нет)

          // 2. Второе: Если оба начинаются на запрос, или оба не начинаются,
          // сортируем их просто по алфавиту
          return aNameLower.localeCompare(bNameLower);
        });
        // ==========================================================

        // Устанавливаем отсортированные подсказки
        setSuggestions(sortedSuggestions);
      } catch (error) {
        console.error("Ошибка при получении подсказок:", error);
        setSuggestions([]);
      }
    }, DEBOUNCE_DELAY); // Ждем 300 мс

    // Очищаем таймер при каждом изменении ввода или при размонтировании компонента
    return () => {
      clearTimeout(handler);
    };
  }, [query]); // Запускается при каждом изменении 'query'

  // =================================================================
  // ОБРАБОТКА ФОРМЫ (Нажатие Enter)
  // =================================================================
  const handleGeneralSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      // Переход на общую страницу результатов поиска
      navigate(`/search?query=${query.trim()}`);
      setQuery(""); // Очищаем поле
      setSuggestions([]); // Скрываем подсказки
      setIsFocused(false);
    }
  };

  // Проверяем, нужно ли показывать выпадающий список
  const showDropdown =
    (suggestions.length > 0 && isFocused) ||
    (query.trim() !== "" && suggestions.length === 0 && isFocused);

  return (
    // position: relative здесь критичен для правильного позиционирования выпадающего списка
    <form
      onSubmit={handleGeneralSearch}
      className="live-search-bar"
      onBlur={() => setTimeout(() => setIsFocused(false), 150)} // Задержка, чтобы успел сработать клик по подсказке
      onFocus={() => setIsFocused(true)}
    >
      <input
        type="text"
        placeholder="Поиск по товарам..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button type="submit">🔍</button>

      {/* Выпадающий список с результатами */}
      {showDropdown && (
        <div className="search-dropdown">
          {suggestions.length > 0
            ? suggestions.map((product) => (
                // Используем компонент, который мы создадим далее
                <SearchSuggestionItem
                  key={product.id}
                  product={product}
                  // При клике на item, мы переходим на страницу товара
                  onClick={() => {
                    navigate(`/item/${product.id}`);
                    setQuery("");
                    setSuggestions([]);
                    setIsFocused(false);
                  }}
                />
              ))
            : // Если запрос введен, но результатов нет
              query.trim() !== "" && (
                <div className="no-results-message">
                  К сожалению, ничего не найдено.
                </div>
              )}
        </div>
      )}
    </form>
  );
}

export default LiveSearchBar;
