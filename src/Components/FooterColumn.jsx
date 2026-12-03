import React from "react";

function FooterColumn(props) {
  return (
    <div className="footer-column">
      <h2 className="column-name">{props.title}</h2>
      {props.links.map((link) => {
        return (
          <a key={link} href="#" className="footer-link">
            {link}
          </a>
        );
      })}
    </div>
  );
}

export default FooterColumn;
