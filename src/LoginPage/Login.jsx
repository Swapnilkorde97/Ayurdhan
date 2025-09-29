import React, { useState } from "react";
import "./Login.css";

const Login = () => {
  const [memberCode, setMemberCode] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const response = await fetch(
        "https://ayurdhan.com/ayurdhan-mobile-api/index.php/User/memberLogin",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            mobile: memberCode,
            password: password,
          }),
        }
      );

      const data = await response.json();
      console.log("API Response:", data);

      if (response.ok) {
        setSuccess("Login successful ✅");
        // TODO: save token or redirect user
      } else {
        setError(data.message || "Something went wrong ❌");
      }
    } catch (err) {
      console.error("Error:", err);
      setError("Failed to connect to server ❌");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <img
          src="https://ayurdhan.com/assets/img/logo/ayur.png"
          alt="Ayurdhan Wellness"
          className="login-logo"
        />

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Member Code *</label>
            <input
              type="text"
              placeholder="Enter Member Code"
              value={memberCode}
              onChange={(e) => setMemberCode(e.target.value)}
              
              required
            />
          </div>

          <div className="form-group">
            <label>Password *</label>
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
              maxLength={10}
              required
            />
          </div>

          <div className="forgot-password">
            <a href="#">Forgot Password ?</a>
          </div>

          <button type="submit" className="btn-login">
            Sign in
          </button>

          {error && <p className="error-text">{error}</p>}
          {success && <p className="success-text">{success}</p>}

          <p className="signup-text">
            Don’t have an account yet? <a href="#">Sign up</a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
