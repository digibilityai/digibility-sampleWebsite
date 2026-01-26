import React from 'react';
import { Link2, Zap, Calendar, BarChart3, CheckCircle, Bell } from 'lucide-react';

export const ProductTour = () => {
  const steps = [
    {
      id: 1,
      icon: Link2,
      title: 'Connect Accounts',
      description: 'Link your social platforms via OAuth in 60 seconds. No passwords stored.'
    },
    {
      id: 2,
      icon: Zap,
      title: 'AI Generates Content',
      description: 'Our AI creates posts tailored to your brand voice, industry, and audience.'
    },
    {
      id: 3,
      icon: CheckCircle,
      title: 'You Review & Approve',
      description: 'Every post comes to you for approval. Edit, reject, or approve with one click.'
    },
    {
      id: 4,
      icon: Calendar,
      title: 'Auto-Schedule',
      description: 'Approved posts go live at optimal times across all your platforms.'
    },
    {
      id: 5,
      icon: Bell,
      title: 'Engage & Respond',
      description: 'Get notified of comments and messages. Respond from one unified inbox.'
    },
    {
      id: 6,
      icon: BarChart3,
      title: 'Track Performance',
      description: 'See what is working with unified analytics across all channels.'
    }
  ];

  return (
    <section className="py-20 bg-[#F8FAFF]" data-testid="product-tour">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 
            className="text-3xl sm:text-4xl font-bold mb-4 text-[#4E5674]"
            style={{ fontFamily: 'Unbounded, sans-serif' }}
            data-testid="product-tour-heading"
          >
            How It Works
          </h2>
          <p className="text-base sm:text-lg text-[#64748b] max-w-2xl mx-auto">
            From setup to success in 6 simple steps
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <div 
                key={step.id}
                className="flex flex-col items-start card-stagger"
                data-testid={`product-step-${step.id}`}
              >
                <div className="w-14 h-14 rounded-2xl bg-white shadow-md flex items-center justify-center mb-4 relative">
                  <IconComponent className="w-7 h-7 text-[#6D5CEB]" aria-hidden="true" />
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gradient-to-br from-[#6D5CEB] to-[#2DA4EF] text-white text-xs font-bold flex items-center justify-center">
                    {step.id}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2 text-[#4E5674]" style={{ fontFamily: 'Unbounded, sans-serif' }}>
                  {step.title}
                </h3>
                <p className="text-sm text-[#64748b] leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
