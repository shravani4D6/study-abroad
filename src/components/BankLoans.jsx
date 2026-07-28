import React from 'react';
import localStudent from '../assets/global-student.png';
import localLogo from '../assets/logo.png';

const banks = [
  {
    name: 'State Bank of India (SBI)',
    logo: 'https://www.google.com/s2/favicons?domain=sbi.co.in&sz=128',
    logoFallback: 'https://logo.clearbit.com/sbi.co.in',
    note: 'Competitive abroad education loans with flexible repayment.',
    rate: '8.15%',
    theme: 'from-[#FF6DB6] via-[#FFB86B] to-[#7AF6D6]',
    cardBg: 'bg-[#12183a]'
  },
  {
    name: 'Bank of Baroda (BOB)',
    logo: 'https://www.google.com/s2/favicons?domain=bankofbaroda.in&sz=128',
    logoFallback: 'https://logo.clearbit.com/bankofbaroda.in',
    note: 'Quick approvals for eligible students planning overseas study.',
    rate: '8.35%',
    theme: 'from-[#7AE7C7] via-[#3BD6FF] to-[#8B5CF6]',
    cardBg: 'bg-[#132447]'
  },
  {
    name: 'Punjab National Bank (PNB)',
    logo: 'https://www.google.com/s2/favicons?domain=pnbindia.in&sz=128',
    logoFallback: 'https://logo.clearbit.com/pnbindia.in',
    note: 'Trusted education financing for study abroad applicants.',
    rate: '8.50%',
    theme: 'from-[#FFD86B] via-[#FF9AC9] to-[#7AE7C7]',
    cardBg: 'bg-[#17223f]'
  },
  {
    name: 'HDFC Bank',
    logo: 'https://www.google.com/s2/favicons?domain=hdfcbank.com&sz=128',
    logoFallback: 'https://logo.clearbit.com/hdfcbank.com',
    note: 'Fast disbursal and flexible student-friendly loan options.',
    rate: '9.10%',
    theme: 'from-[#8B5CF6] via-[#5EEAD4] to-[#FF6DB6]',
    cardBg: 'bg-[#1a1f4b]'
  },
  {
    name: 'ICICI Bank',
    logo: 'https://www.google.com/s2/favicons?domain=icicibank.com&sz=128',
    logoFallback: 'https://logo.clearbit.com/icicibank.com',
    note: 'Dedicated education loan products for overseas courses.',
    rate: '9.25%',
    theme: 'from-[#FF9AC9] via-[#FF6B6B] to-[#FFC973]',
    cardBg: 'bg-[#261b43]'
  },
  {
    name: 'Axis Bank',
    logo: 'https://www.google.com/s2/favicons?domain=axisbank.com&sz=128',
    logoFallback: 'https://logo.clearbit.com/axisbank.com',
    note: 'Competitive rates and simplified documentation support.',
    rate: '9.00%',
    theme: 'from-[#3BD6FF] via-[#7AE7C7] to-[#FF6DB6]',
    cardBg: 'bg-[#10273e]'
  }
];

const BankLoans = () => {
  return (
    <section id="bank-loans" className="relative bg-gradient-to-br from-[#07103a] via-[#0f1a3a] to-[#071424] py-6">
      {/* subtle full-bleed background image (very low opacity) */}
      <div className="absolute inset-0 pointer-events-none bg-cover bg-center" style={{ backgroundImage: `url(${localStudent})`, opacity: 0.06, mixBlendMode: 'screen' }} />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#E8F2FF]">
              <span className="material-symbols-outlined text-[15px]">account_balance</span>
              Loan Partners
            </p>
            <h2 className="mt-2 text-2xl md:text-3xl font-headline font-extrabold tracking-tight text-white">Abroad Education Loans</h2>
            <p className="mt-1 text-sm text-white/80 max-w-2xl">Compare trusted banks for overseas education loans with clear rates and quick actions.</p>
          </div>

          <a href="#consultation-stepper" className="inline-flex items-center gap-2 rounded-full bg-[#FFD166] px-3 py-1.5 text-sm font-bold text-[#081829] shadow-sm">
            Talk to a mentor
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </a>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {banks.map((bank) => (
            <article
              key={bank.name}
              className={`relative h-full transform overflow-hidden rounded-xl border border-white/10 p-3 shadow-lg ${bank.cardBg}`}
            >
              <div className={`h-1 rounded-t-sm bg-gradient-to-r ${bank.theme} mb-3`} />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/6 via-transparent to-black/10" />

              <div className="relative z-10 flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/15 bg-white p-1 shadow-sm">
                    <img
                      src={bank.logo}
                      alt={`${bank.name} logo`}
                      className="max-h-full max-w-full object-contain"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={(event) => {
                        event.currentTarget.src = bank.logoFallback || localLogo;
                      }}
                    />
                  </div>

                  <div>
                    <h3 className="text-sm font-headline font-extrabold text-white">{bank.name}</h3>
                    <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white/80">Education loan</p>
                  </div>
                </div>

                <div className="flex flex-col items-end">
                  <span className={`rounded-full bg-gradient-to-r ${bank.theme} px-2 py-0.5 text-sm font-extrabold text-white`}>{bank.rate}</span>
                  <span className="mt-1 text-[11px] text-white/75">Typical rate</span>
                </div>
              </div>

              <p className="relative z-10 mt-3 text-sm text-white/88">{bank.note}</p>

              <div className="relative z-10 mt-3 flex items-center justify-between">
                <button className="inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1 text-sm font-bold text-[#081829] shadow-sm">Apply</button>
                <a className="text-sm font-bold text-white underline decoration-white/40 underline-offset-4">Details</a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* decorative low-opacity student image (removed to keep background subtle) */}
    </section>
  );
};

export default BankLoans;
