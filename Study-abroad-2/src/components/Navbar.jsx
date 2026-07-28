import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="sticky top-0 w-full z-50 bg-white/70 dark:bg-[#00193c]/70 backdrop-blur-md shadow-[0px_20px_40px_rgba(0,27,63,0.06)]">
      <div className="flex justify-between items-center px-8 md:px-16 py-6 max-w-[1440px] mx-auto">
        <Link to="/" className="flex items-center font-headline font-extrabold text-2xl relative select-none">
          <div className="flex items-center gap-[2px] relative group">
            {/* ... (College Part) */}
            <span className="text-[#0038A8] relative">
              Co<span className="relative inline-block px-[1px]">
                ll
                {/* Graduation Roof SVG */}
                <svg className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-full h-auto min-w-[20px]" viewBox="0 0 40 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 12L20 4L36 12" stroke="#0038A8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M4 18L20 10L36 18" stroke="#00B48B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>ege
            </span>

            {/* ... (Mentor Part) */}
            <span className="text-[#00B48B] relative flex items-center">
              Mentor
              {/* Swoosh and Birds Decoration */}
              <div className="absolute -right-16 -top-10 w-32 h-32 pointer-events-none overflow-visible">
                <svg className="w-full h-full" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Swoosh Line */}
                  <path d="M50 85C70 85 90 70 105 45" stroke="#00B48B" strokeWidth="1.5" strokeLinecap="round" opacity="0.3"/>
                  
                  {/* Larger Emerald Bird (Hummingbird Silhouette) */}
                  <g transform="translate(95, 25) scale(0.8) rotate(-10)">
                    <path d="M12.5 2.5C11 2.5 5 5.5 2.5 12.5C2.5 12.5 5.5 11 12.5 11C12.5 11 11 17 11 22.5C11 22.5 14 14 21 14C21 14 15.5 15.5 15.5 21C15.5 21 17 12.5 22.5 12.5C22.5 12.5 14 11 14 2.5C14 2.5 12.5 8 12.5 8V2.5Z" fill="#00B48B"/>
                  </g>

                  {/* Smaller Blue Bird */}
                  <g transform="translate(75, 45) scale(0.5) rotate(-20)">
                    <path d="M12.5 2.5C11 2.5 5 5.5 2.5 12.5C2.5 12.5 5.5 11 12.5 11C12.5 11 11 17 11 22.5C11 22.5 14 14 21 14C21 14 15.5 15.5 15.5 21C15.5 21 17 12.5 22.5 12.5C22.5 12.5 14 11 14 2.5C14 2.5 12.5 8 12.5 8V2.5Z" fill="#0038A8"/>
                  </g>
                </svg>
              </div>
            </span>
          </div>
        </Link>
        <div className="hidden md:flex gap-8 items-center">
          <a className="font-headline font-medium text-sm tracking-wide text-[#006a6a] font-bold border-b-2 border-[#006a6a] pb-1" href="/#destinations">Destinations</a>
          <a className="font-headline font-medium text-sm tracking-wide text-[#00193c]/80 dark:text-white/80 hover:text-[#00193c] transition-all" href="/#courses">Courses</a>
          <a className="font-headline font-medium text-sm tracking-wide text-[#00193c]/80 dark:text-white/80 hover:text-[#00193c] transition-all" href="/#scholarships">Scholarships</a>
          <a className="font-headline font-medium text-sm tracking-wide text-[#00193c]/80 dark:text-white/80 hover:text-[#00193c] transition-all" href="/#journey">Our Process</a>
        </div>
        <button className="bg-primary text-white px-8 py-3 rounded-full font-headline font-bold text-sm hover:opacity-80 transition-all active:scale-95">
          Apply Now
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
