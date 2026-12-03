import React from "react";
import Button from "./Button";

function ArrivalCard(props) {
  return (
    <div className="arrival-card">
      <img src={props.image} alt={props.description}></img>
      <Button text={props.text} path={props.path} />
    </div>
  );
}

export default ArrivalCard;
