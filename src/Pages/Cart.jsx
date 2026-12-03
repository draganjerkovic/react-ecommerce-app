import { useContext, useEffect, useState } from "react";
import Button from "../Components/Button";
import "../css/cart.css";
import { CartContext } from "../Context/CartContextn";
import { DiscountContext } from "../Context/DiscountContext";
import Cartitem from "../Components/CartItem";

function Cart() {
  const { cart } = useContext(CartContext);
  const { discount, setDiscount } = useContext(DiscountContext);
  const subtotal = cart.reduce((sum, p) => sum + p.price * p.quantity, 0);
  const [total, setTotal] = useState(subtotal);
  const [showMessage, setShowMessage] = useState(false);
  const promoCodes = ["PROMO10", "PROMO20"];

  console.log(subtotal);

  useEffect(() => {
    setTotal(subtotal - discount);
  }, [discount, cart]);

  function onPromoApply(e) {
    e.preventDefault();
    setShowMessage(true);

    const promoInput = document
      .querySelector("#promo-code")
      .value.trim()
      .toUpperCase();

    console.log(typeof promoInput);
    const promo = promoCodes.find((item) => item === promoInput);

    if (promo) {
      let discountValue;
      if (promoInput === "PROMO10") {
        discountValue = subtotal * (10 / 100);
        setDiscount(discountValue);
      } else {
        discountValue = subtotal * (20 / 100);
        setDiscount(discountValue);
      }
    }

    setTimeout(() => {
      setShowMessage(false);
    }, 5000);
  }

  return (
    <section className="cart container">
      <h1>Your Cart</h1>

      <div className="cart-content">
        <div className="cart-list">
          {cart.map((product) => (
            <Cartitem key={product.id} product={product} />
          ))}
          {cart.length > 0 ? (
            <p className="total">${subtotal.toFixed(2)}</p>
          ) : (
            <p className="message-cart">Cart is empaty</p>
          )}
        </div>
        <div className="order-summary">
          <div className="order-information">
            <h2>Order Summary</h2>
            <p>
              <span>Subtotal</span>
              <span className="amount">${subtotal.toFixed(2)}</span>
            </p>
            <p>
              <span>Discount</span>
              <span className="amount">${discount}</span>
            </p>
          </div>
          <p className="total-cart">
            Total <span>${total.toFixed(2)}</span>
          </p>

          <div className="promo-code">
            <div className="apply-container">
              <input id="promo-code" type="text" placeholder="Add promo code" />
              <Button
                className="font-size-big"
                click={onPromoApply}
                text="Apply"
              />
            </div>
            {showMessage ? (
              <span
                className={`show-message ${discount != 0 ? "success" : ""}`}
              >
                {discount != 0 ? "Cupon applayed" : "Not found"}
              </span>
            ) : (
              <></>
            )}
          </div>
          <Button
            className="full-width"
            path="./checkout"
            text="Go To Checkout"
          />

          <div className="aditional-information">
            <p>
              Prices and costs are not displayed until you complete your
              purchase.
            </p>
            <p>
              You have 30 days to change your mind. Reade more about{" "}
              <span>Delivery and Return</span>
            </p>
            <p>
              Need help? Please contact <span>Customer Support</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Cart;
