import type { CSSProperties, ReactNode } from 'react';

/*
 * Isometric drawing kit: the IYC cube's logic for section illustrations.
 * Adapted from the corporate website's IsoKit (handoff site-chrome/IsoKit.tsx),
 * without Tailwind. +x runs right-down, +y left-down, +z up. Blocks are lit like
 * the hero: top Emerald (55%), front-left Forest, front-right Pine, hairline
 * strokes. Flat fills only. Everything here is decorative (aria-hidden).
 */

const CX = Math.cos(Math.PI / 6);
const CY = 0.5;

export type Proj = (x: number, y: number, z: number) => [number, number];

export function makeProj(scale: number, tx: number, ty: number): Proj {
  return (x, y, z) => [(x - y) * CX * scale + tx, ((x + y) * CY - z) * scale + ty];
}

type P3 = [number, number, number];
const f = (n: number) => n.toFixed(2);
const pts = (p: Proj, list: P3[]) => list.map(([x, y, z]) => p(x, y, z).map(f).join(',')).join(' ');
export const pathOf = (p: Proj, list: P3[]) =>
  list.map(([x, y, z], i) => `${i ? 'L' : 'M'}${p(x, y, z).map(f).join(' ')}`).join(' ');

export function IsoBox({
  p,
  x,
  y,
  z = 0,
  w,
  d,
  h,
  variant = 'solid',
  style,
}: {
  p: Proj;
  x: number;
  y: number;
  z?: number;
  w: number;
  d: number;
  h: number;
  variant?: 'solid' | 'wire' | 'ghost';
  style?: CSSProperties;
}) {
  const top = pts(p, [[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]]);
  const left = pts(p, [[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]]);
  const right = pts(p, [[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]]);
  if (variant !== 'solid') {
    return (
      <g className={`iso-wire${variant === 'ghost' ? ' iso-wire--ghost' : ''}`} style={style}>
        <polygon points={top} />
        <polygon points={left} />
        <polygon points={right} />
      </g>
    );
  }
  return (
    <g className="iso-box iso-rise" style={style} strokeLinejoin="round">
      <polygon points={left} className="iso-left" />
      <polygon points={right} className="iso-right" />
      <polygon points={top} className="iso-top" />
    </g>
  );
}

export function IsoFloor({ p, x0 = 0, y0 = 0, cols, rows }: { p: Proj; x0?: number; y0?: number; cols: number; rows: number }) {
  const lines: string[] = [];
  for (let i = 0; i <= cols; i++) lines.push(pathOf(p, [[x0 + i, y0, 0], [x0 + i, y0 + rows, 0]]));
  for (let j = 0; j <= rows; j++) lines.push(pathOf(p, [[x0, y0 + j, 0], [x0 + cols, y0 + j, 0]]));
  return (
    <g className="iso-floor">
      {lines.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </g>
  );
}

export function IsoSvg({ viewBox, className, children }: { viewBox: string; className?: string; children: ReactNode }) {
  return (
    <svg
      viewBox={viewBox}
      className={className ?? 'iso-svg'}
      fill="none"
      strokeWidth="1"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

/** Stagger helper for `.iso-rise` children. */
export const rise = (ms: number): CSSProperties => ({ ['--d' as string]: `${ms}ms` });

/** Faint isometric hairline grid for a section background (radially masked in CSS). */
export function IsoGrid({ id }: { id: string }) {
  const u = 36;
  const w = 2 * CX * u;
  return (
    <svg className="iso-grid" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={id} width={w} height={u} patternUnits="userSpaceOnUse">
          <path d={`M0 0 L${f(w)} ${u} M0 ${u} L${f(w)} 0`} fill="none" stroke="currentColor" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/** Small glyph for a service category: slab (websites), pillar (interactive), stack (systems). */
export function CategoryGlyph({ kind }: { kind: 'premium-websites' | 'interactive-experiences' | 'business-systems' }) {
  const p = makeProj(26, 80, 20);
  return (
    <IsoSvg viewBox="0 0 160 96" className="iso-glyph">
      <IsoFloor p={p} cols={4} rows={4} x0={-0.5} y0={-0.5} />
      {kind === 'premium-websites' && <IsoBox p={p} x={0.3} y={0.8} w={2.6} d={1.8} h={0.5} />}
      {kind === 'interactive-experiences' && <IsoBox p={p} x={1} y={1} w={1.2} d={1.2} h={2.4} />}
      {kind === 'business-systems' && (
        <>
          <IsoBox p={p} x={0.4} y={0.4} w={1.2} d={1.2} h={0.9} style={rise(0)} />
          <IsoBox p={p} x={1.8} y={0.4} w={1.2} d={1.2} h={1.5} style={rise(60)} />
          <IsoBox p={p} x={1.1} y={1.8} w={1.2} d={1.2} h={0.9} style={rise(120)} />
        </>
      )}
    </IsoSvg>
  );
}
