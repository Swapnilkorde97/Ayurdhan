import React, { useState } from "react";
import "./Login.css";

const Login = () => {
  const [mobileNumber, setMobileNumber] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    // Validate mobile number
    if (!/^\d{10}$/.test(mobileNumber)) {
      newErrors.mobileNumber = "Invalid mobile number. Must be 10 digits.";
    }

    // Validate password
    if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters long.";
    }

    setErrors(newErrors);

    // Return true if no errors
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      console.log("Mobile Number:", mobileNumber);
      console.log("Password:", password);
      alert("Login successful!");
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <img
          src="https://ayurdhan.com/assets/img/logo/ayur.png"
          alt="Ayurdhan Wellness"
          className="login-logo"
        />

        <label htmlFor="mobileNumber" className="login-label">
          Mobile Number *
        </label>
        <input
          id="mobileNumber"
          type="tel"
          placeholder="Enter Mobile Number"
          value={mobileNumber}
          onChange={(e) => setMobileNumber(e.target.value)}
          className="login-input"
          required
        />
        {errors.mobileNumber && (
          <p className="error-text">{errors.mobileNumber}</p>
        )}

        <label htmlFor="password" className="login-label">
          Password *
        </label>
        <input
          id="password"
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="login-input"
          required
        />
        {errors.password && (
          <p className="error-text">{errors.password}</p>
        )}

        <div className="login-forgot-password-container">
          <a href="#" className="login-forgot-password">
            Forgot Password ?
          </a>
        </div>

        <button type="submit" className="login-button">
          Sign in
        </button>

        <p className="login-signup-text">
          Don’t have an account yet?{" "}
          <a href="#" className="login-signup-link">
            Sign up
          </a>
        </p>
      </form>
    </div>
  );
};

export default Login;
