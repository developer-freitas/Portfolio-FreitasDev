'use client';

import {
  useEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';

function getInitialReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getInitialFinePointer(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(getInitialReducedMotion);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

export function useFinePointer(): boolean {
  const [fine, setFine] = useState(getInitialFinePointer);

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine)');
    const onChange = (event: MediaQueryListEvent) => setFine(event.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return fine;
}

type RgbTuple = readonly [number, number, number];

const SECTION_TONES: ReadonlyArray<{ id: string; rgb: RgbTuple }> = [
  { id: 'topo', rgb: [20, 9, 32] }, // Hero — more purple (#140920)
  { id: 'sobre', rgb: [7, 7, 12] }, // Neutral (#07070c)
  { id: 'projetos', rgb: [15, 9, 26] }, // Violet touch (#0f091a)
  { id: 'skills', rgb: [7, 7, 12] }, // Neutral (#07070c)
  { id: 'formacao', rgb: [13, 8, 22] }, // Lightly purple (#0d0816)
  { id: 'contato', rgb: [20, 9, 32] }, // More purple again (#140920)
];

function lerpTone(a: RgbTuple, b: RgbTuple, t: number): string {
  const smooth = t * t * (3 - 2 * t);
  const r = Math.round(a[0] + (b[0] - a[0]) * smooth);
  const g = Math.round(a[1] + (b[1] - a[1]) * smooth);
  const bl = Math.round(a[2] + (b[2] - a[2]) * smooth);
  return `rgb(${r}, ${g}, ${bl})`;
}

/**
 * 1. Continuous scroll-linked section background tone + aurora (strictly below the 64px navbar)
 * + 6. Static 4% film grain behind content.
 * Updates directly via DOM refs inside requestAnimationFrame (zero React re-renders on scroll).
 */
export function AmbientBackdrop() {
  const toneRef = useRef<HTMLDivElement>(null);
  const primaryRef = useRef<HTMLDivElement>(null);
  const secondaryRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const toneEl = toneRef.current;
    const primary = primaryRef.current;
    const secondary = secondaryRef.current;
    if (!toneEl || !primary || !secondary) {
      return;
    }

    if (reducedMotion) {
      const staticColor = 'rgb(7, 7, 12)';
      toneEl.style.backgroundColor = staticColor;
      document.documentElement.style.setProperty('--section-tone', staticColor);
      primary.style.transform = 'translate3d(6vw, -8vh, 0) scale(1)';
      primary.style.opacity = '0.52';
      secondary.style.transform = 'translate3d(-12vw, 6vh, 0)';
      secondary.style.opacity = '0.28';
      return;
    }

    let stops: Array<{ y: number; rgb: RgbTuple }> = [];

    const measureStops = () => {
      stops = SECTION_TONES.map(({ id, rgb }) => {
        const el = document.getElementById(id);
        if (!el) {
          return null;
        }
        const rect = el.getBoundingClientRect();
        const top = rect.top + window.scrollY;
        // Anchor hero at top, contact near bottom, inner sections at upper-middle for seamless fade
        const anchor =
          id === 'topo'
            ? 0
            : id === 'contato'
              ? top + rect.height * 0.55
              : top + rect.height * 0.42;
        return { y: anchor, rgb };
      }).filter((item): item is { y: number; rgb: RgbTuple } => item !== null);
    };

    const resolveTone = (scrollFocusY: number): string => {
      if (stops.length === 0) {
        return 'rgb(20, 9, 32)';
      }
      if (scrollFocusY <= stops[0].y) {
        return `rgb(${stops[0].rgb[0]}, ${stops[0].rgb[1]}, ${stops[0].rgb[2]})`;
      }
      const last = stops[stops.length - 1];
      if (scrollFocusY >= last.y) {
        return `rgb(${last.rgb[0]}, ${last.rgb[1]}, ${last.rgb[2]})`;
      }
      for (let i = 0; i < stops.length - 1; i++) {
        const curr = stops[i];
        const next = stops[i + 1];
        if (scrollFocusY >= curr.y && scrollFocusY <= next.y) {
          const span = Math.max(1, next.y - curr.y);
          return lerpTone(curr.rgb, next.rgb, (scrollFocusY - curr.y) / span);
        }
      }
      return 'rgb(7, 7, 12)';
    };

    const applyFrame = (progress: number) => {
      const focusY = window.scrollY + window.innerHeight * 0.38;
      const tone = resolveTone(focusY);
      toneEl.style.backgroundColor = tone;
      document.documentElement.style.setProperty('--section-tone', tone);

      // Aurora wave: strong at hero (0), discreet in middle (~0.5), returning at contact (1)
      const heroWeight = Math.max(0, 1 - progress * 2.15);
      const heroCurve = heroWeight * heroWeight;
      const contactWeight = Math.max(0, (progress - 0.56) / 0.44);
      const contactCurve = contactWeight * contactWeight;
      const intensity = 0.22 + heroCurve * 0.78 + contactCurve * 0.68;

      const pX = (progress - 0.5) * -14;
      const pY = -6 + progress * 56;
      const pScale = 0.92 + Math.max(heroCurve, contactCurve) * 0.16;

      primary.style.transform = `translate3d(${pX.toFixed(2)}vw, ${pY.toFixed(2)}vh, 0) scale(${pScale.toFixed(3)})`;
      primary.style.opacity = Math.min(1, intensity).toFixed(3);

      const sX = 10 - progress * 26;
      const sY = 4 + Math.sin(progress * Math.PI) * 18 + progress * 38;
      const sOpacity = 0.12 + heroCurve * 0.48 + contactCurve * 0.44;

      secondary.style.transform = `translate3d(${sX.toFixed(2)}vw, ${sY.toFixed(2)}vh, 0)`;
      secondary.style.opacity = Math.min(0.85, sOpacity).toFixed(3);
    };

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const progress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      applyFrame(progress);
    };

    const onScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    const onResize = () => {
      measureStops();
      onScroll();
    };

    measureStops();
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    // Re-measure after fonts/images settle to ensure exact section anchors
    const settleTimer = window.setTimeout(() => {
      measureStops();
      update();
    }, 350);

    return () => {
      window.clearTimeout(settleTimer);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [reducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Continuous interpolated near-black section tone */}
      <div
        ref={toneRef}
        className="fixed inset-0"
        style={{ backgroundColor: 'rgb(20, 9, 32)' }}
      />

      {/* Aurora strictly below the 64px fixed navbar with soft top feather */}
      <div
        className="fixed inset-x-0 top-16 bottom-0 overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent 0px, black 56px, black 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0px, black 56px, black 100%)',
        }}
      >
        <div
          ref={primaryRef}
          className="aurora-blob absolute left-1/2 top-0 h-[56vmax] w-[72vmax] -translate-x-1/2 rounded-full"
          style={{
            background:
              'radial-gradient(closest-side, rgba(192, 38, 211, 0.24) 0%, rgba(126, 34, 206, 0.12) 42%, transparent 76%)',
            transform: 'translate3d(7vw, -6vh, 0) scale(1.06)',
            opacity: 0.96,
          }}
        />

        <div
          ref={secondaryRef}
          className="aurora-blob absolute left-1/4 top-0 h-[44vmax] w-[52vmax] -translate-x-1/2 rounded-full"
          style={{
            background:
              'radial-gradient(closest-side, rgba(232, 121, 249, 0.13) 0%, rgba(192, 38, 211, 0.05) 48%, transparent 78%)',
            transform: 'translate3d(10vw, 4vh, 0)',
            opacity: 0.6,
          }}
        />
      </div>

      {/* Static subtle film grain (4% opacity) over background only */}
      <div className="film-grain fixed inset-0" />
    </div>
  );
}

interface SideSectionMeta {
  id: string;
  number: string;
  label: string;
}

const TRACKED_SECTION_IDS = ['sobre', 'projetos', 'skills', 'formacao', 'contato'] as const;

/**
 * Single source of truth for active section tracking shared by Navbar and SideSectionLabel
 * so both always flip on the exact same scroll frame.
 */
export function useActiveSection(): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);
  const activeRef = useRef<string | null>(null);

  useEffect(() => {
    let rafId = 0;

    const evaluate = () => {
      rafId = 0;
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      // Trigger as soon as the new section's title enters the lower-middle of the viewport
      // so the navbar and side marker never lag behind the visible heading.
      const focusLine = window.innerHeight * 0.68;

      let nextId: string | null = null;

      if (scrollBottom >= docHeight - 64 && window.scrollY > 120) {
        nextId = TRACKED_SECTION_IDS[TRACKED_SECTION_IDS.length - 1];
      } else {
        for (const id of TRACKED_SECTION_IDS) {
          const el = document.getElementById(id);
          if (!el) {
            continue;
          }
          const rect = el.getBoundingClientRect();
          if (rect.top <= focusLine) {
            nextId = id;
          }
        }
      }

      if (nextId !== activeRef.current) {
        activeRef.current = nextId;
        setActiveId(nextId);
      }
    };

    const onScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(evaluate);
      }
    };

    evaluate();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return activeId;
}

/**
 * 2. One-shot scroll reveal (rises 24px + fades in over 700ms ease-out).
 */
export function Reveal({
  children,
  className = '',
  delay = 0,
  threshold = 0.12,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  threshold?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion || visible) {
      return;
    }
    const element = ref.current;
    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -36px 0px' },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [reducedMotion, threshold, visible]);

  return (
    <div
      ref={ref}
      data-visible={reducedMotion || visible ? 'true' : 'false'}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal-item ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * 3. Project card wrapper with mouse-only radial magenta surface & border spotlight.
 * Zero 3D tilt, untouched on touch devices.
 */
export function SpotlightCard({
  children,
  className = '',
  ...rest
}: HTMLAttributes<HTMLElement> & { children: ReactNode }) {
  const cardRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const borderRef = useRef<HTMLDivElement>(null);
  const canHover = useFinePointer();
  const reducedMotion = usePrefersReducedMotion();

  const activeEffects = canHover && !reducedMotion;

  const setSpotlightOpacity = (value: string) => {
    if (glowRef.current) {
      glowRef.current.style.opacity = value;
    }
    if (borderRef.current) {
      borderRef.current.style.opacity = value;
    }
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (!activeEffects || event.pointerType !== 'mouse') {
      return;
    }
    const card = cardRef.current;
    if (!card) {
      return;
    }
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    card.style.setProperty('--mx', `${x.toFixed(1)}px`);
    card.style.setProperty('--my', `${y.toFixed(1)}px`);
  };

  const handlePointerEnter = (event: ReactPointerEvent<HTMLElement>) => {
    if (!activeEffects || event.pointerType !== 'mouse') {
      return;
    }
    handlePointerMove(event);
    setSpotlightOpacity('1');
  };

  const handlePointerLeave = () => {
    setSpotlightOpacity('0');
  };

  return (
    <article
      ref={cardRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative ${className}`}
      {...rest}
    >
      {children}

      {activeEffects && (
        <>
          <div
            ref={glowRef}
            aria-hidden="true"
            className="spotlight-surface pointer-events-none absolute inset-0 rounded-[inherit]"
            style={{ opacity: 0 }}
          />
          <div
            ref={borderRef}
            aria-hidden="true"
            className="spotlight-border pointer-events-none absolute inset-0 rounded-[inherit]"
            style={{ opacity: 0 }}
          />
        </>
      )}
    </article>
  );
}

/**
 * 5. Magnetic wrapper for primary hero buttons (mouse desktop only, soft spring return).
 */
export function MagneticButton({
  children,
  className = '',
  strength = 0.2,
  maxOffset = 7,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
  maxOffset?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const canHover = useFinePointer();
  const reducedMotion = usePrefersReducedMotion();

  const active = canHover && !reducedMotion;

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!active || event.pointerType !== 'mouse') {
      return;
    }
    const el = ref.current;
    if (!el) {
      return;
    }
    const rect = el.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (event.clientY - (rect.top + rect.height / 2)) * strength;
    const clampedX = Math.max(-maxOffset, Math.min(maxOffset, dx));
    const clampedY = Math.max(-maxOffset, Math.min(maxOffset, dy));
    el.style.transition = 'transform 110ms cubic-bezier(0.22, 1, 0.36, 1)';
    el.style.transform = `translate3d(${clampedX.toFixed(2)}px, ${clampedY.toFixed(2)}px, 0)`;
  };

  const handlePointerLeave = () => {
    const el = ref.current;
    if (!el) {
      return;
    }
    el.style.transition = 'transform 460ms cubic-bezier(0.16, 1.28, 0.3, 1)';
    el.style.transform = 'translate3d(0, 0, 0)';
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`magnetic-wrap ${className}`}
    >
      {children}
    </div>
  );
}
