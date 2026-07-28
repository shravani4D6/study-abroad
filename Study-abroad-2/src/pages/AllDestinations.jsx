import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const AllDestinations = () => {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-32 pb-24">
      {/* Hero Header Section */}
      <header className="max-w-[1440px] mx-auto px-8 md:px-16 mb-16">
        <div className="grid grid-cols-12 gap-8 items-end">
          <div className="col-span-12 lg:col-span-8">
            <h1 className="text-5xl md:text-7xl font-extrabold font-headline text-primary tracking-tighter leading-none mb-6">
              Explore Your Future: <br/>
              <span className="text-secondary">Global Study Destinations</span>
            </h1>
          </div>
          <div className="col-span-12 lg:col-span-4 lg:pb-2">
            <p className="text-lg text-on-surface-variant leading-relaxed font-medium">
              Discover the perfect academic heritage and modern opportunity across our curated list of top-tier study destinations.
            </p>
          </div>
        </div>
      </header>

      {/* Filter Bar */}
      <section className="max-w-[1440px] mx-auto px-8 md:px-16 mb-12">
        <div className="bg-surface-container-low p-2 rounded-2xl flex flex-wrap items-center gap-4">
          <div className="flex-1 flex flex-wrap gap-2 p-2">
            <button className="px-6 py-2 rounded-xl bg-primary text-on-primary font-semibold text-sm">All Regions</button>
            <button className="px-6 py-2 rounded-xl hover:bg-surface-container-high transition-colors text-on-surface-variant font-semibold text-sm">Europe</button>
            <button className="px-6 py-2 rounded-xl hover:bg-surface-container-high transition-colors text-on-surface-variant font-semibold text-sm">North America</button>
            <button className="px-6 py-2 rounded-xl hover:bg-surface-container-high transition-colors text-on-surface-variant font-semibold text-sm">Asia</button>
            <button className="px-6 py-2 rounded-xl hover:bg-surface-container-high transition-colors text-on-surface-variant font-semibold text-sm">Oceania</button>
          </div>
          <div className="flex items-center gap-4 px-4 border-l border-outline-variant/30">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-widest text-outline">Sort By:</span>
              <select className="bg-transparent border-none text-sm font-bold text-primary focus:ring-0 cursor-pointer">
                <option>Popularity</option>
                <option>Tuition: Low to High</option>
                <option>Visa Success Rate</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Main Destination Grid */}
      <section className="max-w-[1440px] mx-auto px-8 md:px-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Card: United Kingdom */}
        <div className="group flex flex-col bg-surface-container-lowest rounded-3xl overflow-hidden hover:scale-[1.02] transition-all duration-500 shadow-[0_20px_40px_rgba(0,27,63,0.04)]">
          <div className="h-72 overflow-hidden relative">
            <img 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              alt="London landscape" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdNKM5Q7G5_DBOhJu7OQM2f9WZIVgtDnCVJ6RxnAHukM-TXY8hBmff0gDqiiKMuFiegj41ax3ydjmfuk7358HzPNq_XzCnh6NwUNwPxt3EWjzfnWUT2wGszcYTipXN6ZDG3Uid5EDO7jg9o6ybdZZTTRIFVquQsV8eg3PcZbqEW9RHgiHhoCdQdtqagDWFCK3g1jLniVBt52lty_w8ba1_tiZudjQNdH2WJUc2A40dYPAbCTTjW_W6WhNA-O5ClndUW4QU05SaJ7Y"
            />
            <div className="absolute top-6 left-6 px-4 py-2 bg-white/90 backdrop-blur rounded-full flex items-center gap-2">
              <span className="text-xl">🇬🇧</span>
              <span className="font-bold text-sm tracking-tight text-primary">United Kingdom</span>
            </div>
          </div>
          <div className="p-8 flex flex-col flex-1">
            <div className="grid grid-cols-2 gap-y-6 mb-8">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-outline mb-1">Tuition Range</p>
                <p className="font-headline font-bold text-primary">£15k — £35k</p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-outline mb-1">Visa Success</p>
                <p className="font-headline font-bold text-secondary">94% Rate</p>
              </div>
              <div className="col-span-2">
                <p className="text-[10px] font-bold uppercase tracking-widest text-outline mb-1">Popular Courses</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="px-3 py-1 bg-surface-container text-on-surface-variant rounded-md text-xs font-semibold">Business</span>
                  <span className="px-3 py-1 bg-surface-container text-on-surface-variant rounded-md text-xs font-semibold">Law</span>
                  <span className="px-3 py-1 bg-surface-container text-on-surface-variant rounded-md text-xs font-semibold">Data Science</span>
                </div>
              </div>
            </div>
            <div className="mt-auto flex items-center justify-between pt-6 border-t border-outline-variant/10">
              <a className="text-sm font-bold text-secondary hover:underline underline-offset-4" href="#">Explore Universities</a>
              <a className="flex items-center gap-1 text-sm font-bold text-primary group/link" href="#">
                Visa Guide 
                <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </a>
            </div>
          </div>
        </div>

        {/* Card: Germany */}
        <div className="group flex flex-col bg-surface-container-lowest rounded-3xl overflow-hidden hover:scale-[1.02] transition-all duration-500 shadow-[0_20px_40px_rgba(0,27,63,0.04)]">
          <div className="h-72 overflow-hidden relative">
            <img 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              alt="Germany landscape" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC55yXB5VGn6Ytkc3Wj0H21GHwhjuSOQ5DacJn-9GrR0Qeal1xDUdD2PNRX65SBAFTJNQNddkW9v_-2qr9fpLGKhcKq_duth2A-t0fYYQNZ_JHMtYIA5AnBVeDS1I8_oyyumxPYDLpgm3KcA8vJdFo3wJarPznq-b5VXHnV8vhN-HhnKV6d8cSNpZUR0WNIN1JdKPkW3aOXaMnmxmhQg6c3A5Xw8EByqK7aCmKp2WxSSnenOeEB0TVIvfe5pRrok3zWwlAAlg3_mUI"
            />
            <div className="absolute top-6 left-6 px-4 py-2 bg-white/90 backdrop-blur rounded-full flex items-center gap-2">
              <span className="text-xl">🇩🇪</span>
              <span className="font-bold text-sm tracking-tight text-primary">Germany</span>
            </div>
            <div className="absolute top-6 right-6">
              <div className="bg-tertiary-container text-on-tertiary-container px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-tighter">
                Top ROI
              </div>
            </div>
          </div>
          <div className="p-8 flex flex-col flex-1">
            <div className="grid grid-cols-2 gap-y-6 mb-8">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-outline mb-1">Tuition Range</p>
                <p className="font-headline font-bold text-primary">Free — €1.5k</p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-outline mb-1">Visa Success</p>
                <p className="font-headline font-bold text-secondary">91% Rate</p>
              </div>
              <div className="col-span-2">
                <p className="text-[10px] font-bold uppercase tracking-widest text-outline mb-1">Popular Courses</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="px-3 py-1 bg-surface-container text-on-surface-variant rounded-md text-xs font-semibold">Engineering</span>
                  <span className="px-3 py-1 bg-surface-container text-on-surface-variant rounded-md text-xs font-semibold">Automotive</span>
                  <span className="px-3 py-1 bg-surface-container text-on-surface-variant rounded-md text-xs font-semibold">AI</span>
                </div>
              </div>
            </div>
            <div className="mt-auto flex items-center justify-between pt-6 border-t border-outline-variant/10">
              <a className="text-sm font-bold text-secondary hover:underline underline-offset-4" href="#">Explore Universities</a>
              <a className="flex items-center gap-1 text-sm font-bold text-primary group/link" href="#">
                Visa Guide 
                <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </a>
            </div>
          </div>
        </div>

        {/* Card: USA */}
        <div className="group flex flex-col bg-surface-container-lowest rounded-3xl overflow-hidden hover:scale-[1.02] transition-all duration-500 shadow-[0_20px_40px_rgba(0,27,63,0.04)]">
          <div className="h-72 overflow-hidden relative">
            <img 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              alt="USA landscape" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCe9-GPnGn1QF6A_6eWh0S-itp8t43rPoy6lU4vVPJoMfc6BaYd7zV2JxcaJgtJOqRFDGTe9wI9Nkhxfu2B7wfJLIIjwKafmKnexs-hJ7-hyPu0ivQxynN-iFNuCOE0Q7uNoQDrXO0E7l-zmcIOAqDFxh7RwEA3fDXWeNeq1FJjqSCwd9KDYUDci1Q20QNS53RK_mUQ75JJEHUYOfde9ayVZAIxnu7K2bvcMkBuOM_2yX1g940iTpzEkIPq9vbgzqn8u8XtwKjEyTI"
            />
            <div className="absolute top-6 left-6 px-4 py-2 bg-white/90 backdrop-blur rounded-full flex items-center gap-2">
              <span className="text-xl">🇺🇸</span>
              <span className="font-bold text-sm tracking-tight text-primary">United States</span>
            </div>
          </div>
          <div className="p-8 flex flex-col flex-1">
            <div className="grid grid-cols-2 gap-y-6 mb-8">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-outline mb-1">Tuition Range</p>
                <p className="font-headline font-bold text-primary">$25k — $60k</p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-outline mb-1">Visa Success</p>
                <p className="font-headline font-bold text-secondary">88% Rate</p>
              </div>
              <div className="col-span-2">
                <p className="text-[10px] font-bold uppercase tracking-widest text-outline mb-1">Popular Courses</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="px-3 py-1 bg-surface-container text-on-surface-variant rounded-md text-xs font-semibold">CS</span>
                  <span className="px-3 py-1 bg-surface-container text-on-surface-variant rounded-md text-xs font-semibold">MBA</span>
                  <span className="px-3 py-1 bg-surface-container text-on-surface-variant rounded-md text-xs font-semibold">Biotech</span>
                </div>
              </div>
            </div>
            <div className="mt-auto flex items-center justify-between pt-6 border-t border-outline-variant/10">
              <a className="text-sm font-bold text-secondary hover:underline underline-offset-4" href="#">Explore Universities</a>
              <a className="flex items-center gap-1 text-sm font-bold text-primary group/link" href="#">
                Visa Guide 
                <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Rising Destinations - Featured Bento Section */}
      <section className="max-w-[1440px] mx-auto px-8 md:px-16 mt-32">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-tertiary font-bold text-sm uppercase tracking-widest mb-2 block">Trending Hubs</span>
            <h2 className="text-4xl font-extrabold font-headline text-primary tracking-tight">Rising Destinations</h2>
          </div>
          <p className="text-on-surface-variant max-w-md text-right text-sm hidden md:block">
            These emerging academic powerhouses are rapidly becoming global favorites due to tech-focused curricula and favorable post-study work paths.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:h-[600px]">
          {/* South Korea Featured */}
          <div className="md:col-span-8 group relative rounded-3xl overflow-hidden cursor-pointer min-h-[400px]">
            <img 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
              alt="Seoul landscape" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSOhGG2Kz5B4gZmMRyBdNKbCI0XzTM8yed59fmTZBkSPq8BFrZyw4eXvB59AWF-q2XaEHzKp9bOpPSZIvuikAr3UrnRWExzJR76Qux2qzj3JjG08pxAYZDHIWHbv0dJlwpmZtf5V6CWn-tqf5L_7FK_9MIfJjEa6r4w1YR2cLTLUfHWq-BcinguxLWauZmzh0mMRCVFeEeF5acl74vTzuw3Eqk5JGPSyUDCDGD8v__oA4Wyf7IQsABTj_pKyG_k0x8Sp0N3Pw4mFg" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent"></div>
            <div className="absolute bottom-10 left-10 text-white">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">🇰🇷</span>
                <h3 className="text-4xl font-extrabold font-headline tracking-tighter">South Korea</h3>
              </div>
              <p className="max-w-md text-slate-300 mb-6 font-medium">The intersection of ancient tradition and digital dominance. Home to the world's leading technology and cultural exports.</p>
              <div className="flex gap-4">
                <span className="px-4 py-2 bg-white/10 backdrop-blur rounded-full text-xs font-bold border border-white/20">96% Visa Success</span>
                <span className="px-4 py-2 bg-white/10 backdrop-blur rounded-full text-xs font-bold border border-white/20">STEM Focus</span>
              </div>
            </div>
          </div>
          {/* Ireland Featured */}
          <div className="md:col-span-4 group relative rounded-3xl overflow-hidden cursor-pointer min-h-[400px]">
            <img 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
              alt="Dublin landscape" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4_z-5UrX6NlYTQwL_LC0Pa94VfRS6Ax3_c9VoHZAXnwnHgfFPnnMyCcyFjuHTEqCWnOmJz46YMO6MIZxVMrYm1wi9uEAD-h1TyqPPe_TKPrq_7igXvYI9ReNCQG9GExlJcjb4sP4PoWtSxuPXp-mhRArMIGqqvx7XomfTsNe4fUUiaiYZT6ZRd6jFjyyTGBHVBJi6uOFgi0shLfQFMDKPrWg2GCjtF8Vx39VBg9KaVz_xUcHRrd2EyAjsMuTN-S57N5inqzV41S4" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent"></div>
            <div className="absolute bottom-10 left-10 text-white">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">🇮🇪</span>
                <h3 className="text-3xl font-extrabold font-headline tracking-tighter">Ireland</h3>
              </div>
              <p className="text-slate-300 text-sm mb-6 font-medium">The Silicon Valley of Europe. Exceptional post-grad work opportunities in the EU's tech capital.</p>
              <span className="text-[#93f2f2] font-bold flex items-center gap-2 group-hover:translate-x-2 transition-transform">
                View 42 Universities <span className="material-symbols-outlined">trending_flat</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section: Still Unsure? */}
      <section className="max-w-[1440px] mx-auto px-8 md:px-16 mt-32">
        <div className="bg-primary rounded-[40px] p-12 md:p-24 relative overflow-hidden text-center">
          {/* Abstract BG Elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-tertiary/10 rounded-full blur-3xl -ml-32 -mb-32"></div>
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-extrabold font-headline text-white tracking-tighter mb-6">Still Unsure?</h2>
            <p className="text-on-primary-container text-lg mb-10 font-medium italic">
              Choosing a destination is a monumental decision. Let our mentorship experts guide you to the perfect campus.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button className="w-full sm:w-auto px-10 py-4 bg-gradient-to-br from-secondary to-on-secondary-container text-white rounded-full font-bold shadow-lg hover:scale-105 transition-transform flex items-center justify-center gap-3">
                <span className="material-symbols-outlined">quiz</span>
                Take our Destination Quiz
              </button>
              <button className="w-full sm:w-auto px-10 py-4 bg-white/10 hover:bg-white/20 text-white backdrop-blur rounded-full font-bold border border-white/20 transition-all flex items-center justify-center gap-3">
                <span className="material-symbols-outlined">calendar_month</span>
                Book a Free Consultation
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AllDestinations;
