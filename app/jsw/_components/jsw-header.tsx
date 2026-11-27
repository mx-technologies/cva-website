'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { openSans, playfairDisplay } from '@/lib/utils';
import { useApplication } from './application-context';

export default function JSWHeader() {
  const { openModal } = useApplication();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About JSW', href: '#about' },
    { label: 'Pathways', href: '#pathways' },
    { label: 'How to Apply', href: '#apply' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0D0D0D]/95 backdrop-blur-md shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <nav className='container mx-auto px-6 md:px-10 lg:px-16 py-4 flex items-center justify-between'>
        {/* Brand */}
        <Link href='/jsw' className='flex flex-col leading-none group'>
          <span
            className={`text-[10px] tracking-[0.25em] text-amber-400 uppercase font-semibold ${openSans.className}`}
          >
            Joseph&apos;s School of
          </span>
          <span
            className={`text-xl font-bold text-white group-hover:text-amber-400 transition-colors ${playfairDisplay.className}`}
          >
            Wisdom
          </span>
        </Link>

        {/* Desktop nav */}
        <ul
          className={`hidden md:flex items-center gap-8 text-sm font-medium ${openSans.className}`}
        >
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className='text-white/80 hover:text-amber-400 transition-colors'
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          onClick={openModal}
          className={`hidden md:inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-black text-sm font-bold px-5 py-2.5 rounded-full transition-all hover:scale-105 ${openSans.className}`}
        >
          Apply Now
        </button>

        {/* Mobile hamburger */}
        <button
          className='md:hidden text-white p-2'
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label='Toggle menu'
        >
          <svg
            className='w-6 h-6'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
          >
            {menuOpen ? (
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M6 18L18 6M6 6l12 12'
              />
            ) : (
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M4 6h16M4 12h16M4 18h16'
              />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className={`md:hidden bg-[#0D0D0D]/98 backdrop-blur-md border-t border-white/10 ${openSans.className}`}
        >
          <ul className='container mx-auto px-6 py-6 flex flex-col gap-4'>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className='block text-white/80 hover:text-amber-400 text-base font-medium transition-colors py-1'
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <button
                onClick={() => { setMenuOpen(false); openModal(); }}
                className='inline-flex items-center bg-amber-500 hover:bg-amber-400 text-black font-bold px-6 py-2.5 rounded-full text-sm transition-all mt-2'
              >
                Apply Now
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
