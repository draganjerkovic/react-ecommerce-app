import React from "react";
import Button from "./Button";
import "../css/teamCart.css";

function TeamCard(props) {
  return (
    <div className="team-card">
      <div className="image-warp">
        <img src={props.member.image} alt={props.member.name} />
      </div>
      <div className="team-info">
        <h3 className="name">{props.member.name}</h3>
        <p className="position">{props.member.position}</p>
        <p className="description">{props.member.description}</p>
        <Button path="#" text="Contact" />
      </div>
    </div>
  );
}

export default TeamCard;
