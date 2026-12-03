import { createRoot } from "react-dom/client";
import "./index.css";
import { CartProvider } from "./Context/CartContextn.jsx";
import { DiscountProvider } from "./Context/DiscountContext.jsx";
import { SelectedProductProvider } from "./Context/SelectedProductContext.jsx";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <DiscountProvider>
    <SelectedProductProvider>
      <CartProvider>
        <App />
      </CartProvider>
    </SelectedProductProvider>
  </DiscountProvider>,
);
