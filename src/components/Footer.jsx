import React from 'react';

import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#00193c] dark:bg-[#000d1f] py-16 px-8 md:px-16 text-white font-['Manrope'] text-sm leading-relaxed">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-left">
        <div className="space-y-6">
          <Link to="/" className="flex items-center font-headline font-extrabold text-xl relative select-none mb-6">
            <div className="flex items-center gap-[2px] relative group">
              {/* College Part */}
              <span className="text-blue-400 relative">
                Co<span className="relative inline-block px-[1px]">
                  ll
                  {/* Graduation Roof SVG */}
                  <svg className="absolute -top-1 left-1/2 -translate-x-1/2 w-full h-auto min-w-[16px]" viewBox="0 0 40 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4 12L20 4L36 12" stroke="#60A5FA" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M4 18L20 10L36 18" stroke="#34D399" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>ege
              </span>

              {/* Mentor Part */}
              <span className="text-emerald-400 relative flex items-center">
                Mentor
                {/* Swoosh and Birds Decoration */}
                <div className="absolute -right-12 -top-10 w-24 h-24 pointer-events-none overflow-visible opacity-50">
                  <svg className="w-full h-full" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Swoosh Line */}
                    <path d="M50 85C70 85 90 70 105 45" stroke="#34D399" strokeWidth="1.5" strokeLinecap="round"/>
                    
                    {/* Birds */}
                    <g transform="translate(95, 25) scale(0.8) rotate(-10)">
                      <path d="M12.5 2.5C11 2.5 5 5.5 2.5 12.5C2.5 12.5 5.5 11 12.5 11C12.5 11 11 17 11 22.5C11 22.5 14 14 21 14C21 14 15.5 15.5 15.5 21C15.5 21 17 12.5 22.5 12.5C22.5 12.5 14 11 14 2.5C14 2.5 12.5 8 12.5 8V2.5Z" fill="#34D399"/>
                    </g>
                    <g transform="translate(75, 45) scale(0.5) rotate(-20)">
                      <path d="M12.5 2.5C11 2.5 5 5.5 2.5 12.5C2.5 12.5 5.5 11 12.5 11C12.5 11 11 17 11 22.5C11 22.5 14 14 21 14C21 14 15.5 15.5 15.5 21C15.5 21 17 12.5 22.5 12.5C22.5 12.5 14 11 14 2.5C14 2.5 12.5 8 12.5 8V2.5Z" fill="#60A5FA"/>
                    </g>
                  </svg>
                </div>
              </span>
            </div>
          </Link>
          <p className="text-white/60">Your future, mentored globally. Elite academic placement for the world's most ambitious students.</p>
          <div className="flex gap-4">
            {['public', 'mail', 'call'].map((icon, idx) => (
              <a key={idx} className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-secondary transition-colors" href="#">
                <span className="material-symbols-outlined text-sm">{icon}</span>
              </a>
            ))}
          </div>
        </div>
        <div>
          <h6 className="font-bold text-white mb-6 uppercase tracking-widest text-[10px]">Quick Links</h6>
          <ul className="space-y-4">
            {['Partner Universities', 'Student Portal', 'Success Stories', 'Privacy Policy', 'Contact Support'].map((link, idx) => (
              <li key={idx}><a className="text-white/60 hover:text-white transition-all" href="#">{link}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h6 className="font-bold text-white mb-6 uppercase tracking-widest text-[10px]">Top Destinations</h6>
          <ul className="space-y-4">
            {['United States', 'United Kingdom', 'Canada', 'Germany', 'Australia'].map((dest, idx) => (
              <li key={idx}><a className="text-white/60 hover:text-white transition-all" href="#">{dest}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h6 className="font-bold text-white mb-6 uppercase tracking-widest text-[10px]">Newsletter</h6>
          <p className="text-white/60 mb-6">Stay updated with the latest scholarship deadlines.</p>
          <div className="flex">
            <input className="bg-white/10 border-0 rounded-l-xl px-4 py-3 text-sm focus:ring-0 w-full" placeholder="Email Address" type="text"/>
            <button className="bg-secondary px-4 py-3 rounded-r-xl"><span className="material-symbols-outlined">send</span></button>
          </div>
        </div>
      </div>
      <div className="max-w-[1440px] mx-auto mt-16 pt-8 border-t border-white/10 text-center text-white/40">
        © 2024 College Mentor. All rights reserved. Your future, mentored globally.
      </div>
    </footer>
  );
};

export default Footer;
