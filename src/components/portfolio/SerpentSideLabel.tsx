'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';

interface SideSectionMeta {
  id: string;
  number: string;
  label: string;
}

interface GlyphDef {
  strokes: string[];
}

// Crisp geometric monospace single-stroke glyphs inside [0..8.6] × [0..12]
const GLYPHS: Record<string, GlyphDef> = {
  '0': {
    strokes: [
      'M4.3 0 C7.1 0 8.5 2.3 8.5 6 C8.5 9.7 7.1 12 4.3 12 C1.5 12 0.1 9.7 0.1 6 C0.1 2.3 1.5 0 4.3 0',
    ],
  },
  '1': {
    strokes: ['M1.9 2.3 L4.5 0 L4.5 12', 'M1.8 12 L7.2 12'],
  },
  '2': {
    strokes: [
      'M0.7 2.9 C0.7 0.9 2.2 0 4.4 0 C6.7 0 8.1 1.2 8.1 3.1 C8.1 5.4 5.8 7.3 0.6 12 L8.2 12',
    ],
  },
  '3': {
    strokes: [
      'M0.9 2.1 C1.7 0.6 3.0 0 4.5 0 C6.7 0 8.0 1.2 8.0 3.0 C8.0 4.7 6.7 5.8 4.2 5.8 L3.2 5.8',
      'M4.2 5.8 C6.9 5.8 8.2 7.1 8.2 9.0 C8.2 10.9 6.6 12 4.3 12 C2.6 12 1.2 11.2 0.5 9.6',
    ],
  },
  '4': {
    strokes: ['M6.5 12 L6.5 0 L0.4 8.2 L8.3 8.2'],
  },
  '5': {
    strokes: [
      'M7.7 0 L1.3 0 L1.0 5.4 C2.0 4.6 3.2 4.2 4.5 4.2 C6.8 4.2 8.2 5.6 8.2 8.1 C8.2 10.6 6.6 12 4.2 12 C2.4 12 1.0 11.2 0.5 9.8',
    ],
  },
  '—': {
    strokes: ['M0.1 6.1 L8.5 6.1'],
  },
  '&': {
    strokes: [
      'M8.1 11.7 L2.0 5.1 C0.9 3.9 0.8 2.1 2.0 0.9 C3.2 -0.2 5.2 -0.1 6.2 1.1 C7.1 2.2 6.8 3.8 5.4 4.9 L1.6 7.8 C0.3 8.9 0.3 10.9 1.6 11.7 C3.1 12.5 5.4 11.8 6.8 9.6 L8.0 7.2',
    ],
  },
  A: {
    strokes: ['M0.4 12 L4.3 0 L8.2 12', 'M1.9 7.8 L6.7 7.8'],
  },
  Ã: {
    strokes: [
      'M0.4 12 L4.3 1.0 L8.2 12',
      'M2.0 8.2 L6.6 8.2',
      'M2.2 -1.1 Q3.2 -2.2 4.3 -1.2 T6.4 -1.3',
    ],
  },
  B: {
    strokes: [
      'M1.0 12 L1.0 0 L4.9 0 C7.0 0 8.0 1.1 8.0 2.8 C8.0 4.5 6.9 5.6 4.9 5.6 L1.0 5.6',
      'M4.9 5.6 C7.2 5.6 8.3 6.8 8.3 8.8 C8.3 10.8 7.0 12 4.9 12 L1.0 12',
    ],
  },
  C: {
    strokes: [
      'M7.9 2.4 C7.0 0.8 5.8 0 4.3 0 C1.8 0 0.4 2.3 0.4 6 C0.4 9.7 1.8 12 4.3 12 C5.9 12 7.1 11.1 8.0 9.5',
    ],
  },
  Ç: {
    strokes: [
      'M7.9 2.4 C7.0 0.8 5.8 0 4.3 0 C1.8 0 0.4 2.3 0.4 6 C0.4 9.7 1.8 12 4.3 12 C5.9 12 7.1 11.1 8.0 9.5',
      'M4.3 12 L4.3 13.5 C4.3 14.5 3.6 14.9 2.7 14.6',
    ],
  },
  D: {
    strokes: [
      'M1.0 12 L1.0 0 L4.1 0 C6.9 0 8.2 2.1 8.2 6 C8.2 9.9 6.9 12 4.1 12 L1.0 12',
    ],
  },
  E: {
    strokes: ['M7.9 0 L1.0 0 L1.0 12 L7.9 12', 'M1.0 5.9 L6.5 5.9'],
  },
  F: {
    strokes: ['M7.9 0 L1.0 0 L1.0 12', 'M1.0 6.0 L6.4 6.0'],
  },
  I: {
    strokes: ['M1.8 0 L6.8 0', 'M4.3 0 L4.3 12', 'M1.8 12 L6.8 12'],
  },
  J: {
    strokes: ['M6.8 0 L6.8 8.6 C6.8 10.9 5.5 12 3.6 12 C1.8 12 0.7 11.0 0.4 9.4'],
  },
  K: {
    strokes: ['M1.0 0 L1.0 12', 'M7.9 0 L1.2 6.5', 'M3.2 4.8 L8.1 12'],
  },
  L: {
    strokes: ['M1.2 0 L1.2 12 L7.9 12'],
  },
  M: {
    strokes: ['M0.4 12 L0.4 0 L4.3 7.6 L8.2 0 L8.2 12'],
  },
  N: {
    strokes: ['M0.8 12 L0.8 0 L7.8 12 L7.8 0'],
  },
  O: {
    strokes: [
      'M4.3 0 C7.0 0 8.4 2.3 8.4 6 C8.4 9.7 7.0 12 4.3 12 C1.6 12 0.2 9.7 0.2 6 C0.2 2.3 1.6 0 4.3 0',
    ],
  },
  P: {
    strokes: [
      'M1.0 12 L1.0 0 L4.9 0 C7.1 0 8.2 1.3 8.2 3.3 C8.2 5.3 7.1 6.5 4.9 6.5 L1.0 6.5',
    ],
  },
  R: {
    strokes: [
      'M1.0 12 L1.0 0 L4.9 0 C7.1 0 8.1 1.2 8.1 3.2 C8.1 5.0 7.0 6.2 4.9 6.2 L1.0 6.2',
      'M4.5 6.2 L8.1 12',
    ],
  },
  S: {
    strokes: [
      'M7.7 2.2 C6.9 0.7 5.7 0 4.1 0 C2.0 0 0.7 1.1 0.7 2.8 C0.7 4.7 2.2 5.3 4.4 5.9 C6.7 6.5 8.1 7.3 8.1 9.2 C8.1 11.0 6.6 12 4.3 12 C2.4 12 1.0 11.1 0.4 9.6',
    ],
  },
  T: {
    strokes: ['M0.4 0 L8.2 0', 'M4.3 0 L4.3 12'],
  },
  U: {
    strokes: [
      'M0.8 0 L0.8 8.0 C0.8 10.6 2.2 12 4.3 12 C6.4 12 7.8 10.6 7.8 8.0 L7.8 0',
    ],
  },
  V: {
    strokes: ['M0.4 0 L4.3 12 L8.2 0'],
  },
};

interface PlacedChar {
  idx: number;
  ch: string;
  x: number;
  color: string;
  strokes: string[];
  isSpace: boolean;
}

const CELL_STEP = 12.6;
const PAD_X = 8;
const PAD_Y = 7; // room for Ã tilde above and Ç cedilla below
const DRAW_DURATION_MS = 1650;
const FILL_SETTLE_MS = 320;
const EXIT_FADE_MS = 155;

function buildChars(section: SideSectionMeta): PlacedChar[] {
  const raw: Array<{ ch: string; color: string }> = [];
  for (const ch of section.number) {
    raw.push({ ch, color: '#e879f9' });
  }
  raw.push({ ch: ' ', color: 'transparent' });
  raw.push({ ch: '—', color: 'rgba(255, 255, 255, 0.38)' });
  raw.push({ ch: ' ', color: 'transparent' });
  for (const ch of section.label.toUpperCase()) {
    raw.push({ ch, color: ch === ' ' ? 'transparent' : '#d4d4e3' });
  }

  return raw.map((item, idx) => ({
    idx,
    ch: item.ch,
    x: PAD_X + idx * CELL_STEP,
    color: item.color,
    strokes: GLYPHS[item.ch]?.strokes ?? [],
    isSpace: item.ch === ' ',
  }));
}

function getPrefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(getPrefersReducedMotion);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

/**
 * Sample a local SVG stroke path into world-space points so we can stitch
 * one truly continuous serpent path without seams or jumps.
 */
function samplePathToWorld(
  d: string,
  offsetX: number,
  offsetY: number,
  reverse: boolean,
): Array<{ x: number; y: number }> {
  const ns = 'http://www.w3.org/2000/svg';
  const temp = document.createElementNS(ns, 'path');
  temp.setAttribute('d', d);
  const len = temp.getTotalLength();
  const steps = Math.max(4, Math.ceil(len / 2.2));
  const pts: Array<{ x: number; y: number }> = [];
  for (let i = 0; i <= steps; i++) {
    const p = temp.getPointAtLength((i / steps) * len);
    pts.push({ x: p.x + offsetX, y: p.y + offsetY });
  }
  if (reverse) {
    pts.reverse();
  }
  return pts;
}

function pointsToPathD(pts: Array<{ x: number; y: number }>): string {
  if (pts.length === 0) {
    return '';
  }
  let d = `M${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    d += ` L${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)}`;
  }
  return d;
}

/**
 * Fixed vertical section marker on the left edge (wide screens xl+ only).
 * Reads bottom-to-top, hidden on Hero, strictly one label at a time, synced 1:1 with Navbar.
 * Enters with a continuous luminous magenta serpent stroke gliding smoothly around every letter
 * outline, leaving thin contours that settle into crisp solid typography (~1.7s total).
 */
export function SerpentSideLabel({ activeId }: { activeId: string | null }) {
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const filterId = useId().replace(/:/g, '');

  const sections = useMemo<SideSectionMeta[]>(
    () => [
      { id: 'sobre', number: t.about.number, label: t.about.label },
      { id: 'projetos', number: t.projects.number, label: t.projects.label },
      { id: 'skills', number: t.skills.number, label: t.skills.label },
      { id: 'formacao', number: t.education.number, label: t.education.label },
      { id: 'contato', number: t.contact.number, label: t.contact.label },
    ],
    [t],
  );

  const [displayedId, setDisplayedId] = useState<string | null>(activeId);
  const [fadingOut, setFadingOut] = useState(false);
  const [direction, setDirection] = useState<'btt' | 'ttb'>('btt');
  const [revealKey, setRevealKey] = useState(0);

  const exitTimerRef = useRef<number>(0);
  const rafRef = useRef<number>(0);

  const snakePathRef = useRef<SVGPathElement>(null);
  const contourRefs = useRef<Array<SVGPathElement | null>>([]);
  const fillRefs = useRef<Array<SVGTextElement | null>>([]);

  useEffect(() => {
    window.clearTimeout(exitTimerRef.current);

    if (reducedMotion) {
      setFadingOut(false);
      setDisplayedId(activeId);
      return;
    }

    if (activeId === displayedId) {
      setFadingOut(false);
      return;
    }

    const pickDir = (): 'btt' | 'ttb' => (Math.random() < 0.5 ? 'btt' : 'ttb');

    if (displayedId === null) {
      setDirection(pickDir());
      setRevealKey((prev) => prev + 1);
      setDisplayedId(activeId);
      setFadingOut(false);
      return;
    }

    // Cancel running draw immediately and do a quick whole-label fade out
    if (rafRef.current !== 0) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    setFadingOut(true);
    exitTimerRef.current = window.setTimeout(() => {
      if (activeId !== null) {
        setDirection(pickDir());
        setRevealKey((prev) => prev + 1);
      }
      setDisplayedId(activeId);
      setFadingOut(false);
    }, EXIT_FADE_MS);

    return () => {
      window.clearTimeout(exitTimerRef.current);
    };
  }, [activeId, displayedId, reducedMotion]);

  const displayedSection = displayedId
    ? sections.find((item) => item.id === displayedId) ?? null
    : null;

  const chars = useMemo(
    () => (displayedSection ? buildChars(displayedSection) : []),
    [displayedSection],
  );

  // Flatten ordered drawable strokes for consistent ref indexing
  const strokeList = useMemo(() => {
    const list: Array<{ charIdx: number; strokeIdx: number; x: number; d: string; color: string }> =
      [];
    for (const c of chars) {
      if (c.isSpace) {
        continue;
      }
      c.strokes.forEach((d, sIdx) => {
        list.push({
          charIdx: c.idx,
          strokeIdx: sIdx,
          x: c.x,
          d,
          color: c.color,
        });
      });
    }
    return list;
  }, [chars]);

  useEffect(() => {
    if (reducedMotion || !displayedSection || fadingOut || strokeList.length === 0) {
      return;
    }

    const snakeEl = snakePathRef.current;
    if (!snakeEl) {
      return;
    }

    // Order strokes along the chosen random direction (btt = left→right, ttb = right→left)
    const orderedIndices = strokeList.map((_, i) => i);
    if (direction === 'ttb') {
      orderedIndices.reverse();
    }

    // Build ONE continuous serpent path chaining every stroke with gentle organic S-curves
    const combinedPts: Array<{ x: number; y: number }> = [];
    const strokeSpans: Array<{
      listIdx: number;
      charIdx: number;
      startDist: number;
      endDist: number;
      len: number;
    }> = [];

    const ns = 'http://www.w3.org/2000/svg';
    const measurePath = document.createElementNS(ns, 'path');

    let runningDist = 0;

    orderedIndices.forEach((listIdx, orderIdx) => {
      const item = strokeList[listIdx];
      const reverseStroke = direction === 'ttb';
      const pts = samplePathToWorld(item.d, item.x, PAD_Y, reverseStroke);
      if (pts.length === 0) {
        return;
      }

      if (combinedPts.length > 0) {
        const prev = combinedPts[combinedPts.length - 1];
        const next = pts[0];
        const dx = next.x - prev.x;
        const dy = next.y - prev.y;
        const chord = Math.hypot(dx, dy);
        if (chord > 0.5) {
          // Gentle serpentine arc connecting one stroke/letter directly into the next
          const nx = -dy / chord;
          const ny = dx / chord;
          const sway = (orderIdx % 2 === 0 ? 1 : -1) * Math.min(3.4, chord * 0.28);
          const midX = (prev.x + next.x) * 0.5 + nx * sway;
          const midY = (prev.y + next.y) * 0.5 + ny * sway;
          const bridgeD = `M${prev.x.toFixed(1)} ${prev.y.toFixed(1)} Q${midX.toFixed(1)} ${midY.toFixed(1)} ${next.x.toFixed(1)} ${next.y.toFixed(1)}`;
          measurePath.setAttribute('d', bridgeD);
          const bLen = measurePath.getTotalLength();
          const bSteps = Math.max(3, Math.ceil(bLen / 2.2));
          for (let s = 1; s < bSteps; s++) {
            const bp = measurePath.getPointAtLength((s / bSteps) * bLen);
            combinedPts.push({ x: bp.x, y: bp.y });
          }
          runningDist += bLen;
        }
      }

      const strokeD = pointsToPathD(pts);
      measurePath.setAttribute('d', strokeD);
      const sLen = measurePath.getTotalLength();
      const startDist = runningDist;
      const endDist = runningDist + sLen;

      // Keep the drawn contour aligned in the same traversal order as the serpent
      const contourEl = contourRefs.current[listIdx];
      if (contourEl) {
        contourEl.setAttribute('d', strokeD);
        contourEl.style.strokeDasharray = `${sLen.toFixed(2)}`;
        contourEl.style.strokeDashoffset = `${sLen.toFixed(2)}`;
        contourEl.style.opacity = '1';
      }

      strokeSpans.push({
        listIdx,
        charIdx: item.charIdx,
        startDist,
        endDist,
        len: sLen,
      });

      for (const p of pts) {
        combinedPts.push(p);
      }
      runningDist = endDist;
    });

    // Reset all fills invisible before the serpent reaches them
    for (const c of chars) {
      const fEl = fillRefs.current[c.idx];
      if (fEl) {
        fEl.style.opacity = '0';
      }
    }

    // Track when each complete character finishes drawing so its fill settles seamlessly
    const charEndDist = new Map<number, number>();
    for (const span of strokeSpans) {
      const prevEnd = charEndDist.get(span.charIdx) ?? 0;
      if (span.endDist > prevEnd) {
        charEndDist.set(span.charIdx, span.endDist);
      }
    }

    const fullSnakeD = pointsToPathD(combinedPts);
    snakeEl.setAttribute('d', fullSnakeD);
    const totalLen = Math.max(1, snakeEl.getTotalLength());
    // Short, sleek glowing magenta leading edge (no giant trail, no dot)
    const tipLen = 14;

    snakeEl.style.strokeDasharray = `${tipLen.toFixed(1)} ${(totalLen + tipLen).toFixed(1)}`;
    snakeEl.style.strokeDashoffset = `${tipLen.toFixed(1)}`;
    snakeEl.style.opacity = '1';

    const startTime = performance.now();
    const totalTimelineMs = DRAW_DURATION_MS + FILL_SETTLE_MS + 120;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      // Pure constant linear gliding speed from start to finish
      const progress = Math.min(1, elapsed / DRAW_DURATION_MS);
      const dist = progress * totalLen;

      // 1. Short glowing magenta tip gliding smoothly along the continuous path
      if (elapsed < DRAW_DURATION_MS) {
        const dashOffset = tipLen - dist;
        snakeEl.style.strokeDashoffset = `${dashOffset.toFixed(2)}`;
        snakeEl.style.opacity = progress < 0.03 ? `${(progress / 0.03).toFixed(3)}` : '1';
      } else {
        const tailFade = Math.max(0, 1 - (elapsed - DRAW_DURATION_MS) / 180);
        snakeEl.style.strokeDashoffset = `${(tipLen - totalLen).toFixed(2)}`;
        snakeEl.style.opacity = `${tailFade.toFixed(3)}`;
      }

      // 2. Grow permanent thin glyph contours strictly right behind the tip
      for (const span of strokeSpans) {
        const contourEl = contourRefs.current[span.listIdx];
        if (!contourEl) {
          continue;
        }
        const local = Math.max(
          0,
          Math.min(1, (dist - span.startDist) / Math.max(0.5, span.len)),
        );
        contourEl.style.strokeDashoffset = `${(span.len * (1 - local)).toFixed(2)}`;

        // Soften contour smoothly as its parent letter's fill arrives
        const cEndDist = charEndDist.get(span.charIdx) ?? span.endDist;
        const cEndMs = (cEndDist / totalLen) * DRAW_DURATION_MS;
        if (elapsed > cEndMs) {
          const settleT = Math.min(1, (elapsed - cEndMs) / FILL_SETTLE_MS);
          const eased = 1 - Math.pow(1 - settleT, 3);
          contourEl.style.opacity = `${(1 - eased).toFixed(3)}`;
        } else {
          contourEl.style.opacity = '1';
        }
      }

      // 3. Smoothly settle final crisp typography fill as soon as each letter closes
      charEndDist.forEach((cEndDist, charIdx) => {
        const fillEl = fillRefs.current[charIdx];
        if (!fillEl) {
          return;
        }
        const cEndMs = (cEndDist / totalLen) * DRAW_DURATION_MS;
        if (elapsed > cEndMs) {
          const settleT = Math.min(1, (elapsed - cEndMs) / FILL_SETTLE_MS);
          const eased = 1 - Math.pow(1 - settleT, 3);
          fillEl.style.opacity = `${eased.toFixed(3)}`;
        } else {
          fillEl.style.opacity = '0';
        }
      });

      if (elapsed < totalTimelineMs) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = 0;
        snakeEl.style.opacity = '0';
        charEndDist.forEach((_, charIdx) => {
          const fillEl = fillRefs.current[charIdx];
          if (fillEl) {
            fillEl.style.opacity = '1';
          }
        });
        for (const span of strokeSpans) {
          const contourEl = contourRefs.current[span.listIdx];
          if (contourEl) {
            contourEl.style.opacity = '0';
          }
        }
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== 0) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };
  }, [chars, direction, displayedSection, fadingOut, reducedMotion, revealKey, strokeList]);

  const svgWidth = Math.max(1, chars.length * CELL_STEP + PAD_X * 2 - 4);
  const svgHeight = 28;
  const isVisible = displayedSection !== null && !fadingOut;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-6 top-1/2 z-30 hidden w-7 -translate-y-1/2 xl:flex items-center justify-center"
    >
      <div
        className={`vertical-svg-wrap side-label-fade shrink-0 select-none ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ width: `${svgWidth}px`, height: `${svgHeight}px` }}
      >
        {displayedSection && (
          <svg
            key={`${revealKey}-${displayedSection.id}`}
            width={svgWidth}
            height={svgHeight}
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="block overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <filter
                id={`serpent-glow-${filterId}`}
                x="-30%"
                y="-60%"
                width="160%"
                height="220%"
              >
                <feGaussianBlur stdDeviation="1.4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Layer 1: Permanent fine contour strokes drawn behind the serpent tip */}
            {!reducedMotion &&
              strokeList.map((item, listIdx) => (
                <path
                  key={`c-${listIdx}`}
                  ref={(el) => {
                    contourRefs.current[listIdx] = el;
                  }}
                  d={item.d}
                  transform={`translate(${item.x}, ${PAD_Y})`}
                  fill="none"
                  stroke={item.color}
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ opacity: 0 }}
                />
              ))}

            {/* Layer 2: Crisp final JetBrains Mono typography settling in as each glyph finishes */}
            {chars.map((c) => {
              if (c.isSpace) {
                return null;
              }
              return (
                <text
                  key={`f-${c.idx}`}
                  ref={(el) => {
                    fillRefs.current[c.idx] = el;
                  }}
                  x={c.x + 4.3}
                  y={PAD_Y + 12.1}
                  textAnchor="middle"
                  fill={c.color}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '15px',
                    fontWeight: 500,
                    opacity: reducedMotion ? 1 : 0,
                  }}
                >
                  {c.ch}
                </text>
              );
            })}

            {/* Layer 3: Short luminous magenta leading tip (no dot, no long trail) */}
            {!reducedMotion && (
              <path
                ref={snakePathRef}
                filter={`url(#serpent-glow-${filterId})`}
                fill="none"
                stroke="#e879f9"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ opacity: 0 }}
              />
            )}
          </svg>
        )}
      </div>
    </div>
  );
}
