import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { loginUser } from "../api/userApi";
import "../styles/pages/Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isVisiblePassword, setIsVisiblePassword] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    const response = await loginUser(email, password);

    if (response.success) {
      setSuccessMessage("Вхід успішний!");
      setErrorMessage("");
      localStorage.setItem("jwtToken", response.token!);
    } else {
      setErrorMessage(response.message || "Щось пішло не так");
      setSuccessMessage("");
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h2 className="login-title">Login</h2>
        <form className="login-form" onSubmit={handleLogin}>
          <div className="login-form-group">
            <label htmlFor="email" className="login-form-label">
              Email:
            </label>
            <input
              type="email"
              id="email"
              className="login-form-input"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="login-form-group">
            <label htmlFor="password" className="login-form-label">
              Password:
            </label>
            <div className="login-input-container">
              <input
                type={isVisiblePassword ? "text" : "password"}
                id="password"
                className="login-form-input"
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
          <div className="login-form-group">
            <Link to="/registration" className="login-link-registration">
              Don't have an account? Registration
            </Link>
          </div>
          <button type="submit" className="login-form-button">
            Login
          </button>
        </form>

        {successMessage && <p className="login-success-message">{successMessage}</p>}
        {errorMessage && <p className="login-error-message">{errorMessage}</p>}
      </div>
    </div>
  );
};

export default Login;
