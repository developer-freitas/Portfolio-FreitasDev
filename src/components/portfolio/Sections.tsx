'use client';

import { ArrowUpRight, Check, Copy, Download, Linkedin, Mail } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { SITE_LINKS } from '../../data/content';
import { Reveal, SpotlightCard } from './MotionPrimitives';
import { ProjectDiagram } from './ProjectDiagrams';

function SectionHeader({ heading }: { heading: string }) {
  return (
    <Reveal>
      <header className="mb-12 sm:mb-14">
        <h2 className="max-w-2xl font-display text-[clamp(2rem,4.5vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white">
          {heading}
        </h2>
      </header>
    </Reveal>
  );
}

export function Sections() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_LINKS.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = SITE_LINKS.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <>
      {/* 01 · Sobre */}
      <section
        id="sobre"
        className="scroll-mt-20 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeader heading={t.about.heading} />

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
            <Reveal delay={80} className="space-y-5 text-base sm:text-[17px] leading-[1.7] text-[#b4b4c7] lg:col-span-6">
              {t.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Reveal>

            <Reveal delay={160} className="lg:col-span-6">
              <div className="rounded-xl border border-white/[0.08] bg-[#0d0d15]/95 p-6 sm:p-8">
                <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#e879f9]">
                  {t.about.statsTitle}
                </p>

                <dl className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-7">
                  {t.about.stats.map((stat, idx) => (
                    <Reveal key={stat.label} delay={220 + idx * 70}>
                      <div className="border-t border-white/[0.08] pt-4">
                        <dt className="sr-only">{stat.label}</dt>
                        <dd>
                          <span className="block font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white tabular-nums">
                            {stat.value}
                          </span>
                          <span className="mt-1.5 block text-sm leading-snug text-[#9c9cb4]">
                            {stat.label}
                          </span>
                        </dd>
                      </div>
                    </Reveal>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02 · Projetos */}
      <section
        id="projetos"
        className="scroll-mt-20 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeader heading={t.projects.heading} />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {t.projects.items.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 85} className="flex">
                <SpotlightCard className="group flex w-full flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#0d0d15]/95 transition-colors duration-200 hover:bg-[#10101b]">
                  <ProjectDiagram id={project.id} label={project.diagramLabel} />

                  <div className="relative z-10 flex flex-1 flex-col p-6 sm:p-7">
                    <p className="font-mono text-xs tracking-[0.04em] text-[#e879f9]">
                      {project.stack}
                    </p>

                    <h3 className="mt-2.5 font-display text-2xl font-bold tracking-[-0.02em] text-white">
                      {project.name}
                    </h3>

                    <p className="mt-3 flex-1 text-[15px] leading-relaxed text-[#b4b4c7]">
                      {project.description}
                    </p>

                    <div className="mt-6 pt-5 border-t border-white/[0.07]">
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${t.projects.viewLabel}: ${project.name} ${t.projects.externalAriaSuffix}`}
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-medium tracking-[0.1em] text-white transition-colors duration-150 group-hover:text-[#e879f9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e879f9] rounded-sm"
                      >
                        <span>{t.projects.viewLabel}</span>
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 03 · Skills */}
      <section
        id="skills"
        className="scroll-mt-20 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeader heading={t.skills.heading} />

          <ol className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {t.skills.groups.map((group, idx) => (
              <li key={group.number}>
                <Reveal delay={idx * 65}>
                  <div className="grid grid-cols-1 gap-2 py-6 transition-colors duration-150 hover:bg-white/[0.015] sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:px-2">
                    <span className="font-mono text-xs font-medium tabular-nums tracking-[0.16em] text-[#e879f9] sm:col-span-1">
                      {group.number}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-white sm:col-span-4">
                      {group.title}
                    </h3>
                    <p className="font-mono text-xs sm:text-sm leading-relaxed text-[#b4b4c7] sm:col-span-7">
                      {group.items}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 04 · Formação e provas */}
      <section
        id="formacao"
        className="scroll-mt-20 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeader heading={t.education.heading} />

          <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {t.education.items.map((item, idx) => (
              <li key={item.text}>
                <Reveal delay={idx * 65}>
                  <div className="flex flex-col gap-1.5 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8 sm:px-2">
                    <span className="text-base sm:text-[17px] leading-relaxed text-[#e6e6f0]">
                      {item.text}
                    </span>
                    {item.year && (
                      <span className="font-mono text-xs tabular-nums tracking-[0.14em] text-[#9c9cb4] shrink-0">
                        {item.year}
                      </span>
                    )}
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 05 · Contato */}
      <section
        id="contato"
        className="scroll-mt-20 relative overflow-x-clip py-24 sm:py-32"
      >
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-[clamp(2.75rem,7.8vw,6rem)] font-extrabold leading-[0.96] tracking-[-0.04em] text-white">
              {t.contact.heading}
            </h2>

            <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#b4b4c7]">
              {t.contact.body}
            </p>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href={SITE_LINKS.mailto}
                className="group inline-flex items-center gap-2.5 font-mono text-base sm:text-xl font-medium text-[#e879f9] underline decoration-[#e879f9]/35 underline-offset-4 transition-colors duration-150 hover:text-white hover:decoration-[#e879f9] break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e879f9] rounded-sm"
              >
                <Mail className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{SITE_LINKS.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={t.contact.copyAriaLabel}
                className="inline-flex w-fit items-center gap-1.5 rounded-md border border-white/[0.14] bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-[#d6d6e4] transition-colors duration-150 hover:border-[#e879f9]/55 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e879f9]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#e879f9]" aria-hidden="true" />
                    <span>{t.contact.copiedLabel}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.contact.copyLabel}</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href={SITE_LINKS.resume}
                download
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#c026d3] px-6 py-3 font-mono text-xs font-semibold tracking-[0.14em] text-white transition-all duration-150 hover:bg-[#d946ef] hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e879f9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07070c]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {t.contact.resumeCta}
              </a>

              <a
                href={SITE_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/[0.18] bg-white/[0.02] px-6 py-3 font-mono text-xs font-semibold tracking-[0.14em] text-white transition-all duration-150 hover:border-[#e879f9]/60 hover:bg-white/[0.05] hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e879f9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07070c]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                {t.contact.linkedinCta}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="py-8">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="font-mono text-xs tracking-[0.06em] text-[#8d8da6]">
            {t.footer.copyright}
          </p>
        </div>
      </footer>
    </>
  );
}
