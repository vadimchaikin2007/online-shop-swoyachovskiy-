import { type Product } from "./api"; // Проверь путь (../ или ../../ зависит от папки)

// Описываем форму входных данных
interface AddToCartProps {
  product: Product;
}

function AddToCart({ product }: AddToCartProps) {
  // Защита: если данных нет, кнопка будет неактивна
  if (!product) {
    return (
      <button className="btn-disabled" disabled>
        Нет данных
      </button>
    );
  }

  const handleBuyClick = () => {
    // В TS нам не нужно передавать product в функцию handleBuyClick(),
    // потому что он уже доступен в области видимости компонента.
    console.log(
      `Товар "${product.name}" (ID: ${product.id}) добавлен в корзину.`
    );
  };

  return (
    <div className="add-to-cart-wrapper">
      {/* Убрали (product) из вызова, так как он берется из замыкания */}
      <button className="add-to-cart-btn" onClick={handleBuyClick}>
        Добавить в корзину
      </button>
    </div>
  );
}

export default AddToCart;
