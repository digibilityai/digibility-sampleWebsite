import React from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ArrowRight, Sparkles, Calendar, Palette, Clock, BarChart3, Users, Link2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const FeaturesPage = () => {
  const features = [
    {
      id: 'ai-analysis',
      icon: Sparkles,
      title: 'AI Analysis',
      benefit: 'Know your brand inside-out—instantly',
      description: 'Connect your site and social accounts. Our AI scans your brand voice, analyzes competitor strategies, and identifies content gaps. In minutes, you get a foundation most agencies take weeks to build.'
    },
    {
      id: 'content-calendar',
      icon: Calendar,
      title: 'Content Calendar',
      benefit: '30 days planned in 5 minutes',
      description: 'No more blank-page paralysis. Digibility generates a full month of strategic content ideas tailored to your industry, audience, and goals. Drag, drop, and adjust—your calendar fills itself.'
    },
    {
      id: 'content-creation',
      icon: Palette,
      title: 'Content Creation',
      benefit: 'Posts that sound like you, look like your brand',
      description: 'Static images, multi-slide carousels, and short-form video scripts—all generated on-brand. Our AI learns your tone, uses your color palette, and matches your style. Every piece is approval-ready, not a rough draft.'
    },
    {
      id: 'scheduler',
      icon: Clock,
      title: 'Scheduler & Publishing',
      benefit: 'Post at peak times, never miss a slot',
      description: 'Best-time recommendations per platform. Auto-retry on failed posts. Queue management across Instagram, Facebook, LinkedIn, Twitter/X, and Google Business Profile. Set it and trust it.'
    },
    {
      id: 'analytics',
      icon: BarChart3,
      title: 'Analytics & Reporting',
      benefit: 'See what works, do more of it',
      description: 'Post-level UTM tracking ties every click to revenue. Unified dashboard shows engagement, reach, and conversions across all platforms. Automated insights highlight your best performers—so next month is even better.'
    },
    {
      id: 'collaboration',
      icon: Users,
      title: 'Collaboration & Workflow',
      benefit: 'Approvals without the email chaos',
      description: 'Role-based access for your team. Approve, reject, or request edits in one click. Full version history and comment threads keep everyone aligned. No more "Where\'s that draft?" Slack messages.'
    },
    {
      id: 'integrations',
      icon: Link2,
      title: 'Integrations',
      benefit: 'Connect once, publish everywhere',
      description: 'Live now: Instagram, Facebook, LinkedIn, Twitter/X, TikTok, Google Business Profile. OAuth-only (no passwords stored). Coming soon: Pinterest, YouTube, and more. One dashboard, all channels.'
    }
  ];

  return (
    <div className="App">
      <Header />
      
      <main className="min-h-screen bg-[#F8FAFF]">
        {/* Hero Section */}
        <section className="py-20 md:py-28 bg-white" data-testid="features-hero">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h1 
                className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-[#4E5674]"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                data-testid="features-heading"
              >
                Plan. Create. Schedule.{' '}
                <span className="gradient-text">Prove ROI.</span>
              </h1>
              <p className="text-base sm:text-lg text-[#64748b] max-w-2xl mx-auto">
                One flow for social content—AI speed with human checks.
              </p>
            </div>
          </div>
        </section>

        {/* Overview Story */}
        <section className="py-16 bg-gradient-to-br from-[#6D5CEB]/10 to-[#2DA4EF]/10" data-testid="overview-story">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <p className="text-2xl sm:text-3xl font-bold text-[#4E5674]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Marketing eats your week…
            </p>
            <p className="text-2xl sm:text-3xl font-bold gradient-text mt-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Digibility gives it back.
            </p>
          </div>
        </section>

        {/* Features Grid with Side Module */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Main Features Column */}
              <div className="lg:col-span-2 space-y-16">
                {features.map((feature, index) => {
                  const IconComponent = feature.icon;
                  return (
                    <div 
                      key={feature.id}
                      id={feature.id === 'ai-analysis' ? 'social' : feature.id}
                      className="card-stagger"
                      data-testid={`feature-${feature.id}`}
                    >
                      <div className="flex items-start gap-6">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#6D5CEB] to-[#2DA4EF] flex items-center justify-center flex-shrink-0">
                          <IconComponent className="w-7 h-7 text-white" aria-hidden="true" />
                        </div>
                        <div className="flex-1">
                          <h3 
                            className="text-2xl font-bold mb-2 text-[#4E5674]"
                            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                          >
                            {feature.title}
                          </h3>
                          <p className="text-lg font-semibold text-[#6D5CEB] mb-3">
                            {feature.benefit}
                          </p>
                          <p className="text-base text-[#64748b] leading-relaxed">
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Sidebar - What's Next Module */}
              <div className="lg:col-span-1">
                <div className="sticky top-24">
                  <div 
                    className="bg-white rounded-2xl p-8 shadow-lg border-2 border-[#6D5CEB]/20"
                    data-testid="whats-next-module"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#6D5CEB] to-[#2DA4EF] flex items-center justify-center mb-4">
                      <ArrowRight className="w-6 h-6 text-white" aria-hidden="true" />
                    </div>
                    <h3 
                      className="text-xl font-bold mb-3 text-[#4E5674]"
                      style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                    >
                      What's Next?
                    </h3>
                    <p className="text-sm text-[#64748b] mb-6 leading-relaxed">
                      Social is live. SEO, Email, and Ads modules launching throughout 2025. 
                      See our full roadmap and get early access.
                    </p>
                    <Link 
                      to="/roadmap"
                      className="btn-primary w-full justify-center"
                      data-testid="roadmap-link"
                    >
                      View Roadmap
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 bg-gradient-to-br from-[#6D5CEB] to-[#2DA4EF] text-white" data-testid="features-final-cta">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h3 
              className="text-3xl sm:text-4xl font-bold mb-6"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Ready to Get Your Time Back?
            </h3>
            <p className="text-base sm:text-lg mb-10 opacity-95 max-w-2xl mx-auto">
              Start your free 14-day trial. No credit card required. Full access to all features.
            </p>
            
            <button 
              className="bg-white text-[#6D5CEB] px-8 py-4 rounded-full font-semibold text-lg hover:shadow-2xl transition-all inline-flex items-center gap-2"
              data-testid="features-cta-button"
            >
              Start 14-Day Trial
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>
            
            <p className="mt-8 text-sm opacity-80">
              14-day free trial • No credit card required • Cancel anytime
            </p>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};
