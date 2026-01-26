import React, { useState, useEffect } from 'react';
import { Check, X, Minus } from 'lucide-react';
import { DigiLoader } from './DigiLoader';

export const ComparisonTable = () => {
  const [comparisonData, setComparisonData] = useState(null);

  useEffect(() => {
    fetch('/data/comparison.json')
      .then(res => res.json())
      .then(data => setComparisonData(data))
      .catch(err => console.error('Failed to load comparison data:', err));
  }, []);

  if (!comparisonData) {
    return (
      <div className="py-20 flex justify-center" data-testid="comparison-loading">
        <div className="digi-loader"></div>
      </div>
    );
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'check':
        return <Check className="w-5 h-5 text-green-500" aria-label="Yes" />;
      case 'cross':
        return <X className="w-5 h-5 text-red-500" aria-label="No" />;
      case 'partial':
        return <Minus className="w-5 h-5 text-yellow-500" aria-label="Partial" />;
      default:
        return null;
    }
  };

  return (
    <section className="py-20 bg-[#F8FAFF]" data-testid="comparison-table-section">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 
            className="text-3xl sm:text-4xl font-bold mb-4 text-[#4E5674]"
            style={{ fontFamily: 'Unbounded, sans-serif' }}
            data-testid="comparison-heading"
          >
            How We Compare
          </h2>
          <p className="text-base sm:text-lg text-[#64748b] max-w-2xl mx-auto">
            The best of all worlds: automation, control, and affordability
          </p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="comparison-table" data-testid="comparison-table">
            <thead>
              <tr>
                <th className="text-left">Feature</th>
                <th>DIY</th>
                <th>Freelancer</th>
                <th>Agency</th>
                <th>Tool Stack</th>
                <th className="highlight">Digibility</th>
              </tr>
            </thead>
            <tbody>
              {comparisonData.categories.map((category, index) => (
                <tr key={index} data-testid={`comparison-row-${index}`}>
                  <td className="category-name">{category.name}</td>
                  <td>
                    <div className="flex flex-col items-center gap-1">
                      {getStatusIcon(category.DIY.status)}
                      <span className="text-xs text-[#64748b]">{category.DIY.text}</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex flex-col items-center gap-1">
                      {getStatusIcon(category.Freelancer.status)}
                      <span className="text-xs text-[#64748b]">{category.Freelancer.text}</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex flex-col items-center gap-1">
                      {getStatusIcon(category.Agency.status)}
                      <span className="text-xs text-[#64748b]">{category.Agency.text}</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex flex-col items-center gap-1">
                      {getStatusIcon(category.ToolStack.status)}
                      <span className="text-xs text-[#64748b]">{category.ToolStack.text}</span>
                    </div>
                  </td>
                  <td className="bg-gradient-to-br from-[#6D5CEB]/5 to-[#2DA4EF]/5">
                    <div className="flex flex-col items-center gap-1">
                      {getStatusIcon(category.Digibility.status)}
                      <span className="text-xs font-semibold text-[#4E5674]">{category.Digibility.text}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="text-center mt-8">
          <a 
            href="/comparison" 
            className="btn-secondary inline-flex"
            data-testid="see-full-comparison-link"
          >
            See Full Comparison
          </a>
        </div>
      </div>
    </section>
  );
};
