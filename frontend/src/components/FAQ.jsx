import React, { useState, useEffect } from 'react';
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from './ui/accordion';

export const FAQ = () => {
  const [faqs, setFaqs] = useState([]);

  useEffect(() => {
    fetch('/data/faqs.json')
      .then(res => res.json())
      .then(data => setFaqs(data))
      .catch(err => console.error('Failed to load FAQs:', err));
  }, []);

  return (
    <section className="py-20 bg-[#F8FAFF]" data-testid="faq-section">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 
            className="text-3xl sm:text-4xl font-bold mb-4 text-[#4E5674]"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            data-testid="faq-heading"
          >
            Frequently Asked Questions
          </h2>
          <p className="text-base sm:text-lg text-[#64748b]">
            Everything you need to know about Digibility
          </p>
        </div>
        
        <Accordion type="single" collapsible className="space-y-4" data-testid="faq-accordion">
          {faqs.map((faq) => (
            <AccordionItem 
              key={faq.id} 
              value={`item-${faq.id}`}
              className="bg-white rounded-xl border-2 border-transparent hover:border-[#6D5CEB]/20 transition-all px-6"
              data-testid={`faq-item-${faq.id}`}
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
    </section>
  );
};
