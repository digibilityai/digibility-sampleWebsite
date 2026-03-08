import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="hero-parallax py-24 md:py-32 relative" data-testid="hero-section">
      <div className="parallax-bg" aria-hidden="true"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full mb-6 shadow-sm" data-testid="hero-eyebrow">
            <Sparkles className="w-4 h-4 text-[#6D5CEB]" aria-hidden="true" />
            <span className="text-sm font-semibold text-[#4E5674]">AI + Human Review</span>
          </div>
          
          <h1 
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            data-testid="hero-heading"
          >
            Automate your marketing.{' '}
            <span className="gradient-text">Keep human control.</span>
          </h1>
          
          <p className="text-base sm:text-lg text-[#64748b] mb-10 max-w-2xl mx-auto leading-relaxed" data-testid="hero-subheading">
            Digibility plans, creates, schedules, and tracks your social media in one dashboard. 
            You approve; we handle the rest.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="btn-primary" data-testid="hero-primary-cta">
              Start Free 14-Day Trial
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>
            <button className="btn-secondary" data-testid="hero-secondary-cta">
              See How It Works
            </button>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4" data-testid="trust-chips">
            <div className="trust-chip" data-testid="trust-chip-speed">
              <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>First post in 24h</span>
            </div>
            <div className="trust-chip" data-testid="trust-chip-consolidation">
              <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Replaces 5–8 tools</span>
            </div>
            <div className="trust-chip" data-testid="trust-chip-security">
              <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>No passwords (OAuth)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
