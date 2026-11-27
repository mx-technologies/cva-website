'use client';

import { openSans, playfairDisplay } from '@/lib/utils';
import Link from 'next/link';

export default function JSWFooter() {
  return (
    <footer className='bg-[#0D0D0D] text-white border-t border-white/10'>
      <div className='container mx-auto px-6 md:px-10 lg:px-16 py-16'>
        {/* Top grid */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-12 mb-12'>
          {/* Brand */}
          <div>
            <p
              className={`text-[10px] tracking-[0.25em] text-amber-400 uppercase font-semibold mb-1 ${openSans.className}`}
            >
              Joseph&apos;s School of
            </p>
            <h2
              className={`text-2xl font-bold text-white mb-4 ${playfairDisplay.className}`}
            >
              Wisdom
            </h2>
            <p
              className={`text-white/60 text-sm leading-relaxed ${openSans.className}`}
            >
              An alternative Christian education system. Rooted in Christ.
              Equipped for life.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3
              className={`text-xs tracking-widest text-amber-400 uppercase font-semibold mb-4 ${openSans.className}`}
            >
              Quick Links
            </h3>
            <ul className={`space-y-2 text-sm text-white/70 ${openSans.className}`}>
              {[
                ['About JSW', '#about'],
                ['Three Pathways', '#pathways'],
                ['How to Apply', '#apply'],
                ['FAQ', '#faq'],
                ['Applicant Privacy Notice', '#privacy'],
              ].map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    className='hover:text-amber-400 transition-colors'
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Key dates */}
          <div>
            <h3
              className={`text-xs tracking-widest text-amber-400 uppercase font-semibold mb-4 ${openSans.className}`}
            >
              Key Dates
            </h3>
            <ul className={`space-y-2 text-sm text-white/70 ${openSans.className}`}>
              {[
                ['Applications open', '28 Nov 2026'],
                ['Applications close', '14 Dec 2026 · 11:59 pm WAT'],
                ['Admission notices', '23 Dec 2026'],
                ['Onboarding', '11 Jan 2027'],
                ['First class', '12 Jan 2027'],
              ].map(([label, date]) => (
                <li key={label} className='flex gap-2'>
                  <span className='text-white/40 w-1 shrink-0 mt-1'>·</span>
                  <span>
                    <span className='text-white/90 font-medium'>{label}</span>
                    <br />
                    <span className='text-amber-400/80'>{date}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className='border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40'>
          <span className={openSans.className}>
            &copy; {new Date().getFullYear()} Christ&apos;s Victorious Nation ·
            Joseph&apos;s School of Wisdom. All rights reserved.
          </span>
          <div className={`flex gap-6 ${openSans.className}`}>
            <a href='#privacy' className='hover:text-amber-400 transition-colors'>
              Applicant Privacy Notice
            </a>
            <a href='#terms' className='hover:text-amber-400 transition-colors'>
              Application Terms
            </a>
            <Link href='/contact' className='hover:text-amber-400 transition-colors'>
              Contact CVN
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
