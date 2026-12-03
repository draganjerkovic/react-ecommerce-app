import React from "react";
import { apiRequest } from "../Clients/apiClient";
import { useState } from "react";
import { useEffect } from "react";

import ProductCard from "./ProductCard";
import Pagination from "./Pagination";
import "../css/shop.css";

function ShopComponent({ category }) {
  const [products, setProducts] = useState([]);
  const [laoding, setLoading] = useState(true);
  const [curentPage, setCurentPage] = useState(1);
  const [error, setError] = useState("");

  const productsPerPage = 9;
  const pageNumber = Math.ceil(products.length / productsPerPage);

  function increase() {
    if (curentPage < pageNumber) setCurentPage(curentPage + 1);
  }

  function decrease() {
    if (curentPage > 1) {
      setCurentPage(curentPage - 1);
    }
  }

  useEffect(() => {
    apiRequest("/products")
      .then((response) => {
        if (category === null) {
          setProducts(response);
        } else {
          setProducts(
            response.filter((product) =>
              product.category.toLowerCase().includes(category),
            ),
          );
        }
      })
      .catch((error) => {
        setError(error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [category]);

  if (laoding) return <p className="shop-message">Loading...</p>;

  return products.length > 0 && error === "" ? (
    <div className="shop-container">
      <div className="shop-header">
        {products.length > 0 ? (
          <>
            <p>
              Showing {curentPage * productsPerPage - productsPerPage + 1} -{" "}
              {curentPage * productsPerPage} of {products.length} products
            </p>
            <p>Sort by: Most popular</p>
          </>
        ) : (
          ""
        )}
      </div>
      <div className="products-grid">
        {products.map((product, index) => {
          if (
            index < curentPage * productsPerPage &&
            index >= curentPage * productsPerPage - productsPerPage
          ) {
            return <ProductCard key={product.id} product={product} />;
          }
        })}
      </div>
      <Pagination
        increase={increase}
        decrease={decrease}
        pageNumber={pageNumber}
        curentPage={curentPage}
        products={products}
      />
    </div>
  ) : (
    <p className="shop-message">
      {products.length == 0 && error === ""
        ? "No products in this category."
        : error}
    </p>
  );
}

export default ShopComponent;
