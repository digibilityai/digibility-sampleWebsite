import React, { useState } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { CheckCircle } from 'lucide-react';

export const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    countryCode: '+91',
    whatsapp: '',
    company: '',
    website: '',
    teamSize: '',
    industry: '',
    currentManagement: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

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

  const teamSizes = [
    'Just me',
    '2-5 people',
    '6-10 people',
    '11-50 people',
    '51-200 people',
    '200+ people'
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

  const currentManagementOptions = [
    { value: '', label: 'Select option' },
    { value: 'diy', label: 'DIY (doing it myself)' },
    { value: 'inhouse', label: 'In-house team' },
    { value: 'freelancer', label: 'Freelancer' },
    { value: 'agency', label: 'Marketing agency' },
    { value: 'tools', label: 'Using scheduling tools' },
    { value: 'nothing', label: 'Not managing actively' }
  ];

  const bannedIndustries = industries.filter(i => i.banned).map(i => i.value);
  const isBannedIndustry = bannedIndustries.includes(formData.industry);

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
    if (!formData.company.trim()) newErrors.company = 'Company name is required';
    if (!formData.teamSize) newErrors.teamSize = 'Please select team size';
    if (!formData.industry) newErrors.industry = 'Please select industry';
    if (!formData.currentManagement) newErrors.currentManagement = 'Please select an option';
    if (!formData.message.trim()) newErrors.message = 'Message is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (isBannedIndustry) return;
    
    if (!validateForm()) return;

    console.log('Form submitted:', formData);
    setIsSubmitted(true);
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  if (isSubmitted) {
    return (
      <div className="App">
        <Header />
        <main className="min-h-screen bg-[#F8FAFF] flex items-center justify-center py-20">
          <div className="max-w-2xl mx-auto px-6 text-center" data-testid="contact-success">
            <div className="bg-white rounded-2xl p-12 shadow-lg">
              <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h2 
                className="text-3xl font-bold mb-4 text-[#4E5674]"
                style={{ fontFamily: 'Unbounded, sans-serif' }}
              >
                Thank You!
              </h2>
              <p className="text-base text-[#64748b] mb-6">
                We have received your message and will get back to you within 24 hours.
              </p>
              <div className="bg-[#F8FAFF] rounded-lg p-4 mb-6">
                <p className="text-sm text-[#64748b]">
                  Need immediate help? Email us at{' '}
                  <a href="mailto:support@digibility.com" className="text-[#6D5CEB] font-semibold hover:underline">
                    support@digibility.com
                  </a>
                </p>
              </div>
              <button 
                onClick={() => setIsSubmitted(false)}
                className="btn-secondary"
              >
                Send Another Message
              </button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="App">
      <Header />
      
      <main className="min-h-screen bg-[#F8FAFF]">
        {/* Hero */}
        <section className="py-16 bg-white" data-testid="contact-hero">
          <div className="max-w-4xl mx-auto px-6">
            <h1 
              className="text-4xl sm:text-5xl font-bold mb-4 text-[#4E5674]"
              style={{ fontFamily: 'Unbounded, sans-serif' }}
              data-testid="contact-heading"
            >
              Get in Touch
            </h1>
            <p className="text-base text-[#64748b]">
              Tell us about your business and how we can help you grow.
            </p>
          </div>
        </section>

        {/* Contact Form */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-6">
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-lg" data-testid="contact-form">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[#4E5674] mb-2">
                    Full Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    className={`form-input ${errors.name ? 'error' : ''}`}
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="John Doe"
                    data-testid="contact-name"
                  />
                  {errors.name && <p className="error-message">{errors.name}</p>}
                </div>

                {/* Work Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[#4E5674] mb-2">
                    Work Email *
                  </label>
                  <input
                    id="email"
                    type="email"
                    className={`form-input ${errors.email ? 'error' : ''}`}
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="john@company.com"
                    data-testid="contact-email"
                  />
                  {errors.email && <p className="error-message">{errors.email}</p>}
                </div>

                {/* WhatsApp */}
                <div>
                  <label htmlFor="whatsapp" className="block text-sm font-medium text-[#4E5674] mb-2">
                    WhatsApp Number *
                  </label>
                  <div className="flex gap-2">
                    <select
                      id="countryCode"
                      className="form-input w-32"
                      value={formData.countryCode}
                      onChange={(e) => handleChange('countryCode', e.target.value)}
                      data-testid="contact-country-code"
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
                      data-testid="contact-whatsapp"
                    />
                  </div>
                  {errors.whatsapp && <p className="error-message">{errors.whatsapp}</p>}
                </div>

                {/* Company */}
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-[#4E5674] mb-2">
                    Company Name *
                  </label>
                  <input
                    id="company"
                    type="text"
                    className={`form-input ${errors.company ? 'error' : ''}`}
                    value={formData.company}
                    onChange={(e) => handleChange('company', e.target.value)}
                    placeholder="Acme Inc."
                    data-testid="contact-company"
                  />
                  {errors.company && <p className="error-message">{errors.company}</p>}
                </div>

                {/* Website */}
                <div>
                  <label htmlFor="website" className="block text-sm font-medium text-[#4E5674] mb-2">
                    Website (Optional)
                  </label>
                  <input
                    id="website"
                    type="url"
                    className="form-input"
                    value={formData.website}
                    onChange={(e) => handleChange('website', e.target.value)}
                    placeholder="https://example.com"
                    data-testid="contact-website"
                  />
                </div>

                {/* Team Size */}
                <div>
                  <label htmlFor="teamSize" className="block text-sm font-medium text-[#4E5674] mb-2">
                    Team Size *
                  </label>
                  <select
                    id="teamSize"
                    className={`form-input ${errors.teamSize ? 'error' : ''}`}
                    value={formData.teamSize}
                    onChange={(e) => handleChange('teamSize', e.target.value)}
                    data-testid="contact-team-size"
                  >
                    <option value="">Select team size</option>
                    {teamSizes.map(size => (
                      <option key={size} value={size}>{size}</option>
                    ))}
                  </select>
                  {errors.teamSize && <p className="error-message">{errors.teamSize}</p>}
                </div>

                {/* Industry */}
                <div>
                  <label htmlFor="industry" className="block text-sm font-medium text-[#4E5674] mb-2">
                    Industry *
                  </label>
                  <select
                    id="industry"
                    className={`form-input ${errors.industry ? 'error' : ''}`}
                    value={formData.industry}
                    onChange={(e) => handleChange('industry', e.target.value)}
                    data-testid="contact-industry"
                  >
                    {industries.map(industry => (
                      <option key={industry.value} value={industry.value}>
                        {industry.label}
                      </option>
                    ))}
                  </select>
                  {errors.industry && <p className="error-message">{errors.industry}</p>}
                </div>

                {/* Current Management */}
                <div className="md:col-span-2">
                  <label htmlFor="currentManagement" className="block text-sm font-medium text-[#4E5674] mb-2">
                    How do you manage social today? *
                  </label>
                  <select
                    id="currentManagement"
                    className={`form-input ${errors.currentManagement ? 'error' : ''}`}
                    value={formData.currentManagement}
                    onChange={(e) => handleChange('currentManagement', e.target.value)}
                    data-testid="contact-current-management"
                  >
                    {currentManagementOptions.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  {errors.currentManagement && <p className="error-message">{errors.currentManagement}</p>}
                </div>

                {/* Message */}
                <div className="md:col-span-2">
                  <label htmlFor="message" className="block text-sm font-medium text-[#4E5674] mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    rows="5"
                    className={`form-input ${errors.message ? 'error' : ''}`}
                    value={formData.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Tell us about your goals and challenges..."
                    data-testid="contact-message"
                  />
                  {errors.message && <p className="error-message">{errors.message}</p>}
                </div>
              </div>

              {/* Banned Industry Notice */}
              {isBannedIndustry && (
                <div className="mt-6 p-4 bg-red-50 border-2 border-red-200 rounded-lg" data-testid="banned-industry-notice">
                  <p className="text-sm text-red-700 font-medium">
                    We do not currently serve businesses in this industry. Please review our{' '}
                    <a href="/legal/acceptable-use" className="underline">Acceptable Use Policy</a> for more information.
                  </p>
                </div>
              )}

              {/* Submit Button */}
              <div className="mt-8">
                <button
                  type="submit"
                  disabled={isBannedIndustry}
                  className={`btn-primary w-full justify-center ${
                    isBannedIndustry ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                  data-testid="contact-submit-button"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};
