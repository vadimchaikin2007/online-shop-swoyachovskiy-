// Items.jsx
import React from "react";

function AddToCart({ product }) {
  // Убеждаемся, что продукт был передан, прежде чем пытаться его использовать
  if (!product) {
    return <button disabled>Нет данных о товаре</button>;
  }

  const handleBuyClick = () => {
    // Теперь product доступен здесь из пропсов!
    console.log(
      `Товар "${product.name}" (ID: ${product.id}) добавлен в корзину.`
    );

    // Здесь будет ваша логика корзины...
  };
  return (
    <>
      <button onClick={() => handleBuyClick(product)}>
        Добавить в корзину
      </button>
    </>
  );
}

export default AddToCart;
