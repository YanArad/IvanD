import React from 'react';
import { DarkModeToggle } from './DarkModeToggle';
import './Header.css';

export const Header: React.FC = () => {
  return (
    <header className="app-header">
      <div className="header-content">
        <h1 className="app-title">My Application</h1>
        <div className="header-actions">
          <div className="user-profile">
            <span className="profile-icon">👤</span>
          </div>
          <DarkModeToggle />
        </div>
      </div>
    </header>
  );
};