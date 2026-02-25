import {
  useState,
  useEffect,
  useRef,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { useNavigate } from "react-router-dom";
import API, { type Product } from "../api"; // Импортируем тип продукта
import SearchSuggestionItem from "./SearchSuggestionItem";

const DEBOUNCE_DELAY = 300;

function LiveSearchBar() {
  // 1. Типизируем Ref для HTML-элемента <details>
  const detailsRef = useRef<HTMLDetailsElement>(null);

  const [query, setQuery] = useState<string>("");

  // 2. Указываем, что в массиве будут объекты типа Product
  const [suggestions, setSuggestions] = useState<Product[]>([]);

  const [isOpen, setIsOpen] = useState<boolean>(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handler = setTimeout(async () => {
      if (query.trim() === "") {
        setSuggestions((prev) => (prev.length > 0 ? [] : prev));
        return;
      }

      try {
        // Указываем тип возвращаемых данных для API
        const response = await API.get<Product[]>("/products", {
          params: { search: query, limit: 8 },
        });
        setSuggestions(response.data);
      } catch (error) {
        console.error("Ошибка подсказок:", error);
      }
    }, DEBOUNCE_DELAY);

    return () => clearTimeout(handler);
  }, [query]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const toggleSearch = () => {
    // Безопасная проверка на существование ref
    if (detailsRef.current) {
      setIsOpen(detailsRef.current.open);
    }
  };

  const closeSearch = () => {
    setQuery("");
    setSuggestions([]);
    setIsOpen(false);
    if (detailsRef.current) {
      detailsRef.current.removeAttribute("open");
    }
  };

  // 3. Типизируем событие отправки формы
  const handleGeneralSearch = (e: FormEvent) => {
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

      <div className="search-modal-overlay" onClick={closeSearch}></div>

      <div className="search-modal-content">
        <div className="search-container-inner">
          <form onSubmit={handleGeneralSearch} className="search-form-row">
            <div className="input-wrapper">
              <input
                type="text"
                placeholder="Поиск по товарам..."
                value={query}
                // 4. Типизируем событие ввода
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  setQuery(e.target.value)
                }
                autoFocus
              />
              <button type="submit" className="inner-search-btn">
                🔍
              </button>
            </div>

            <button
              type="button"
              className="close-search-btn"
              onClick={closeSearch}
            >
              ✕
            </button>
          </form>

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
