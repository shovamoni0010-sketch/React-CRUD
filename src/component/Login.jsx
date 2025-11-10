import React from 'react';
import '../assets/css/login.css';

const Login = () => {
  const handleSubmit = e => e.preventDefault();

  return (
    <div className="login-section">
      <div className="login-content-wrapper">
        <div className="top-content">
          <img src="/Logo.svg" className="logo" alt="SaasLab Logo" />
          <h2 className="title">Welcome to the SaasLab</h2>
          <p className="subtitle">Log in to continue.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <label>Email *</label>
          <input type="email" placeholder="Your email address" />

          <div className="password-row">
            <label>Password *</label>
            <a className="forgot-btn" href="#">
              Forgot your password?
            </a>
          </div>

          <input type="password" placeholder="Your password" />

          <button type="submit" className="login-btn">
            Log in
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
