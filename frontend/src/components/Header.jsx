import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toolsDropdownOpen, setToolsDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Features', path: '/features' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Roadmap', path: '/roadmap' },
    { name: 'About', path: '/about' },
    { name: 'Blog', path: '/blog' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' }
  ];

  const toolsLinks = [
    { name: 'Caption Generator', path: '/tools/caption-generator' },
    { name: 'Hashtag Generator', path: '/tools/hashtag-generator' },
    { name: 'Best Time Demo', path: '/tools/best-time-demo' },
    { name: 'UTM Builder', path: '/tools/utm-builder' },
    { name: 'Hook & Headline', path: '/tools/hook-headline' },
    { name: 'Post Ideas', path: '/tools/post-ideas-from-url' },
    { name: 'Calendar Template', path: '/tools/calendar-template' }
  ];

  return (
    <header 
      className={`header-sticky ${isScrolled ? 'header-solid' : 'header-transparent'}`}
      data-testid="main-header"
    >
      <nav className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3" data-testid="logo-link">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#6D5CEB] to-[#2DA4EF] flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M6 12L10 16L18 8" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="text-xl font-bold text-[#4E5674]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Digibility
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-sm font-medium text-[#64748b] hover:text-[#4E5674] transition-colors"
              >
                {link.name}
              </Link>
            ))}
            
            {/* Tools Dropdown */}
            <div className="relative">
              <button
                onClick={() => setToolsDropdownOpen(!toolsDropdownOpen)}
                onBlur={() => setTimeout(() => setToolsDropdownOpen(false), 200)}
                className="flex items-center gap-1 text-sm font-medium text-[#64748b] hover:text-[#4E5674] transition-colors"
              >
                Tools
                <ChevronDown className="w-4 h-4" />
              </button>
              
              {toolsDropdownOpen && (
                <div className="absolute top-full right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
                  {toolsLinks.map((tool) => (
                    <Link
                      key={tool.path}
                      to={tool.path}
                      className="block px-4 py-2 text-sm text-[#64748b] hover:bg-[#F8FAFF] hover:text-[#4E5674] transition-colors"
                      onClick={() => setToolsDropdownOpen(false)}
                    >
                      {tool.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <button 
              className="btn-primary"
              data-testid="cta-button"
            >
              Start Free Trial
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-[#4E5674]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 py-4 border-t border-gray-200">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-sm font-medium text-[#64748b] hover:text-[#4E5674] transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              
              {/* Mobile Tools Section */}
              <div className="border-t border-gray-200 pt-4 mt-2">
                <p className="text-xs font-semibold text-[#4E5674] uppercase mb-3">Free Tools</p>
                {toolsLinks.map((tool) => (
                  <Link
                    key={tool.path}
                    to={tool.path}
                    className="block text-sm text-[#64748b] hover:text-[#4E5674] transition-colors mb-3"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {tool.name}
                  </Link>
                ))}
              </div>

              <button 
                className="btn-primary w-full justify-center mt-4"
                data-testid="mobile-cta-button"
              >
                Start Free Trial
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
