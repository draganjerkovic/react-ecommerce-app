import React from "react";
import { useContext } from "react";
import { CartContext } from "../Context/CartContextn";
import "../css/add_to_cart_button.css";
function AddToCartButton(props) {
  const { setCart } = useContext(CartContext);

  function onAddToCart() {
    setCart((cart) => {
      const exist = cart.some((p) => p.id === props.product.id);

      if (exist) {
        return cart.map((p) => {
          if (p.id === props.product.id) {
            return {
              ...p,
              quantity: props.quantity
                ? p.quantity + props.quantity
                : p.quantity + 1,
              size: props.size === "" ? "" : props.size,
              color: props.color,
            };
          } else {
            return p;
          }
        });
      } else {
        return [
          ...cart,
          {
            ...props.product,
            quantity: props.quantity ? props.quantity : 1,
            size: props.size === "" ? "" : props.size,
            color: props.color,
          },
        ];
      }
    });
  }

  return (
    <span
      onClick={onAddToCart}
      className={`btn-add-to-cart ${props.customClass}`}
    >
      Add to Cart
    </span>
  );
}

export default AddToCartButton;
