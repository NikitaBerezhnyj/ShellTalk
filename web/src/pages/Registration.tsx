import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { registerUser } from "../api/userApi";
import "../styles/pages/Registration.css";

const Registration = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isVisiblePassword, setIsVisiblePassword] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    const response = await registerUser(username, email, password);

    if (response.success) {
      setSuccessMessage("Реєстрація успішна! Тепер ви можете увійти.");
      setErrorMessage("");
    } else {
      setErrorMessage(response.message || "Щось пішло не так");
      setSuccessMessage("");
    }
  };

  return (
    <div className="registration-page">
      <div className="registration-container">
        <h2 className="registration-title">Registration</h2>
        <form className="registration-form" onSubmit={handleRegister}>
          <div className="registration-form-group">
            <label htmlFor="username" className="registration-form-label">
              Username:
            </label>
            <input
              type="text"
              id="username"
              className="registration-form-input"
              value={username}
              onChange={e => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="registration-form-group">
            <label htmlFor="email" className="registration-form-label">
              Email:
            </label>
            <input
              type="email"
              id="email"
              className="registration-form-input"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="registration-form-group">
            <label htmlFor="password" className="registration-form-label">
              Password:
            </label>
            <div className="registration-input-container">
              <input
                type={isVisiblePassword ? "text" : "password"}
                id="password"
                className="registration-form-input"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
              <button
                onClick={() => {
                  setIsVisiblePassword(!isVisiblePassword);
                }}
                type="button"
              >
                {isVisiblePassword ? <FaEye /> : <FaEyeSlash />}
              </button>
            </div>
          </div>
          <div className="registration-form-group">
            <Link to="/login" className="registration-link-login">
              Do you already have an account? Login
            </Link>
          </div>
          <button type="submit" className="registration-form-button">
            Register
          </button>
        </form>

        {successMessage && <p className="registration-success-message">{successMessage}</p>}
        {errorMessage && <p className="registration-error-message">{errorMessage}</p>}
      </div>
    </div>
  );
};

export default Registration;
