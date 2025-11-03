// client/src/pages/Dashboard.js
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css'; // Use the correct CSS for the candidate dashboard

const Dashboard = () => {
  const { user } = useAuth(); // User object contains candidate data

  // Check if essential candidate info is present
  const isProfileComplete = user?.profile?.firstName && user?.profile?.lastName;

  return (
    <div className="container">
      {/* Use the 'dashboard' class from Dashboard.css */}
      <div className="dashboard"> 
        <h1>Welcome to Your Dashboard</h1>
        {/* Use a generic class for the email, styled by Dashboard.css or index.css */}
        <p>Email: {user?.email}</p>

        {/* Use 'dashboard-grid' from Dashboard.css */}
        <div className="dashboard-grid">

          {/* Card for Profile */}
          {/* 'card' is globally styled in index.css */}
          <div className="card"> 
            <div className="card-content">
              <h3>Profile</h3>
              <p>Manage your personal information and work experience</p>
              <Link to="/profile" className="btn btn-primary">
                Edit Profile
              </Link>
            </div>
          </div>

          {/* Card for Resume */}
          <div className="card">
            <div className="card-content">
              <h3>Resume</h3>
              <p>Upload and manage your resume documents</p>
              <Link to="/resume" className="btn btn-primary">
                Manage Resume
              </Link>
            </div>
          </div>

          {/* Card for Profile Completion Status */}
          <div className="card profile-completion-card">
            <div className="card-content">
               <h3>Profile Completion</h3>
               {isProfileComplete ? (
                 // Added inline styles as examples if Dashboard.css doesn't cover them
                 <p className="status-complete" style={{color: '#155724', fontWeight: '500'}}>Profile information added</p>
               ) : (
                 <p className="status-incomplete" style={{color: '#721c24', fontWeight: '500'}}>Complete your profile to get started</p>
               )}
               {!isProfileComplete && (
                 <Link to="/profile" className="btn btn-secondary btn-complete-profile">
                   Complete Profile
                 </Link>
               )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;