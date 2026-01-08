// Navigation.jsx

import { Link } from "react-router-dom";
import "./Navigation.css";

// import SearchBar from "./SearchBar"; // <-- 1. Импортируем SearchBar
import LiveSearchBar from "./LiveSearchBar";
function Navigation() {
  return (
    <>
      <nav>
        <ul className="Navigation">
          <li>
            <Link to="/">
              <img
                className="SwoyachovskiyIMG"
                src="/swoyachovskiy.png"
                alt="swoyachovskiy"
              />
            </Link>
          </li>

          <li className="RightMenu">
            {/* Добавляем ваши ссылки в эту группу */}

            {/* 2. Вставляем компонент поиска */}
            <LiveSearchBar />

            <span className="IconProfile">👤</span>
            <span className="IconCart">🛒</span>

            {/* <Link to="/shoes" className="Shoes">
              Shoes
            </Link>
            <Link to="/" className="ItemsPage">
              Items
            </Link> */}

            {/* Здесь должны быть иконки, если они у вас есть */}
            {/* <span className="IconSearch">🔍</span>
          <span className="IconProfile">👤</span>
          <span className="IconCart">🛒</span> */}
          </li>
          {/* <li className="Shoes">
            <Link to="/shoes">Shoes</Link>
          </li>
          <li className="ItemsPage">
            <Link to="/">Items</Link>
          </li> */}
        </ul>
      </nav>
    </>
  );
}

export default Navigation;
