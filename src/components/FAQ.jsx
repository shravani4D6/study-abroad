import React, { useState } from 'react';

const faqs = [
  {
    q: "Do I need a high IELTS score for all universities?",
    a: "Requirements vary. Top tier institutions typically ask for 7.0+, but many excellent universities accept 6.0-6.5. We also assist with Duolingo and PTE scores.",
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-50'
  },
  {
    q: "How much bank balance is required for a student visa?",
    a: "Usually, you must show funds for 1 year of tuition plus living expenses (roughly ₹12L-₹16L depending on the country). We provide expert guidance on acceptable financial documents.",
    color: 'from-emerald-500 to-emerald-600',
    bgColor: 'bg-emerald-50'
  },
  {
    q: "Can I work while studying abroad?",
    a: "Yes, most countries like UK, Canada, and Australia allow students to work up to 20 hours per week during semesters and full-time during breaks.",
    color: 'from-purple-500 to-purple-600',
    bgColor: 'bg-purple-50'
  },
  {
    q: "What is the application timeline for universities?",
    a: "Most universities begin accepting applications 8-12 months before the intake date. Early applications improve chances of admission and scholarship opportunities. We guide you through each deadline.",
    color: 'from-orange-500 to-orange-600',
    bgColor: 'bg-orange-50'
  }
];

const FAQ = () => {
  const [expandedIdx, setExpandedIdx] = useState(null);

  return (
    <section className="py-12 md:py-16 bg-gradient-to-br from-[#f8f9ff] via-[#ffffff] to-[#f5fbf8]">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-10 md:mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-4 py-2 mb-4">
            <span className="material-symbols-outlined text-primary text-[18px]">help</span>
            <span className="text-xs md:text-sm font-bold tracking-[0.12em] uppercase text-primary">FAQ</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-headline font-extrabold text-[#111b3b] mb-3">Frequently Asked Questions</h2>
          <p className="text-sm md:text-base text-[#5f6780] max-w-2xl mx-auto">Everything you need to know about studying abroad. Can't find your answer? Reach out to our mentors.</p>
        </div>

        {/* FAQ Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              onClick={() => setExpandedIdx(expandedIdx === idx ? null : idx)}
              className={`group relative rounded-2xl border border-[#e3e8f2] ${faq.bgColor} p-5 md:p-6 cursor-pointer shadow-[0_8px_20px_rgba(17,24,39,0.06)] transition-all duration-300 hover:border-primary/30 hover:shadow-[0_12px_30px_rgba(15,46,105,0.12)] hover:-translate-y-1`}
            >
              {/* Number Indicator */}
              <div className={`absolute -top-3 -right-3 h-8 w-8 rounded-full bg-gradient-to-br ${faq.color} flex items-center justify-center text-white text-xs font-bold shadow-lg`}>
                {idx + 1}
              </div>

              {/* Question */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <h3 className="font-headline font-extrabold text-[#1a2555] text-sm md:text-base leading-tight pr-4">
                  {faq.q}
                </h3>
                <span className={`material-symbols-outlined text-[${faq.color.split(' ')[0].replace('from-', '')}] text-[20px] flex-shrink-0 transition-transform duration-300 ${expandedIdx === idx ? 'rotate-180' : ''}`}
                  style={{ color: faq.color.includes('blue') ? '#3b82f6' : faq.color.includes('emerald') ? '#10b981' : faq.color.includes('purple') ? '#a855f7' : '#f97316' }}>
                  expand_more
                </span>
              </div>

              {/* Answer */}
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  expandedIdx === idx ? 'max-h-[200px] opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="pt-3 border-t border-[#e3e8f2]">
                  <p className="text-xs md:text-sm text-[#5b647c] leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 md:mt-12 text-center">
          <p className="text-sm md:text-base text-[#5f6780] mb-4">Still have questions?</p>
          <a href="#consultation-stepper" className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-headline font-bold text-sm hover:bg-secondary transition-all shadow-lg shadow-primary/20 hover:shadow-[0_12px_28px_rgba(15,46,105,0.24)] hover:-translate-y-0.5">
            Connect with a Mentor
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
