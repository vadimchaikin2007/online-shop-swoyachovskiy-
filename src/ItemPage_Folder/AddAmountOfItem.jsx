import React, { useState } from "react";
// Убедитесь, что вы используете 'react', а не 'preact/hooks'

export function AddAmountOfItem() {
  const [counter, setCounter] = useState(1); // Начинаем с 1, так как это количество товара

  const increment = () => {
    // Не даем счетчику превысить, например, 99
    setCounter((pre) => Math.min(pre + 1, 99));
  };

  const decrement = () => {
    // Не даем счетчику опуститься ниже 1
    setCounter((pre) => Math.max(pre - 1, 1));
  };

  // Обработчик изменения поля ввода (для ручного ввода числа)
  const handleInputChange = (event) => {
    const value = parseInt(event.target.value, 10);
    // Проверка, что введенное значение является числом и находится в диапазоне [1, 99]
    if (!isNaN(value) && value >= 1 && value <= 99) {
      setCounter(value);
    }
  };

  return (
    <div className="quantity-wrapper">
      <label className="quantity-label">Quantity</label>

      {/* Контейнер для кнопок и поля ввода */}
      <div className="quantity-input-box">
        {/* Кнопка "Минус" */}
        <button
          onClick={decrement}
          className="quantity-button minus-button"
          disabled={counter <= 1} // Отключаем кнопку, если количество равно 1
        >
          -
        </button>

        {/* Поле ввода количества */}
        <input
          type="number"
          className="quantity-input-field"
          value={counter}
          onChange={handleInputChange}
          min="1"
          max="99"
        />

        {/* Кнопка "Плюс" */}
        <button onClick={increment} className="quantity-button plus-button">
          +
        </button>
      </div>
    </div>
  );
}

export default AddAmountOfItem;
