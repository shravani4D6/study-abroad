import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import Destinations from '../components/Destinations';
import CountriesWeOffer from '../components/CountriesWeOffer';
import CourseSearch from '../components/CourseSearch';
import Journey from '../components/Journey';
import DreamCountrySelector from '../components/DreamCountrySelector';
import Scholarships from '../components/Scholarships';
import BankLoans from '../components/BankLoans';
import Testimonials from '../components/Testimonials';
import Consultation from '../components/Consultation';
import FAQ from '../components/FAQ';

const Home = () => {
  useEffect(() => {
    const revealTargets = Array.from(document.querySelectorAll('[data-scroll-reveal]'));

    if (!revealTargets.length) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.18,
        rootMargin: '0px 0px -8% 0px'
      }
    );

    revealTargets.forEach((target) => observer.observe(target));

    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <div data-scroll-reveal className="scroll-reveal"><Hero /></div>
      <div data-scroll-reveal className="scroll-reveal"><Journey /></div>
      <div data-scroll-reveal className="scroll-reveal"><DreamCountrySelector /></div>
      <div data-scroll-reveal className="scroll-reveal"><Destinations /></div>
      <div data-scroll-reveal className="scroll-reveal"><CountriesWeOffer /></div>
      <div data-scroll-reveal className="scroll-reveal"><CourseSearch /></div>
      <div data-scroll-reveal className="scroll-reveal"><Scholarships /></div>
      <div data-scroll-reveal className="scroll-reveal"><BankLoans /></div>
      <div data-scroll-reveal className="scroll-reveal"><Testimonials /></div>
      <div data-scroll-reveal className="scroll-reveal"><Consultation /></div>
      <div data-scroll-reveal className="scroll-reveal"><FAQ /></div>
    </main>
  );
};

export default Home;
