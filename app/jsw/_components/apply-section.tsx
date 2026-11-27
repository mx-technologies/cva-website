'use client';

import { openSans, playfairDisplay } from '@/lib/utils';
import { useApplication } from './application-context';

const steps = [
  {
    num: '01',
    title: 'Complete the application form',
    desc: 'Fill in personal details, choose your pathway, and answer the initial written response questions on the official form linked below.',
  },
  {
    num: '02',
    title: 'Upload your letter of intent',
    desc: 'A PDF of up to two pages covering why JSW, your learning goals, pathway relevance, planned application and readiness to commit.',
  },
  {
    num: '03',
    title: 'Upload your one-minute video',
    desc: 'Direct file upload (MP4 or MOV, max 60 seconds, max 100 MB). Tell us: who you are, why JSW, and what difference you hope this education will make. Phone recordings are fine.',
  },
  {
    num: '04',
    title: 'Submit and await assessment invitation',
    desc: 'Shortlisted applicants are invited to a separate written assessment (16–18 December). There is no interview for the 2027 cohort.',
  },
  {
    num: '05',
    title: 'Admission decision — 23 December',
    desc: 'Decisions are communicated via the official CVN email address. Only 15 places are available; the minimum composite score is 85%.',
  },
];

const dates = [
  { date: '28 Nov 2026', event: 'Applications open' },
  { date: '14 Dec 2026', event: 'Applications close · 11:59 pm WAT' },
  { date: '15–16 Dec', event: 'Eligibility screening & assessment invitations' },
  { date: '16–18 Dec', event: 'Separate written assessment window' },
  { date: '19–21 Dec', event: 'Marking, moderation & ranked shortlist' },
  { date: '22 Dec', event: 'Final selection & waitlist approval' },
  { date: '23 Dec 2026', event: 'Admission, waitlist & unsuccessful notices sent' },
  { date: '11 Jan 2027', event: 'Online onboarding (time TBC)' },
  { date: '12 Jan 2027', event: 'First regular class · 7:30 pm WAT' },
];

export default function ApplySection() {
  const { openModal } = useApplication();
  return (
    <section id='apply' className='bg-[#0D0D0D] py-24 md:py-32'>
      <div className='container mx-auto px-6 md:px-10 lg:px-16'>
        {/* Header */}
        <p
          className={`text-amber-400 text-xs tracking-[0.3em] uppercase font-semibold mb-4 ${openSans.className}`}
        >
          How to Apply
        </p>
        <div className='flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16'>
          <h2
            className={`text-4xl md:text-5xl font-bold text-white leading-tight max-w-2xl ${playfairDisplay.className}`}
          >
            Five steps to your 2027 place.
          </h2>
          <div
            className={`p-4 rounded-xl border border-amber-400/30 bg-amber-400/5 max-w-xs ${openSans.className}`}
          >
            <p className='text-amber-400 text-xs font-semibold uppercase tracking-widest mb-1'>
              Deadline
            </p>
            <p className='text-white font-bold text-lg'>14 December 2026</p>
            <p className='text-white/60 text-sm'>11:59 pm West Africa Time</p>
          </div>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-5 gap-10 mb-20'>
          {/* Steps */}
          <div className='lg:col-span-3 space-y-4'>
            {steps.map((s) => (
              <div
                key={s.num}
                className='flex gap-5 p-6 rounded-2xl border border-white/10 bg-white/5 hover:border-amber-400/30 transition-all group'
              >
                <div
                  className={`shrink-0 text-3xl font-bold text-white/10 group-hover:text-amber-400/30 transition-colors ${playfairDisplay.className}`}
                >
                  {s.num}
                </div>
                <div>
                  <h3
                    className={`text-white font-bold mb-2 ${playfairDisplay.className}`}
                  >
                    {s.title}
                  </h3>
                  <p
                    className={`text-white/60 text-sm leading-relaxed ${openSans.className}`}
                  >
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Timeline */}
          <div className='lg:col-span-2'>
            <div className='p-8 rounded-2xl border border-white/10 bg-white/5 h-full'>
              <h3
                className={`text-white font-bold mb-6 ${playfairDisplay.className}`}
              >
                Admissions Timeline
              </h3>
              <div className='relative'>
                <div className='absolute left-[5px] top-2 bottom-2 w-px bg-white/10' />
                <ul className='space-y-5'>
                  {dates.map(({ date, event }, i) => (
                    <li key={i} className='flex gap-4 relative'>
                      <div className='shrink-0 w-3 h-3 rounded-full bg-amber-400/40 border border-amber-400 mt-1 relative z-10' />
                      <div>
                        <div
                          className={`text-amber-400/80 text-xs font-semibold ${openSans.className}`}
                        >
                          {date}
                        </div>
                        <div
                          className={`text-white/70 text-xs mt-0.5 ${openSans.className}`}
                        >
                          {event}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* CTA block */}
        <div className='relative overflow-hidden rounded-3xl border border-amber-400/20 bg-gradient-to-br from-amber-400/10 via-amber-400/5 to-transparent p-10 md:p-14 text-center'>
          <div className='absolute inset-0 pointer-events-none'>
            <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-amber-400/10 rounded-full blur-[80px]' />
          </div>
          <div className='relative'>
            <p
              className={`text-amber-400 text-xs tracking-[0.3em] uppercase font-semibold mb-4 ${openSans.className}`}
            >
              15 places · Tuition-free · 2027 Inaugural Cohort
            </p>
            <h2
              className={`text-4xl md:text-5xl font-bold text-white mb-4 ${playfairDisplay.className}`}
            >
              Ready to apply?
            </h2>
            <p
              className={`text-white/60 max-w-xl mx-auto mb-8 ${openSans.className}`}
            >
              Submission is not an offer of admission. Official admission
              notices are sent on 23 December 2026 from the verified CVN email
              address.
            </p>
            <button
              onClick={openModal}
              className={`inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-black font-bold text-lg px-10 py-4 rounded-full transition-all hover:scale-105 shadow-xl shadow-amber-500/20 ${openSans.className}`}
            >
              Apply for the 2027 Cohort
              <svg
                className='w-5 h-5'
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
            <p
              className={`text-white/40 text-xs mt-6 ${openSans.className}`}
            >
              Contact the official CVN admissions address for queries. Do not
              share personal files with unverified contacts.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
