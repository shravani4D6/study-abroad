import React, { useEffect, useState } from 'react';
import fallbackPopupImage from '../assets/global-student.png';

const countries = [
  { name: 'USA', label: 'Statue of Liberty', image: 'https://images.unsplash.com/photo-1497295307892-16ca78f84437?w=280&h=180&fit=crop', top: '18%', left: '14%' },
  { name: 'UK', label: 'Big Ben', image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=280&h=180&fit=crop', top: '14%', left: '45%' },
  { name: 'Canada', label: 'Niagara Falls', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=280&h=180&fit=crop', top: '26%', left: '28%' },
  { name: 'Australia', label: 'Sydney Opera House', image: 'https://images.unsplash.com/photo-1535139262971-187250904986?w=280&h=180&fit=crop', top: '72%', left: '74%' },
  { name: 'Germany', label: 'Brandenburg Gate', image: 'https://images.unsplash.com/photo-1524634126442-357ce0ebbfff?w=280&h=180&fit=crop', top: '26%', left: '58%' },
  { name: 'France', label: 'Eiffel Tower', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=280&h=180&fit=crop', top: '34%', left: '50%' },
  { name: 'Japan', label: 'Mount Fuji', image: 'https://images.unsplash.com/photo-1522383507176-37929bc16da7?w=280&h=180&fit=crop', top: '34%', left: '80%' },
  { name: 'India', label: 'Taj Mahal', image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=280&h=180&fit=crop', top: '58%', left: '67%' }
];

const SketchCountryImage = ({ image, label }) => (
  <div
    className="group relative w-12 h-12 md:w-[3.75rem] md:h-[3.75rem] overflow-hidden rounded-full border-2 border-white bg-slate-50 shadow-[0_10px_24px_rgba(15,23,42,0.28)] ring-2 ring-cyan-300/60"
  >
    <div className="absolute inset-0 bg-gradient-to-br from-cyan-300/20 via-transparent to-amber-200/20 z-10 pointer-events-none"></div>
    <img
      src={image}
      alt={label}
      className="w-full h-full object-cover vivid-place-photo"
      loading="eager"
      referrerPolicy="no-referrer"
      onError={(event) => {
        event.currentTarget.onerror = null;
        event.currentTarget.src = fallbackPopupImage;
      }}
    />
  </div>
);

const Hero = () => {
  const synonymWords = ['Unbiased', 'Impartial', 'Objective', 'Trusted', 'Transparent'];
  const [synonymIndex, setSynonymIndex] = useState(0);
  const [activePopupIndex, setActivePopupIndex] = useState(0);
  const [prevPopupIndex, setPrevPopupIndex] = useState(null);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setSynonymIndex((currentIndex) => (currentIndex + 1) % synonymWords.length);
    }, 3200);

    return () => window.clearInterval(intervalId);
  }, [synonymWords.length]);

  useEffect(() => {
    const popupIntervalId = window.setInterval(() => {
      setPrevPopupIndex(activePopupIndex);
      setActivePopupIndex((currentIndex) => (currentIndex + 1) % countries.length);
    }, 2300);

    return () => window.clearInterval(popupIntervalId);
  }, [activePopupIndex]);

  const activeCountry = countries[activePopupIndex];
  const prevCountry =
    prevPopupIndex !== null ? countries[prevPopupIndex] : null;

  // Helper to convert percent to px based on map size
  const mapWidth = 460;
  const mapHeight = 300;
  function percentToPx(percent, size) {
    return (parseFloat(percent) / 100) * size;
  }

  return (
    <section className="relative min-h-[540px] flex items-center pt-8 pb-10 md:pt-10 md:pb-12 overflow-hidden bg-white">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none"></div>
      
      <div className="max-w-[1440px] mx-auto px-8 md:px-16 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center w-full">
        {/* Left Content */}
        <div className="flex flex-col items-start">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary font-bold text-xs mb-5">
            <span className="material-symbols-outlined text-sm">stars</span>
            Trusted by 12,000+ students across India
          </div>
          
          <h1 className="text-5xl md:text-6xl font-headline font-extrabold text-slate-900 leading-[1.1] mb-5 tracking-tight">
            Unlock a World of <br/>
            Global <br/>
            <span className="text-primary">Opportunities</span>
          </h1>
          
          <p className="text-base md:text-lg text-slate-600 max-w-lg mb-6 leading-relaxed">
            Your trusted and{' '}
            <span key={synonymWords[synonymIndex]} className="inline-block text-primary font-bold animate-synonym-swap">
              {synonymWords[synonymIndex]}
            </span>{' '}
            partner for studying abroad. Get expert guidance, complete support from start to finish, and a strong track record of successful admissions.
          </p>
          
          <div className="flex w-full max-w-xl flex-col sm:flex-row sm:items-center gap-3 mb-6">
            <a href="#consultation-stepper" className="bg-secondary text-white px-4 py-2 rounded-full font-headline font-semibold text-sm shadow-md hover:scale-[1.02] transition-all flex items-center justify-center gap-2 whitespace-nowrap">
              Book your free consultation
              <span className="material-symbols-outlined text-[16px]">calendar_month</span>
            </a>
            <a href="#consultation-stepper" className="border-2 border-slate-200 text-slate-900 px-4 py-2 rounded-full font-headline font-semibold text-sm hover:bg-slate-50 transition-all flex items-center justify-center gap-2 whitespace-nowrap">
              Connect with Mentor
              <span className="material-symbols-outlined text-[16px]">school</span>
            </a>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex -space-x-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <img 
                  key={i}
                  className="w-10 h-10 rounded-full border-2 border-white object-cover" 
                  src={`https://i.pravatar.cc/150?u=${i + 10}`} 
                  alt="Student"
                />
              ))}
            </div>
            <div>
              <div className="text-sm font-extrabold text-slate-900">12,000+ successful students</div>
              <div className="text-xs text-slate-500">who trusted AdmitKard</div>
            </div>
          </div>
        </div>

        {/* Right Content - Travel Showcase */}
        <div className="relative flex justify-center items-center h-[380px] md:h-[500px] w-full max-w-[580px] mx-auto md:ml-auto">
          <div className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_center,rgba(79,70,229,0.12),rgba(59,130,246,0.06),transparent_68%)] blur-2xl"></div>

          {/* Main Center - World Map */}
          <div className="relative z-10 flex items-center justify-center animate-hero-image-breathe">
            <div className="relative w-[460px] h-[300px]">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg"
                alt="World map"
                className="w-full h-full object-contain scale-125 drop-shadow-[0_16px_32px_rgba(15,23,42,0.12)] filter-blue-map"
              />
              {/* Route line overlay */}
              {prevCountry && (() => {
                // Calculate start, end, and control points for the curve
                const x1c = percentToPx(prevCountry.left, mapWidth);
                const y1c = percentToPx(prevCountry.top, mapHeight);
                const x2c = percentToPx(activeCountry.left, mapWidth);
                const y2c = percentToPx(activeCountry.top, mapHeight);
                // Direction vector
                const dx = x2c - x1c;
                const dy = y2c - y1c;
                const len = Math.sqrt(dx * dx + dy * dy);
                // Popup radius (match .w-12/h-12, md:w-[3.75rem])
                const popupRadius = 30; // px, safe for both sizes
                // Offset start/end points outward by radius
                const x1 = x1c + (dx / len) * popupRadius;
                const y1 = y1c + (dy / len) * popupRadius;
                const x2 = x2c - (dx / len) * popupRadius;
                const y2 = y2c - (dy / len) * popupRadius;
                // Control point: midpoint, offset perpendicular to the line for a nice arc
                const mx = (x1 + x2) / 2;
                const my = (y1 + y2) / 2;
                const normX = -dy / len;
                const normY = dx / len;
                const arcHeight = Math.max(40, Math.min(80, len * 0.35));
                const cx = mx + normX * arcHeight;
                const cy = my + normY * arcHeight;
                const path = `M ${x1},${y1} Q ${cx},${cy} ${x2},${y2}`;
                return (
                  <svg
                    className="absolute top-0 left-0 w-full h-full pointer-events-none z-30"
                    width={mapWidth}
                    height={mapHeight}
                    style={{ width: mapWidth, height: mapHeight }}
                  >
                    <path
                      d={path}
                      fill="none"
                      stroke="#06b6d4"
                      strokeWidth="4"
                      strokeDasharray="6 8"
                      style={{ opacity: 1, transition: 'opacity 0.7s' }}
                    >
                      <animate
                        attributeName="stroke-dashoffset"
                        from="60"
                        to="0"
                        dur="0.7s"
                        fill="freeze"
                      />
                    </path>
                  </svg>
                );
              })()}
            </div>
          </div>

          {/* Famous place popups on the map */}
          <div className="absolute inset-0 z-20">
            <div
              key={`${activeCountry.name}-${activePopupIndex}`}
              className="absolute transition-[top,left,transform,opacity] duration-700 ease-in-out"
              style={{
                top: activeCountry.top,
                left: activeCountry.left,
                transform: 'translate(-50%, -50%)',
                animation: 'map-popup-cycle 2.3s cubic-bezier(0.22, 1, 0.36, 1) both'
              }}
            >
              <div className="relative">
                <SketchCountryImage image={activeCountry.image} label={activeCountry.label} />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
