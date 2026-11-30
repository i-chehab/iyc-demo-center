import { IsoBox, IsoFloor, IsoSvg, makeProj, pathOf, rise } from './Iso';

/**
 * Home hero illustration, drawn in IYC's isometric language: three blocks for
 * the three kinds of work (a slab for websites, a pillar for interactive and AI
 * experiences, a module stack for business systems) joined by one gold
 * hairline that draws in once. Original SVG, decorative, no external assets.
 * The draw-in only exists under prefers-reduced-motion: no-preference
 * (see styles/pages.css).
 */
export function HeroOrnament() {
  const p = makeProj(46, 290, 70);
  const link = pathOf(p, [
    [1.4, 3.6, 0],
    [1.4, 5.6, 0],
    [3.8, 5.6, 0],
    [5.4, 4, 0],
    [5.4, 2.2, 0],
  ]);
  const [nx, ny] = p(5.4, 2.2, 0);
  return (
    <div className="hero__ornament" aria-hidden="true">
      <IsoSvg viewBox="0 0 580 440" className="hero__svg">
        <IsoFloor p={p} cols={8} rows={8} x0={-0.5} y0={-0.5} />
        <IsoBox p={p} x={0} y={3} w={3} d={2} h={0.55} style={rise(0)} />
        <IsoBox p={p} x={0.5} y={3.5} w={2} d={1} h={0.55} z={0.55} variant="wire" />
        <IsoBox p={p} x={2.2} y={0.2} w={1.4} d={1.4} h={3.2} style={rise(120)} />
        <IsoBox p={p} x={4.4} y={2.6} w={1.4} d={1.4} h={1} style={rise(240)} />
        <IsoBox p={p} x={4.4} y={2.6} w={1.4} d={1.4} h={1} z={1} style={rise(300)} />
        <IsoBox p={p} x={5.9} y={4.2} w={1.4} d={1.4} h={1} variant="ghost" />
        <path d={link} className="orn orn--gold orn--draw" pathLength={100} />
        <circle cx={nx} cy={ny} r="3.5" className="orn-fill orn-fill--gold" />
      </IsoSvg>
    </div>
  );
}
