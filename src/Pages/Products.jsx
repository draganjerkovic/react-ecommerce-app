import React from "react";
import { useSearchParams } from "react-router-dom";
import FilterSidebar from "../Components/FilterSidebar";
import Shop from "../Components/Shop";
import "../css/products.css";
function Products() {
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");
  return (
    <section className="shop container">
      <h1>View All Products</h1>
      <div className="flex-container">
        <div className="side-bar">
          <FilterSidebar />
        </div>
        <div className="right-side">
          <Shop category={category} />
        </div>
      </div>
    </section>
  );
}

export default Products;
