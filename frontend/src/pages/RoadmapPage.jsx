import React from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { CheckCircle, Clock, Sparkles } from 'lucide-react';

export const RoadmapPage = () => {
  const roadmap = [
    {
      quarter: 'Q1 2025',
      status: 'live',
      modules: [
        { name: 'Social Media', description: 'Instagram, Facebook, LinkedIn, Twitter/X, TikTok, Google Business Profile' }
      ]
    },
    {
      quarter: 'Q2 2025',
      status: 'next',
      modules: [
        { name: 'SEO Content', description: 'Blog posts, landing pages, keyword optimization, SERP tracking' }
      ]
    },
    {
      quarter: 'Q3 2025',
      status: 'planned',
      modules: [
        { name: 'Email Campaigns', description: 'Automated sequences, segmentation, A/B testing, analytics' }
      ]
    },
    {
      quarter: 'Q4 2025',
      status: 'planned',
      modules: [
        { name: 'Ad Management', description: 'Facebook Ads, Google Ads, LinkedIn Ads—unified dashboard' }
      ]
    }
  ];

  return (
    <div className="App">
      <Header />
      
      <main className="min-h-screen bg-[#F8FAFF] py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 
              className="text-4xl sm:text-5xl font-bold mb-6 text-[#4E5674]"
              style={{ fontFamily: 'Unbounded, sans-serif' }}
              data-testid="roadmap-heading"
            >
              Product Roadmap
            </h1>
            <p className="text-base sm:text-lg text-[#64748b] max-w-2xl mx-auto">
              We're building the all-in-one marketing platform. Here's what's live and what's coming.
            </p>
          </div>

          <div className="space-y-8">
            {roadmap.map((item, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-8 shadow-md"
                data-testid={`roadmap-item-${index}`}
              >
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    {item.status === 'live' ? (
                      <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                        <CheckCircle className="w-6 h-6 text-green-600" aria-hidden="true" />
                      </div>
                    ) : item.status === 'next' ? (
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#6D5CEB] to-[#2DA4EF] flex items-center justify-center">
                        <Sparkles className="w-6 h-6 text-white" aria-hidden="true" />
                      </div>
                    ) : (
                      <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center">
                        <Clock className="w-6 h-6 text-gray-600" aria-hidden="true" />
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 
                        className="text-xl font-bold text-[#4E5674]"
                        style={{ fontFamily: 'Unbounded, sans-serif' }}
                      >
                        {item.quarter}
                      </h3>
                      {item.status === 'live' && (
                        <span className="px-3 py-1 text-xs font-semibold bg-green-100 text-green-700 rounded-full">
                          Live Now
                        </span>
                      )}
                      {item.status === 'next' && (
                        <span className="px-3 py-1 text-xs font-semibold bg-gradient-to-r from-[#6D5CEB] to-[#2DA4EF] text-white rounded-full">
                          Up Next
                        </span>
                      )}
                      {item.status === 'planned' && (
                        <span className="px-3 py-1 text-xs font-semibold bg-gray-100 text-gray-600 rounded-full">
                          Planned
                        </span>
                      )}
                    </div>
                    
                    {item.modules.map((module, idx) => (
                      <div key={idx} className="mt-4">
                        <h4 className="text-lg font-semibold text-[#4E5674] mb-1">
                          {module.name}
                        </h4>
                        <p className="text-sm text-[#64748b]">
                          {module.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-white rounded-2xl p-8 text-center border-2 border-[#6D5CEB]/20">
            <h3 
              className="text-2xl font-bold mb-3 text-[#4E5674]"
              style={{ fontFamily: 'Unbounded, sans-serif' }}
            >
              Lock In Your Pricing
            </h3>
            <p className="text-base text-[#64748b] mb-6 max-w-2xl mx-auto">
              Start now and get early access to new modules as they launch—at your current pricing. 
              No surprise increases.
            </p>
            <button className="btn-primary">
              Start Free Trial
            </button>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};
