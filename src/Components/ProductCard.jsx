import { Link } from "react-router-dom";
import { useContext } from "react";
import AddToCartButton from "./AddToCardButton";
import { CartContext } from "../Context/CartContextn";
import { SelectedProductContext } from "../Context/SelectedProductContext";
import "../css/product_card.css";

function ProductCard({ product }) {
  const { setSelectedProduct } = useContext(SelectedProductContext);

  return (
    <div className="product-card">
      <Link
        to={`/product/${product.id}`}
        onClick={() => setSelectedProduct(product)}
      >
        <img
          src="images/category_men.png"
          alt={product.name}
          className="product-image"
        />
      </Link>
      <div className="product-details">
        <h4>{product.title}</h4>
        <span className="price">${product.price}</span>
        <AddToCartButton product={product} />
      </div>
    </div>
  );
}

export default ProductCard;
