import React from 'react';
import { useNavigate } from 'react-router-dom';

const SignUp = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/profile');
  };

  return (
    <div className="page">
      <h1>Create your<br/>PopX account</h1>

      <form onSubmit={handleSubmit} style={{ marginTop: '30px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div className="input-container">
          <label>Full Name<span style={{color: 'var(--error)'}}>*</span></label>
          <input type="text" placeholder="Marry Doe" required />
        </div>

        <div className="input-container">
          <label>Phone number<span style={{color: 'var(--error)'}}>*</span></label>
          <input type="tel" placeholder="Marry Doe" required />
        </div>

        <div className="input-container">
          <label>Email address<span style={{color: 'var(--error)'}}>*</span></label>
          <input type="email" placeholder="Marry Doe" required />
        </div>

        <div className="input-container">
          <label>Password <span style={{color: 'var(--error)'}}>*</span></label>
          <input type="password" placeholder="Marry Doe" required />
        </div>

        <div className="input-container">
          <label>Company name</label>
          <input type="text" placeholder="Marry Doe" />
        </div>

        <div className="radio-group-container">
          <p>Are you an Agency?<span style={{color: 'var(--error)'}}>*</span></p>
          <div className="radio-options">
            <label className="radio-option">
              <input type="radio" name="agency" value="yes" defaultChecked />
              Yes
            </label>
            <label className="radio-option">
              <input type="radio" name="agency" value="no" />
              No
            </label>
          </div>
        </div>

        <div className="footer-btn-container" style={{ marginTop: 'auto', paddingBottom: '20px' }}>
          <button type="submit" className="btn btn-primary">
            Create Account
          </button>
        </div>
      </form>
    </div>
  );
};

export default SignUp;