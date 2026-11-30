import type { CategoryId } from '@/content/types';

/**
 * Original, lightweight placeholder artwork (inline SVG, no image files).
 * Deterministic per item code so each entry is recognisable, but deliberately
 * abstract: it is NOT a depiction of the demo and is always paired with a
 * visible "Preview unavailable" label by the caller.
 */
export function PreviewArt({ code, category }: { code: string; category: CategoryId }) {
  const seed = hash(code);
  return (
    <svg
      className="preview-art"
      viewBox="0 0 320 200"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="320" height="200" className="preview-art__bg" />
      {category === 'premium-websites' && <EditorialMotif seed={seed} />}
      {category === 'interactive-experiences' && <OrbitMotif seed={seed} />}
      {category === 'business-systems' && <GridMotif seed={seed} />}
    </svg>
  );
}

function EditorialMotif({ seed }: { seed: number }) {
  const archX = 36 + (seed % 5) * 22;
  const lines = 4 + (seed % 3);
  const colX = archX + 120;
  return (
    <g>
      <path
        d={`M ${archX} 170 V 92 a 46 46 0 0 1 92 0 V 170`}
        className="preview-art__gold"
        fill="none"
        strokeWidth="1.25"
      />
      <path d={`M ${archX + 16} 170 V 98 a 30 30 0 0 1 60 0 V 170`} className="preview-art__green-fill" />
      <line x1="24" y1="170" x2="296" y2="170" className="preview-art__line" />
      {Array.from({ length: lines }, (_, i) => (
        <line
          key={i}
          x1={colX}
          x2={colX + (i === 0 ? 70 : 96 - ((seed >> i) % 4) * 12)}
          y1={70 + i * 14}
          y2={70 + i * 14}
          className={i === 0 ? 'preview-art__gold' : 'preview-art__line'}
          strokeWidth={i === 0 ? 3 : 1}
        />
      ))}
    </g>
  );
}

function OrbitMotif({ seed }: { seed: number }) {
  const cx = 160 + ((seed % 7) - 3) * 10;
  const rings = [28, 52, 78, 106];
  return (
    <g>
      {rings.map((r, i) => (
        <ellipse
          key={r}
          cx={cx}
          cy={100}
          rx={r * 1.25}
          ry={r * 0.62}
          fill="none"
          className={i === 1 ? 'preview-art__gold' : 'preview-art__line'}
          strokeWidth={i === 1 ? 1.25 : 1}
        />
      ))}
      <circle cx={cx} cy={100} r={10} className="preview-art__gold-fill" />
      {rings.map((r, i) => {
        const angle = ((seed >> (i * 3)) % 360) * (Math.PI / 180);
        return (
          <circle
            key={`d${r}`}
            cx={round(cx + Math.cos(angle) * r * 1.25)}
            cy={round(100 + Math.sin(angle) * r * 0.62)}
            r={i === 1 ? 4 : 2.5}
            className={i === 1 ? 'preview-art__gold-fill' : 'preview-art__pale-fill'}
          />
        );
      })}
    </g>
  );
}

function GridMotif({ seed }: { seed: number }) {
  const cols = 7;
  const rows = 4;
  const cells = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const n = (seed >> ((r * cols + c) % 24)) & 7;
      const cls = n === 0 ? 'preview-art__gold-fill' : n < 3 ? 'preview-art__green-fill' : 'preview-art__cell';
      cells.push(<rect key={`${r}-${c}`} x={40 + c * 35} y={34 + r * 35} width="27" height="27" rx="3" className={cls} />);
    }
  }
  return (
    <g>
      {cells}
      <rect x="30" y="24" width="260" height="152" rx="6" fill="none" className="preview-art__dash" />
    </g>
  );
}

function hash(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function round(n: number): number {
  return Math.round(n * 10) / 10;
}
