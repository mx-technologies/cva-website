'use client';

import { openSans, playfairDisplay } from '@/lib/utils';

export default function AboutSection() {
  const pillars = [
    {
      icon: (
        <svg className='w-7 h-7' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z' />
        </svg>
      ),
      title: 'Formation',
      desc: 'Developing spiritual maturity, biblical understanding, integrity and character.',
    },
    {
      icon: (
        <svg className='w-7 h-7' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m1.636-6.364l.707.707M12 20.5V21m-4.673-4H7.5a4.5 4.5 0 110-9h1' />
        </svg>
      ),
      title: 'Equipping',
      desc: 'Developing intellectual capacity, specialised knowledge and practical competence.',
    },
    {
      icon: (
        <svg className='w-7 h-7' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z' />
        </svg>
      ),
      title: 'Multiplication',
      desc: 'Developing people who can transfer knowledge, empower others and build solutions and systems that endure.',
    },
  ];

  const philosophy = [
    {
      term: 'Apprehend',
      desc: 'Discern God’s intentions.',
    },
    {
      term: 'Understand',
      desc: 'Develop the wisdom, knowledge and competence required.',
    },
    {
      term: 'Translate',
      desc: 'Turn understanding into tangible, excellent and sustainable results.',
    },
  ];

  return (
    <section id='about' className='bg-[#111111] py-24 md:py-32'>
      <div className='container mx-auto px-6 md:px-10 lg:px-16'>
        {/* Section label */}
        <p
          className={`text-amber-400 text-xs tracking-[0.3em] uppercase font-semibold mb-6 ${openSans.className}`}
        >
          About JSW
        </p>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-16 items-start'>
          {/* Left: copy */}
          <div>
            <h2
              className={`text-4xl md:text-5xl font-bold text-white leading-tight mb-8 ${playfairDisplay.className}`}
            >
              Education That Produces Results.
            </h2>
            <div className={`space-y-5 text-white/70 text-base leading-relaxed ${openSans.className}`}>
              <p>
                Joseph School of Wisdom (JSW) is pioneering a new model of
                Christ-centred education designed to meet current and future
                needs in practical and prophetic ways.
              </p>
              <p>
                We believe that knowing God should produce people of wisdom,
                strength, character and exceptional competence who are equipped
                to address real challenges and make meaningful contributions to
                society.
              </p>
              <p>
                At JSW, exploits include building well-governed institutions,
                developing sustainable enterprises, creating innovative
                solutions, strengthening communities and establishing effective
                ministries.
              </p>
            </div>

            {/* Educational Philosophy */}
            <div className='mt-10 p-6 rounded-2xl border border-white/10 bg-white/5'>
              <p
                className={`text-amber-400 text-xs tracking-[0.25em] uppercase font-semibold mb-2 ${openSans.className}`}
              >
                Our Educational Philosophy
              </p>
              <h3
                className={`text-2xl font-bold text-white mb-5 ${playfairDisplay.className}`}
              >
                Apprehend. Understand. Translate.
              </h3>
              <div className={`space-y-3 text-sm leading-relaxed ${openSans.className}`}>
                {philosophy.map((item) => (
                  <p key={item.term} className='text-white/70'>
                    <span className='text-amber-400 font-semibold'>
                      {item.term}:
                    </span>{' '}
                    {item.desc}
                  </p>
                ))}
              </div>
            </div>

            {/* Stats row */}
            <div className='mt-10 grid grid-cols-3 gap-6 border-t border-white/10 pt-10'>
              {[
                { number: '15', label: 'Places available' },
                { number: '6', label: 'Months of study' },
                { number: '3', label: 'Specialist pathways' },
              ].map(({ number, label }) => (
                <div key={label}>
                  <div
                    className={`text-4xl font-bold text-amber-400 ${playfairDisplay.className}`}
                  >
                    {number}
                  </div>
                  <div
                    className={`text-white/50 text-xs mt-1 uppercase tracking-wide ${openSans.className}`}
                  >
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: pillars */}
          <div className='space-y-6'>
            <p
              className={`text-white/70 text-sm font-medium ${openSans.className}`}
            >
              We pursue this through three institutional pillars:
            </p>
            {pillars.map((p) => (
              <div
                key={p.title}
                className='group flex gap-5 p-6 rounded-2xl border border-white/10 bg-white/5 hover:border-amber-400/40 hover:bg-amber-400/5 transition-all'
              >
                <div className='shrink-0 w-14 h-14 rounded-xl bg-amber-400/10 group-hover:bg-amber-400/20 flex items-center justify-center text-amber-400 transition-colors'>
                  {p.icon}
                </div>
                <div>
                  <h3
                    className={`text-white font-bold text-lg mb-2 ${playfairDisplay.className}`}
                  >
                    {p.title}
                  </h3>
                  <p className={`text-white/60 text-sm leading-relaxed ${openSans.className}`}>
                    {p.desc}
                  </p>
                </div>
              </div>
            ))}

            {/* Who may apply */}
            <div className='p-6 rounded-2xl border border-amber-400/30 bg-amber-400/5'>
              <h3
                className={`text-amber-400 font-bold mb-3 ${playfairDisplay.className}`}
              >
                Who may apply
              </h3>
              <ul className={`space-y-2 text-white/70 text-sm ${openSans.className}`}>
                {[
                  'Christians aged 18 or older',
                  'Able to attend live online classes Tuesday to Thursday',
                  'Committed to assignments and collaborative projects',
                  'No prior professional experience required',
                  'No CVN membership required',
                ].map((item) => (
                  <li key={item} className='flex gap-2'>
                    <span className='text-amber-400 mt-0.5'>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
