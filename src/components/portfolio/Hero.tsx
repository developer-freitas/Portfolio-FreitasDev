'use client';

import { ArrowDownRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { SITE_LINKS } from '../../data/content';
import { MagneticButton } from './MotionPrimitives';

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="topo"
      className="relative overflow-x-clip pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <p className="font-mono text-[11px] sm:text-xs font-medium tracking-[0.2em] text-[#e879f9]">
          {t.hero.eyebrow}
        </p>

        <h1 className="mt-6 font-display text-[clamp(3.15rem,9.5vw,7.4rem)] font-extrabold leading-[0.94] tracking-[-0.045em] text-white">
          {t.hero.name}
        </h1>

        <p className="mt-5 font-display text-[clamp(1.5rem,3.4vw,2.5rem)] font-semibold leading-tight tracking-[-0.025em] text-[#e879f9]">
          {t.hero.role}
        </p>

        <p className="mt-7 max-w-2xl text-base sm:text-lg leading-relaxed text-[#b4b4c7]">
          {t.hero.statement}
        </p>

        <ul
          aria-label="Stack"
          className="mt-8 flex flex-wrap gap-2"
        >
          {t.hero.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-white/[0.1] bg-white/[0.025] px-3 py-1.5 font-mono text-xs text-[#d6d6e4] whitespace-nowrap"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <MagneticButton className="w-full sm:w-auto">
            <a
              href="#projetos"
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#c026d3] px-6 py-3 font-mono text-xs font-semibold tracking-[0.14em] text-white transition-colors duration-150 hover:bg-[#d946ef] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e879f9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07070c]"
            >
              {t.hero.primaryCta}
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </MagneticButton>

          <MagneticButton className="w-full sm:w-auto">
            <a
              href={SITE_LINKS.resume}
              download
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-white/[0.18] bg-white/[0.02] px-6 py-3 font-mono text-xs font-semibold tracking-[0.14em] text-white transition-colors duration-150 hover:border-[#e879f9]/60 hover:bg-white/[0.05] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e879f9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07070c]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {t.hero.secondaryCta}
            </a>
          </MagneticButton>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/[0.07] pt-7">
          <a
            href={SITE_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#b4b4c7] transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e879f9] rounded-sm"
          >
            <Github className="h-4 w-4 text-[#e879f9]" aria-hidden="true" />
            GitHub
          </a>

          <a
            href={SITE_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#b4b4c7] transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e879f9] rounded-sm"
          >
            <Linkedin className="h-4 w-4 text-[#e879f9]" aria-hidden="true" />
            LinkedIn
          </a>

          <a
            href={SITE_LINKS.mailto}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#b4b4c7] transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e879f9] rounded-sm"
          >
            <Mail className="h-4 w-4 text-[#e879f9]" aria-hidden="true" />
            {t.hero.emailLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
