import React, { useState, useEffect } from 'react';
import { User, Users, Building2, Store } from 'lucide-react';

export const PersonasOutcomes = () => {
  const [personas, setPersonas] = useState([]);

  useEffect(() => {
    fetch('/data/personas.json')
      .then(res => res.json())
      .then(data => setPersonas(data))
      .catch(err => console.error('Failed to load personas:', err));
  }, []);

  const iconMap = {
    User,
    Users,
    Building2,
    Store
  };

  return (
    <section className="py-20 bg-white" data-testid="personas-outcomes">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 
            className="text-3xl sm:text-4xl font-bold mb-4 text-[#4E5674]"
            style={{ fontFamily: 'Unbounded, sans-serif' }}
            data-testid="personas-heading"
          >
            Built for Your Reality
          </h2>
          <p className="text-base sm:text-lg text-[#64748b] max-w-2xl mx-auto">
            Different teams, different challenges, same powerful solution
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {personas.map((persona, index) => {
            const IconComponent = iconMap[persona.icon] || User;
            return (
              <div 
                key={persona.id}
                className="bg-[#F8FAFF] rounded-2xl p-8 border-2 border-transparent hover:border-[#6D5CEB] transition-all card-stagger"
                data-testid={`persona-card-${persona.id}`}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#6D5CEB] to-[#2DA4EF] flex items-center justify-center flex-shrink-0">
                    <IconComponent className="w-6 h-6 text-white" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-[#4E5674] mb-2" style={{ fontFamily: 'Unbounded, sans-serif' }}>
                      {persona.title}
                    </h3>
                    <p className="text-sm text-[#64748b] leading-relaxed">
                      {persona.description}
                    </p>
                  </div>
                </div>
                
                <div className="mt-6">
                  <p className="text-sm font-semibold text-[#4E5674] mb-3">What you get:</p>
                  <ul className="space-y-2">
                    {persona.outcomes.map((outcome, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-[#64748b]">
                        <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
