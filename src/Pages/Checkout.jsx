import React, { useEffect, useState } from "react";
import "../css/checkout.css";
import FormButton from "../Components/FormButton";
import Cartitem from "../Components/CartItem";
import { useContext } from "react";
import { CartContext } from "../Context/CartContextn";
import { DiscountContext } from "../Context/DiscountContext";
import { apiRequest } from "../Clients/apiClient";

function Checkout() {
  const { cart, setCart } = useContext(CartContext);
  const { discount } = useContext(DiscountContext);
  const subtotal = cart.reduce((sum, p) => sum + p.price * p.quantity, 0);
  const [total, setTotal] = useState(subtotal);
  const [paymnetMethod, setPaymentMethod] = useState("cash");
  const [error, setError] = useState("");
  const [orderSuccess, setOrderSuccess] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    address: "",
    apartment: "",
    country: "",
    city: "",
    zipcode: "",
    saveContact: false,
    cardHolder: "",
    cardNumber: "",
    month: "",
    year: "",
    cvc: "",
  });

  useEffect(() => {
    setTotal(subtotal - discount);
  }, [discount, cart]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  function submit(e) {
    e.preventDefault();

    setError("");
    setLoading(true);

    apiRequest("/users")
      .then((response) => {
        const currentUser = response.find((user) => {
          return user.email === sessionStorage.getItem("email");
        });

        if (!currentUser) {
          throw new Error("User not found. Please Login");
        }

        const cartInfo = {
          userId: currentUser.id,
          products: cart.map((p) => ({
            id: p.id,
            quantity: p.quantity,
          })),
        };

        return apiRequest("/carts", {
          method: "POST",
          body: cartInfo,
        }).then((response) => {
          setOrderSuccess(response);
          setCart([]);
        });
      })
      .catch((error) => {
        setError(error.message || "Error placing your order.");
      })
      .finally(() => {
        setLoading(false);
      });
  }

  return (
    <section className="checkout-section container">
      <div className="checkout-container">
        <h1>Checkout</h1>
        {orderSuccess ? (
          <div className="order-success">
            <h2>Order Confirmed!</h2>
            <p>Your order has been placed successufuly.</p>

            <div className="order-number">
              Order number: <strong>#{orderSuccess.id}</strong>
            </div>
          </div>
        ) : (
          <div className="checkout-layout">
            <div className="review">
              <h3 className="review-title">Review your Cart</h3>
              <div className="cart-list">
                {cart.map((product) => (
                  <Cartitem key={product.id} product={product} />
                ))}
                {cart.length > 0 ? (
                  <p className="total">${total.toFixed(2)}</p>
                ) : (
                  <p className="message-cart">Cart is empaty</p>
                )}
              </div>
            </div>

            <form className="checkout-form" onSubmit={submit}>
              <div className="form-group">
                <h3>Shipping Information</h3>
                <div className="form-section-checkout">
                  <div className="form-row flex-row">
                    <div className="input-group">
                      <label htmlFor="first-name">First Name</label>
                      <input
                        onChange={handleChange}
                        type="text"
                        required
                        name="firstName"
                        id="first-name"
                      />
                    </div>
                    <div className="input-group">
                      <label htmlFor="last-name">Last Name</label>
                      <input
                        onChange={handleChange}
                        type="text"
                        name="lastName"
                        id="last-name"
                        required
                      />{" "}
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="input-group">
                      <label htmlFor="address">Address</label>
                      <input
                        onChange={handleChange}
                        type="text"
                        name="address"
                        id="address"
                        required
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="input-group">
                      <label htmlFor="apartment">
                        Appartment, suite, etc..
                      </label>
                      <input
                        name="apartment"
                        onChange={handleChange}
                        type="text"
                        id="apartment"
                      />
                    </div>
                  </div>
                  <div className="form-row three-columns">
                    <div className="input-group">
                      <label htmlFor="country">Country</label>
                      <select
                        onChange={handleChange}
                        required
                        name="country"
                        defaultValue=""
                        id="country"
                      >
                        <option value="" disabled></option>
                        <option value="BA">Bosnia and Herzegovina</option>
                        <option value="RS">Serbia</option>
                        <option value="HR">Croatia</option>
                      </select>
                    </div>
                    <div className="input-group">
                      <label htmlFor="City">City</label>
                      <select
                        onChange={handleChange}
                        name="city"
                        required
                        defaultValue=""
                        id="city"
                      >
                        <option value="" disabled></option>
                        <option value="BL">Banja Luka</option>
                        <option value="Sar">Sarajevo</option>
                        <option value="Mo">Mostar</option>
                        <option value="SP">Split</option>
                        <option value="ZG">Zagreb</option>
                        <option value="BG">Beograd</option>
                        <option value="NS">Novi Sad</option>
                      </select>
                    </div>
                    <div className="input-group">
                      <label htmlFor="zipcode">Zipcode</label>
                      <select
                        onChange={handleChange}
                        name="zipcode"
                        required
                        defaultValue=""
                        id="zipcode"
                      >
                        <option value="" disabled></option>
                        <option value="78000">78000</option>
                        <option value="71000">71000</option>
                        <option value="88000">88000</option>
                        <option value="21000">21000</option>
                        <option value="10000">10000</option>
                        <option value="11000">11000</option>
                        <option value="21000">21000</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <label className="chustom-checkbox" htmlFor="save-info">
                      <span className="checkmark"></span>
                      <input
                        onChange={handleChange}
                        name="saveContact"
                        type="checkbox"
                        id="save-info"
                      />
                      Save contact inforamtion
                    </label>
                  </div>
                </div>
              </div>
              <div className="form-group">
                <h3>Payment Information</h3>
                <div className="form-section-checkout">
                  <div className="form-row">
                    <div className="form-group payment-options">
                      <span
                        className={`payment-option ${paymnetMethod === "pay pal" ? "payment-active" : ""}`}
                        onClick={() => setPaymentMethod("pay pal")}
                      >
                        Pay Pal
                      </span>
                      <span
                        className={`payment-option ${paymnetMethod === "cash" ? "payment-active" : ""}`}
                        onClick={() => setPaymentMethod("cash")}
                      >
                        Cash
                      </span>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="input-group">
                      <label htmlFor="cardholder">Cardholder Name</label>
                      <input
                        onChange={handleChange}
                        name="cardHolder"
                        type="text"
                        id="cardholder"
                        required
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="input-group">
                      <label htmlFor="cardnumber">Card Number</label>
                      <input
                        onChange={handleChange}
                        name="cardNumber"
                        type="text"
                        id="cardnumber"
                        required
                      />
                    </div>
                  </div>
                  <div className="form-row three-columns">
                    <div className="input-group">
                      <label htmlFor="month">Month</label>
                      <select
                        onChange={handleChange}
                        defaultValue=""
                        id="month"
                        required
                        name="month"
                      >
                        <option value="" disabled></option>
                        <option value="January">January</option>
                        <option value="February">February</option>
                        <option value="March">March</option>
                        <option value="April">April</option>
                        <option value="May">May</option>
                        <option value="June">June</option>
                        <option value="July">July</option>
                        <option value="August">August</option>
                        <option value="September">Septembar</option>
                        <option value="October">October</option>
                        <option value="November">November</option>
                        <option value="December">December</option>
                      </select>
                    </div>
                    <div className="input-group">
                      <label htmlFor="year">Year</label>
                      <select
                        onChange={handleChange}
                        name="year"
                        defaultValue=""
                        id="year"
                        required
                      >
                        <option value="" disabled></option>
                        <option value="2026">2026</option>
                        <option value="2027">2027</option>
                        <option value="2028">2028</option>
                        <option value="2029">2029</option>
                        <option value="2030">2030</option>
                        <option value="2031">2031</option>
                        <option value="2032">2032</option>
                        <option value="2033">2033</option>
                        <option value="2034">2034</option>
                        <option value="2035">2035</option>
                      </select>
                    </div>
                    <div className="input-group">
                      <label htmlFor="cvc">CVC</label>
                      <input
                        onChange={handleChange}
                        name="cvc"
                        type="text"
                        id="cvc"
                        required
                      />
                    </div>
                  </div>
                  <div className="form-row margin-top">
                    <FormButton loading={loading} text="Pay" />
                    {error && <p className="checkout-error">{error}</p>}
                  </div>
                </div>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}

export default Checkout;
