'use client';

import { Hero } from '../components/portfolio/Hero';
import {
  AmbientBackdrop,
  useActiveSection,
} from '../components/portfolio/MotionPrimitives';
import { Navbar } from '../components/portfolio/Navbar';
import { Sections } from '../components/portfolio/Sections';
import { SerpentSideLabel } from '../components/portfolio/SerpentSideLabel';
import { LanguageProvider, useLanguage } from '../context/LanguageContext';
import './portfolio.css';

function PortfolioShell() {
  const { t } = useLanguage();
  const activeId = useActiveSection();

  return (
    <div className="relative min-h-screen bg-[#07070c] text-[#f4f4f8]">
      <AmbientBackdrop />

      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-[#c026d3] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-white"
      >
        {t.skipToContent}
      </a>

      <Navbar activeId={activeId} />
      <SerpentSideLabel activeId={activeId} />

      <main id="conteudo-principal" className="relative z-10">
        <Hero />
        <Sections />
      </main>
    </div>
  );
}

export default function Page() {
  return (
    <LanguageProvider>
      <PortfolioShell />
    </LanguageProvider>
  );
}
