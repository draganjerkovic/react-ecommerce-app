import React, { use } from "react";
import "../css/cartitem.css";
import { CartContext } from "../Context/CartContextn";
import { useContext } from "react";

function Cartitem({ product }) {
  const { setCart } = useContext(CartContext);
  const { cart } = useContext(CartContext);

  function increase(product) {
    setCart((cart) =>
      cart.map((p) => {
        return p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p;
      }),
    );
  }

  function decrease(product) {
    if (product.quantity > 1) {
      setCart((cart) =>
        cart.map((p) => {
          return p.id === product.id ? { ...p, quantity: p.quantity - 1 } : p;
        }),
      );
    }
  }

  function remove(product) {
    setCart(cart.filter((p) => p.id != product.id));
  }

  return (
    <div className="cart-item">
      <div className="cart-image-contaienr">
        <img src="/images/category_men.png" alt={product.description} />
      </div>
      <div className="additional-info">
        <div className="first-column">
          <h3>{product.title}</h3>
          <div className="more-info">
            <span>Color: {product.color}</span>
            <span>Size: {product.size}</span>
          </div>
          <div className="quantity-container">
            <span onClick={() => decrease(product)}>-</span>
            <span>{product.quantity}</span>
            <span onClick={() => increase(product)}>+</span>
          </div>
        </div>
        <div className="second-column">
          <h3>${(product.quantity * product.price).toFixed(2)}</h3>
          <span onClick={() => remove(product)} className="remove-item">
            Remove
          </span>
        </div>
      </div>
    </div>
  );
}

export default Cartitem;
