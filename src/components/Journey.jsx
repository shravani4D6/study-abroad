import React from 'react';

const steps = [
  { 
    id: 1, 
    title: 'Consultation', 
    desc: 'Define your goals with elite advisors.',
    icon: 'groups',
    bg: '#6bb5d8',
    lightBg: '#eaf4f9'
  },
  { 
    id: 2, 
    title: 'Shortlisting', 
    desc: 'Match with top tier institutions.',
    icon: 'format_list_bulleted',
    bg: '#3876a6',
    lightBg: '#e6eff5'
  },
  { 
    id: 3, 
    title: 'Preparation', 
    desc: 'IELTS, TOEFL, & SOP refining.',
    icon: 'school',
    bg: '#208182',
    lightBg: '#e2f0f0'
  },
  { 
    id: 4, 
    title: 'Application', 
    desc: 'Submit your curated dossier.',
    icon: 'content_paste',
    bg: '#1c5d6c',
    lightBg: '#e1ebec'
  },
  { 
    id: 5, 
    title: 'Visa Success', 
    desc: 'Expert documentation handling.',
    icon: 'verified_user',
    bg: '#86b5b3',
    lightBg: '#eff5f5'
  },
  { 
    id: 6, 
    title: 'Departure', 
    desc: 'Welcome to your future campus.',
    icon: 'flight_takeoff',
    bg: '#a3c9a8',
    lightBg: '#f2f7f3'
  }
];

const Journey = () => {
  const [isVisible, setIsVisible] = React.useState(false);
  const sectionRef = React.useRef(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="journey"
      className="flex items-center justify-center py-8 md:py-10 bg-[#f8fafc] overflow-hidden relative"
      ref={sectionRef}
    >
      <div className="max-w-[1160px] mx-auto px-4 md:px-10 relative z-10 flex flex-col lg:flex-row items-center lg:items-start gap-6 lg:gap-12 w-full">
        
        {/* Title Section */}
        <div className="lg:w-1/3 lg:sticky lg:top-4 text-center lg:text-left flex flex-col items-center lg:items-start">
          <div className="inline-block bg-[#3876a6]/10 text-[#3876a6] font-bold px-4 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] mb-3">
            Our Proven Method
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-headline font-extrabold text-slate-800 leading-tight">
            Steps to your <br className="hidden lg:block" />
            <span className="text-[#3876a6]">Dream Campus</span>
          </h2>
          
          {/* Floating Image */}
          <div className="relative w-full max-w-[220px] mx-auto lg:mx-0 animate-float hidden md:block mt-8">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxeZrvpvoo462gDgNY14uZh1Trkd6yVd3shdyNm7EUWBWntAIO9kbgh5Hh7S2I_nlEJDYSOZoJPUOvm1ceAUK8f94Yw-QhAt7G4tdRyzEZhybORUJwBvlOASp4n7rTu0B1UMq8bERWRKAXlNUb9Z-ZtdGOcXHYDyQ04-RoukF5W8gEXlLZHPf0G0p6LVNnh_QlOK5pewmn9yytACAS2pltKPv-J9lvhnM7MW2jLF6U4BbKpJBXm5woAABzlasV3XAww7QcMhHCCoc"
              alt="Mentorship Journey" 
              className="w-full aspect-[4/5] object-cover rounded-[32px] shadow-[0_20px_40px_rgba(0,0,0,0.12)] border-4 border-white"
            />
            <div className="absolute -bottom-4 -right-10 bg-white p-3 rounded-2xl shadow-xl flex items-center gap-3 animate-float animation-delay-1000">
              <div className="w-8 h-8 bg-[#e2f1f8] rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-[#3876a6] text-lg">flight_takeoff</span>
              </div>
              <div className="text-left pr-2">
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Success Rate</p>
                <p className="text-xs font-extrabold text-slate-800">98.5%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Steps Section */}
        <div className="lg:w-2/3 flex flex-col items-center w-full mt-4 lg:mt-0">
          {steps.map((step, idx) => {
            const isOdd = step.id % 2 !== 0;

            return (
              <React.Fragment key={step.id}>
                <div 
                  className={`relative w-full max-w-[380px] h-[70px] rounded-full shadow-sm flex transform transition-all duration-700 ease-out ${
                    isVisible
                      ? `${isOdd ? 'animate-stepper-zigzag-left' : 'animate-stepper-zigzag-right'} opacity-100`
                      : 'opacity-0'
                  } ${isOdd ? 'ml-4 md:ml-12 lg:ml-20' : 'mr-4 md:mr-12 lg:mr-20'}`}
                  style={{ 
                    backgroundColor: step.bg
                  }}
                >
                  {isOdd ? (
                    <>
                      {/* Number on right */}
                      <div className="absolute right-0 top-0 bottom-0 w-[20%] flex items-center justify-center overflow-hidden">
                        <span 
                          className={`text-white text-3xl font-bold font-headline transition-all duration-500 transform ${
                            isVisible ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-50 translate-y-4'
                          }`}
                        >
                          {step.id}
                        </span>
                      </div>
                      {/* Colored Pill on left */}
                      <div 
                        className="absolute left-0 top-0 bottom-0 w-[85%] rounded-full shadow-[0_10px_20px_-5px_rgba(0,0,0,0.1)] flex items-center px-6 z-10 hover:-translate-y-1 transition-transform duration-300 cursor-default"
                        style={{ backgroundColor: step.lightBg }}
                      >
                        <span className="material-symbols-outlined text-slate-500 text-2xl mr-4">{step.icon}</span>
                        <div className="text-left">
                          <h4 className="font-bold text-slate-800 text-sm leading-tight">{step.title}</h4>
                          <p className="text-[11px] text-slate-500 leading-snug mt-0.5">{step.desc}</p>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Number on left */}
                      <div className="absolute left-0 top-0 bottom-0 w-[20%] flex items-center justify-center overflow-hidden">
                        <span 
                          className={`text-white text-3xl font-bold font-headline transition-all duration-500 transform ${
                            isVisible ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-50 translate-y-4'
                          }`}
                        >
                          {step.id}
                        </span>
                      </div>
                      {/* Colored Pill on right */}
                      <div 
                        className="absolute right-0 top-0 bottom-0 w-[85%] rounded-full shadow-[0_10px_20px_-5px_rgba(0,0,0,0.1)] flex items-center px-6 justify-between z-10 hover:-translate-y-1 transition-transform duration-300 cursor-default"
                        style={{ backgroundColor: step.lightBg }}
                      >
                        <div className="text-left">
                          <h4 className="font-bold text-slate-800 text-sm leading-tight">{step.title}</h4>
                          <p className="text-[11px] text-slate-500 leading-snug mt-0.5">{step.desc}</p>
                        </div>
                        <span className="material-symbols-outlined text-slate-500 text-2xl ml-4">{step.icon}</span>
                      </div>
                    </>
                  )}
                </div>

                {/* Spacing between steps */}
                {idx < steps.length - 1 && (
                  <div className="h-6"></div>
                )}
              </React.Fragment>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Journey;
