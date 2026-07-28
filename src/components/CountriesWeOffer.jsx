const countries = [
  {
    name: 'United States',
    tagline: 'STEM, business, and research-focused pathways',
    flag: 'https://flagcdn.com/w80/us.png',
    bg: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'United Kingdom',
    tagline: 'One-year masters and globally ranked universities',
    flag: 'https://flagcdn.com/w80/gb.png',
    bg: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Canada',
    tagline: 'High visa success and strong post-study options',
    flag: 'https://flagcdn.com/w80/ca.png',
    bg: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Australia',
    tagline: 'Industry-led degrees with flexible intakes',
    flag: 'https://flagcdn.com/w80/au.png',
    bg: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Germany',
    tagline: 'Excellent public universities and affordable tuition',
    flag: 'https://flagcdn.com/w80/de.png',
    bg: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Ireland',
    tagline: 'Growing tech ecosystem and career opportunities',
    flag: 'https://flagcdn.com/w80/ie.png',
    bg: 'https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?auto=format&fit=crop&w=1200&q=80'
  }
];

const CountriesWeOffer = () => {
  const marqueeCountries = [...countries, ...countries];

  return (
    <section id="countries-offer" className="pb-4 md:pb-6 bg-gradient-to-b from-[#edf0f8] to-[#f7f8fc]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-3 md:mb-4">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#b9e9d4] bg-[#e9fbf2] px-4 py-1.5 text-[12px] font-bold tracking-[0.12em] text-[#1f7a58] uppercase">
            Countries We Offer
          </p>
          <h2 className="mt-2 text-2xl md:text-4xl font-headline font-extrabold text-[#111b3b]">
            Explore Top Study Destinations
          </h2>
        </div>

        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-10 bg-gradient-to-r from-[#eef2f9] to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-10 bg-gradient-to-l from-[#f5f7fc] to-transparent" />

          <div className="flex w-max gap-3 md:gap-4 animate-countries-offer-marquee hover:[animation-play-state:paused]">
            {marqueeCountries.map((country, idx) => (
              <article
                key={`${country.name}-${idx}`}
                className="relative overflow-hidden w-[280px] md:w-[320px] shrink-0 rounded-2xl border border-[#dbe1ef] bg-white/85 px-4 py-4 md:px-5 md:py-5 shadow-[0_12px_28px_rgba(17,24,39,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_34px_rgba(17,24,39,0.12)]"
              >
                <div
                  className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.28]"
                  style={{ backgroundImage: `url(${country.bg})` }}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/72 via-white/66 to-white/74" />

                <div className="relative z-10 flex items-start gap-3">
                  <img
                    src={country.flag}
                    alt={`${country.name} flag`}
                    className="h-10 w-10 rounded-full object-cover ring-2 ring-white shadow-sm"
                    loading="lazy"
                  />
                  <div>
                    <h3 className="text-base md:text-lg font-headline font-extrabold text-[#1a2555] leading-tight">
                      {country.name}
                    </h3>
                    <p className="mt-1 text-sm text-[#5b647c] leading-relaxed">
                      {country.tagline}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CountriesWeOffer;
