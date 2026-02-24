import { useState } from "react";
import { Link } from "react-router-dom";
import AddToCart from "../AddToCart.tsx";
import { type Product } from "../api"; // Импортируем интерфейс

// Описываем, что компонент ПРИНИМАЕТ (Props)
interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState<boolean>(false);

  const mainImageUrl = product.images?.[0];
  const hoverImageUrl = product.images?.[1] || mainImageUrl;
  const imageSrc = isHovered ? hoverImageUrl : mainImageUrl;

  return (
    <div className="shop-item-inner">
      <div className="product-media">
        {product.images && product.images.length > 0 && (
          <Link to={`/item/${product.id}`} className="thumb-hover">
            <span
              className="main-image"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <img src={imageSrc} alt={product.name} className="product-img" />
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
