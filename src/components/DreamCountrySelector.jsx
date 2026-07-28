import React, { useState } from 'react';

const countries = [
  {
    code: 'US',
    name: 'USA',
    fullName: 'United States',
    accent: '#00c99a',
    theme: { primary: '#173CBA', accent: '#00C798', soft: '#E8F2FF' },
    image: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&w=1000&q=80',
    flag: 'https://flagcdn.com/w80/us.png',
    points: [
      ['Top-Ranked Universities', 'Access world-leading research universities, STEM programs, and career-focused campuses.'],
      ['Flexible Curriculum', 'Build interdisciplinary degrees with majors, minors, electives, and practical projects.'],
      ['Scholarship Options', 'Explore merit awards, assistantships, and need-aware funding routes.'],
      ['Post-Study Work Pathways', 'Benefit from OPT and STEM OPT opportunities after graduation.']
    ],
    universities: [
      {
        name: 'Massachusetts Institute of Technology',
        location: 'Cambridge, Massachusetts',
        courses: 'Engineering, AI, Computer Science',
        ranking: '#1',
        logo: 'https://logo.clearbit.com/mit.edu',
        fallback: 'https://www.google.com/s2/favicons?domain=mit.edu&sz=64'
      },
      {
        name: 'Stanford University',
        location: 'Stanford, California',
        courses: 'Business, Data Science, Engineering',
        ranking: '#3',
        logo: 'https://logo.clearbit.com/stanford.edu',
        fallback: 'https://www.google.com/s2/favicons?domain=stanford.edu&sz=64'
      },
      {
        name: 'Harvard University',
        location: 'Cambridge, Massachusetts',
        courses: 'Public Policy, Law, Management',
        ranking: '#4',
        logo: 'https://logo.clearbit.com/harvard.edu',
        fallback: 'https://www.google.com/s2/favicons?domain=harvard.edu&sz=64'
      },
      {
        name: 'University of California, Berkeley',
        location: 'Berkeley, California',
        courses: 'Computer Science, Economics, Research',
        ranking: '#10',
        logo: 'https://logo.clearbit.com/berkeley.edu',
        fallback: 'https://www.google.com/s2/favicons?domain=berkeley.edu&sz=64'
      }
    ]
  },
  {
    code: 'GB',
    name: 'UK',
    fullName: 'United Kingdom',
    accent: '#45d4ff',
    theme: { primary: '#1B68BF', accent: '#3B82F6', soft: '#E8F2FF' },
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1000&q=80',
    flag: 'https://flagcdn.com/w80/gb.png',
    points: [
      ['Shorter Degree Duration', 'Complete many masters programs in one year with a globally respected credential.'],
      ['Academic Heritage', 'Study in institutions known for research, tradition, and global employer value.'],
      ['Career Routes', 'Use graduate route opportunities to gain work experience after study.'],
      ['Diverse Course Choices', 'Explore finance, law, healthcare, design, AI, and business specializations.']
    ],
    universities: [
      {
        name: 'University of Oxford',
        location: 'Oxford, England',
        courses: 'Law, Medicine, Humanities',
        ranking: '#2',
        logo: 'https://logo.clearbit.com/ox.ac.uk',
        fallback: 'https://www.google.com/s2/favicons?domain=ox.ac.uk&sz=64'
      },
      {
        name: 'University of Cambridge',
        location: 'Cambridge, England',
        courses: 'Engineering, Natural Sciences, Business',
        ranking: '#5',
        logo: 'https://logo.clearbit.com/cam.ac.uk',
        fallback: 'https://www.google.com/s2/favicons?domain=cam.ac.uk&sz=64'
      },
      {
        name: 'Imperial College London',
        location: 'London, England',
        courses: 'STEM, Medicine, Business Analytics',
        ranking: '#2',
        logo: 'https://logo.clearbit.com/imperial.ac.uk',
        fallback: 'https://www.google.com/s2/favicons?domain=imperial.ac.uk&sz=64'
      },
      {
        name: 'University College London',
        location: 'London, England',
        courses: 'Architecture, Data Science, Psychology',
        ranking: '#9',
        logo: 'https://logo.clearbit.com/ucl.ac.uk',
        fallback: 'https://www.google.com/s2/favicons?domain=ucl.ac.uk&sz=64'
      }
    ]
  },
  {
    code: 'CA',
    name: 'Canada',
    fullName: 'Canada',
    accent: '#ff5f6d',
    theme: { primary: '#EF4444', accent: '#10B981', soft: '#F5F9F7' },
    image: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&w=1000&q=80',
    flag: 'https://flagcdn.com/w80/ca.png',
    points: [
      ['Student-Friendly Pathways', 'Plan education with strong co-op programs and practical career preparation.'],
      ['Post-Graduation Work Permit', 'Use post-study work options to build Canadian experience.'],
      ['High Quality of Life', 'Study in safe, multicultural cities with strong student communities.'],
      ['Research Opportunities', 'Access funded research, labs, and industry-connected programs.']
    ],
    universities: [
      {
        name: 'University of Toronto',
        location: 'Toronto, Ontario',
        courses: 'Computer Science, Life Sciences, Business',
        ranking: '#21',
        logo: 'https://logo.clearbit.com/utoronto.ca',
        fallback: 'https://www.google.com/s2/favicons?domain=utoronto.ca&sz=64'
      },
      {
        name: 'University of British Columbia',
        location: 'Vancouver, British Columbia',
        courses: 'Sustainability, Engineering, Data Science',
        ranking: '#34',
        logo: 'https://logo.clearbit.com/ubc.ca',
        fallback: 'https://www.google.com/s2/favicons?domain=ubc.ca&sz=64'
      },
      {
        name: 'McGill University',
        location: 'Montreal, Quebec',
        courses: 'Medicine, Management, Research',
        ranking: '#30',
        logo: 'https://logo.clearbit.com/mcgill.ca',
        fallback: 'https://www.google.com/s2/favicons?domain=mcgill.ca&sz=64'
      },
      {
        name: 'University of Waterloo',
        location: 'Waterloo, Ontario',
        courses: 'Co-op, Computer Science, Engineering',
        ranking: '#112',
        logo: 'https://logo.clearbit.com/uwaterloo.ca',
        fallback: 'https://www.google.com/s2/favicons?domain=uwaterloo.ca&sz=64'
      }
    ]
  },
  {
    code: 'AU',
    name: 'Australia',
    fullName: 'Australia',
    accent: '#ffb72c',
    theme: { primary: '#FF950B', accent: '#FFC206', soft: '#F5F9F7' },
    image: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=1000&q=80',
    flag: 'https://flagcdn.com/w80/au.png',
    points: [
      ['Industry-Led Degrees', 'Choose programs shaped by employability, internships, and applied learning.'],
      ['Flexible Intakes', 'Plan around multiple intake windows and practical admission timelines.'],
      ['Global Campuses', 'Study in cities known for student life, research, and international diversity.'],
      ['Work While Studying', 'Combine study with permitted part-time work opportunities.']
    ],
    universities: [
      {
        name: 'University of Melbourne',
        location: 'Melbourne, Victoria',
        courses: 'Business, Medicine, Data Science',
        ranking: '#13',
        logo: 'https://logo.clearbit.com/unimelb.edu.au',
        fallback: 'https://www.google.com/s2/favicons?domain=unimelb.edu.au&sz=64'
      },
      {
        name: 'University of Sydney',
        location: 'Sydney, New South Wales',
        courses: 'Engineering, Law, Public Health',
        ranking: '#18',
        logo: 'https://logo.clearbit.com/sydney.edu.au',
        fallback: 'https://www.google.com/s2/favicons?domain=sydney.edu.au&sz=64'
      },
      {
        name: 'Australian National University',
        location: 'Canberra, ACT',
        courses: 'Policy, Research, International Relations',
        ranking: '#30',
        logo: 'https://logo.clearbit.com/anu.edu.au',
        fallback: 'https://www.google.com/s2/favicons?domain=anu.edu.au&sz=64'
      },
      {
        name: 'UNSW Sydney',
        location: 'Sydney, New South Wales',
        courses: 'Computer Science, Business, Design',
        ranking: '#19',
        logo: 'https://logo.clearbit.com/unsw.edu.au',
        fallback: 'https://www.google.com/s2/favicons?domain=unsw.edu.au&sz=64'
      }
    ]
  },
  {
    code: 'FR',
    name: 'France',
    fullName: 'France',
    accent: '#a78bfa',
    theme: { primary: '#8B5CF6', accent: '#14B8A6', soft: '#E8F2FF' },
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=80',
    flag: 'https://flagcdn.com/w80/fr.png',
    points: [
      ['Affordable Education', 'Explore public universities and selective schools with strong value for money.'],
      ['Business and Design Strength', 'Study fashion, luxury, management, engineering, and creative fields.'],
      ['European Career Access', 'Build networks across France and the wider European market.'],
      ['Cultural Advantage', 'Gain global exposure through language, culture, and international campuses.']
    ],
    universities: [
      {
        name: 'Universite PSL',
        location: 'Paris, France',
        courses: 'Research, Science, Humanities',
        ranking: '#24',
        logo: 'https://logo.clearbit.com/psl.eu',
        fallback: 'https://www.google.com/s2/favicons?domain=psl.eu&sz=64'
      },
      {
        name: 'Institut Polytechnique de Paris',
        location: 'Palaiseau, France',
        courses: 'Engineering, AI, Data Science',
        ranking: '#38',
        logo: 'https://logo.clearbit.com/ip-paris.fr',
        fallback: 'https://www.google.com/s2/favicons?domain=ip-paris.fr&sz=64'
      },
      {
        name: 'Sorbonne University',
        location: 'Paris, France',
        courses: 'Science, Medicine, Arts',
        ranking: '#63',
        logo: 'https://logo.clearbit.com/sorbonne-universite.fr',
        fallback: 'https://www.google.com/s2/favicons?domain=sorbonne-universite.fr&sz=64'
      },
      {
        name: 'HEC Paris',
        location: 'Jouy-en-Josas, France',
        courses: 'MBA, Finance, Management',
        ranking: 'Top B-school',
        logo: 'https://logo.clearbit.com/hec.edu',
        fallback: 'https://www.google.com/s2/favicons?domain=hec.edu&sz=64'
      }
    ]
  }
];

const DreamCountrySelector = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeCountry = countries[activeIndex];

  const nextCountry = () => {
    setActiveIndex((current) => {
      if (current < 0) return 0;
      return (current + 1) % countries.length;
    });
  };

  const previousCountry = () => {
    setActiveIndex((current) => {
      if (current < 0) return countries.length - 1;
      return (current - 1 + countries.length) % countries.length;
    });
  };

  const theme = activeCountry
    ? activeCountry.theme
    : { primary: '#0A1857', accent: '#00C798', soft: '#E8F2FF' };

  return (
    <section
      id="dream-country"
      className="text-slate-900 relative overflow-hidden transition-colors duration-500 bg-[#f5f9f7]"
    >
      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-5">
        <h2 className="text-center text-2xl md:text-3xl font-headline font-light tracking-wide text-[#0f766e]">
          Choose Your Dream Country
        </h2>

        <div className="mt-4 flex items-center gap-2 md:gap-3">
          <button
            type="button"
            onClick={previousCountry}
            className="h-9 w-9 md:h-10 md:w-10 shrink-0 rounded-full bg-white/70 text-[#030213] shadow-lg transition-all hover:bg-white active:scale-95"
            aria-label="Previous country"
          >
            <span className="material-symbols-outlined text-[22px]">chevron_left</span>
          </button>

          <div className="flex-1 overflow-x-auto border-b-4 border-white/90 pb-1.5">
            <div className="flex min-w-max gap-2 md:gap-3">
              {countries.map((country, index) => {
                const isActive = index === activeIndex;

                return (
                  <button
                    key={country.code}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`min-w-[122px] md:min-w-[155px] rounded-lg px-3.5 py-2 text-left transition-all duration-300 ${
                      isActive
                        ? 'text-white ring-2 ring-white shadow-[0_14px_28px_rgba(0,0,0,0.24)] scale-[1.02]'
                        : 'bg-white/10 text-white/80 hover:bg-white/20'
                    }`}
                    style={isActive ? { backgroundColor: country.theme.accent } : undefined}
                  >
                    <span className="mr-2 text-xs md:text-sm font-extrabold tracking-[0.18em]">{country.code}</span>
                    <span className="text-lg md:text-xl font-semibold">{country.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={nextCountry}
            className="h-9 w-9 md:h-10 md:w-10 shrink-0 rounded-full bg-white/90 text-[#030213] shadow-lg transition-all hover:bg-white active:scale-95"
            aria-label="Next country"
          >
            <span className="material-symbols-outlined text-[22px]">chevron_right</span>
          </button>
        </div>
      </div>

      {/* bubble overlay (subtle, behind content) */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -left-6 -top-6 opacity-50">
          <div className="bubble" style={{ width: 80, height: 80, background: 'rgba(196,239,228,0.18)' }} />
        </div>
        <div className="absolute right-6 -bottom-8 opacity-40">
          <div className="bubble" style={{ width: 60, height: 60, background: 'rgba(196,239,228,0.12)' }} />
        </div>
        <div className="absolute left-1/2 top-12 opacity-30">
          <div className="bubble" style={{ width: 40, height: 40, background: 'rgba(196,239,228,0.08)' }} />
        </div>
      </div>

      <style>{`
        @keyframes floatUp {
          0% { transform: translateY(0) translateX(0) scale(1); }
          50% { transform: translateY(-18px) translateX(6px) scale(1.02); }
          100% { transform: translateY(0) translateX(0) scale(1); }
        }
        .bubble {
          border-radius: 9999px;
          animation: floatUp 6s ease-in-out infinite;
          box-shadow: 0 8px 24px rgba(0,0,0,0.12) inset;
          backdrop-filter: blur(2px);
        }
        .bubble:nth-child(2) { animation-duration: 5.2s; }
        .bubble:nth-child(3) { animation-duration: 6.6s; }
      `}</style>

      <div className="relative z-10 rounded-lg bg-white p-3 md:p-4 ring-1 ring-slate-200">
          {activeCountry ? (
            <>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between text-slate-900">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-slate-600">
                    {activeCountry.universities.length} top universities
                  </p>
                  <h3 className="mt-1 text-lg md:text-2xl font-headline font-extrabold text-slate-900">
                    Top universities in {activeCountry.name}
                  </h3>
                </div>
              </div>

              <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1.5">
                {activeCountry.universities.map((university) => (
                  <article
                    key={university.name}
                    className="w-[220px] shrink-0 rounded-lg border border-slate-200 bg-white text-[#030213] shadow-[0_10px_22px_rgba(0,0,0,0.14)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_30px_rgba(0,0,0,0.20)] md:flex-1 md:min-w-0"
                  >
                    <div
                      className="h-1.5 rounded-t-lg"
                      style={{ backgroundColor: theme.accent }}
                    />
                    <div className="p-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="h-9 w-9 rounded-lg border border-slate-200 bg-white p-1.5 shadow-sm">
                          <img
                            src={university.logo}
                            alt={`${university.name} logo`}
                            className="h-full w-full object-contain"
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            onError={(event) => {
                              if (event.currentTarget.src !== university.fallback) {
                                event.currentTarget.src = university.fallback;
                              }
                            }}
                          />
                        </div>
                        <span
                          className="rounded-full px-2 py-0.5 text-[10px] font-extrabold text-white"
                          style={{ backgroundColor: theme.primary }}
                        >
                          {university.ranking}
                        </span>
                      </div>

                      <h4 className="mt-2.5 min-h-[38px] text-sm font-headline font-extrabold leading-tight text-slate-900">
                        {university.name}
                      </h4>
                      <p className="mt-1.5 text-[11px] font-semibold text-slate-500">{university.location}</p>
                      <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600">{university.courses}</p>
                      <div
                        className="mt-2.5 h-1 rounded-full"
                        style={{ backgroundColor: theme.accent }}
                      />
                    </div>
                  </article>
                ))}
              </div>
            </>
          ) : (
            <div className="py-8 text-center text-slate-700">
              <p className="text-sm text-slate-600">Select a country to explore top universities, programs and pathways.</p>
              <div className="mt-4 flex justify-center">
                <button
                  type="button"
                  onClick={() => setActiveIndex(0)}
                  className="bg-green-500 text-white px-4 py-2 rounded-full shadow-md hover:scale-[1.02] transition"
                >
                  Explore USA
                </button>
              </div>
            </div>
          )}
        </div>
    </section>
  );
};

export default DreamCountrySelector;
