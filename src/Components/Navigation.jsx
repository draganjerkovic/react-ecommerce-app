import React from "react";
import { Link, useLocation } from "react-router-dom";
import "../css/navigation.css";

function Navigation() {
  const location = useLocation();

  const paths = location.pathname.split("/").filter(Boolean);

  return location.pathname != "/home" && location.pathname != "/" ? (
    <div className="container">
      <div className="navigation-container">
        <Link to="/">Home</Link>

        {paths.map((path, index) => {
          if (path === "home") return;

          const url = "/" + paths.slice(0, index + 1).join("/");

          const isLast = index === paths.length - 1;

          return (
            <div className="navigation-item" key={url}>
              <span className="navigation-separator">&gt;</span>

              {isLast ? (
                <span className="navigation-active">
                  {path.charAt(0).toUpperCase() + path.slice(1)}
                </span>
              ) : (
                <Link to={url}>
                  {path.charAt(0).toUpperCase() + path.slice(1)}
                </Link>
              )}
            </div>
          );
        })}
      </div>
    </div>
  ) : (
    <></>
  );
}

export default Navigation;
