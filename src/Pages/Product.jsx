import React, { useContext } from "react";
import { useState } from "react";
import { SelectedProductContext } from "../Context/SelectedProductContext";
import { CartContext } from "../Context/CartContextn";
import AddToCartButton from "../Components/AddToCardButton";
import "../css/header.css";
import "../css/product.css";

function Product() {
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState("white");
  const [selectSize, setSelectedSize] = useState("S");
  const { selectedProduct } = useContext(SelectedProductContext);
  console.log(selectedProduct);

  function onHandleColor(color) {
    setSelectedColor(color);
  }

  function onHandleSize(size) {
    setSelectedSize(size);
  }

  function increaseQuantity() {
    setQuantity(quantity + 1);
  }

  function decreaseQuantity() {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  }

  const size = ["S", "M", "L", "XL"];
  const colors = ["white", "red"];
  return (
    <div className="container">
      <div className="product">
        <div className="image">
          <img
            src="/images/category_men.png"
            alt={selectedProduct.description}
          />
        </div>
        <div className="product-details">
          <div className="details">
            <h3>{selectedProduct.title}</h3>
            <p className="product-price">${selectedProduct.price}</p>
            <p className="product-description">{selectedProduct.description}</p>
          </div>

          <div className="select-container">
            <span>Select Color</span>
            <div className="select-options">
              {colors.map((color) => (
                <span
                  key={color}
                  className={`select-color ${color === selectedColor ? "selected-color" : ""}`}
                  style={{ backgroundColor: color }}
                  onClick={() => onHandleColor(color)}
                ></span>
              ))}
            </div>
          </div>
          <div className="select-container flex-column">
            <span>Select Size</span>
            <div className="select-options">
              {size.map((s) => (
                <span
                  key={s}
                  className={`select-option ${s === selectSize ? "selected-size" : ""}`}
                  onClick={() => onHandleSize(s)}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div className="add-container">
            <div className="quantity">
              <span className="quantity-btn" onClick={decreaseQuantity}>
                -
              </span>
              <span className="count">{quantity}</span>
              <span className="quantity-btn" onClick={increaseQuantity}>
                +
              </span>
            </div>
            <AddToCartButton
              quantity={quantity}
              customClass="black-btn"
              size={selectSize}
              color={selectedColor}
              product={selectedProduct}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Product;
