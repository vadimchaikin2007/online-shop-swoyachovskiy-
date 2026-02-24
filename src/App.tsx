// App.jsx

import Navigation from "./NavigationFolder/Navigation";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AboutUsPage from "./NavigationFolder/AboutUsPage";
import Products from "./AllProductsPage_Folder/Products";
import ItemPage from "./ItemPage_Folder/ItemPage";
import Shoes from "./NavigationFolder/Shoes";
import SearchResults from "./NavigationFolder/SearchResults"; // <-- 1. Импортируем SearchResults

import { Link } from "react-router-dom";
// import ShoesPage from "./ShoesPage.jsx";

function App() {
  // const [page, setPage] = useState("items"); // состояние текущей страницы

  return (
    <Router>
      <Navigation />
      <Routes>
        {/* <Route
          path=""
          element={
            <div>
              {page === "shoes" && <ShoesPage />}
              {page === "items" && <ItemsPage />}
              {page === "aboutus" && <AboutUsPage />}

              <footer
                className="AboutUsPage"
                onClick={() => setPage("aboutus")}
              >
                <button>AboutUsPage</button>
              </footer>
            </div>
          }
        /> */}
        {/* Главная страница: список всех товаров */}
        <Route path="/" element={<Products />} />
        {/* ✅ НОВЫЙ МАРШРУТ ДЛЯ ПОИСКА: */}
        <Route path="/search" element={<SearchResults />} />{" "}
        {/* <--- 2. НОВЫЙ РОУТ */}
        {/* ✅ МАРШРУТ ДЛЯ КРОССОВОК: */}
        <Route path="/shoes" element={<Shoes />} />
        {/* Страница отдельного товара: :id - это динамический параметр */}
        <Route path="/item/:id" element={<ItemPage />} />
        {/* ✅ МАРШРУТ ДЛЯ СТРАНИЦЫ О НАС: */}
        <Route path="/aboutus" element={<AboutUsPage />} />
        {/* Добавьте другие маршруты, например, корзину, главную страницу и т.д. */}
      </Routes>
      {/* ЭТОТ ФУТЕР БУДЕТ ВИДЕН НА КАЖДОЙ СТРАНИЦЕ (потому что он вне Routes) */}
      <footer className="Global-Footer">
        {/* Используем Link для перехода на /aboutus */}
        <Link to="/aboutus" style={{ textDecoration: "none" }}>
          <button className="AboutUs-Button">AboutUs</button>
        </Link>
      </footer>
    </Router>

    // <div>
    //   <Navigation setPage={setPage} />

    //   {page === "home" && <HomePage />}
    //   {page === "items" && <ItemsPage />}
    //   {page === "aboutus" && <AboutUsPage />}

    //   <footer className="AboutUsPage" onClick={() => setPage("aboutus")}>
    //     <button>AboutUsPage</button>
    //   </footer>
    // </div>
  );
}

export default App;
