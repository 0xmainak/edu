import React from 'react';
import { Camera } from 'lucide-react';

const Profile = () => {
  return (
    <div className="page profile-page">
      <div className="header">
        Account Settings
      </div>
      
      <div className="profile-info">
        <div className="avatar-container">
          <img 
            src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80" 
            alt="Profile Avatar" 
            className="avatar"
          />
          <div className="camera-icon">
            <Camera size={12} color="white" />
          </div>
        </div>
        <div className="user-details">
          <h2>Marry Doe</h2>
          <p>Marry@Gmail.Com</p>
        </div>
      </div>

      <div className="bio">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
      </div>
      
      <div className="dashed-divider"></div>
    </div>
  );
};

export default Profile;