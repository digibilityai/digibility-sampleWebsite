import React, { useState, useEffect } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Check, X, Minus, ArrowRight, Users, Clock, DollarSign, Shield, TrendingUp, Zap } from 'lucide-react';
import { DigiLoader } from '../components/DigiLoader';
import { Link } from 'react-router-dom';

export const ComparisonPage = () => {
  const [comparisonData, setComparisonData] = useState(null);

  useEffect(() => {
    fetch('/data/comparison.json')
      .then(res => res.json())
      .then(data => setComparisonData(data))
      .catch(err => console.error('Failed to load comparison data:', err));
  }, []);

  const getStatusIcon = (status, size = 'md') => {
    const sizeClass = size === 'lg' ? 'w-6 h-6' : 'w-5 h-5';
    switch (status) {
      case 'check':
        return <Check className={`${sizeClass} text-green-500`} aria-label="Yes" />;
      case 'cross':
        return <X className={`${sizeClass} text-red-500`} aria-label="No" />;
      case 'partial':
        return <Minus className={`${sizeClass} text-yellow-500`} aria-label="Partial" />;
      default:
        return null;
    }
  };

  const alternatives = [
    {
      name: 'DIY (Do It Yourself)',
      icon: Users,
      pros: ['Full creative control', 'No ongoing costs', 'Authentic voice'],
      cons: ['Time-intensive (10-20+ hrs/week)', 'Steep learning curve', 'Inconsistent quality', 'Easy to burn out'],
      bestFor: 'Solopreneurs with spare time and design skills',
      avgCost: '$0 (but your time is worth $$$)'
    },
    {
      name: 'Freelancer',
      icon: Users,
      pros: ['Dedicated attention', 'Personal relationship', 'Flexible scope'],
      cons: ['Quality varies widely', 'Single point of failure', 'Limited scalability', 'Onboarding time'],
      bestFor: 'Small businesses needing occasional, specialized content',
      avgCost: '$1,500–$3,000/month'
    },
    {
      name: 'Marketing Agency',
      icon: TrendingUp,
      pros: ['Full-service solution', 'Professional quality', 'Multi-platform expertise'],
      cons: ['Expensive retainers', 'Slow approval cycles', 'Less brand intimacy', 'Long-term contracts'],
      bestFor: 'Funded startups or enterprises with budget to spare',
      avgCost: '$5,000–$15,000+/month'
    },
    {
      name: 'Tool Stack (Buffer, Hootsuite, etc.)',
      icon: Zap,
      pros: ['Schedule posts easily', 'Basic analytics', 'Multi-platform'],
      cons: ['No content creation', 'Fragmented workflow', 'Multiple subscriptions', 'Manual effort required'],
      bestFor: 'Teams who already have content and just need scheduling',
      avgCost: '$400–$800/month across tools'
    }
  ];

  const whyDigibility = [
    {
      icon: Clock,
      title: 'Speed',
      description: 'First post live in 24 hours. A full month of content planned in minutes, not weeks.'
    },
    {
      icon: DollarSign,
      title: 'Cost Efficiency',
      description: 'Starting at $199/month—fraction of agency retainers, with more consistency than freelancers.'
    },
    {
      icon: Shield,
      title: 'Control',
      description: 'You approve every post before it goes live. No surprises, no off-brand content.'
    },
    {
      icon: TrendingUp,
      title: 'Results',
      description: 'AI-optimized posting times, UTM tracking, and unified analytics prove ROI—not just engagement.'
    }
  ];

  return (
    <div className="App">
      <Header />
      
      <main className="min-h-screen bg-[#F8FAFF]">
        {/* Hero Section */}
        <section className="py-20 md:py-28 bg-white" data-testid="comparison-hero">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h1 
                className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-[#4E5674]"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                data-testid="comparison-page-heading"
              >
                The Right Choice for{' '}
                <span className="gradient-text">Your Social Media</span>
              </h1>
              <p className="text-base sm:text-lg text-[#64748b] max-w-2xl mx-auto mb-8">
                Compare Digibility to DIY, freelancers, agencies, and tool stacks. 
                See why growing businesses choose us for AI-powered social with human control.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link 
                  to="/pricing" 
                  className="btn-primary inline-flex items-center gap-2"
                  data-testid="comparison-pricing-cta"
                >
                  View Pricing <ArrowRight className="w-4 h-4" />
                </Link>
                <a 
                  href="#full-comparison" 
                  className="btn-secondary inline-flex items-center gap-2"
                  data-testid="comparison-see-table-cta"
                >
                  See Full Table
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Why Digibility Section */}
        <section className="py-16 md:py-20" data-testid="why-digibility-section">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 
                className="text-3xl sm:text-4xl font-bold mb-4 text-[#4E5674]"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Why Businesses Choose Digibility
              </h2>
              <p className="text-base sm:text-lg text-[#64748b] max-w-2xl mx-auto">
                The best of automation and control—without the agency price tag
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {whyDigibility.map((item, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                  data-testid={`why-digibility-card-${index}`}
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#6D5CEB]/10 to-[#2DA4EF]/10 flex items-center justify-center mb-4">
                    <item.icon className="w-6 h-6 text-[#6D5CEB]" />
                  </div>
                  <h3 
                    className="text-xl font-bold mb-2 text-[#4E5674]"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-[#64748b]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Full Comparison Table */}
        <section id="full-comparison" className="py-16 md:py-20 bg-white" data-testid="full-comparison-section">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 
                className="text-3xl sm:text-4xl font-bold mb-4 text-[#4E5674]"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Feature-by-Feature Comparison
              </h2>
              <p className="text-base sm:text-lg text-[#64748b] max-w-2xl mx-auto">
                See exactly how each option stacks up
              </p>
            </div>
            
            {!comparisonData ? (
              <div className="py-20 flex justify-center" data-testid="comparison-table-loading">
                <DigiLoader size={48} />
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="comparison-table w-full" data-testid="full-comparison-table">
                  <thead>
                    <tr>
                      <th className="text-left min-w-[180px]">Feature</th>
                      <th className="min-w-[140px]">DIY</th>
                      <th className="min-w-[140px]">Freelancer</th>
                      <th className="min-w-[140px]">Agency</th>
                      <th className="min-w-[140px]">Tool Stack</th>
                      <th className="highlight min-w-[160px]">Digibility</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonData.categories.map((category, index) => (
                      <tr key={index} data-testid={`full-comparison-row-${index}`}>
                        <td className="category-name font-medium">{category.name}</td>
                        <td>
                          <div className="flex flex-col items-center gap-1">
                            {getStatusIcon(category.DIY.status)}
                            <span className="text-xs text-[#64748b] text-center">{category.DIY.text}</span>
                          </div>
                        </td>
                        <td>
                          <div className="flex flex-col items-center gap-1">
                            {getStatusIcon(category.Freelancer.status)}
                            <span className="text-xs text-[#64748b] text-center">{category.Freelancer.text}</span>
                          </div>
                        </td>
                        <td>
                          <div className="flex flex-col items-center gap-1">
                            {getStatusIcon(category.Agency.status)}
                            <span className="text-xs text-[#64748b] text-center">{category.Agency.text}</span>
                          </div>
                        </td>
                        <td>
                          <div className="flex flex-col items-center gap-1">
                            {getStatusIcon(category.ToolStack.status)}
                            <span className="text-xs text-[#64748b] text-center">{category.ToolStack.text}</span>
                          </div>
                        </td>
                        <td className="bg-gradient-to-br from-[#6D5CEB]/5 to-[#2DA4EF]/5">
                          <div className="flex flex-col items-center gap-1">
                            {getStatusIcon(category.Digibility.status)}
                            <span className="text-xs font-semibold text-[#4E5674] text-center">{category.Digibility.text}</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>

        {/* Alternatives Deep Dive */}
        <section className="py-16 md:py-20" data-testid="alternatives-section">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 
                className="text-3xl sm:text-4xl font-bold mb-4 text-[#4E5674]"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Understanding Your Options
              </h2>
              <p className="text-base sm:text-lg text-[#64748b] max-w-2xl mx-auto">
                Each approach has its place. Here's an honest breakdown.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {alternatives.map((alt, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
                  data-testid={`alternative-card-${index}`}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#4E5674]/10 flex items-center justify-center">
                      <alt.icon className="w-6 h-6 text-[#4E5674]" />
                    </div>
                    <div>
                      <h3 
                        className="text-xl font-bold text-[#4E5674]"
                        style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                      >
                        {alt.name}
                      </h3>
                      <p className="text-sm text-[#6D5CEB] font-medium">{alt.avgCost}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <h4 className="text-sm font-semibold text-green-600 mb-2">Pros</h4>
                      <ul className="space-y-1">
                        {alt.pros.map((pro, i) => (
                          <li key={i} className="text-sm text-[#64748b] flex items-start gap-2">
                            <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                            {pro}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-red-600 mb-2">Cons</h4>
                      <ul className="space-y-1">
                        {alt.cons.map((con, i) => (
                          <li key={i} className="text-sm text-[#64748b] flex items-start gap-2">
                            <X className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                            {con}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-sm">
                      <span className="font-semibold text-[#4E5674]">Best for:</span>{' '}
                      <span className="text-[#64748b]">{alt.bestFor}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Digibility Highlight */}
        <section className="py-16 md:py-20 bg-gradient-to-br from-[#6D5CEB] to-[#2DA4EF]" data-testid="digibility-highlight-section">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center text-white">
              <h2 
                className="text-3xl sm:text-4xl font-bold mb-6"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Digibility: The Best of All Worlds
              </h2>
              <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                AI speed meets human quality. Automation meets control. 
                Enterprise features at small-business prices.
              </p>
              
              <div className="grid sm:grid-cols-3 gap-6 mb-10">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <p className="text-3xl font-bold mb-2">$199</p>
                  <p className="text-sm opacity-80">Starting monthly price</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <p className="text-3xl font-bold mb-2">24h</p>
                  <p className="text-sm opacity-80">To your first post</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <p className="text-3xl font-bold mb-2">100%</p>
                  <p className="text-sm opacity-80">Approval control</p>
                </div>
              </div>
              
              <div className="flex flex-wrap justify-center gap-4">
                <Link 
                  to="/pricing" 
                  className="bg-white text-[#6D5CEB] px-8 py-3 rounded-full font-semibold hover:bg-gray-50 transition-colors inline-flex items-center gap-2"
                  data-testid="digibility-pricing-cta"
                >
                  Start Free Trial <ArrowRight className="w-4 h-4" />
                </Link>
                <Link 
                  to="/features" 
                  className="bg-white/10 text-white px-8 py-3 rounded-full font-semibold hover:bg-white/20 transition-colors border border-white/30"
                  data-testid="digibility-features-cta"
                >
                  Explore Features
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-16 md:py-20 bg-white" data-testid="comparison-final-cta">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 
              className="text-3xl sm:text-4xl font-bold mb-4 text-[#4E5674]"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Ready to simplify your social media?
            </h2>
            <p className="text-base sm:text-lg text-[#64748b] mb-8 max-w-xl mx-auto">
              Join thousands of businesses using Digibility to automate content without losing control.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link 
                to="/pricing" 
                className="btn-primary inline-flex items-center gap-2"
                data-testid="final-cta-pricing"
              >
                View Plans & Pricing <ArrowRight className="w-4 h-4" />
              </Link>
              <Link 
                to="/contact" 
                className="btn-secondary"
                data-testid="final-cta-contact"
              >
                Talk to Sales
              </Link>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};
