'use client';

import { openSans, playfairDisplay } from '@/lib/utils';
import { useState } from 'react';

const pathways = [
  {
    id: 'governance',
    icon: (
      <svg className='w-8 h-8' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M3 6l9-3 9 3M3 6v12l9 3 9-3V6M12 3v18' />
      </svg>
    ),
    number: '01',
    title: 'Governance, Strategy & Administration',
    summary:
      'Strategic planning, ethical leadership, institutions and systems.',
    description:
      'This pathway develops leaders who can build and steward institutions with biblical wisdom and strategic excellence. Students engage deeply with governance theory, strategic planning, ethical decision-making and administrative competence — equipping them to design, lead and sustain purposeful organisations.',
    tags: ['Strategic Planning', 'Ethical Leadership', 'Institutions', 'Systems'],
  },
  {
    id: 'creativity',
    icon: (
      <svg className='w-8 h-8' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M9.663 17h4.673M12 3c-4.97 0-9 3.582-9 8 0 2.133.794 4.078 2.1 5.567.447.503.9 1.293.9 2.183V20a1 1 0 001 1h6a1 1 0 001-1v-1.25c0-.89.453-1.68.9-2.183A8.955 8.955 0 0021 11c0-4.418-4.03-8-9-8z' />
      </svg>
    ),
    number: '02',
    title: 'Creativity, Innovation & Enterprise',
    summary:
      'Craftsmanship, innovation, product development and sustainable value creation.',
    description:
      'This pathway is for builders, makers and entrepreneurs who want to create with God-given imagination and skill. It covers creative craftsmanship, innovative thinking, product and service development and sustainable enterprise — grounding commerce and culture-making in wisdom and integrity.',
    tags: ['Craftsmanship', 'Innovation', 'Product Development', 'Enterprise'],
  },
  {
    id: 'ministry',
    icon: (
      <svg className='w-8 h-8' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' />
      </svg>
    ),
    number: '03',
    title: 'Ministry, Biblical Scholarship & Multiplication',
    summary:
      'Biblical scholarship, teaching, discipleship and responsible ministry development.',
    description:
      'This pathway equips those called to ministry and biblical teaching with scholarly rigour and responsible practice. Students develop depth in biblical interpretation, sound doctrine, discipleship methodology and the principles that underpin healthy, multiplying ministries — without shortcuts.',
    tags: ['Biblical Scholarship', 'Teaching', 'Discipleship', 'Ministry'],
  },
];

export default function PathwaysSection() {
  const [active, setActive] = useState('governance');
  const current = pathways.find((p) => p.id === active)!;

  return (
    <section id='pathways' className='bg-[#0D0D0D] py-24 md:py-32'>
      <div className='container mx-auto px-6 md:px-10 lg:px-16'>
        {/* Header */}
        <p
          className={`text-amber-400 text-xs tracking-[0.3em] uppercase font-semibold mb-4 ${openSans.className}`}
        >
          Three Pathways · One Foundation
        </p>
        <div className='flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16'>
          <h2
            className={`text-4xl md:text-5xl font-bold text-white leading-tight max-w-2xl ${playfairDisplay.className}`}
          >
            Choose your area of deep focus.
          </h2>
          <p
            className={`text-white/60 text-sm max-w-sm ${openSans.className}`}
          >
            January–March: shared foundation for all students. April–June: one
            continuing common session plus two pathway sessions each week.
          </p>
        </div>

        {/* Pathway tabs */}
        <div className='flex flex-col lg:flex-row gap-10'>
          {/* Tab list */}
          <div className='flex lg:flex-col gap-3 lg:w-64 shrink-0 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0'>
            {pathways.map((p) => (
              <button
                key={p.id}
                onClick={() => setActive(p.id)}
                className={`group flex items-center gap-4 p-4 rounded-xl border text-left transition-all shrink-0 lg:shrink ${
                  active === p.id
                    ? 'border-amber-400 bg-amber-400/10'
                    : 'border-white/10 hover:border-white/30 bg-white/5'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                    active === p.id
                      ? 'bg-amber-400 text-black'
                      : 'bg-white/10 text-white/60 group-hover:text-white/80'
                  }`}
                >
                  {p.icon}
                </div>
                <div className='hidden lg:block'>
                  <div
                    className={`text-[10px] tracking-widest uppercase font-semibold mb-1 ${openSans.className} ${
                      active === p.id ? 'text-amber-400' : 'text-white/40'
                    }`}
                  >
                    Pathway {p.number}
                  </div>
                  <div
                    className={`text-sm font-semibold leading-snug ${openSans.className} ${
                      active === p.id ? 'text-white' : 'text-white/60'
                    }`}
                  >
                    {p.title.split(' & ')[0]}
                    {p.title.includes(' & ') ? (
                      <>
                        &nbsp;&amp;
                        <br />
                        {p.title.split(' & ')[1]}
                      </>
                    ) : null}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Active panel */}
          <div className='flex-1 rounded-2xl border border-white/10 bg-white/5 p-8 md:p-10'>
            <div
              className={`text-xs tracking-[0.3em] uppercase font-semibold text-amber-400 mb-3 ${openSans.className}`}
            >
              Pathway {current.number}
            </div>
            <h3
              className={`text-3xl md:text-4xl font-bold text-white mb-5 ${playfairDisplay.className}`}
            >
              {current.title}
            </h3>
            <p className={`text-white/80 text-lg mb-6 ${openSans.className}`}>
              {current.summary}
            </p>
            <p
              className={`text-white/60 leading-relaxed mb-8 ${openSans.className}`}
            >
              {current.description}
            </p>
            <div className='flex flex-wrap gap-2 mb-8'>
              {current.tags.map((tag) => (
                <span
                  key={tag}
                  className={`px-3 py-1 rounded-full border border-amber-400/30 text-amber-400/80 text-xs font-medium ${openSans.className}`}
                >
                  {tag}
                </span>
              ))}
            </div>
            {/* Capstone note */}
            <div className='p-4 rounded-xl border border-white/10 bg-black/30'>
              <p
                className={`text-white/50 text-xs leading-relaxed ${openSans.className}`}
              >
                <span className='text-white/80 font-semibold'>Capstone:</span>{' '}
                Each pathway completes one collective capstone project with
                individually assessed contributions. Some pathway curriculum
                details remain subject to academic finalisation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
