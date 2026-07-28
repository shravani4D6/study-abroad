import React from 'react';

const testimonials = [
  {
    quote: "College Mentor didn't just help with papers; they helped me visualize my entire career path in London. I'm now at LSE.",
    name: "Sarah Jenkins",
    role: "LSE, Masters in Economics",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAy9i_G3d2F76DMmvfLI8EWQNKArWV0cLJ9recH8F3DGRLkvEkrasaud99JIfnx_6dER2Z7dPQtWsuQay-GhNPJF_GKJosy-Vwcode2WnRyqmFxqz7enQYNRr0YINx6SP59pEeEk8eTIbHZXWa65FW-C2OCn9u36DRzmBcFTwOqpSgd2xw6r7cBOUiOJdXmTsaqyDQpThd-OO_-214dQTrkewEf-z5jgzIxeKEzDoxT2eWHHij9EjoEpFK_LYbAejyPOzQA0U6mWPI"
  },
  {
    quote: "The visa process for Germany was complex, but their personalized mentorship approach meant zero errors. Fully funded at TUM!",
    name: "Arjun Mehta",
    role: "TUM, MSc Robotics",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCTVCobViNdI0WqHw32xmIFxf4Ilh8eBlrtHJZxziQTvL6e3rM7Ti6PJerL2CVU0l6a_RwZqjy5FRxRm3gjZXkR8V9pUKuafiWCKv85O0gEpjVoURcf4OtFEPWLX41iSTpgWgmbNzQVa0y04N9oN8yiYfnIEVLYZi_IzBArM7TNxJam2QVsM0HlCCUIg_mrEM8PYpO2yUdRpUd3EjDm464_ZZtaqdaNPZ5JVZax2uHENaQ9NwIBwwBNpL3DTmLW7T4KFxGFX-s9L6Q"
  },
  {
    quote: "From SAT coaching to housing in Toronto, they were with me every step. Best investment for my future.",
    name: "David Chen",
    role: "UofT, B.Sc Computer Science",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBUlX1J-w8SI7co99xeCqsRG9-qwZZOPi7RDNoD08HJTp2XGp2kn3GbwCkf3WSmff-QsoPCnak2Tt0Ut7Avkfhew9sZyT0TdyQowHdLD6Kw1272TUm7rNYIowqTJnw9RuVDR31SZhw7dNeuCoW5TjEmKuAjq46NOobXBwWWdvAG7qFrUYQ627Pl_Q6fInya3zw4Qqe-zcCCarN4h_zrQtoih2PCR2gB40FuuJu8iDppeGKtXdfqwL2BQtkgnItvA_MqkZmCLJW65WI"
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-surface-container-low">
      <div className="max-w-[1440px] mx-auto px-8 md:px-16 text-center">
        <h2 className="text-4xl font-headline font-extrabold text-primary mb-16">Stories of Success</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-white p-10 rounded-[40px] shadow-sm relative text-left">
              <span className="material-symbols-outlined text-secondary text-5xl absolute -top-4 left-10">format_quote</span>
              <p className="text-on-surface-variant mb-8 leading-relaxed italic">"{t.quote}"</p>
              <div className="flex items-center gap-4">
                <img className="w-14 h-14 rounded-full object-cover" alt={t.name} src={t.img} />
                <div>
                  <div className="font-bold text-primary">{t.name}</div>
                  <div className="text-xs text-on-surface-variant">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
