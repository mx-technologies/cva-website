'use client';

import { openSans, playfairDisplay } from '@/lib/utils';
import { useState } from 'react';
import { useApplication } from './application-context';

const faqs = [
  {
    q: 'Is JSW free?',
    a: 'Yes. Tuition is free for the inaugural 2027 cohort.',
  },
  {
    q: 'Is the programme fully online?',
    a: 'Yes. All teaching and required participation are fully online.',
  },
  {
    q: 'When are classes?',
    a: 'Tuesday, Wednesday and Thursday, 7:30–9:00 pm West Africa Time, from January to June 2027.',
  },
  {
    q: 'Who may apply?',
    a: "Christians aged 18 or above who can meet the programme's academic and participation requirements. There is no upper age limit and no requirement to be a CVN member.",
  },
  {
    q: 'How many students will be admitted?',
    a: 'Up to 15 students in the first cohort.',
  },
  {
    q: 'What do I submit?',
    a: 'An application form, pathway choice, letter of intent (PDF, up to two pages), a direct-upload one-minute video (MP4 or MOV, max 100 MB), initial written responses and required privacy acknowledgements.',
  },
  {
    q: 'Is there an interview?',
    a: 'No. The 2027 cohort is assessed by application review and a separate written assessment. No interviews.',
  },
  {
    q: 'When do applications close?',
    a: '14 December 2026 at 11:59 pm West Africa Time (WAT / UTC+1).',
  },
  {
    q: 'When will I know the outcome?',
    a: 'Admission decisions are scheduled for 23 December 2026, communicated via official CVN email.',
  },
  {
    q: 'Can I apply from outside Nigeria?',
    a: 'Yes, provided you can reliably attend live sessions at 7:30–9:00 pm Nigeria time and meet all other requirements.',
  },
  {
    q: 'Is this a professional qualification or ministerial ordination?',
    a: 'No. JSW completion does not itself confer professional accreditation, ministerial ordination or automatic authorisation to establish a church.',
  },
  {
    q: 'What if I have trouble uploading my video?',
    a: 'Contact the verified admissions contact listed on the CVN website before the closing date. Do not send personal videos to unverified contacts.',
  },
  {
    q: 'Do I need prior professional experience?',
    a: 'No. Applicants must demonstrate readiness and commitment, but no prior professional experience is required.',
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className='border-b border-white/10'>
      <button
        onClick={() => setOpen(!open)}
        className='flex items-center justify-between w-full py-5 text-left gap-4'
      >
        <span
          className={`text-white font-semibold text-sm md:text-base ${openSans.className}`}
        >
          {q}
        </span>
        <span
          className={`shrink-0 w-6 h-6 rounded-full border border-white/20 flex items-center justify-center text-white/60 transition-transform ${
            open ? 'rotate-45' : ''
          }`}
        >
          <svg
            className='w-3 h-3'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M12 4v16m8-8H4'
            />
          </svg>
        </span>
      </button>
      {open && (
        <p
          className={`pb-5 text-white/60 text-sm leading-relaxed ${openSans.className}`}
        >
          {a}
        </p>
      )}
    </div>
  );
}

export default function FAQSection() {
  const { openModal } = useApplication();
  return (
    <section id='faq' className='bg-[#111111] py-24 md:py-32'>
      <div className='container mx-auto px-6 md:px-10 lg:px-16'>
        {/* Header */}
        <p
          className={`text-amber-400 text-xs tracking-[0.3em] uppercase font-semibold mb-4 ${openSans.className}`}
        >
          Frequently Asked Questions
        </p>
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-16'>
          <div className='lg:col-span-1'>
            <h2
              className={`text-4xl md:text-5xl font-bold text-white mb-6 ${playfairDisplay.className}`}
            >
              Your questions, answered.
            </h2>
            <p
              className={`text-white/60 text-sm leading-relaxed mb-8 ${openSans.className}`}
            >
              Can&apos;t find what you&apos;re looking for? Contact the
              verified CVN admissions office using the details on the main CVN
              website.
            </p>
            <button
              onClick={openModal}
              className={`inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm px-6 py-3 rounded-full transition-all hover:scale-105 ${openSans.className}`}
            >
              Apply Now
            </button>
          </div>

          <div className='lg:col-span-2'>
            {faqs.map((f) => (
              <FAQItem key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
