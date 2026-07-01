import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Restaurants from "./pages/Restaurants";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import RestaurantMenu from "./pages/RestaurantMenu";
function App() {
  return (
    <BrowserRouter>

      <nav className="flex items-center justify-between px-10 py-5 bg-black text-white shadow-lg sticky top-0 z-50">

        <h1 className="text-3xl font-extrabold text-red-600 tracking-wide">
  FoodFlex
</h1>

        <div className="flex gap-8 text-lg font-medium">

          <Link
            to="/"
            className="hover:text-red-500"
          >
            Restaurants
          </Link>

          <Link
            to="/menu"
            className="hover:text-orange-600"
          >
            Menu
          </Link>

          <Link
            to="/cart"
            className="hover:text-orange-600"
          >
            Cart
          </Link>

          <Link
            to="/orders"
            className="hover:text-orange-600"
          >
            Orders
          </Link>

        </div>

      </nav>

      <Routes>

  <Route
    path="/"
    element={<Restaurants />}
  />

  <Route
    path="/menu"
    element={<Menu />}
  />

  <Route
    path="/cart"
    element={<Cart />}
  />

  <Route
    path="/orders"
    element={<Orders />}
  />

  <Route
    path="/restaurant/:id"
    element={<RestaurantMenu />}
  />

</Routes>
    </BrowserRouter>
  );
}

export default App;