import React from 'react';

const countries = [
  { name: 'USA', flag: 'https://flagcdn.com/w80/us.png', accent: 'text-primary' },
  { name: 'UK', flag: 'https://flagcdn.com/w80/gb.png', accent: 'text-secondary' },
  { name: 'Canada', flag: 'https://flagcdn.com/w80/ca.png', accent: 'text-tertiary' },
  { name: 'Australia', flag: 'https://flagcdn.com/w80/au.png', accent: 'text-primary' },
  { name: 'Germany', flag: 'https://flagcdn.com/w80/de.png', accent: 'text-secondary' },
  { name: 'France', flag: 'https://flagcdn.com/w80/fr.png', accent: 'text-tertiary' },
  { name: 'Ireland', flag: 'https://flagcdn.com/w80/ie.png', accent: 'text-primary' },
  { name: 'Netherlands', flag: 'https://flagcdn.com/w80/nl.png', accent: 'text-secondary' }
];

const PopularCountries = () => {
  const marqueeItems = [...countries, ...countries];

  return (
    <section className="relative py-2 md:py-3 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden">
          <div className="flex w-max gap-4 animate-country-marquee hover:[animation-play-state:paused]">
            {marqueeItems.map((country, idx) => (
              <div
                key={`${country.name}-${idx}`}
                className="flex items-center gap-3 rounded-full border border-white/30 bg-white/95 px-4 py-2 shadow-[0_10px_24px_rgba(17,24,39,0.16)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_30px_rgba(17,24,39,0.20)]"
              >
                <img
                  src={country.flag}
                  alt={`${country.name} flag`}
                  className="h-8 w-8 rounded-full object-cover ring-2 ring-white"
                  loading="lazy"
                />
                <div className="leading-tight">
                  <div className={`text-sm font-extrabold ${country.accent}`}>{country.name}</div>
                  <div className="text-[11px] font-medium text-on-surface-variant">Top study choice</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PopularCountries;
