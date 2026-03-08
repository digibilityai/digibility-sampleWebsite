import React, { useState } from 'react';

export const GatingForm = ({ onSubmit, toolName }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    countryCode: '+1',
    whatsapp: '',
    emailConsent: false,
    whatsappConsent: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const countryCodes = [
    { code: '+1', country: 'US/Canada' },
    { code: '+44', country: 'UK' },
    { code: '+91', country: 'India' },
    { code: '+86', country: 'China' },
    { code: '+81', country: 'Japan' },
    { code: '+49', country: 'Germany' },
    { code: '+33', country: 'France' },
    { code: '+61', country: 'Australia' }
  ];

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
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
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      await onSubmit(formData);
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto" data-testid="gating-form">
      <div className="bg-white rounded-2xl p-8 shadow-lg">
        <h3 className="text-2xl font-bold mb-2 text-[#4E5674]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
          Access {toolName}
        </h3>
        <p className="text-sm text-[#64748b] mb-6">
          Enter your details to use this free tool
        </p>
        
        <div className="space-y-5">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-[#4E5674] mb-2">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              className={`form-input ${errors.name ? 'error' : ''}`}
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="John Doe"
              data-testid="form-input-name"
            />
            {errors.name && (
              <p className="error-message" data-testid="error-name">{errors.name}</p>
            )}
          </div>
          
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-[#4E5674] mb-2">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              className={`form-input ${errors.email ? 'error' : ''}`}
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="john@example.com"
              data-testid="form-input-email"
            />
            {errors.email && (
              <p className="error-message" data-testid="error-email">{errors.email}</p>
            )}
          </div>
          
          <div>
            <label htmlFor="whatsapp" className="block text-sm font-medium text-[#4E5674] mb-2">
              WhatsApp Number
            </label>
            <div className="flex gap-2">
              <select
                id="countryCode"
                className="form-input w-32"
                value={formData.countryCode}
                onChange={(e) => handleChange('countryCode', e.target.value)}
                data-testid="form-select-country-code"
              >
                {countryCodes.map(({ code, country }) => (
                  <option key={code} value={code}>
                    {code} {country}
                  </option>
                ))}
              </select>
              <input
                id="whatsapp"
                type="tel"
                className={`form-input flex-1 ${errors.whatsapp ? 'error' : ''}`}
                value={formData.whatsapp}
                onChange={(e) => handleChange('whatsapp', e.target.value)}
                placeholder="1234567890"
                data-testid="form-input-whatsapp"
              />
            </div>
            {errors.whatsapp && (
              <p className="error-message" data-testid="error-whatsapp">{errors.whatsapp}</p>
            )}
          </div>
          
          <div className="pt-4 space-y-3 border-t border-gray-200">
            <label className="checkbox-label" data-testid="checkbox-email-consent">
              <input
                type="checkbox"
                checked={formData.emailConsent}
                onChange={(e) => handleChange('emailConsent', e.target.checked)}
              />
              <span>Send me marketing emails about Digibility and related products</span>
            </label>
            
            <label className="checkbox-label" data-testid="checkbox-whatsapp-consent">
              <input
                type="checkbox"
                checked={formData.whatsappConsent}
                onChange={(e) => handleChange('whatsappConsent', e.target.checked)}
              />
              <span>Send me WhatsApp messages about product updates and tips</span>
            </label>
          </div>
          
          <button
            type="submit"
            className="btn-primary w-full justify-center"
            disabled={isSubmitting}
            data-testid="form-submit-button"
          >
            {isSubmitting ? 'Submitting...' : 'Access Tool'}
          </button>
          
          <p className="text-xs text-[#64748b] text-center">
            By submitting, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </form>
  );
};
