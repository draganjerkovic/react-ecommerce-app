import React from "react";
import { Link } from "react-router-dom";

function Button(props) {
  return (
    <Link
      onClick={props.click}
      to={props.path}
      className={"button " + props.className}
      href="#"
    >
      {props.text}
    </Link>
  );
}

export default Button;
