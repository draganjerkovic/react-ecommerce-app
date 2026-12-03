import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import Button from "../Components/Button";
import FormButton from "../Components/FormButton";
import "../css/register_login.css";
import { apiRequest } from "../Clients/apiClient";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [birth, setBirth] = useState("");
  const [terms, setTerms] = useState(false);
  const [promotions, setPromotions] = useState(false);
  const [created, setCreated] = useState(false);
  const [error, setError] = useState("");

  const isFormValide =
    email !== "" &&
    password !== "" &&
    birth !== "" &&
    password.length >= 8 &&
    email.includes("@") &&
    email.includes(".") &&
    terms === true;

  function handleSubmit(e) {
    e.preventDefault();

    const user = {
      username: email,
      email: email,
      password: password,
    };

    apiRequest("/users", {
      method: "POST",
      body: user,
    })
      .then(() => setCreated(true))
      .catch((error) => {
        setCreated(false);

        if (error.message === "409") {
          setError("Email already exists");
        } else {
          setError("Unknwon Error");
        }
      });
  }

  return (
    <div className="form-section">
      <div className="container">
        <div className="register-form">
          <h1 className="form-title">Create an Account</h1>
          <form onSubmit={handleSubmit} className="form">
            <div className="form-row">
              <label htmlFor="email">
                Email <span className="red">*</span>
              </label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="text"
                id="email"
              />
            </div>
            <div className="form-row">
              <label htmlFor="password">
                Password <span className="red">*</span>
              </label>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                id="password"
              />
              <p>8-25 characters only 1 number 1 uppercase 1 lowercase</p>
            </div>
            <div className="form-row">
              <label htmlFor="birth">
                Date of birth <span className="red">*</span>
              </label>
              <input
                value={birth}
                onChange={(e) => setBirth(e.target.value)}
                type="date"
                id="birth"
              />
            </div>
            {!created && error === "" ? (
              <div className="form-row margin-top">
                <div className="form-group">
                  <label className="chustom-checkbox" htmlFor="promotions">
                    <span className="checkmark"></span>
                    <input
                      onChange={() => setPromotions(!promotions)}
                      type="checkbox"
                      id="promotions"
                    />
                    I would like to recive personalized promotions
                  </label>
                </div>
                <div className="form-group">
                  <label className="chustom-checkbox" htmlFor="terms">
                    <span className="checkmark"></span>
                    <input
                      onChange={() => setTerms(!terms)}
                      type="checkbox"
                      id="terms"
                    />
                    I agree and accept the
                    <span>Terms and Conditions </span>
                  </label>
                </div>
              </div>
            ) : (
              <p className={`message ${error === "" ? "success" : "denide"}`}>
                {error === "" ? "Account created successfully" : error}
              </p>
            )}
            {!created && error === "" ? (
              <div className="buttons">
                <FormButton
                  isFormValide={!isFormValide}
                  text="CREATE AN ACCOUNT"
                />
                <Button
                  className="button-white"
                  text="BACK TO LOGIN"
                  path="/login"
                />
              </div>
            ) : null}
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;
