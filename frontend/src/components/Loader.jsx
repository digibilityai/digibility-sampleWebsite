import React from 'react';
import './Loader.css';

export const Loader = ({ className = '' }) => {
  return (
    <div className={`digi-loader ${className}`} role="status" aria-label="Loading">
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="loader-svg"
      >
        <path
          d="M12 24L20 32L36 16"
          stroke="url(#gradient)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="checkmark-path"
        />
        <defs>
          <linearGradient id="gradient" x1="12" y1="24" x2="36" y2="16">
            <stop offset="0%" stopColor="#6D5CEB" />
            <stop offset="100%" stopColor="#2DA4EF" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};
