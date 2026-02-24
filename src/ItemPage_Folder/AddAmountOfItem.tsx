import { useState, type ChangeEvent } from "react";

export const AddAmountOfItem = () => {
  const [counter, setCounter] = useState<number>(1);

  const increment = () => {
    setCounter((prev) => Math.min(prev + 1, 99));
  };

  const decrement = () => {
    setCounter((prev) => Math.max(prev - 1, 1));
  };

  // Типизируем событие для HTMLInputElement
  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(event.target.value, 10);
    if (!isNaN(value) && value >= 1 && value <= 99) {
      setCounter(value);
    }
  };

  return (
    <div className="quantity-wrapper">
      <label className="quantity-label">Quantity</label>
      <div className="quantity-input-box">
        <button
          onClick={decrement}
          className="quantity-button minus-button"
          disabled={counter <= 1}
        >
          -
        </button>

        <input
          type="number"
          className="quantity-input-field"
          value={counter}
          onChange={handleInputChange}
          min="1"
          max="99"
        />

        <button onClick={increment} className="quantity-button plus-button">
          +
        </button>
      </div>
    </div>
  );
};

export default AddAmountOfItem;
