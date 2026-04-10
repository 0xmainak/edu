import React from 'react';
import { useNavigate } from 'react-router-dom';

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="page" style={{ justifyContent: 'flex-end', paddingBottom: '40px' }}>
      <div style={{ marginBottom: '20px' }}>
        <h1>Welcome to PopX</h1>
        <p className="subtitle">
          Lorem ipsum dolor sit amet,<br />
          consectetur adipiscing elit,
        </p>
      </div>
      
      <div>
        <button 
          className="btn btn-primary"
          onClick={() => navigate('/signup')}
        >
          Create Account
        </button>
        <button 
          className="btn btn-primary-light"
          onClick={() => navigate('/signin')}
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
};

export default Welcome;