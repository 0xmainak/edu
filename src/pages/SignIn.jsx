import React from 'react';
import { useNavigate } from 'react-router-dom';

const SignIn = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/profile');
  };

  return (
    <div className="page">
      <h1>Signin to your<br/>PopX account</h1>
      <p className="subtitle">
        Lorem ipsum dolor sit amet,<br />
        consectetur adipiscing elit,
      </p>

      <form onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
        <div className="input-container">
          <label>Email Address</label>
          <input 
            type="email" 
            placeholder="Enter email address" 
            required
            defaultValue="johndoe@gmail.com"
          />
        </div>

        <div className="input-container">
          <label>Password</label>
          <input 
            type="password" 
            placeholder="Enter password" 
            required
            defaultValue="12345678"
          />
        </div>

        <div className="footer-btn-container">
          <button type="submit" className="btn btn-secondary">
            Login
          </button>
        </div>
      </form>
    </div>
  );
};

export default SignIn;