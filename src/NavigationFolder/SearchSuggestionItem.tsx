import { type Product } from "../api";

// 1. Описываем "контракт" для пропсов
interface SearchSuggestionItemProps {
  product: Product;
  onClick: () => void;
}

function SearchSuggestionItem({ product, onClick }: SearchSuggestionItemProps) {
  const imageUrl =
    product.images && product.images.length > 0
      ? product.images[0]
      : "/path/to/default-image.png";

  const handleClick = () => {
    if (onClick) {
      onClick();
    }
  };

  return (
    <div
      className="suggestion-item"
      onClick={handleClick}
      style={{
        display: "flex",
        alignItems: "center",
        padding: "10px",
        borderBottom: "1px solid #eee",
        cursor: "pointer",
        transition: "background-color 0.2s",
        backgroundColor: "white",
      }}
      // Используем типизированные события для стилей
      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#f0f0f0")}
      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "white")}
    >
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
