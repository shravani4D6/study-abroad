import React, { useMemo, useState } from 'react';

const degreeOptions = ['Master’s', 'MBA', 'Bachelor’s'];
const yearOptions = ['2026', '2027', '2028'];
const countryOptions = [
  ['USA', 'https://flagcdn.com/w40/us.png'],
  ['Germany', 'https://flagcdn.com/w40/de.png'],
  ['UK', 'https://flagcdn.com/w40/gb.png'],
  ['Canada', 'https://flagcdn.com/w40/ca.png'],
  ['Australia', 'https://flagcdn.com/w40/au.png'],
  ['France', 'https://flagcdn.com/w40/fr.png'],
  ['Ireland', 'https://flagcdn.com/w40/ie.png'],
  ['Netherlands', 'https://flagcdn.com/w40/nl.png'],
  ['Other', 'https://flagcdn.com/w40/un.png']
];

const courseOptions = [
  'Computer Science',
  'Data Science and Data Analytics',
  'Business Analytics',
  'Mechanical Engineering',
  'Management Information Systems',
  'Electrical and Electronics Engineering'
];

const Consultation = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [degree, setDegree] = useState('Master’s');
  const [country, setCountry] = useState('USA');
  const [year, setYear] = useState('2026');
  const [course, setCourse] = useState('Computer Science');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('Choose your study preferences to start.');
  const [submitted, setSubmitted] = useState(false);

  const maskedPhone = useMemo(() => {
    if (!phone) return '';
    const digits = phone.replace(/\D/g, '');
    return digits.length <= 4 ? digits : `${digits.slice(0, 2)}••••${digits.slice(-2)}`;
  }, [phone]);

  const canGoNextFromProfile = degree && country;
  const canGoNextFromStudy = year && course;
  const canGenerateOtp = fullName.trim() && email.trim() && phone.trim();
  const canSubmitOtp = otp.trim() && generatedOtp;

  const handleSendOtp = (e) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');

    if (!fullName.trim() || !email.trim()) {
      setStatus('idle');
      setMessage('Please fill your name and email first.');
      setActiveStep(1);
      return;
    }

    if (digits.length < 10) {
      setStatus('idle');
      setMessage('Please enter a valid mobile number.');
      setActiveStep(1);
      return;
    }

    const nextOtp = String(Math.floor(100000 + Math.random() * 900000));
    setGeneratedOtp(nextOtp);
    setOtp('');
    setStatus('otp-sent');
    setMessage('OTP generated. Enter the code to continue.');
    setActiveStep(2);
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();

    if (otp.trim() !== generatedOtp) {
      setStatus('idle');
      setMessage('Invalid OTP. Please try again.');
      return;
    }

    setStatus('verified');
    setMessage('OTP verified. Review the details and submit your request.');
    setActiveStep(3);
  };

  const handleFinalSubmit = (e) => {
    e.preventDefault();

    if (!generatedOtp || status !== 'verified') {
      setMessage('Please verify your OTP before submitting.');
      setActiveStep(2);
      return;
    }

    setSubmitted(true);
    setMessage('Submitted successfully. Our expert team will contact you soon.');
  };

  const renderStepContent = () => {
    if (activeStep === 0) {
      return (
        <div className="space-y-4 animate-zigzag-left">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {degreeOptions.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setDegree(option)}
                className={`rounded-2xl border px-3 py-2.5 text-sm font-bold transition-all duration-300 ${degree === option ? 'border-primary text-primary bg-primary/5 shadow-[0_14px_30px_rgba(107,70,254,0.12)]' : 'border-outline-variant/40 text-on-surface hover:border-primary/40 hover:bg-surface-container-low'}`}
              >
                {option}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {countryOptions.map(([label, flag]) => (
              <button
                key={label}
                type="button"
                onClick={() => setCountry(label)}
                className={`flex items-center gap-2 rounded-2xl border px-3 py-2.5 text-sm font-bold transition-all duration-300 ${country === label ? 'border-primary text-primary bg-primary/5 shadow-[0_14px_30px_rgba(107,70,254,0.12)]' : 'border-outline-variant/40 text-on-surface hover:border-primary/40 hover:bg-surface-container-low'}`}
              >
                <img src={flag} alt={label} className="h-6 w-6 rounded-full object-cover ring-2 ring-white" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (activeStep === 1) {
      return (
        <div className="space-y-4 animate-zigzag-right">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {yearOptions.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setYear(option)}
                className={`rounded-2xl border px-3 py-2.5 text-sm font-bold transition-all duration-300 ${year === option ? 'border-primary text-primary bg-primary/5 shadow-[0_14px_30px_rgba(107,70,254,0.12)]' : 'border-outline-variant/40 text-on-surface hover:border-primary/40 hover:bg-surface-container-low'}`}
              >
                {option}
              </button>
            ))}
          </div>

          <div>
            <input
              className="w-full rounded-2xl border border-outline-variant/40 px-4 py-2.5 text-sm font-bold focus:border-primary focus:ring-0 transition-all duration-300"
              placeholder="Select course"
              list="course-options"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
            />
            <datalist id="course-options">
              {courseOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </datalist>
          </div>

          <div className="flex flex-wrap gap-2">
            {courseOptions.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setCourse(option)}
                className={`rounded-full border px-3 py-1.5 text-sm transition-all duration-300 ${course === option ? 'border-primary text-primary bg-primary/5' : 'border-outline-variant/40 text-on-surface hover:border-primary/40 hover:bg-surface-container-low'}`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (activeStep === 2) {
      return (
        <div className="space-y-4 animate-zigzag-left">
          <div className="grid grid-cols-1 gap-3">
            <input
              className="w-full rounded-2xl border border-outline-variant/40 px-4 py-2.5 text-sm font-bold focus:border-primary focus:ring-0 transition-all duration-300"
              placeholder="Full name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
            <input
              className="w-full rounded-2xl border border-outline-variant/40 px-4 py-2.5 text-sm font-bold focus:border-primary focus:ring-0 transition-all duration-300"
              placeholder="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              className="w-full rounded-2xl border border-outline-variant/40 px-4 py-2.5 text-sm font-bold focus:border-primary focus:ring-0 transition-all duration-300"
              placeholder="Mobile number"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div className="rounded-3xl border border-primary/10 bg-primary/5 p-4 text-sm text-on-surface-variant leading-relaxed">
            We’ll send the OTP to {maskedPhone || 'your mobile number'} after you tap Send OTP.
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              className="flex-1 rounded-2xl border border-outline-variant/40 px-4 py-2.5 text-sm font-bold tracking-[0.35em] focus:border-primary focus:ring-0 transition-all duration-300"
              placeholder="••••••"
              inputMode="numeric"
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
            <button
              className="sm:w-32 bg-secondary text-white py-2.5 rounded-full font-headline font-bold text-xs hover:bg-primary transition-all duration-300 shadow-lg shadow-secondary/20 hover:shadow-[0_18px_35px_rgba(0,106,106,0.28)] hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed"
              onClick={handleSendOtp}
              disabled={!canGenerateOtp}
            >
              Send OTP
            </button>
          </div>

          {generatedOtp ? <div className="text-xs font-semibold text-primary">Demo OTP: {generatedOtp}</div> : null}
        </div>
      );
    }

    if (activeStep === 3) {
      return (
        <div className="space-y-4 animate-zigzag-right">
          <div className="rounded-3xl border border-primary/10 bg-primary/5 p-5">
            <div className="text-[11px] font-bold uppercase tracking-[0.22em] text-primary mb-2">Review</div>
            <div className="text-sm text-on-surface-variant leading-relaxed">
              {fullName || 'Your name'} · {email || 'your email'} · {maskedPhone || phone || 'your mobile'}
            </div>
          </div>

          <div className="rounded-2xl border border-outline-variant/40 bg-white p-4 text-sm text-on-surface-variant leading-relaxed">
            OTP status: {status === 'verified' ? 'Verified' : 'Pending'}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              className="flex-1 rounded-2xl border border-outline-variant/40 px-4 py-2.5 text-sm font-bold tracking-[0.35em] focus:border-primary focus:ring-0 transition-all duration-300"
              placeholder="Enter OTP"
              inputMode="numeric"
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
            <button
              className="sm:w-32 bg-secondary text-white py-2.5 rounded-full font-headline font-bold text-xs hover:bg-primary transition-all duration-300 shadow-lg shadow-secondary/20 hover:shadow-[0_18px_35px_rgba(0,106,106,0.28)] hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed"
              onClick={handleVerifyOtp}
              disabled={!canSubmitOtp}
            >
              Verify OTP
            </button>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <section id="consultation-stepper" className="py-12 md:py-16 bg-surface">
      <div className="max-w-[1100px] mx-auto px-4 md:px-6">
        <div className="mb-4 md:mb-5 text-center">
          <h2 className="inline-block text-2xl md:text-3xl font-headline font-extrabold tracking-tight text-white">
            Step-by-Step Plan
          </h2>
          <p className="mt-2 text-sm text-white/80 max-w-2xl mx-auto">
            Short, clean form flow for a free expert call.
          </p>
        </div>

        <div className="consultation-card group relative bg-primary-container rounded-[26px] overflow-hidden flex flex-col lg:flex-row border border-primary/10 shadow-[0_16px_42px_rgba(18,24,40,0.12)]">
          <div className="pointer-events-none absolute -left-16 top-10 h-40 w-40 rounded-full bg-secondary/15 blur-3xl animate-consultation-orb" />
          <div className="pointer-events-none absolute right-10 bottom-10 h-32 w-32 rounded-full bg-primary/20 blur-3xl animate-consultation-orb-delayed" />

          <div className="lg:w-[34%] p-5 md:p-7 lg:p-8 text-white bg-[linear-gradient(160deg,#002d62_0%,#13386f_100%)]">
            <h3 className="text-lg font-headline font-extrabold mb-3 text-white">How it works</h3>
            <div className="rounded-2xl border border-white/15 bg-white/5 p-4">
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-white/70">Current flow</div>
              <div className="mt-2 text-sm text-white/90 leading-relaxed">
                Use the Next and Back buttons to move through the form. The step labels stay hidden for a cleaner layout.
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-white/20 bg-white/10 px-3.5 py-3 text-xs md:text-sm leading-relaxed text-white/95">
              <div className="font-semibold text-white">Selected profile</div>
              <div className="mt-1 leading-relaxed">{degree} - {country}</div>
              <div className="leading-relaxed">{year} - {course}</div>
            </div>
          </div>

          <div className="lg:w-[66%] bg-white p-5 md:p-7 lg:p-8">
            <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-primary">
              <span>Step {activeStep + 1} of 4</span>
              <span className="h-px flex-1 bg-primary/20" />
              <span>Free call</span>
            </div>

            <div className="space-y-4 animate-consultation-enter">
              {renderStepContent()}
            </div>

            <div className="mt-6 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setActiveStep((current) => Math.max(0, current - 1))}
                className="rounded-full border border-outline-variant/40 px-4 py-2 text-sm font-bold text-on-surface hover:bg-surface-container-low disabled:opacity-50"
                disabled={activeStep === 0}
              >
                Back
              </button>

              <div className="text-sm font-medium text-on-surface-variant">{message}</div>

              {activeStep < 3 ? (
                <button
                  type="button"
                  onClick={() => setActiveStep((current) => Math.min(3, current + 1))}
                  className="rounded-full bg-primary px-4 py-2 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-secondary"
                >
                  Next
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleFinalSubmit}
                  className="rounded-full bg-secondary px-4 py-2 text-sm font-bold text-white shadow-lg shadow-secondary/20 hover:bg-primary disabled:opacity-60"
                    disabled={status !== 'verified'}
                >
                  Submit Request
                </button>
              )}
            </div>

            {submitted ? (
              <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-800">
                Submitted successfully. Our team will contact you soon.
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Consultation;
