import React from 'react';
import './DigiLoader.css';

export const DigiLoader = ({ size = 48, darkMode = false }) => {
  const color = darkMode ? '#ffffff' : '#4E5674';
  const gradientId = `gradient-${darkMode ? 'dark' : 'light'}`;

  return (
    <div className="digi-loader-container" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="digi-loader-svg"
      >
        <defs>
          <linearGradient id={gradientId} x1="12" y1="24" x2="36" y2="16">
            <stop offset="0%" stopColor={darkMode ? '#ffffff' : '#6D5CEB'} />
            <stop offset="100%" stopColor={darkMode ? '#ffffff' : '#2DA4EF'} />
          </linearGradient>
        </defs>
        <path
          d="M12 24L20 32L36 16"
          stroke={darkMode ? '#ffffff' : `url(#${gradientId})`}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="digi-checkmark-path"
        />
      </svg>
    </div>
  );
};

// Full-screen overlay loader
export const DigiLoaderOverlay = ({ darkMode = false }) => {
  return (
    <div className="digi-loader-overlay">
      <DigiLoader size={64} darkMode={darkMode} />
    </div>
  );
};
