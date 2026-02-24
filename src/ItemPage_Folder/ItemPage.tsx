import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getProductById, type Product } from "../api"; // Импортируем функцию поиска по ID
import AddToCart from "../AddToCart";

import ChooseSize from "./ChooseSize";
import AddAmountOfItem from "./AddAmountOfItem";

import "../App.css";

const ItemPage = () => {
  // useParams возвращает строку, приводим к числу для API
  const { id } = useParams<{ id: string }>();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [mainImage, setMainImage] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    // Используем функцию для ОДНОГО товара
    getProductById(Number(id))
      .then((response) => {
        const productData = response.data;
        setProduct(productData);
        setError(null);

        if (productData.images && productData.images.length > 0) {
          setMainImage(productData.images[0]);
        }
      })
      .catch((err) => {
        console.error(`Ошибка при получении товара ID ${id}:`, err);
        setError("Товар не найден.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) return <h1>Загрузка деталей товара...</h1>;
  if (error || !product)
    return <h1 style={{ color: "red" }}>{error || "Товар не найден"}</h1>;

  const allImageUrls = product.images || [];
  const currentMainImage = mainImage || allImageUrls[0];

  const handleThumbnailClick = (imageUrl: string) => {
    setMainImage(imageUrl);
  };

  return (
    <div>
      <div className="itemdisplay">
        <div className="ImgsContainer">
          <div className="MainImageWrapper">
            {currentMainImage && (
              <img
                src={currentMainImage}
                alt={product.name}
                className="main-product-image"
              />
            )}
          </div>

          <div className="ThumbnailsGrid">
            {allImageUrls.map((imageUrl, index) => (
              <img
                key={index}
                src={imageUrl}
                alt={`${product.name}-${index}`}
                className={`thumbnail-img ${
                  imageUrl === currentMainImage ? "active" : ""
                }`}
                onClick={() => handleThumbnailClick(imageUrl)}
              />
            ))}
          </div>
        </div>

        <div className="description">
          <h1>{product.name}</h1>
          <span className="money">€{product.price} EUR</span>

          <div className="product_tax">
            <a href="#">Стоимость доставки </a>
            рассчитывается при оформлении заказа.
          </div>

          {/* Добавил проверку на наличие поля описания, если оно есть в Product */}
          <p className="category-tag">Категория: {product.category}</p>

          <ChooseSize />
          <AddAmountOfItem />
          {/* Передаем product в корзину */}
          <AddToCart product={product} />
        </div>
      </div>
    </div>
  );
};

export default ItemPage;
