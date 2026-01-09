import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import SearchSuggestionItem from "./SearchSuggestionItem";

const DEBOUNCE_DELAY = 300;

function LiveSearchBar() {
  const detailsRef = useRef(null);
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [isOpen, setIsOpen] = useState(false); // Новое состояние для блокировки скролла
  const navigate = useNavigate();

  useEffect(() => {
    if (query.trim() === "") {
      setSuggestions([]);
      return;
    }

    const handler = setTimeout(async () => {
      try {
        const response = await API.get("/products", {
          params: { search: query, limit: 8 },
        });
        // Тут можно оставить вашу логику сортировки sortedSuggestions...
        setSuggestions(response.data);
      } catch (error) {
        console.error("Ошибка подсказок:", error);
      }
    }, DEBOUNCE_DELAY);

    return () => clearTimeout(handler);
  }, [query]);

  // Блокировка скролла при открытии
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"; // Запрещаем прокрутку
    } else {
      document.body.style.overflow = "unset"; // Возвращаем прокрутку
    }

    // Чистим эффект при размонтировании компонента
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const toggleSearch = (e) => {
    // Проверяем атрибут open у details (он меняется ДО того, как сработает событие клика на summary)
    setIsOpen(detailsRef.current.open);
  };

  const closeSearch = () => {
    setQuery("");
    setSuggestions([]);
    setIsOpen(false); // Разблокируем скролл
    if (detailsRef.current) {
      detailsRef.current.removeAttribute("open");
    }
  };

  const handleGeneralSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?query=${query.trim()}`);
      closeSearch();
    }
  };

  return (
    <details
      className="search-modal-details"
      ref={detailsRef}
      onToggle={toggleSearch}
    >
      <summary className="search-trigger">
        <span className="icon-search">🔍</span>
      </summary>

      {/* Оверлей (затемнение) */}
      <div className="search-modal-overlay" onClick={closeSearch}></div>

      {/* Сама панель поиска */}
      <div className="search-modal-content">
        <div className="search-container-inner">
          <form onSubmit={handleGeneralSearch} className="search-form-row">
            <div className="input-wrapper">
              <input
                type="text"
                placeholder="Поиск по товарам..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
              />
              <button type="submit" className="inner-search-btn">
                🔍
              </button>
            </div>

            {/* Кнопка закрытия (крестик) */}
            <button
              type="button"
              className="close-search-btn"
              onClick={closeSearch}
            >
              ✕
            </button>
          </form>

          {/* Результаты живого поиска */}
          {query.trim() !== "" && (
            <div className="search-results-panel">
              {suggestions.length > 0 ? (
                <div className="suggestions-grid">
                  {suggestions.map((product) => (
                    <SearchSuggestionItem
                      key={product.id}
                      product={product}
                      onClick={() => {
                        navigate(`/item/${product.id}`);
                        closeSearch();
                      }}
                    />
                  ))}
                </div>
              ) : (
                <div className="no-results">Ничего не найдено</div>
              )}
            </div>
          )}
        </div>
      </div>
    </details>
  );
}

export default LiveSearchBar;
