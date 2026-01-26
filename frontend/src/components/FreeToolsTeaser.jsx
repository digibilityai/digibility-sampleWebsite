import React from 'react';
import { Link } from 'react-router-dom';
import { Hash, TrendingUp, FileText, Image, Video, MessageSquare, Sparkles } from 'lucide-react';

export const FreeToolsTeaser = () => {
  const tools = [
    {
      id: 1,
      name: 'Hashtag Generator',
      icon: Hash,
      description: 'Generate trending hashtags for any topic or industry',
      path: '/tools/hashtag-generator'
    },
    {
      id: 2,
      name: 'Content Calendar',
      icon: TrendingUp,
      description: 'Plan your content with our free monthly calendar template',
      path: '/tools/content-calendar'
    },
    {
      id: 3,
      name: 'Caption Writer',
      icon: FileText,
      description: 'AI-powered captions for Instagram, Facebook, and LinkedIn',
      path: '/tools/caption-writer'
    },
    {
      id: 4,
      name: 'Image Resizer',
      icon: Image,
      description: 'Resize images for all social platforms instantly',
      path: '/tools/image-resizer'
    },
    {
      id: 5,
      name: 'Video Trimmer',
      icon: Video,
      description: 'Trim and optimize videos for social media',
      path: '/tools/video-trimmer'
    },
    {
      id: 6,
      name: 'Engagement Calculator',
      icon: MessageSquare,
      description: 'Calculate your engagement rate and benchmarks',
      path: '/tools/engagement-calculator'
    },
    {
      id: 7,
      name: 'AI Post Generator',
      icon: Sparkles,
      description: 'Generate social media posts with AI in seconds',
      path: '/tools/ai-post-generator'
    }
  ];

  return (
    <section className="py-20 bg-[#F8FAFF]" data-testid="free-tools-teaser">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 
            className="text-3xl sm:text-4xl font-bold mb-4 text-[#4E5674]"
            style={{ fontFamily: 'Unbounded, sans-serif' }}
            data-testid="tools-heading"
          >
            Free Marketing Tools
          </h2>
          <p className="text-base sm:text-lg text-[#64748b] max-w-2xl mx-auto">
            Try our suite of free tools—no signup required
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool, index) => {
            const IconComponent = tool.icon;
            return (
              <Link
                key={tool.id}
                to={tool.path}
                className="bg-white rounded-xl p-6 hover:shadow-lg transition-all card-stagger group"
                data-testid={`tool-card-${tool.id}`}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#6D5CEB] to-[#2DA4EF] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <IconComponent className="w-6 h-6 text-white" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-[#4E5674]" style={{ fontFamily: 'Unbounded, sans-serif' }}>
                  {tool.name}
                </h3>
                <p className="text-sm text-[#64748b]">
                  {tool.description}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
