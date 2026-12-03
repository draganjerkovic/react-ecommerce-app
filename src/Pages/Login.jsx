import React, { use } from "react";
import FormButton from "../Components/FormButton";
import { Link } from "react-router-dom";
import { useState } from "react";
import { apiRequest } from "../Clients/apiClient";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remmember, setRemmember] = useState(false);
  const [error, setError] = useState("");
  const [showButton, setShowButton] = useState(true);

  const isFormValide =
    email !== "" &&
    password !== "" &&
    password.length >= 8 &&
    email.includes("@") &&
    email.includes(".");

  function handleSubmit(e) {
    e.preventDefault();

    const user = {
      username: email,
      password: password,
    };

    apiRequest("/auth/login", {
      method: "POST",
      body: user,
    })
      .then((response) => {
        setShowButton(false);
        sessionStorage.setItem("email", email);
        sessionStorage.setItem("token", response.token);
        sessionStorage.setItem("expiresAt", response.expiresAt);
      })
      .catch((error) => {
        if (error.message === "401" || error.message === "404") {
          setError("Invalide email or password!");
        } else {
          setError("Somthing went wrong. Please try again.");
        }
        setShowButton(false);
      })
      .finally(() => {
        setTimeout(() => {
          setShowButton(true);
          setError("");
        }, 3000);
      });
  }

  return (
    <div className="form-section">
      <div className="container">
        <div className="login-form">
          <h1 className="form-title">Login</h1>
          <form onSubmit={handleSubmit} className="form">
            <div className="form-row">
              <label htmlFor="email">Email</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="text"
                id="email"
              />
            </div>
            <div className="form-row">
              <label htmlFor="password">Password</label>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                id="password"
              />
            </div>
            {showButton && error == "" ? (
              <>
                <div className="form-row">
                  <div className="form-group flex">
                    <label className="chustom-checkbox" htmlFor="remember">
                      <span className="checkmark"></span>
                      <input
                        onChange={() => setRemmember(!remmember)}
                        type="checkbox"
                        id="remember"
                      />
                      Remember me
                    </label>
                    <Link to="#" className="forgot-password">
                      Forgot password?
                    </Link>
                  </div>
                </div>
                <div className="form-row margin-top">
                  <FormButton isFormValide={!isFormValide} text="Login" />
                </div>
                <div className="form-row">
                  <span className="create-account">
                    or{" "}
                    <Link className="create-account-link" to="/register">
                      Create an Account
                    </Link>
                  </span>
                </div>
              </>
            ) : (
              <p className={`message ${error === "" ? "success" : "denide"}`}>
                {error == "" ? "Login successful!" : error}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
