import React from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const legalLinks = [
    { name: 'Privacy Policy', path: '/legal/privacy' },
    { name: 'Terms of Service', path: '/legal/terms' },
    { name: 'Acceptable Use Policy', path: '/legal/acceptable-use' },
    { name: 'Sub-processors', path: '/legal/sub-processors' },
    { name: 'Data Processing Agreement', path: '/legal/dpa' },
  ];

  return (
    <footer className="footer" data-testid="main-footer">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pb-6 border-b border-white/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M6 12L10 16L18 8" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="text-xl font-bold" style={{ fontFamily: 'Unbounded, sans-serif' }}>
              Digibility
            </span>
          </div>
          
          <nav className="flex flex-wrap justify-center gap-6">
            {legalLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                data-testid={`footer-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
        
        <div className="pt-6 text-center text-sm text-white/60">
          <p>© {currentYear} Digibility. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
