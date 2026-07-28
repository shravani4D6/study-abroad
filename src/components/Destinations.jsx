const universities = [
  {
    name: 'Massachusetts Institute of Technology',
    location: 'Massachusetts - United States',
    logo: 'https://logo.clearbit.com/mit.edu',
    logoFallback: 'https://www.google.com/s2/favicons?domain=mit.edu&sz=64',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80',
    website: 'https://www.mit.edu/',
    ranking: '1',
    tuition: '$17k - $433k',
    courses: '79 programs',
    deadline: 'Fall, Sep 9, 2026'
  },
  {
    name: 'Imperial College London',
    location: 'London - United Kingdom',
    logo: 'https://logo.clearbit.com/imperial.ac.uk',
    logoFallback: 'https://www.google.com/s2/favicons?domain=imperial.ac.uk&sz=64',
    image: 'https://images.unsplash.com/photo-1488747279002-c8523379faaa?auto=format&fit=crop&w=1200&q=80',
    website: 'https://www.imperial.ac.uk/',
    ranking: '2',
    tuition: '$35k - $190k',
    courses: '117 programs',
    deadline: 'Fall, Apr 29, 2026'
  },
  {
    name: 'University of Oxford',
    location: 'Oxford - United Kingdom',
    logo: 'https://logo.clearbit.com/ox.ac.uk',
    logoFallback: 'https://www.google.com/s2/favicons?domain=ox.ac.uk&sz=64',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
    website: 'https://www.ox.ac.uk/',
    ranking: '3',
    tuition: '$28k - $58k',
    courses: '102 programs',
    deadline: 'Fall, Jan 12, 2027'
  },
  {
    name: 'Stanford University',
    location: 'California - United States',
    logo: 'https://logo.clearbit.com/stanford.edu',
    logoFallback: 'https://www.google.com/s2/favicons?domain=stanford.edu&sz=64',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80',
    website: 'https://www.stanford.edu/',
    ranking: '4',
    tuition: '$24k - $82k',
    courses: '95 programs',
    deadline: 'Fall, Dec 5, 2026'
  },
  {
    name: 'National University of Singapore',
    location: 'Singapore - Singapore',
    logo: 'https://logo.clearbit.com/nus.edu.sg',
    logoFallback: 'https://www.google.com/s2/favicons?domain=nus.edu.sg&sz=64',
    image: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=1200&q=80',
    website: 'https://www.nus.edu.sg/',
    ranking: '8',
    tuition: '$12k - $42k',
    courses: '136 programs',
    deadline: 'Fall, Feb 16, 2027'
  },
  {
    name: 'University of Toronto',
    location: 'Toronto - Canada',
    logo: 'https://logo.clearbit.com/utoronto.ca',
    logoFallback: 'https://www.google.com/s2/favicons?domain=utoronto.ca&sz=64',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80',
    website: 'https://www.utoronto.ca/',
    ranking: '21',
    tuition: '$14k - $56k',
    courses: '124 programs',
    deadline: 'Fall, Jan 30, 2027'
  }
];

const cardThemes = [
  {
    logo: 'bg-[#2B82F6]',
    stat: 'text-[#2B82F6]',
    button: 'bg-[#2B82F6] hover:bg-[#1f6ce8]'
  },
  {
    logo: 'bg-[#FF9D00]',
    stat: 'text-[#FF9D00]',
    button: 'bg-[#FF9D00] hover:bg-[#e88c00]'
  },
  {
    logo: 'bg-[#10C981]',
    stat: 'text-[#10C981]',
    button: 'bg-[#10C981] hover:bg-[#059669]'
  },
  {
    logo: 'bg-[#8B5CF6]',
    stat: 'text-[#8B5CF6]',
    button: 'bg-[#8B5CF6] hover:bg-[#7c3aed]'
  }
];

const Destinations = () => {
  const featuredUniversities = universities.slice(0, 4);

  return (
    <section id="destinations" className="py-12 md:py-16 bg-gradient-to-b from-[#f4f6fb] to-[#eceff7]">
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-7 md:mb-8">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-headline tracking-tight text-[#111b3b]">
            Top Ranked <span className="text-[#222e8c]">Universities</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 items-stretch">
            {featuredUniversities.map((uni, idx) => {
            const theme = cardThemes[idx % cardThemes.length];

            return (
              <article
                key={idx}
                className="h-full rounded-2xl border p-3.5 md:p-4 flex flex-col border-gray-200 bg-white transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_20px_40px_rgb(17,24,39,0.16)] overflow-hidden"
              >
                <div className="relative -mx-3.5 md:-mx-4 -mt-3.5 md:-mt-4 mb-3.5 h-28">
                  <img
                    src={uni.image}
                    alt={`${uni.name} campus`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/20 to-transparent" />
                  <span className="absolute right-3 top-3 inline-flex items-center gap-1 text-[11px] font-semibold border rounded-full px-2 py-1 text-blue-700 bg-white/90 border-blue-100 backdrop-blur-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
                    Live
                  </span>
                </div>

                <div className="flex items-start gap-2.5 mb-3.5">
                  <div className="w-12 h-12 border border-gray-200 rounded-xl flex items-center justify-center p-2 bg-white shadow-[0_10px_24px_rgba(17,24,39,0.06)] flex-shrink-0">
                    <img
                      src={uni.logo}
                      alt={`${uni.name} logo`}
                      className="max-w-full max-h-full object-contain"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        if (e.currentTarget.src !== uni.logoFallback) {
                          e.currentTarget.src = uni.logoFallback;
                        }
                      }}
                    />
                  </div>
                  <div>
                    <a href={uni.website} target="_blank" rel="noreferrer" className="text-[16px] md:text-[17px] font-bold font-headline text-gray-900 leading-tight line-clamp-2 hover:text-primary transition-colors block">
                      {uni.name}
                    </a>
                    <p className="text-gray-500 text-[12px] mt-1">{uni.location}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-sm mb-3.5">
                  <div className="rounded-lg bg-slate-50 p-2">
                    <div className="text-gray-500 text-xs mb-1">QS Ranking</div>
                    <div className={`font-bold text-[16px] ${theme.stat}`}>{uni.ranking}</div>
                  </div>
                  <div className="rounded-lg bg-slate-50 p-2">
                    <div className="text-gray-500 text-xs mb-1">Tuition</div>
                    <div className="font-bold text-gray-900 leading-tight text-[12px] md:text-[13px]">{uni.tuition}</div>
                  </div>
                  <div className="rounded-lg bg-slate-50 p-2 col-span-2">
                    <div className="text-gray-500 text-xs mb-1">Courses Offered</div>
                    <a href={uni.website} target="_blank" rel="noreferrer" className={`font-bold text-[12px] md:text-[13px] flex items-center gap-[2px] cursor-pointer hover:underline ${theme.stat}`}>
                      {uni.courses} <span className="material-symbols-outlined text-[18px]">chevron_right</span>
                    </a>
                  </div>
                  <div className="rounded-lg bg-slate-50 p-2 col-span-2">
                    <div className="text-gray-500 text-xs mb-1">Deadline</div>
                    <div className="font-bold text-gray-900 leading-tight text-[12px] md:text-[13px]">{uni.deadline}</div>
                  </div>
                </div>

                <a href={uni.website} target="_blank" rel="noreferrer" className={`mt-auto w-full text-white py-2 rounded-lg font-bold text-[12px] md:text-[13px] transition-colors tracking-wide text-center block ${theme.button}`}>
                  View Admits
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Destinations;

