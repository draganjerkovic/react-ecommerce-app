import React from "react";
import { useState } from "react";
import "../css/filters.css";

function FilterSidebar() {
  const [openFilters, setOpenFilters] = useState({
    price: false,
    brand: false,
    categories: false,
    collection: false,
    colors: false,
    others: false,
  });

  const toggleFlter = (filter) => {
    setOpenFilters((current) => ({
      ...current,
      [filter]: !current[filter],
    }));
  };

  return (
    <aside className="filter-sidebar">
      <h3>Filters</h3>

      <div className="filter-group">
        <h4 onClick={() => toggleFlter("price")}>
          Price <span>{openFilters.price ? "⌄" : ">"}</span>
        </h4>

        {openFilters.price && (
          <div className="filter-options">
            <input type="number" placeholder="Min price" />
            <input type="number" placeholder="Max price" />
          </div>
        )}
      </div>

      <div className="filter-group">
        <h4 onClick={() => toggleFlter("brand")}>
          Brand <span>{openFilters.brand ? "⌄" : ">"}</span>
        </h4>

        {openFilters.brand && (
          <div className="filter-options">
            {["Zara", "H&M", "BERSHKA", "KOTON"].map((brand) => (
              <label htmlFor={brand} key={brand}>
                <input type="checkbox" value={brand} id={brand} />
                {brand}
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="filter-group">
        <h4 onClick={() => toggleFlter("categories")}>
          Categories <span>{openFilters.categories ? "⌄" : ">"}</span>
        </h4>

        {openFilters.categories && (
          <div className="filter-options">
            {["Fleece", "Sweaters", "Shirt", "T-Shirt", "All Items"].map(
              (category) => (
                <label htmlFor={category} key={category}>
                  <input type="checkbox" value={category} id={category} />
                  {category}
                </label>
              ),
            )}
          </div>
        )}
      </div>

      <div className="filter-group">
        <h4 onClick={() => toggleFlter("collection")}>
          Collection <span>{openFilters.collection ? "⌄" : ">"}</span>
        </h4>

        {openFilters.collection && (
          <div className="filter-options">
            {["Spring/Summer", "Autumn/Winter"].map((collection) => (
              <label htmlFor={collection} key={collection}>
                <input type="checkbox" id={collection} value={collection} />
                {collection}
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="filter-group">
        <h4 onClick={() => toggleFlter("colors")}>
          Colors <span>{openFilters.colors ? "⌄" : ">"}</span>
        </h4>

        {openFilters.colors && (
          <div className="filter-options">
            {["White", "Black", "Blue"].map((color) => (
              <label htmlFor={color} key={color}>
                <input type="checkbox" value={color} id={color} />
                {color}
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="filter-group">
        <h4 onClick={() => toggleFlter("other")}>
          Other <span>{openFilters.other ? "⌄" : ">"}</span>
        </h4>

        {openFilters.other && (
          <div className="filter-options">
            <label htmlFor="sale">
              <input type="checkbox" value="sale" id="sale" /> Sale
            </label>
          </div>
        )}
      </div>

      <button className="apply-filters">Applay Filters</button>
    </aside>
  );
}

export default FilterSidebar;
