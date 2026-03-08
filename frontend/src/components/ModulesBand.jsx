import React from 'react';
import { Radio, TrendingUp, Mail, Target } from 'lucide-react';

export const ModulesBand = () => {
  const modules = [
    {
      id: 1,
      title: 'Social Media',
      icon: Radio,
      status: 'live',
      description: 'AI-generated posts across all platforms with approval workflow',
      link: '/features#social'
    },
    {
      id: 2,
      title: 'SEO Content',
      icon: TrendingUp,
      status: 'next',
      description: 'Blog posts and landing pages optimized for search',
      link: '/roadmap'
    },
    {
      id: 3,
      title: 'Email Campaigns',
      icon: Mail,
      status: 'next',
      description: 'Automated email sequences with personalization',
      link: '/roadmap'
    },
    {
      id: 4,
      title: 'Ad Management',
      icon: Target,
      status: 'next',
      description: 'Cross-platform ad creation and optimization',
      link: '/roadmap'
    }
  ];

  return (
    <section className="py-20 bg-white" data-testid="modules-band">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 
            className="text-3xl sm:text-4xl font-bold mb-4 text-[#4E5674]"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            data-testid="modules-heading"
          >
            One Platform, Multiple Channels
          </h2>
          <p className="text-base sm:text-lg text-[#64748b] max-w-2xl mx-auto">
            Start with social media, scale to every marketing channel
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {modules.map((module, index) => {
            const IconComponent = module.icon;
            const TileContent = (
              <>
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#6D5CEB] to-[#2DA4EF] flex items-center justify-center">
                    <IconComponent className="w-6 h-6 text-white" aria-hidden="true" />
                  </div>
                  {module.status === 'live' ? (
                    <span className="px-3 py-1 text-xs font-semibold bg-green-100 text-green-700 rounded-full">
                      Live
                    </span>
                  ) : (
                    <span className="px-3 py-1 text-xs font-semibold bg-gray-100 text-gray-600 rounded-full">
                      Coming Soon
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-bold mb-2 text-[#4E5674]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {module.title}
                </h3>
                <p className="text-sm text-[#64748b]">
                  {module.description}
                </p>
              </>
            );

            return module.status === 'live' ? (
              <a
                key={module.id}
                href={module.link}
                className={`module-tile ${module.status} card-stagger block`}
                data-testid={`module-tile-${module.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {TileContent}
              </a>
            ) : (
              <a
                key={module.id}
                href={module.link}
                className={`module-tile ${module.status} card-stagger block`}
                data-testid={`module-tile-${module.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {TileContent}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
