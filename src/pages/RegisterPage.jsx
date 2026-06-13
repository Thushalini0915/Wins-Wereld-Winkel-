import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaUser, FaEnvelope, FaLock, FaPhoneAlt, 
  FaEye, FaEyeSlash, FaFacebookF, 
  FaCheckCircle, FaSmile, FaLeaf, FaShieldAlt 
} from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';
import './RegisterPage.css';

const RegisterPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [password, setPassword] = useState('');
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const calculateStrength = (pass) => {
    let score = 0;
    if (!pass) return score;
    if (pass.length >= 6) score += 1;
    if (pass.length >= 10) score += 1;
    if (/[A-Z]/.test(pass)) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 1;
    return score > 4 ? 4 : score; // Max 4
  };

  const strength = calculateStrength(password);
  const strengthLabels = ['Weak', 'Fair', 'Good', 'Strong', 'Excellent'];
  const strengthColors = ['#ef4444', '#f59e0b', '#eab308', '#22c55e', '#15803d'];

  const handleRegister = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API Call
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <div className="premium-register-page">
       <div className="register-split-layout">
         
         {/* Left Side: Image & Features */}
         <div className="register-brand-side">
           <div className="register-brand-overlay"></div>
           
           {/* Floating Badges */}
           <div className="floating-badge badge-1 animate-float-1">
             <div className="badge-icon text-blue"><FaSmile /></div>
             <div className="badge-text">
               <strong>1000+</strong>
               <span>Happy Customers</span>
             </div>
           </div>
           
           <div className="floating-badge badge-2 animate-float-2">
             <div className="badge-icon text-green"><FaLeaf /></div>
             <div className="badge-text">
               <strong>Fresh Products</strong>
               <span>Daily Delivered</span>
             </div>
           </div>

           <div className="floating-badge badge-3 animate-float-3">
             <div className="badge-icon text-amber"><FaShieldAlt /></div>
             <div className="badge-text">
               <strong>100% Secure</strong>
               <span>Shopping Experience</span>
             </div>
           </div>

           <div className="register-brand-content">
             <h1 className="register-heading animate-fade-in-up">Start Your Smart<br/><span>Shopping Journey</span></h1>
             <p className="register-subtext animate-fade-in-up delay-1">
               Join thousands of happy customers and experience the easiest way to shop for premium, fresh groceries online.
             </p>
             
             <div className="feature-list animate-fade-in-up delay-2">
               <div className="feature-item"><FaCheckCircle className="check-icon"/> Exclusive Member Discounts</div>
               <div className="feature-item"><FaCheckCircle className="check-icon"/> Fast & Secure Checkout</div>
               <div className="feature-item"><FaCheckCircle className="check-icon"/> Order Tracking</div>
               <div className="feature-item"><FaCheckCircle className="check-icon"/> Save Favorites & Wishlist</div>
               <div className="feature-item"><FaCheckCircle className="check-icon"/> Fresh Products Daily</div>
               <div className="feature-item"><FaCheckCircle className="check-icon"/> Personalized Offers</div>
             </div>
           </div>
         </div>

         {/* Right Side: Register Form */}
         <div className="register-form-side">
            <div className="register-form-card animate-fade-in">
              <div className="form-header">
                <h2>Create Account</h2>
                <p>Sign up now to get started with your shopping.</p>
              </div>

              <form className="premium-register-form" onSubmit={handleRegister}>
                <div className="form-row">
                  <div className="form-group half-width">
                    <label>First Name</label>
                    <div className="input-with-icon">
                      <FaUser className="input-icon" />
                      <input type="text" placeholder="John" required />
                    </div>
                  </div>
                  <div className="form-group half-width">
                    <label>Last Name</label>
                    <div className="input-with-icon">
                      <FaUser className="input-icon" />
                      <input type="text" placeholder="Doe" required />
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label>Email Address</label>
                  <div className="input-with-icon">
                    <FaEnvelope className="input-icon" />
                    <input type="email" placeholder="john@example.com" required />
                  </div>
                </div>

                <div className="form-group">
                  <label>Phone Number</label>
                  <div className="input-with-icon">
                    <FaPhoneAlt className="input-icon" />
                    <input type="tel" placeholder="+1 (555) 000-0000" required />
                  </div>
                </div>

                <div className="form-group">
                  <label>Password</label>
                  <div className="input-with-icon">
                    <FaLock className="input-icon" />
                    <input 
                      type={showPassword ? "text" : "password"} 
                      placeholder="Create a strong password" 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required 
                    />
                    <button 
                      type="button" 
                      className="password-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                  {/* Password Strength Indicator */}
                  {password && (
                    <div className="password-strength">
                      <div className="strength-bars">
                        {[1,2,3,4].map(index => (
                          <div 
                            key={index} 
                            className={`strength-bar ${index <= strength ? 'active' : ''}`}
                            style={{ backgroundColor: index <= strength ? strengthColors[strength] : '#e2e8f0' }}
                          ></div>
                        ))}
                      </div>
                      <span className="strength-label" style={{ color: strengthColors[strength] }}>
                        {strengthLabels[strength]}
                      </span>
                    </div>
                  )}
                </div>

                <div className="form-options terms">
                  <label className="terms-checkbox">
                    <input type="checkbox" required />
                    <span className="checkmark"></span>
                    <span className="terms-text">I agree to the <Link to="/terms">Terms & Conditions</Link> and <Link to="/privacy">Privacy Policy</Link></span>
                  </label>
                </div>

                <button type="submit" className={`primary-register-btn ${isLoading ? 'loading' : ''}`} disabled={isLoading}>
                  {isLoading ? <span className="loader"></span> : 'Create Account'}
                </button>
              </form>

              <div className="social-login-divider">
                <span>Or sign up with</span>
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
                Already have an account? <Link to="/login">Sign In</Link>
              </p>
            </div>
         </div>
       </div>
    </div>
  );
};

export default RegisterPage;
