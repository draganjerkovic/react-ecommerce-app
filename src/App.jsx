import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useContext } from "react";
import { SelectedProductContext } from "./Context/SelectedProductContext.jsx";
import AboutUs from "./Pages/AboutUs.jsx";
import Cart from "./Pages/Cart.jsx";
import Chechkout from "./Pages/Checkout.jsx";
import Home from "./Pages/Home.jsx";
import Login from "./Pages/Login.jsx";
import Shop from "./Pages/Shop.jsx";
import Register from "./Pages/Register.jsx";
import Product from "./Pages/Product.jsx";
import Layout from "./Layout/Layout.jsx";

function App() {
  const { selectedProduct } = useContext(SelectedProductContext);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/cart/checkout" element={<Chechkout />} />
          <Route path="/login" element={<Login />} />
          <Route path="/shop" element={<Shop />} />
          <Route
            path={`/product/${selectedProduct.id}`}
            element={<Product />}
          />
          <Route path="/register" element={<Register />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
