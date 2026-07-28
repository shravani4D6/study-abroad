import React, { useMemo, useState, useRef, useEffect } from 'react';

const universityResults = [
  {
    name: 'University of Toronto',
    location: 'Toronto, Canada',
    nationality: 'Canadian',
    degree: 'Master\'s',
    country: 'Canada',
    course: 'MSc Data Science',
    university: 'University of Toronto',
    scholarship: 'Merit-based',
    logo: 'https://logo.clearbit.com/utoronto.ca',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Imperial College London',
    location: 'London, UK',
    nationality: 'International',
    degree: 'Master\'s',
    country: 'UK',
    course: 'MSc Business Analytics',
    university: 'Imperial College London',
    scholarship: 'Need-based',
    logo: 'https://logo.clearbit.com/imperial.ac.uk',
    image: 'https://images.unsplash.com/photo-1488747279002-c8523379faaa?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'University of Melbourne',
    location: 'Melbourne, Australia',
    nationality: 'International',
    degree: 'Master\'s',
    country: 'Australia',
    course: 'MS Computer Science',
    university: 'University of Melbourne',
    scholarship: 'Merit-based',
    logo: 'https://logo.clearbit.com/unimelb.edu.au',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'University of Oxford',
    location: 'Oxford, UK',
    nationality: 'International',
    degree: 'Master\'s',
    country: 'UK',
    course: 'MSc Computer Science',
    university: 'University of Oxford',
    scholarship: 'Full Scholarship',
    logo: 'https://logo.clearbit.com/ox.ac.uk',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'University of California, Berkeley',
    location: 'California, USA',
    nationality: 'Domestic',
    degree: 'Bachelor\'s',
    country: 'USA',
    course: 'BS Electrical Engineering',
    university: 'UC Berkeley',
    scholarship: 'Merit-based',
    logo: 'https://logo.clearbit.com/berkeley.edu',
    image: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Technical University of Munich',
    location: 'Munich, Germany',
    nationality: 'International',
    degree: 'Master\'s',
    country: 'Germany',
    course: 'MS Robotics',
    university: 'TU Munich',
    scholarship: 'Full Scholarship',
    logo: 'https://logo.clearbit.com/tum.de',
    image: 'https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?auto=format&fit=crop&w=1200&q=80'
  }
];

function useClickOutside(ref, handler) {
  useEffect(() => {
    const listener = (event) => {
      if (!ref.current || ref.current.contains(event.target)) {
        return;
      }
      handler(event);
    };
    document.addEventListener("mousedown", listener);
    document.addEventListener("touchstart", listener);
    return () => {
      document.removeEventListener("mousedown", listener);
      document.removeEventListener("touchstart", listener);
    };
  }, [ref, handler]);
}

const FilterDropdown = ({ title, isActive, align = 'left', children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef();
  useClickOutside(ref, () => setIsOpen(false));

  const isHighlighted = isOpen || isActive;

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2 text-[14px] font-semibold border transition-all duration-200 ${
          isHighlighted
            ? 'bg-[#2f3645] text-white border-[#2f3645]'
            : 'bg-white text-slate-800 border-outline-variant/40 hover:bg-slate-100 hover:border-slate-400'
        } ${isActive ? 'ring-2 ring-primary/20' : ''}`}
      >
        <span className="truncate">{title}</span>
        <span className={`material-symbols-outlined text-[18px] transition-transform ${isOpen ? 'rotate-180' : ''} ml-1`}>
          expand_more
        </span>
      </button>

      {isOpen && (
        <div
          className={`absolute top-full mt-2 w-[min(280px,calc(100vw-2rem))] bg-white rounded-xl shadow-[0_12px_40px_rgba(0,0,0,0.12)] border border-slate-100 z-50 overflow-hidden ${align === 'right' ? 'right-0' : 'left-0'}`}
        >
          {typeof children === 'function' ? children(() => setIsOpen(false)) : children}
        </div>
      )}
    </div>
  );
};

const MultiSelectPanel = ({ title, options, selected, onApply, onClose, searchPlaceholder }) => {
  const [query, setQuery] = useState('');
  const [localSelected, setLocalSelected] = useState([...selected]);
  const [showOptions, setShowOptions] = useState(false);

  const validOptions = options.filter(o => o !== 'All');
  const availableOptions = validOptions.filter(o => !localSelected.includes(o) && o.toLowerCase().includes(query.toLowerCase()));

  const handleApply = () => { onApply(localSelected); onClose(); };
  const handleClear = () => { setLocalSelected([]); onApply([]); onClose(); };

  return (
    <div className="flex flex-col">
      <div className="p-4">
        <h4 className="font-bold text-slate-900 text-[15px] mb-3">{title}</h4>
        
        <div className="relative mb-3">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[18px]">search</span>
          <input
            type="text"
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 placeholder:text-slate-500 focus:outline-none focus:border-slate-300 focus:ring-0"
            placeholder={searchPlaceholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setShowOptions(true)}
          />
          {showOptions && availableOptions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-slate-200 rounded-lg shadow-lg z-10 max-h-40 overflow-y-auto">
              {availableOptions.map(opt => (
                <div key={opt} className="px-3 py-2 text-sm hover:bg-slate-50 cursor-pointer text-slate-700" onClick={() => {
                  setLocalSelected([...localSelected, opt]);
                  setQuery('');
                  setShowOptions(false);
                }}>
                  {opt}
                </div>
              ))}
            </div>
           )}
        </div>
        
        <div className="space-y-1.5 max-h-[140px] overflow-y-auto pr-1">
          {localSelected.map(opt => (
            <div key={opt} className="flex items-center justify-between bg-slate-50 border border-slate-100 rounded-lg px-3 py-2.5">
              <span className="text-[13px] text-slate-700 font-medium">{opt}</span>
              <button 
                onClick={() => setLocalSelected(localSelected.filter(item => item !== opt))}
                className="text-slate-400 hover:text-slate-600 focus:outline-none flex items-center justify-center p-0.5 rounded-full hover:bg-slate-200 transition-colors"
                title="Remove"
              >
                <span className="material-symbols-outlined text-[14px]">close</span>
              </button>
            </div>
          ))}
        </div>
      </div>
      
      <div className="border-t border-slate-100 p-3.5 flex items-center justify-between">
        <button onClick={handleClear} className="text-[#df5e48] font-bold text-[13px] hover:underline px-2">Clear</button>
        <button onClick={handleApply} className="bg-[#e47e25] hover:bg-[#d4701d] text-white px-5 py-2 rounded-lg text-[13px] font-bold transition-colors">Apply</button>
      </div>
    </div>
  );
};

const StatusPanel = ({ options, selected, onApply, onClose }) => {
  const [localSelected, setLocalSelected] = useState([...selected]);
  
  const handleApply = () => { onApply(localSelected); onClose(); };
  const handleClear = () => { setLocalSelected([]); onApply([]); onClose(); };

  const toggleStatus = (opt) => {
    if (localSelected.includes(opt)) {
      setLocalSelected(localSelected.filter(item => item !== opt));
    } else {
      setLocalSelected([...localSelected, opt]);
    }
  };

  const validOptions = options.filter(o => o !== 'All');

  return (
    <div className="flex flex-col">
      <div className="p-4 grid grid-cols-2 gap-2.5">
        {validOptions.map(opt => {
          const isSelected = localSelected.includes(opt);
          return (
             <button
              key={opt}
              onClick={() => toggleStatus(opt)}
              className={`py-2 text-[13px] font-medium rounded-lg border transition-all truncate text-center ${
                isSelected 
                  ? 'border-[#e47e25] text-[#e47e25] bg-orange-50/10' 
                  : 'border-slate-200 text-slate-800 hover:bg-slate-50'
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>
      <div className="border-t border-slate-100 p-3.5 flex items-center justify-between">
        <button onClick={handleClear} className="text-[#df5e48] font-bold text-[13px] hover:underline px-2">Clear</button>
        <button onClick={handleApply} className="bg-[#e47e25] hover:bg-[#d4701d] text-white px-5 py-2 rounded-lg text-[13px] font-bold transition-colors">Apply</button>
      </div>
    </div>
  );
};

const SingleSelectPanel = ({ options, selected, onApply, onClose }) => {
  return (
    <div className="flex flex-col py-2 max-h-[250px] overflow-y-auto">
      {options.map(opt => {
        const isSelected = selected.length === 0 && opt === 'All' ? true : selected.includes(opt);
        return (
          <button
            key={opt}
            onClick={() => { onApply(opt === 'All' ? [] : [opt]); onClose(); }}
            className={`text-left px-5 py-2.5 text-[14px] hover:bg-slate-50 transition-colors ${isSelected ? 'font-bold text-[#e47e25] bg-orange-50/30' : 'text-slate-700 font-medium'}`}
          >
            {opt === 'All' ? 'Select All' : opt}
          </button>
        )
      })}
    </div>
  );
};

const CourseSearch = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [nationality, setNationality] = useState([]);
  const [degree, setDegree] = useState([]);
  const [country, setCountry] = useState([]);
  const [course, setCourse] = useState([]);
  const [university, setUniversity] = useState([]);
  const [scholarship, setScholarship] = useState([]);

  const options = useMemo(() => {
    const uniq = (items) => ['All', ...new Set(items)];
    return {
      nationalities: uniq(universityResults.map((u) => u.nationality)),
      degrees: uniq(universityResults.map((u) => u.degree)),
      countries: uniq(universityResults.map((u) => u.country)),
      courses: uniq(universityResults.map((u) => u.course)),
      universities: uniq(universityResults.map((u) => u.university)),
      scholarships: uniq(universityResults.map((u) => u.scholarship))
    };
  }, []);

  const filteredUniversities = useMemo(() => {
    return universityResults.filter((u) => {
      const bySearch = !searchQuery.trim() || u.name.toLowerCase().includes(searchQuery.toLowerCase());
      const byNationality = nationality.length === 0 || nationality.includes(u.nationality);
      const byDegree = degree.length === 0 || degree.includes(u.degree);
      const byCountry = country.length === 0 || country.includes(u.country);
      const byCourse = course.length === 0 || course.includes(u.course);
      const byUniversity = university.length === 0 || university.includes(u.university);
      const byScholarship = scholarship.length === 0 || scholarship.includes(u.scholarship);
      return bySearch && byNationality && byDegree && byCountry && byCourse && byUniversity && byScholarship;
    });
  }, [searchQuery, nationality, degree, country, course, university, scholarship]);

  const handleReset = () => {
    setSearchQuery('');
    setNationality([]);
    setDegree([]);
    setCountry([]);
    setCourse([]);
    setUniversity([]);
    setScholarship([]);
  };

  return (
    <section id="courses" className="relative overflow-hidden py-8 md:py-10 bg-[radial-gradient(120%_120%_at_0%_0%,#e9f2ff_0%,#eef5ff_28%,#f4f8ff_52%,#f5fbf9_100%)]">
      <div className="pointer-events-none absolute -top-20 -left-16 h-64 w-64 rounded-full bg-[#6b8cff]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-[#32b38f]/16 blur-3xl" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[24px] border border-outline-variant/20 bg-white/92 backdrop-blur-sm shadow-[0_16px_34px_rgba(17,24,39,0.08)] p-4 md:p-6">
          <div className="pb-4 border-b border-outline-variant/20">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
              <h3 className="text-xl md:text-[28px] font-headline font-extrabold text-slate-900 leading-tight lg:whitespace-nowrap">
                College Mentor Admits - Your Study Abroad Network
              </h3>

              <div className="w-full lg:w-[240px] lg:flex-shrink-0 self-center">
                <label className="relative block">
                  <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[18px] text-slate-400">search</span>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by name"
                    className="w-full rounded-xl border border-outline-variant/40 pl-10 pr-4 py-1.5 text-sm text-on-surface placeholder:text-slate-500 focus:border-primary focus:ring-0"
                  />
                </label>
              </div>
            </div>

            <div>
              <p className="mt-2.5 text-sm md:text-lg text-slate-600 max-w-4xl">
                Discover applicants to compare universities, courses, admission process, admits and more.
              </p>
            </div>
          </div>

          <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 items-center relative z-40">
            <FilterDropdown title="Nationality" isDark={true} isActive={nationality.length > 0}>
               {(onClose) => <SingleSelectPanel options={options.nationalities} selected={nationality} onApply={setNationality} onClose={onClose} />}
            </FilterDropdown>

            <FilterDropdown title="Degree" isDark={true} isActive={degree.length > 0}>
               {(onClose) => <SingleSelectPanel options={options.degrees} selected={degree} onApply={setDegree} onClose={onClose} />}
            </FilterDropdown>

            <FilterDropdown title="Country" isDark={true} isActive={country.length > 0}>
               {(onClose) => <SingleSelectPanel options={options.countries} selected={country} onApply={setCountry} onClose={onClose} />}
            </FilterDropdown>

            <FilterDropdown title="Course" isDark={true} isActive={course.length > 0}>
               {(onClose) => <MultiSelectPanel title="Course" options={options.courses} selected={course} onApply={setCourse} onClose={onClose} searchPlaceholder="Add courses" />}
            </FilterDropdown>

            <FilterDropdown title="University" isDark={false} isActive={university.length > 0}>
               {(onClose) => <SingleSelectPanel options={options.universities} selected={university} onApply={setUniversity} onClose={onClose} />}
            </FilterDropdown>

            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex-1 min-w-0">
                <FilterDropdown title="Scholarship" isDark={false} isActive={scholarship.length > 0} align="right">
                  {(onClose) => <SingleSelectPanel options={options.scholarships} selected={scholarship} onApply={setScholarship} onClose={onClose} />}
                </FilterDropdown>
              </div>
              <button onClick={handleReset} className="text-[#df5e48] hover:text-[#c44833] text-[14px] font-semibold px-1 py-2 transition-colors flex-shrink-0">Reset</button>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 lg:max-w-4xl lg:mx-auto">
          {filteredUniversities.slice(0, 3).map((uni) => (
            <article
              key={uni.name}
              className="rounded-3xl border border-outline-variant/25 bg-white overflow-hidden shadow-[0_14px_28px_rgba(17,24,39,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_36px_rgba(17,24,39,0.11)]"
            >
              <img
                src={uni.image}
                alt={`${uni.name} campus`}
                className="w-full h-24 object-cover"
                loading="lazy"
              />

              <div className="p-3 md:p-3.5">
                <div className="flex items-center gap-2.5 mb-2.5">
                  <img src={uni.logo} alt={`${uni.name} logo`} className="w-8 h-8 rounded-lg border border-outline-variant/25 p-1 object-contain bg-white" />
                  <div>
                    <h4 className="text-sm md:text-base font-extrabold text-on-surface leading-tight line-clamp-1">{uni.name}</h4>
                    <p className="text-[11px] md:text-xs text-on-surface-variant">{uni.location}</p>
                  </div>
                </div>

                <div className="space-y-1.5 text-[12px] md:text-[13px]">
                  <div className="flex items-center justify-between rounded-lg bg-slate-50 px-2.5 py-1.5">
                    <span className="text-on-surface-variant">Degree</span>
                    <span className="font-bold text-primary">{uni.degree}</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-slate-50 px-2.5 py-1.5">
                    <span className="text-on-surface-variant">Course</span>
                    <span className="font-bold text-on-surface">{uni.course}</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-slate-50 px-2.5 py-1.5">
                    <span className="text-on-surface-variant">Scholarship</span>
                    <span className="font-bold text-on-surface">{uni.scholarship}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredUniversities.length === 0 ? (
          <div className="mt-4 text-center text-on-surface-variant">No universities found for the selected filters.</div>
        ) : null}
      </div>
    </section>
  );
};

export default CourseSearch;
