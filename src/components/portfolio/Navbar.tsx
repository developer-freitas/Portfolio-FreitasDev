'use client';

import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import type { Locale } from '../../data/content';

function LanguageToggle({
  locale,
  onSelect,
  ariaLabel,
}: {
  locale: Locale;
  onSelect: (next: Locale) => void;
  ariaLabel: string;
}) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="inline-flex items-center rounded-md border border-white/[0.12] bg-white/[0.03] p-0.5 font-mono text-xs shrink-0"
    >
      <button
        type="button"
        onClick={() => onSelect('pt')}
        aria-pressed={locale === 'pt'}
        className={`rounded px-2.5 py-1 tracking-wider transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e879f9] ${
          locale === 'pt'
            ? 'bg-[#c026d3] text-white font-semibold'
            : 'text-[#a1a1b5] hover:text-white'
        }`}
      >
        PT
      </button>
      <span aria-hidden="true" className="text-white/20 select-none px-0.5">
        |
      </span>
      <button
        type="button"
        onClick={() => onSelect('en')}
        aria-pressed={locale === 'en'}
        className={`rounded px-2.5 py-1 tracking-wider transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e879f9] ${
          locale === 'en'
            ? 'bg-[#c026d3] text-white font-semibold'
            : 'text-[#a1a1b5] hover:text-white'
        }`}
      >
        EN
      </button>
    </div>
  );
}

export function Navbar({ activeId }: { activeId: string | null }) {
  const { locale, setLocale, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[border-color] duration-200 ${
        scrolled || mobileOpen
          ? 'border-b border-white/[0.08]'
          : 'border-b border-transparent'
      }`}
      style={{ backgroundColor: 'var(--section-tone, #140920)' }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#topo"
          aria-label={t.nav.homeLabel}
          onClick={() => setMobileOpen(false)}
          className="font-mono text-sm font-semibold tracking-tight text-white transition-colors duration-150 hover:text-[#e879f9] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e879f9] rounded-sm"
        >
          &lt;JF /&gt;<span className="text-[#e879f9]">.</span>
        </a>

        <nav
          aria-label={locale === 'pt' ? 'Principal' : 'Primary'}
          className="hidden md:flex items-center gap-7"
        >
          {t.nav.items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e879f9] rounded-sm ${
                  isActive ? 'text-white' : 'text-[#a1a1b5] hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 -bottom-0.5 h-px bg-[#e879f9] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <LanguageToggle
            locale={locale}
            onSelect={setLocale}
            ariaLabel={t.nav.languageGroupLabel}
          />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? t.nav.closeMenuLabel : t.nav.openMenuLabel}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/[0.12] text-[#f4f4f8] transition-colors duration-150 hover:border-[#e879f9]/50 hover:text-white md:hidden shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e879f9]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-white/[0.08] px-5 py-4 md:hidden"
          style={{ backgroundColor: 'var(--section-tone, #140920)' }}
        >
          <ul className="flex flex-col gap-1">
            {t.nav.items.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[44px] items-center justify-between rounded-md px-3 text-base font-medium transition-colors duration-150 ${
                      isActive
                        ? 'bg-[#c026d3]/15 text-white'
                        : 'text-[#a1a1b5] hover:bg-white/[0.04] hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="font-mono text-xs text-[#e879f9]"
                      >
                        •
                      </span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
