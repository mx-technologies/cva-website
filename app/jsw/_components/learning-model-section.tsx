'use client';

import { openSans, playfairDisplay } from '@/lib/utils';

const timelineItems = [
  {
    phase: 'Phase 1',
    period: 'January – March 2027',
    label: 'Common Foundation',
    sessions: '36 sessions',
    description:
      'All students share the same curriculum — building a unified foundation in biblical understanding, formation and core analytical skills.',
    color: 'amber',
  },
  {
    phase: 'Phase 2',
    period: 'April – June 2027',
    label: 'Pathway Specialisation',
    sessions: '3 sessions/week',
    description:
      'One continuing common session per week, plus two pathway-specific sessions. Deep dive into your chosen specialism with cohort peers.',
    color: 'amber',
  },
  {
    phase: 'Capstone',
    period: 'June 2027',
    label: 'Collective Capstone Project',
    sessions: 'Per pathway',
    description:
      'Each pathway produces one collective capstone with individually assessed contributions. Apply everything you have learned to a real, defined problem.',
    color: 'amber',
  },
];

const schedule = [
  { day: 'Tuesday', note: 'Common session (all cohorts)' },
  { day: 'Wednesday', note: 'Pathway session (Phase 2)' },
  { day: 'Thursday', note: 'Pathway session (Phase 2)' },
];

export default function LearningModelSection() {
  return (
    <section className='bg-[#111111] py-24 md:py-32'>
      <div className='container mx-auto px-6 md:px-10 lg:px-16'>
        {/* Header */}
        <p
          className={`text-amber-400 text-xs tracking-[0.3em] uppercase font-semibold mb-4 ${openSans.className}`}
        >
          Learning Model
        </p>
        <h2
          className={`text-4xl md:text-5xl font-bold text-white mb-16 max-w-2xl ${playfairDisplay.className}`}
        >
          How the programme is structured.
        </h2>

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16'>
          {timelineItems.map((item, i) => (
            <div
              key={item.phase}
              className='relative p-8 rounded-2xl border border-white/10 bg-white/5 hover:border-amber-400/30 transition-all group'
            >
              {/* Phase number */}
              <div
                className={`text-7xl font-bold text-white/5 absolute top-4 right-6 leading-none select-none ${playfairDisplay.className}`}
              >
                {String(i + 1).padStart(2, '0')}
              </div>

              <div
                className={`inline-flex items-center px-3 py-1 rounded-full bg-amber-400/10 text-amber-400 text-xs font-semibold tracking-wide mb-4 ${openSans.className}`}
              >
                {item.phase}
              </div>
              <h3
                className={`text-xl font-bold text-white mb-1 ${playfairDisplay.className}`}
              >
                {item.label}
              </h3>
              <p
                className={`text-amber-400/70 text-xs font-medium mb-4 ${openSans.className}`}
              >
                {item.period} · {item.sessions}
              </p>
              <p
                className={`text-white/60 text-sm leading-relaxed ${openSans.className}`}
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Weekly schedule block */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
          <div className='p-8 rounded-2xl border border-white/10 bg-white/5'>
            <h3
              className={`text-xl font-bold text-white mb-6 ${playfairDisplay.className}`}
            >
              Weekly Class Schedule
            </h3>
            <div className='space-y-4'>
              {schedule.map((s) => (
                <div
                  key={s.day}
                  className='flex items-center gap-4 p-4 rounded-xl bg-black/30 border border-white/10'
                >
                  <div className='w-24 shrink-0'>
                    <div
                      className={`text-white font-semibold text-sm ${openSans.className}`}
                    >
                      {s.day}
                    </div>
                    <div
                      className={`text-amber-400 text-xs font-medium ${openSans.className}`}
                    >
                      7:30 – 9:00 pm WAT
                    </div>
                  </div>
                  <div
                    className={`text-white/50 text-xs border-l border-white/10 pl-4 ${openSans.className}`}
                  >
                    {s.note}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className='p-8 rounded-2xl border border-amber-400/20 bg-amber-400/5'>
            <h3
              className={`text-xl font-bold text-white mb-4 ${playfairDisplay.className}`}
            >
              What to Expect
            </h3>
            <ul className={`space-y-3 text-sm text-white/70 ${openSans.className}`}>
              {[
                'Live online sessions — attendance is required',
                'Independent study and reading between sessions',
                'Collaborative pathway project (assessed individually)',
                'Real-world problem application, not abstract theory',
                'Intellectual rigour and spiritual depth in equal measure',
                'Full programme from 11th of January onboarding to June 29th, 2027',
              ].map((item) => (
                <li key={item} className='flex gap-3'>
                  <span className='text-amber-400 mt-0.5 shrink-0'>→</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
