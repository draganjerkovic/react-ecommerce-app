import React from "react";
import "../css/pagination.css";

function Pagination(props) {
  const showPaggination = props.products.length > 0 ? true : false;

  return showPaggination ? (
    <div className="pagination">
      <span onClick={props.decrease} className="pagination-button">
        Back
      </span>
      {[...Array(props.pageNumber)].map((value, index) => {
        return (
          <span
            key={index}
            className={`number ${index + 1 === props.curentPage ? "active" : ""}`}
          >
            {index + 1}
          </span>
        );
      })}
      <span onClick={props.increase} className="pagination-button">
        Next
      </span>
    </div>
  ) : (
    ""
  );
}

export default Pagination;
