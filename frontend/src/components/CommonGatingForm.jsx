import React, { useState } from 'react';

export const CommonGatingForm = ({ onUnlock, toolName }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    countryCode: '+91',
    whatsapp: '',
    industry: ''
  });

  const [errors, setErrors] = useState({});

  const countryCodes = [
    { code: '+1', country: 'US/CA' },
    { code: '+44', country: 'UK' },
    { code: '+91', country: 'India' },
    { code: '+86', country: 'China' },
    { code: '+81', country: 'Japan' },
    { code: '+49', country: 'Germany' },
    { code: '+33', country: 'France' },
    { code: '+61', country: 'Australia' }
  ];

  const industries = [
    { value: '', label: 'Select industry' },
    { value: 'technology', label: 'Technology' },
    { value: 'saas', label: 'SaaS' },
    { value: 'ecommerce', label: 'E-commerce' },
    { value: 'local-services', label: 'Local Services' },
    { value: 'healthcare', label: 'Healthcare' },
    { value: 'education', label: 'Education' },
    { value: 'realestate', label: 'Real Estate' },
    { value: 'finance', label: 'Finance' },
    { value: 'hospitality', label: 'Hospitality' },
    { value: 'manufacturing', label: 'Manufacturing' },
    { value: 'media', label: 'Media' },
    { value: 'nonprofit', label: 'Nonprofit' },
    { value: 'other', label: 'Other' },
    { value: 'adult', label: 'Adult Content', banned: true },
    { value: 'gambling', label: 'Gambling', banned: true },
    { value: 'arms', label: 'Arms/Weapons', banned: true },
    { value: 'drugs', label: 'Recreational Drugs', banned: true },
    { value: 'counterfeits', label: 'Counterfeits', banned: true },
    { value: 'hate', label: 'Hate/Extremism', banned: true }
  ];

  const bannedIndustries = industries.filter(i => i.banned).map(i => i.value);
  const isBanned = bannedIndustries.includes(formData.industry);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.whatsapp.trim()) {
      newErrors.whatsapp = 'WhatsApp number is required';
    } else if (!/^\d{7,15}$/.test(formData.whatsapp.replace(/\s/g, ''))) {
      newErrors.whatsapp = 'Please enter a valid phone number';
    }
    if (!formData.industry) newErrors.industry = 'Please select industry';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isBanned || !validateForm()) return;

    // Store in localStorage
    const leadData = {
      ...formData,
      whatsapp: `${formData.countryCode}${formData.whatsapp}`,
      timestamp: new Date().toISOString(),
      tool: toolName
    };
    localStorage.setItem('digibility_tools_lead', JSON.stringify(leadData));
    
    onUnlock();
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white rounded-2xl p-8 shadow-lg">
        <h3 className="text-2xl font-bold mb-2 text-[#4E5674]" style={{ fontFamily: 'Unbounded, sans-serif' }}>
          Access {toolName}
        </h3>
        <p className="text-sm text-[#64748b] mb-6">
          Enter your details to use this free tool
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-[#4E5674] mb-2">Full Name *</label>
            <input
              type="text"
              className={`form-input ${errors.name ? 'error' : ''}`}
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="John Doe"
            />
            {errors.name && <p className="error-message">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-[#4E5674] mb-2">Work Email *</label>
            <input
              type="email"
              className={`form-input ${errors.email ? 'error' : ''}`}
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              placeholder="john@company.com"
            />
            {errors.email && <p className="error-message">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-[#4E5674] mb-2">WhatsApp Number *</label>
            <div className="flex gap-2">
              <select
                className="form-input w-32"
                value={formData.countryCode}
                onChange={(e) => setFormData({...formData, countryCode: e.target.value})}
              >
                {countryCodes.map(({ code, country }) => (
                  <option key={code} value={code}>{code} {country}</option>
                ))}
              </select>
              <input
                type="tel"
                className={`form-input flex-1 ${errors.whatsapp ? 'error' : ''}`}
                value={formData.whatsapp}
                onChange={(e) => setFormData({...formData, whatsapp: e.target.value})}
                placeholder="1234567890"
              />
            </div>
            {errors.whatsapp && <p className="error-message">{errors.whatsapp}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-[#4E5674] mb-2">Industry *</label>
            <select
              className={`form-input ${errors.industry ? 'error' : ''}`}
              value={formData.industry}
              onChange={(e) => setFormData({...formData, industry: e.target.value})}
            >
              {industries.map(industry => (
                <option key={industry.value} value={industry.value}>
                  {industry.label}
                </option>
              ))}
            </select>
            {errors.industry && <p className="error-message">{errors.industry}</p>}
          </div>

          {isBanned && (
            <div className="p-4 bg-red-50 border-2 border-red-200 rounded-lg">
              <p className="text-sm text-red-700 font-medium">
                We do not serve businesses in this industry. Please review our{' '}
                <a href="/legal/acceptable-use" className="underline">Acceptable Use Policy</a>.
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={isBanned}
            className={`btn-primary w-full justify-center ${isBanned ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            Access Tool
          </button>
        </form>
      </div>
    </div>
  );
};
