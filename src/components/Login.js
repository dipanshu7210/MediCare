import React, { useState } from 'react';
import '../login.css';

const Login = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoginMode, setIsLoginMode] = useState(true);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLoginMode) {
      alert('Login functionality would be implemented here');
    } else {
      alert('Sign up functionality would be implemented here');
    }
  };

  const loginWithGoogle = () => {
    alert('Google login would be implemented here');
  };

  const loginWithFacebook = () => {
    alert('Facebook login would be implemented here');
  };

  return (
    <div className="login-page">
      <div className="login-container">
        {/* Left Side - Login Form */}
        <div className="login-form-section">
          <div className="login-form-container">
            <div className="login-header">
              <h1 className="login-title">{isLoginMode ? 'LOGIN' : 'SIGN UP'}</h1>
              <p className="login-subtitle">
                {isLoginMode ? 'Welcome back to MedTech' : 'Join MedTech today'}
              </p>
            </div>

            <form className="login-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <div className="input-container">
                  <i className="fas fa-user input-icon"></i>
                  <input 
                    type="text" 
                    name="username"
                    placeholder="Username" 
                    value={formData.username}
                    onChange={handleInputChange}
                    required 
                  />
                </div>
              </div>

              <div className="form-group">
                <div className="input-container">
                  <i className="fas fa-lock input-icon"></i>
                  <input 
                    type={showPassword ? 'text' : 'password'} 
                    name="password"
                    placeholder="Password" 
                    value={formData.password}
                    onChange={handleInputChange}
                    required 
                  />
                  <button 
                    type="button" 
                    className="password-toggle" 
                    onClick={togglePasswordVisibility}
                  >
                    <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                  </button>
                </div>
              </div>

              {isLoginMode && (
                <div className="form-options">
                  <label className="remember-me">
                    <input type="checkbox" />
                    <span>Remember me</span>
                  </label>
                  <a href="#" className="forgot-password">Forgot Password?</a>
                </div>
              )}

              <button type="submit" className="login-btn">
                {isLoginMode ? 'Login Now' : 'Sign Up Now'}
              </button>
            </form>

            <div className="social-login">
              <p className="social-text">Login with Others</p>
              
              <button className="social-btn google-btn" onClick={loginWithGoogle}>
                <div className="google-icon">
                  <svg viewBox="0 0 24 24" width="20" height="20">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                </div>
                Continue with Google
              </button>

              <button className="social-btn facebook-btn" onClick={loginWithFacebook}>
                <i className="fab fa-facebook-f"></i>
                Continue with Facebook
              </button>
            </div>

            <div className="login-footer">
              <p>
                {isLoginMode ? "Don't have an account? " : "Already have an account? "}
                <button 
                  className="toggle-mode-btn" 
                  onClick={() => setIsLoginMode(!isLoginMode)}
                >
                  {isLoginMode ? 'Sign up' : 'Login'}
                </button>
              </p>
            </div>
          </div>
        </div>

        {/* Right Side - Welcome Section */}
        <div className="welcome-section">
          <div className="welcome-content">
            <div className="welcome-header">
              <h2 className="welcome-title">Welcome to MedTech</h2>
              <p className="welcome-subtitle">
                Your personal health companion powered by AI
              </p>
            </div>

            <div className="features-list">
              <div className="feature-item">
                <i className="fas fa-upload"></i>
                <div className="feature-content">
                  <h4>Upload Reports</h4>
                  <p>Get instant AI-powered analysis of your medical reports</p>
                </div>
              </div>

              <div className="feature-item">
                <i className="fas fa-comments"></i>
                <div className="feature-content">
                  <h4>AI Chat Assistant</h4>
                  <p>Chat with GARUN.ai for personalized health insights</p>
                </div>
              </div>

              <div className="feature-item">
                <i className="fas fa-map-marker-alt"></i>
                <div className="feature-content">
                  <h4>Find Doctors</h4>
                  <p>Discover healthcare providers near you</p>
                </div>
              </div>
            </div>

            <div className="stats-section">
              <div className="stat-item">
                <div className="stat-number">10K+</div>
                <div className="stat-label">Reports Analyzed</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">5K+</div>
                <div className="stat-label">Happy Users</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">99.9%</div>
                <div className="stat-label">Accuracy Rate</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
