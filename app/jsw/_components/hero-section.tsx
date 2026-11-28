'use client';

import { openSans, playfairDisplay } from '@/lib/utils';
import { useEffect, useState } from 'react';
import { useApplication } from './application-context';

const DEADLINE = new Date('2026-12-14T23:59:00+01:00'); // 11:59 pm WAT

function pad(n: number) {
  return String(n).padStart(2, '0');
}

function useCountdown() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    const tick = () => {
      const diff = DEADLINE.getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, mins: 0, secs: 0 });
        return;
      }
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);
      setTimeLeft({ days, hours, mins, secs });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return timeLeft;
}

export default function HeroSection() {
  const { openModal } = useApplication();
  const { days, hours, mins, secs } = useCountdown();

  return (
    <section className='relative min-h-screen flex flex-col justify-center bg-[#0D0D0D] overflow-hidden'>
      {/* Decorative radial glow */}
      <div className='absolute inset-0 pointer-events-none'>
        <div className='absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-500/5 rounded-full blur-[120px]' />
        <div className='absolute bottom-0 right-0 w-[400px] h-[400px] bg-red-900/10 rounded-full blur-[80px]' />
      </div>

      {/* Grid texture overlay */}
      <div
        className='absolute inset-0 opacity-[0.03]'
        style={{
          backgroundImage:
            'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className='relative container mx-auto px-6 md:px-10 lg:px-16 pt-32 pb-24'>
        {/* Eyebrow */}
        <p
          className={`text-amber-400 text-xs md:text-sm tracking-[0.3em] uppercase font-semibold mb-6 ${openSans.className}`}
        >
          2027 Inaugural Cohort · Applications Open
        </p>

        {/* Headline */}
        <h1
          className={`text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.05] max-w-4xl mb-6 ${playfairDisplay.className}`}
        >
          Redefining{' '}
          <span className='relative inline-block'>
            <span className='text-amber-400'>Education.</span>
            <span className='absolute -bottom-1 left-0 right-0 h-[3px] bg-amber-400/40 rounded-full' />
          </span>
        </h1>

        {/* Tagline */}
        <p
          className={`text-white/80 text-lg md:text-xl font-semibold max-w-2xl leading-relaxed mb-4 ${openSans.className}`}
        >
          Know God. Be Strong. Do Exploits.
        </p>
        <p
          className={`text-white/70 text-base md:text-lg max-w-2xl leading-relaxed mb-4 ${openSans.className}`}
        >
          A new model of Christ-centred education, integrating spiritual
          formation, intellectual development and practical competence.
        </p>
        <p
          className={`text-white/80 text-base md:text-lg max-w-2xl leading-relaxed mb-12 ${openSans.className}`}
        >
          We are raising people who can apprehend God&apos;s intentions,
          understand what those intentions require, and translate them into
          tangible, excellent and sustainable results in the world.
        </p>

        {/* Programme meta pills */}
        <div
          className={`flex flex-wrap gap-3 mb-14 ${openSans.className}`}
        >
          {[
            'Fully Online',
            'January–June 2027',
            'Tuesday · Wednesday · Thursday · 7:30–9:00 pm WAT',
            'Tuition-Free',
            '15 Places',
            'Ages 18+',
          ].map((tag) => (
            <span
              key={tag}
              className='inline-flex items-center px-4 py-1.5 rounded-full border border-white/20 text-white/70 text-xs font-medium bg-white/5 backdrop-blur-sm'
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CTA row */}
        <div className='flex flex-col sm:flex-row gap-4 mb-20'>
          <button
            onClick={openModal}
            className={`inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-black font-bold text-base px-8 py-4 rounded-full transition-all hover:scale-105 shadow-lg shadow-amber-500/25 ${openSans.className}`}
          >
            Apply for the 2027 Cohort
            <svg
              className='w-4 h-4'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M17 8l4 4m0 0l-4 4m4-4H3'
              />
            </svg>
          </button>
          <a
            href='#about'
            className={`inline-flex items-center justify-center gap-2 border border-white/30 hover:border-amber-400/60 text-white hover:text-amber-400 font-semibold text-base px-8 py-4 rounded-full transition-all ${openSans.className}`}
          >
            Learn More
          </a>
        </div>

        {/* Countdown */}
        <div>
          <p
            className={`text-xs text-white/40 uppercase tracking-widest mb-4 ${openSans.className}`}
          >
            Applications close · 14 December 2026 · 11:59 pm WAT
          </p>
          <div className='flex gap-4 md:gap-6'>
            {[
              { value: pad(days), label: 'Days' },
              { value: pad(hours), label: 'Hours' },
              { value: pad(mins), label: 'Minutes' },
              { value: pad(secs), label: 'Seconds' },
            ].map(({ value, label }) => (
              <div key={label} className='text-center'>
                <div
                  className={`text-3xl md:text-5xl font-bold text-white tabular-nums ${playfairDisplay.className}`}
                >
                  {value}
                </div>
                <div
                  className={`text-xs text-white/40 uppercase tracking-widest mt-1 ${openSans.className}`}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className='absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#111111] to-transparent pointer-events-none' />
    </section>
  );
}
