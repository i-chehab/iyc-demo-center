/**
 * Original decorative composition for the home hero: three nested orbits for
 * the three disciplines. Pure SVG, decorative, no external assets.
 * A single gentle draw-in animation runs once and is disabled under
 * prefers-reduced-motion (see globals.css).
 */
export function HeroOrnament() {
  return (
    <div className="hero__ornament" aria-hidden="true">
      <svg viewBox="0 0 400 400" focusable="false">
        <circle cx="200" cy="200" r="188" className="orn orn--faint" />
        <circle cx="200" cy="200" r="140" className="orn orn--gold orn--draw" />
        <circle cx="200" cy="200" r="92" className="orn orn--faint" />
        <ellipse cx="200" cy="200" rx="188" ry="70" className="orn orn--faint" transform="rotate(-24 200 200)" />
        <ellipse cx="200" cy="200" rx="140" ry="52" className="orn orn--green" transform="rotate(32 200 200)" />
        <line x1="12" y1="200" x2="388" y2="200" className="orn orn--faint" />
        <line x1="200" y1="12" x2="200" y2="388" className="orn orn--faint" />
        <circle cx="200" cy="200" r="22" className="orn-fill orn-fill--gold" />
        <circle cx="328" cy="142" r="7" className="orn-fill orn-fill--gold" />
        <circle cx="108" cy="262" r="5" className="orn-fill orn-fill--pale" />
        <circle cx="236" cy="389" r="4" className="orn-fill orn-fill--pale" />
        <rect x="282" y="268" width="26" height="26" className="orn-fill orn-fill--green" />
      </svg>
    </div>
  );
}
