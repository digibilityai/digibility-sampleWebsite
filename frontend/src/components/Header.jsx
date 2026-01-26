import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`header-sticky ${isScrolled ? 'header-solid' : 'header-transparent'}`}
      data-testid="main-header"
    >
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3" data-testid="logo-link">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#6D5CEB] to-[#2DA4EF] flex items-center justify-center">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M6 12L10 16L18 8" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span className="text-xl font-bold text-[#4E5674]" style={{ fontFamily: 'Unbounded, sans-serif' }}>
            Digibility
          </span>
        </Link>
        
        <button 
          className="btn-secondary"
          data-testid="login-button"
          onClick={() => alert('Login functionality would be implemented here')}
        >
          Login
        </button>
      </nav>
    </header>
  );
};
