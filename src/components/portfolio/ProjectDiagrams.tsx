'use client';

import { useEffect, useRef, useState } from 'react';
import type { ProjectId } from '../../data/content';
import { usePrefersReducedMotion } from './MotionPrimitives';

function DeltaBankDiagram() {
  return (
    <svg
      viewBox="0 0 360 120"
      className="h-full w-full"
      fill="none"
      aria-hidden="true"
    >
      {/* Connection lines */}
      <path
        pathLength={1}
        d="M96 46 H148"
        className="diagram-stroke stroke-[#c026d3]/70 group-hover:stroke-[#e879f9]"
        style={{ transitionDelay: '220ms' }}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        pathLength={1}
        d="M212 46 H264"
        className="diagram-stroke stroke-[#c026d3]/70 group-hover:stroke-[#e879f9]"
        style={{ transitionDelay: '460ms' }}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        pathLength={1}
        d="M180 62 V80"
        className="diagram-stroke stroke-white/25 group-hover:stroke-[#e879f9]/70"
        style={{ transitionDelay: '520ms' }}
        strokeWidth="1.5"
      />
      <polygon
        points="148,46 141,42 141,50"
        className="diagram-fade fill-[#e879f9]/80"
        style={{ transitionDelay: '650ms' }}
      />
      <polygon
        points="264,46 257,42 257,50"
        className="diagram-fade fill-[#e879f9]/80"
        style={{ transitionDelay: '780ms' }}
      />

      {/* Account A */}
      <rect
        pathLength={1}
        x="30"
        y="26"
        width="66"
        height="40"
        rx="8"
        className="diagram-stroke fill-[#0a0a12] stroke-white/15 group-hover:stroke-white/30"
        strokeWidth="1.25"
      />
      <line
        pathLength={1}
        x1="44"
        y1="41"
        x2="74"
        y2="41"
        className="diagram-stroke stroke-white/45"
        style={{ transitionDelay: '260ms' }}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        pathLength={1}
        x1="44"
        y1="51"
        x2="62"
        y2="51"
        className="diagram-stroke stroke-white/20"
        style={{ transitionDelay: '340ms' }}
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* ACID Transaction Node */}
      <rect
        pathLength={1}
        x="148"
        y="28"
        width="64"
        height="34"
        rx="6"
        className="diagram-stroke fill-[#c026d3]/12 stroke-[#c026d3]/70 group-hover:fill-[#c026d3]/22 group-hover:stroke-[#e879f9]"
        style={{ transitionDelay: '240ms' }}
        strokeWidth="1.25"
      />
      <text
        x="180"
        y="49"
        textAnchor="middle"
        className="diagram-fade fill-[#f4f4f8] font-mono text-[10px] tracking-[0.14em]"
        style={{ transitionDelay: '620ms' }}
      >
        ACID
      </text>

      {/* Account B */}
      <rect
        pathLength={1}
        x="264"
        y="26"
        width="66"
        height="40"
        rx="8"
        className="diagram-stroke fill-[#0a0a12] stroke-white/15 group-hover:stroke-white/30"
        style={{ transitionDelay: '420ms' }}
        strokeWidth="1.25"
      />
      <line
        pathLength={1}
        x1="278"
        y1="41"
        x2="308"
        y2="41"
        className="diagram-stroke stroke-white/45"
        style={{ transitionDelay: '580ms' }}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        pathLength={1}
        x1="278"
        y1="51"
        x2="314"
        y2="51"
        className="diagram-stroke stroke-[#e879f9]/65"
        style={{ transitionDelay: '660ms' }}
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* PostgreSQL Ledger Base */}
      <rect
        pathLength={1}
        x="112"
        y="80"
        width="136"
        height="24"
        rx="6"
        className="diagram-stroke fill-[#0a0a12] stroke-white/15 group-hover:stroke-[#c026d3]/50"
        style={{ transitionDelay: '540ms' }}
        strokeWidth="1.25"
      />
      <circle
        cx="128"
        cy="92"
        r="2.5"
        className="diagram-fade fill-[#e879f9]/85"
        style={{ transitionDelay: '820ms' }}
      />
      <text
        x="186"
        y="96"
        textAnchor="middle"
        className="diagram-fade fill-[#a1a1b5] font-mono text-[9px] tracking-[0.12em]"
        style={{ transitionDelay: '780ms' }}
      >
        POSTGRESQL
      </text>
    </svg>
  );
}

function TalonDiagram() {
  return (
    <svg
      viewBox="0 0 360 120"
      className="h-full w-full"
      fill="none"
      aria-hidden="true"
    >
      {/* ESP32 Node */}
      <rect
        pathLength={1}
        x="34"
        y="36"
        width="56"
        height="48"
        rx="8"
        className="diagram-stroke fill-[#0a0a12] stroke-white/20 group-hover:stroke-[#c026d3]/70"
        strokeWidth="1.25"
      />
      {/* Pins */}
      <path
        pathLength={1}
        d="M46 30 V36 M62 30 V36 M78 30 V36 M46 84 V90 M62 84 V90 M78 84 V90"
        className="diagram-stroke stroke-white/25"
        style={{ transitionDelay: '180ms' }}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <text
        x="62"
        y="64"
        textAnchor="middle"
        className="diagram-fade fill-[#f4f4f8] font-mono text-[9px] tracking-[0.1em]"
        style={{ transitionDelay: '520ms' }}
      >
        ESP32
      </text>

      {/* Signal Arcs */}
      <path
        pathLength={1}
        d="M104 49 C111 55, 111 65, 104 71"
        className="diagram-stroke stroke-[#c026d3]/65 group-hover:stroke-[#e879f9]"
        style={{ transitionDelay: '260ms' }}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        pathLength={1}
        d="M113 42 C124 52, 124 68, 113 78"
        className="diagram-stroke stroke-[#c026d3]/35 group-hover:stroke-[#e879f9]/70"
        style={{ transitionDelay: '360ms' }}
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Stream Bridge */}
      <line
        pathLength={1}
        x1="128"
        y1="60"
        x2="164"
        y2="60"
        className="diagram-stroke stroke-white/25"
        style={{ transitionDelay: '400ms' }}
        strokeWidth="1.25"
      />

      {/* Live Telemetry Frame */}
      <rect
        pathLength={1}
        x="166"
        y="24"
        width="160"
        height="72"
        rx="8"
        className="diagram-stroke fill-[#0a0a12] stroke-white/15 group-hover:stroke-[#c026d3]/55"
        style={{ transitionDelay: '240ms' }}
        strokeWidth="1.25"
      />
      <line x1="180" y1="78" x2="312" y2="78" className="diagram-fade stroke-white/10" style={{ transitionDelay: '480ms' }} strokeWidth="1" />
      <line x1="180" y1="58" x2="312" y2="58" className="diagram-fade stroke-white/10" style={{ transitionDelay: '520ms' }} strokeWidth="1" />
      <line x1="180" y1="38" x2="312" y2="38" className="diagram-fade stroke-white/10" style={{ transitionDelay: '560ms' }} strokeWidth="1" />

      {/* Waveform */}
      <path
        pathLength={1}
        d="M182 72 L202 68 L216 48 L232 62 L248 41 L266 56 L282 44 L308 39"
        className="diagram-stroke stroke-[#e879f9]"
        style={{ transitionDelay: '340ms' }}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="308"
        cy="39"
        r="3.5"
        className="diagram-fade fill-[#e879f9]"
        style={{ transitionDelay: '920ms' }}
      />
      <circle
        cx="308"
        cy="39"
        r="7"
        className="diagram-fade fill-[#e879f9]/20"
        style={{ transitionDelay: '940ms' }}
      />
    </svg>
  );
}

function ArmaggedonDiagram() {
  return (
    <svg
      viewBox="0 0 360 120"
      className="h-full w-full"
      fill="none"
      aria-hidden="true"
    >
      {/* Connectors */}
      <path
        pathLength={1}
        d="M108 60 H142"
        className="diagram-stroke stroke-[#c026d3]/75 group-hover:stroke-[#e879f9]"
        style={{ transitionDelay: '260ms' }}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        pathLength={1}
        d="M218 60 H252"
        className="diagram-stroke stroke-[#c026d3]/75 group-hover:stroke-[#e879f9]"
        style={{ transitionDelay: '500ms' }}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <polygon
        points="142,60 135,56 135,64"
        className="diagram-fade fill-[#e879f9]/85"
        style={{ transitionDelay: '660ms' }}
      />
      <polygon
        points="252,60 245,56 245,64"
        className="diagram-fade fill-[#e879f9]/85"
        style={{ transitionDelay: '800ms' }}
      />

      {/* Sensors Node */}
      <rect
        pathLength={1}
        x="34"
        y="34"
        width="74"
        height="52"
        rx="8"
        className="diagram-stroke fill-[#0a0a12] stroke-white/15 group-hover:stroke-white/30"
        strokeWidth="1.25"
      />
      <circle pathLength={1} cx="56" cy="52" r="6" className="diagram-stroke fill-white/[0.06] stroke-white/35" style={{ transitionDelay: '220ms' }} strokeWidth="1.1" />
      <circle pathLength={1} cx="56" cy="52" r="2" className="diagram-fade fill-[#e879f9]/85" style={{ transitionDelay: '480ms' }} />
      <circle pathLength={1} cx="86" cy="52" r="6" className="diagram-stroke fill-white/[0.06] stroke-white/35" style={{ transitionDelay: '280ms' }} strokeWidth="1.1" />
      <circle pathLength={1} cx="86" cy="52" r="2" className="diagram-fade fill-[#e879f9]/85" style={{ transitionDelay: '540ms' }} />
      <line pathLength={1} x1="46" y1="72" x2="96" y2="72" className="diagram-stroke stroke-white/25" style={{ transitionDelay: '340ms' }} strokeWidth="1.75" strokeLinecap="round" />

      {/* Arduino Mega Node */}
      <rect
        pathLength={1}
        x="142"
        y="36"
        width="76"
        height="48"
        rx="8"
        className="diagram-stroke fill-[#c026d3]/12 stroke-[#c026d3]/70 group-hover:fill-[#c026d3]/22 group-hover:stroke-[#e879f9]"
        style={{ transitionDelay: '220ms' }}
        strokeWidth="1.25"
      />
      <text
        x="180"
        y="63"
        textAnchor="middle"
        className="diagram-fade fill-[#f4f4f8] font-mono text-[10px] tracking-[0.14em]"
        style={{ transitionDelay: '640ms' }}
      >
        MEGA
      </text>

      {/* Motors Node */}
      <rect
        pathLength={1}
        x="252"
        y="34"
        width="74"
        height="52"
        rx="8"
        className="diagram-stroke fill-[#0a0a12] stroke-white/15 group-hover:stroke-white/30"
        style={{ transitionDelay: '380ms' }}
        strokeWidth="1.25"
      />
      <circle pathLength={1} cx="289" cy="60" r="15" className="diagram-stroke fill-white/[0.04] stroke-white/35 group-hover:stroke-[#c026d3]/65" style={{ transitionDelay: '460ms' }} strokeWidth="1.25" />
      <circle pathLength={1} cx="289" cy="60" r="4" className="diagram-stroke fill-[#12121f] stroke-white/35" style={{ transitionDelay: '580ms' }} strokeWidth="1.1" />
      <line pathLength={1} x1="289" y1="45" x2="289" y2="56" className="diagram-stroke stroke-white/30" style={{ transitionDelay: '620ms' }} strokeWidth="1.25" strokeLinecap="round" />
      <line pathLength={1} x1="276" y1="68" x2="285" y2="62" className="diagram-stroke stroke-white/30" style={{ transitionDelay: '680ms' }} strokeWidth="1.25" strokeLinecap="round" />
      <line pathLength={1} x1="302" y1="68" x2="293" y2="62" className="diagram-stroke stroke-white/30" style={{ transitionDelay: '740ms' }} strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  );
}

function ModoFocoDiagram() {
  return (
    <svg
      viewBox="0 0 360 120"
      className="h-full w-full"
      fill="none"
      aria-hidden="true"
    >
      {/* Closed Allowlist Shield Box */}
      <rect
        pathLength={1}
        x="34"
        y="26"
        width="102"
        height="68"
        rx="8"
        className="diagram-stroke fill-[#0a0a12] stroke-white/15 group-hover:stroke-[#c026d3]/60"
        strokeWidth="1.25"
      />
      <rect pathLength={1} x="48" y="42" width="12" height="12" rx="3" className="diagram-stroke fill-[#c026d3]/20 stroke-[#e879f9]/80" style={{ transitionDelay: '220ms' }} strokeWidth="1.1" />
      <path pathLength={1} d="M51 48 L53.2 50.2 L57 46" className="diagram-stroke stroke-[#e879f9]" style={{ transitionDelay: '460ms' }} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <line pathLength={1} x1="68" y1="48" x2="118" y2="48" className="diagram-stroke stroke-white/40" style={{ transitionDelay: '280ms' }} strokeWidth="2" strokeLinecap="round" />

      <rect pathLength={1} x="48" y="64" width="12" height="12" rx="3" className="diagram-stroke fill-[#c026d3]/20 stroke-[#e879f9]/80" style={{ transitionDelay: '320ms' }} strokeWidth="1.1" />
      <path pathLength={1} d="M51 70 L53.2 72.2 L57 68" className="diagram-stroke stroke-[#e879f9]" style={{ transitionDelay: '560ms' }} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <line pathLength={1} x1="68" y1="70" x2="108" y2="70" className="diagram-stroke stroke-white/25" style={{ transitionDelay: '380ms' }} strokeWidth="2" strokeLinecap="round" />

      {/* Flow Line */}
      <line
        pathLength={1}
        x1="136"
        y1="60"
        x2="176"
        y2="60"
        className="diagram-stroke stroke-[#c026d3]/70 group-hover:stroke-[#e879f9]"
        style={{ transitionDelay: '440ms' }}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <polygon
        points="176,60 169,56 169,64"
        className="diagram-fade fill-[#e879f9]/85"
        style={{ transitionDelay: '780ms' }}
      />

      {/* RAM + Automated Checks Panel */}
      <rect
        pathLength={1}
        x="178"
        y="26"
        width="148"
        height="68"
        rx="8"
        className="diagram-stroke fill-[#0a0a12] stroke-white/15 group-hover:stroke-white/30"
        style={{ transitionDelay: '260ms' }}
        strokeWidth="1.25"
      />
      <text
        x="194"
        y="46"
        className="diagram-fade fill-[#a1a1b5] font-mono text-[9px] tracking-[0.14em]"
        style={{ transitionDelay: '640ms' }}
      >
        RAM · CI
      </text>
      {/* Flat Linear Meter (conceptual, no numeric claims) */}
      <rect
        x="194"
        y="56"
        width="116"
        height="6"
        rx="3"
        className="diagram-fade fill-white/10"
        style={{ transitionDelay: '520ms' }}
      />
      <rect
        x="194"
        y="56"
        width="54"
        height="6"
        rx="3"
        className="diagram-fade fill-[#c026d3] transition-colors duration-200 group-hover:fill-[#e879f9]"
        style={{ transitionDelay: '700ms' }}
      />
      {/* Pipeline Release Nodes */}
      <line
        pathLength={1}
        x1="198"
        y1="78"
        x2="306"
        y2="78"
        className="diagram-stroke stroke-white/15"
        style={{ transitionDelay: '520ms' }}
        strokeWidth="1.5"
      />
      <circle cx="198" cy="78" r="3.5" className="diagram-fade fill-[#e879f9]" style={{ transitionDelay: '700ms' }} />
      <circle cx="234" cy="78" r="3.5" className="diagram-fade fill-[#e879f9]" style={{ transitionDelay: '790ms' }} />
      <circle cx="270" cy="78" r="3.5" className="diagram-fade fill-[#c026d3]" style={{ transitionDelay: '880ms' }} />
      <circle cx="306" cy="78" r="3.5" className="diagram-fade fill-[#0a0a12] stroke-[#e879f9]" style={{ transitionDelay: '960ms' }} strokeWidth="1.5" />
    </svg>
  );
}

export function ProjectDiagram({
  id,
  label,
}: {
  id: ProjectId;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [drawn, setDrawn] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion || drawn) {
      return;
    }
    const element = ref.current;
    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.28 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [drawn, reducedMotion]);

  return (
    <div
      ref={ref}
      role="img"
      aria-label={label}
      data-drawn={reducedMotion || drawn ? 'true' : 'false'}
      className="diagram-canvas diagram-grid flex h-32 w-full items-center justify-center border-b border-white/[0.07] bg-[#090910] px-4 py-3 transition-colors duration-200 group-hover:bg-[#0b0a14]"
    >
      {id === 'delta-bank' && <DeltaBankDiagram />}
      {id === 'talon' && <TalonDiagram />}
      {id === 'armaggedon' && <ArmaggedonDiagram />}
      {id === 'modo-foco' && <ModoFocoDiagram />}
    </div>
  );
}
