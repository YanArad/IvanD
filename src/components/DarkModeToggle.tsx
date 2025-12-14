import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import './DarkModeToggle.css';

export const DarkModeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="dark-mode-toggle-container">
      <button
        onClick={toggleTheme}
        className="dark-mode-toggle"
        aria-label="Toggle dark mode"
        title="Toggle Dark Mode"
        type="button"
      >
        <span className="toggle-icon" aria-hidden="true">
          {theme === 'light' ? '🌙' : '☀️'}
        </span>
        <span className="toggle-switch">
          <span className="toggle-slider" />
        </span>
      </button>
    </div>
  );
};