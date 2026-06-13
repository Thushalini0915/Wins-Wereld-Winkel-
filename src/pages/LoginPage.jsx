import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaEnvelope, FaLock, FaEye, FaEyeSlash, FaFacebookF, FaShieldAlt } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';
import './Auth.css';

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API loading
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="modern-auth-page">
      <div className="auth-split-layout">
        
        {/* Left Side: Premium Image & Branding */}
        <div className="auth-brand-side">
          <div className="brand-overlay"></div>
          <div className="brand-content">
            <div className="trust-badge animate-fade-in-up">
              <FaShieldAlt className="shield-icon" />
              <span>100% Secure & Trusted Shopping</span>
            </div>
            <h1 className="brand-heading animate-fade-in-up delay-1">Welcome Back!</h1>
            <p className="brand-subtext animate-fade-in-up delay-2">
              Log in to access your favorite fresh produce, exclusive supermarket offers, and manage your weekly groceries with ease.
            </p>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="auth-form-side">
          <div className="auth-form-card animate-fade-in">
            <div className="form-header">
              <h2>Sign In</h2>
              <p>Welcome back! Please enter your details.</p>
            </div>

            <form className="modern-auth-form" onSubmit={handleLogin}>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <div className="input-with-icon">
                  <FaEnvelope className="input-icon" />
                  <input type="email" id="email" placeholder="Enter your email" required />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <div className="input-with-icon">
                  <FaLock className="input-icon" />
                  <input 
                    type={showPassword ? "text" : "password"} 
                    id="password" 
                    placeholder="Enter your password" 
                    required 
                  />
                  <button 
                    type="button" 
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              <div className="form-options">
                <label className="remember-checkbox">
                  <input type="checkbox" />
                  <span className="checkmark"></span>
                  Remember for 30 days
                </label>
                <Link to="/login" className="forgot-link">Forgot password?</Link>
              </div>

              <button type="submit" className={`primary-login-btn ${isLoading ? 'loading' : ''}`} disabled={isLoading}>
                {isLoading ? <span className="loader"></span> : 'Sign In'}
              </button>
            </form>

            <div className="social-login-divider">
              <span>Or sign in with</span>
            </div>

            <div className="social-buttons">
              <button className="social-btn google-btn">
                <FcGoogle className="social-icon" /> Google
              </button>
              <button className="social-btn facebook-btn">
                <FaFacebookF className="social-icon" /> Facebook
              </button>
            </div>

            <p className="auth-redirect">
              Don't have an account? <Link to="/register">Create an account</Link>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default LoginPage;
