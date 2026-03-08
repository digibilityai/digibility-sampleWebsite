import React, { useState } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';

export const FAQPage = () => {
  const faqCategories = {
    billing: {
      title: 'Billing & Payments',
      faqs: [
        {
          question: 'How does billing work?',
          answer: 'You are billed monthly or annually (save 20% with annual plans). We accept credit cards, UPI, and bank transfers. All plans auto-renew unless canceled. GST-compliant invoices are automatically generated.'
        },
        {
          question: 'Can I cancel anytime?',
          answer: 'Yes. No contracts, no cancellation fees. Cancel from your dashboard anytime. You retain access until the end of your current billing period. All your content and data can be exported before closure.'
        },
        {
          question: 'What payment methods do you accept?',
          answer: 'We accept all major credit/debit cards (Visa, Mastercard, AmEx), UPI, and bank transfers for annual plans. International cards are supported. All payments are processed securely via Stripe.'
        },
        {
          question: 'Do you offer refunds?',
          answer: 'We offer a 14-day free trial—no credit card required. For paid subscriptions, we offer prorated refunds within 7 days of billing if you are not satisfied. Contact support for refund requests.'
        },
        {
          question: 'Can I upgrade or downgrade my plan?',
          answer: 'Yes. Upgrade anytime and start using new features immediately. Downgrades take effect at the next billing cycle. Any unused credits carry over when you upgrade.'
        }
      ]
    },
    product: {
      title: 'Product & Features',
      faqs: [
        {
          question: 'Which social platforms do you support?',
          answer: 'Currently live: Instagram, Facebook, LinkedIn, Twitter/X, TikTok, and Google Business Profile. Coming soon: YouTube, Pinterest. We use OAuth—no password storage.'
        },
        {
          question: 'How does the AI content generation work?',
          answer: 'Our AI analyzes your brand voice, industry, and past content to generate on-brand posts. Every piece goes through human review before publishing. You approve, reject, or edit—full control stays with you.'
        },
        {
          question: 'Can I customize the content style?',
          answer: 'Yes. During onboarding, you upload your brand kit: logos, colors, tone guidelines. You can also provide example posts you love. The AI learns and adapts to your preferences over time.'
        },
        {
          question: 'What is the revision credit system?',
          answer: 'Your first pass (analysis, calendar, initial content) is always included. Additional revisions use credits: 100 for analysis, 250 for calendar/static posts, 400/sec for reels. Top-up credits never expire.'
        },
        {
          question: 'Do I need to approve every post?',
          answer: 'Initially, yes. After 30 days of consistent approvals (85%+ approval rate), you can enable auto-publish for specific content types. You can revert to manual approval anytime.'
        },
        {
          question: 'Can I schedule posts manually?',
          answer: 'Absolutely. You can create custom posts outside the AI calendar, schedule them at specific times, or adjust AI-suggested posting times. Full manual override is always available.'
        }
      ]
    },
    security: {
      title: 'Security & Compliance',
      faqs: [
        {
          question: 'How do you protect my data?',
          answer: 'All data is encrypted in transit (TLS 1.3) and at rest (AES-256). We use OAuth-only connections—no passwords stored. SOC 2 Type II audit in progress. Regular security audits and penetration testing.'
        },
        {
          question: 'Are you GDPR and CCPA compliant?',
          answer: 'Yes. We are fully compliant with GDPR, CCPA, and other global privacy regulations. You can export or delete your data anytime. We have data processing agreements (DPA) available.'
        },
        {
          question: 'Where is my data stored?',
          answer: 'Data is stored in AWS data centers with multi-region redundancy. Primary region: Mumbai (ap-south-1). Backups in Singapore (ap-southeast-1). Data does not leave India unless you explicitly enable international platforms.'
        },
        {
          question: 'Who has access to my social accounts?',
          answer: 'Only you. We use OAuth tokens with limited permissions (read feed, publish posts). We cannot access DMs, change passwords, or perform actions outside posting scope. Revoke access anytime from platform settings.'
        },
        {
          question: 'Do you use my content to train AI?',
          answer: 'No. Your content, brand data, and posts are never used to train our models or shared with third parties. Your data is yours—period.'
        }
      ]
    },
    data: {
      title: 'Data & Privacy',
      faqs: [
        {
          question: 'Can I export my data?',
          answer: 'Yes. Export all your content, analytics, calendars, and settings in JSON or CSV format anytime from your dashboard. No restrictions, no delays.'
        },
        {
          question: 'What happens to my data if I cancel?',
          answer: 'You have 30 days to export everything after cancellation. After 30 days, data is permanently deleted from our servers. You can request early deletion anytime.'
        },
        {
          question: 'Do you share data with third parties?',
          answer: 'No. We do not sell, rent, or share your data. We use sub-processors (AWS, Stripe) only for infrastructure and payments. See our Sub-processors page for the full list.'
        },
        {
          question: 'How long do you retain my data?',
          answer: 'Active accounts: indefinitely. Canceled accounts: 30 days retention for recovery, then permanent deletion. Analytics data: aggregated and anonymized after 90 days for service improvement.'
        }
      ]
    },
    access: {
      title: 'Team & Access',
      faqs: [
        {
          question: 'Can multiple team members use one account?',
          answer: 'Yes. Growth and Scale plans support team workspaces with role-based access (Admin, Editor, Viewer). Admins control permissions, Editors create/approve content, Viewers see reports only.'
        },
        {
          question: 'How many users can I add?',
          answer: 'Starter: 2 users. Growth: 5 users. Scale: Unlimited users. Additional seats available on Growth plan for ₹999/user/month.'
        },
        {
          question: 'Can I restrict what team members see?',
          answer: 'Yes. Set permissions per user: which profiles they can access, whether they can publish, edit billing, or only view analytics. Full audit logs track all actions.'
        }
      ]
    }
  };

  return (
    <div className="App">
      <Header />
      
      <main className="min-h-screen bg-[#F8FAFF]">
        {/* Hero Section */}
        <section className="py-20 md:py-28 bg-white" data-testid="faq-hero">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h1 
                className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-[#4E5674]"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                data-testid="faq-heading"
              >
                Clear answers for{' '}
                <span className="gradient-text">busy teams</span>
              </h1>
              <p className="text-base sm:text-lg text-[#64748b] max-w-2xl mx-auto">
                Setup, trial, pricing, features, and security in minutes.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Categories */}
        <section className="py-20" data-testid="faq-categories">
          <div className="max-w-4xl mx-auto px-6">
            <div className="space-y-12">
              {Object.entries(faqCategories).map(([key, category]) => (
                <div key={key} data-testid={`faq-category-${key}`}>
                  <h2 
                    className="text-2xl sm:text-3xl font-bold mb-6 text-[#4E5674]"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    {category.title}
                  </h2>
                  
                  <Accordion type="single" collapsible className="space-y-4">
                    {category.faqs.map((faq, index) => (
                      <AccordionItem 
                        key={index}
                        value={`${key}-${index}`}
                        className="bg-white rounded-xl border-2 border-transparent hover:border-[#6D5CEB]/20 transition-all px-6"
                        data-testid={`faq-item-${key}-${index}`}
                      >
                        <AccordionTrigger className="text-left text-[#4E5674] font-semibold hover:no-underline py-6">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-[#64748b] pb-6">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Legal Links */}
        <section className="py-16 bg-white" data-testid="legal-links">
          <div className="max-w-4xl mx-auto px-6">
            <div className="bg-[#F8FAFF] rounded-2xl p-8 border-2 border-[#6D5CEB]/20">
              <h3 
                className="text-xl font-bold mb-4 text-[#4E5674]"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Legal & Compliance
              </h3>
              <p className="text-sm text-[#64748b] mb-6">
                For detailed information about our policies and compliance, please review:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Link 
                  to="/legal/privacy"
                  className="flex items-center gap-2 text-sm text-[#6D5CEB] font-medium hover:underline"
                  data-testid="link-privacy"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  Privacy Policy
                </Link>
                <Link 
                  to="/legal/terms"
                  className="flex items-center gap-2 text-sm text-[#6D5CEB] font-medium hover:underline"
                  data-testid="link-terms"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  Terms of Service
                </Link>
                <Link 
                  to="/legal/acceptable-use"
                  className="flex items-center gap-2 text-sm text-[#6D5CEB] font-medium hover:underline"
                  data-testid="link-aup"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  Acceptable Use Policy
                </Link>
                <Link 
                  to="/legal/sub-processors"
                  className="flex items-center gap-2 text-sm text-[#6D5CEB] font-medium hover:underline"
                  data-testid="link-subprocessors"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  Sub-processors
                </Link>
                <Link 
                  to="/legal/dpa"
                  className="flex items-center gap-2 text-sm text-[#6D5CEB] font-medium hover:underline"
                  data-testid="link-dpa"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  Data Processing Agreement
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Still Have Questions CTA */}
        <section className="py-20 bg-gradient-to-br from-[#6D5CEB] to-[#2DA4EF] text-white">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h3 
              className="text-3xl sm:text-4xl font-bold mb-6"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Still Have Questions?
            </h3>
            <p className="text-base sm:text-lg mb-10 opacity-95 max-w-2xl mx-auto">
              Our support team is here to help. Email us at support@digibility.com or 
              start a chat from your dashboard.
            </p>
            
            <button 
              className="bg-white text-[#6D5CEB] px-8 py-4 rounded-full font-semibold text-lg hover:shadow-2xl transition-all inline-flex items-center gap-2"
              data-testid="faq-cta-button"
            >
              Contact Support
            </button>
            
            <p className="mt-8 text-sm opacity-80">
              Typically respond within 2 hours • 24/7 for Scale plan customers
            </p>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};
