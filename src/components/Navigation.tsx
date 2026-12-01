'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useTimelineVisibility } from './ClientShell';
import { Menu, X } from 'lucide-react';
import { useAudioStore } from '@/store/audioStore';
import MusicToggle from '@/components/MusicToggle';

const navItems = [
  { label: 'Home', href: '/home' },
  { label: 'Our Story', href: '/story' },
  { label: 'Timeline', href: '/timeline' },
  { label: 'Moments', href: '/gallery' },
  { label: 'Registry', href: '/registry' },
  { label: 'Music', href: '/music' },
  { label: 'Traditions', href: '/nepali-wedding' },
  { label: 'FAQs', href: '/faqs' },
];

export default function Navigation() {
  const { visibility } = useTimelineVisibility();
  const links = navItems.filter(link => link.href !== '/timeline' || visibility === 'visible' || visibility === 'unconfigured');
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isMuted, hasStarted, toggle, hydrate } = useAudioStore();

  useEffect(() => { hydrate(); }, [hydrate]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || isOpen ? 'bg-white/95 backdrop-blur shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/home">
            <div
              className="text-xl md:text-2xl font-bold text-[#8B7355] cursor-pointer transition-transform hover:scale-105"
              style={{ fontFamily: "'Great Vibes','Playfair Display', serif" }}
            >
              B &nbsp;&nbsp;&&nbsp;&nbsp;T
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {links.map((item) => (
              <Link key={item.href} href={item.href}>
                <span className="text-[#3D3D3D] cursor-pointer font-medium text-sm uppercase tracking-wide transition-colors hover:text-[#D4AF85]">
                  {item.label}
                </span>
              </Link>
            ))}
            {/* Music toggle — only visible after music has started */}
            {hasStarted && (
              <MusicToggle isMuted={isMuted} onToggle={toggle} testId="music-toggle-desktop" />
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-3">
            {hasStarted && (
              <MusicToggle isMuted={isMuted} onToggle={toggle} testId="music-toggle-mobile" />
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              style={{ touchAction: 'manipulation' }}
            >
              {isOpen ? (
                <X className="w-6 h-6 text-[#8B7355]" />
              ) : (
                <Menu className="w-6 h-6 text-[#8B7355]" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          id="mobile-navigation"
          inert={!isOpen}
          className="lg:hidden overflow-y-auto overscroll-contain transition-all duration-300"
          style={{ maxHeight: isOpen ? 'calc(100dvh - 5rem)' : '0px', opacity: isOpen ? 1 : 0 }}
        >
          <div className="px-4 py-4 space-y-3">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block text-[#3D3D3D] py-3 px-4 rounded-lg font-medium text-xl uppercase tracking-wide text-center transition-colors hover:text-[#8B7355]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
