/**
 * Opening splash.
 *
 * Deliberately a server component with no JavaScript: the overlay dismisses
 * itself with a CSS animation that ends in `visibility: hidden`. If it relied
 * on React to unmount it, a hydration failure would leave the whole site
 * covered by an opaque panel forever.
 *
 * The owl is hand-built from the logo in a "blade" style: few anchor points,
 * each edge a single curve, needle points throughout. The wings are three
 * rows of feathers, each feather bowing outward to a point and stepping back
 * (inward scallops read as bat webbing), with the outer row split into
 * primaries. The left half is authored and mirrored, so it is exactly
 * symmetric. It is split into stacked layers, one per beat of the timeline
 * in globals.css:
 *   1. outline: the silhouette stroked, revealed from the head outward by two
 *      background-coloured wipes that slide apart;
 *   2. body: the silhouette filled, fading in once the outline is out;
 *   3. face: the mask, cut out in the background colour;
 *   4. eyes: they open from a slit.
 * Every beat animates only opacity or transform on an HTML box, which the
 * browser runs on the compositor. That keeps the splash smooth even though it
 * plays while the page's JavaScript is loading and hydrating underneath.
 *
 * aria-hidden because the real content is already in the DOM underneath:
 * screen readers and crawlers should never see this at all.
 */

const VIEWBOX = "0 0 474 148";
const BODY = "M237.0 14.0 C219.3 14.7 207.3 23.4 201.0 40.0 C180.9 34.4 164.9 23.1 153.0 6.0 L5.0 4.0 C9.6 11.6 16.0 17.2 24.0 21.0 L50.0 13.0 L31.0 25.0 C34.5 30.4 39.1 34.4 45.0 37.0 L71.0 29.0 L52.0 41.0 C55.2 46.0 59.6 49.6 65.0 52.0 L84.0 39.0 C89.2 52.9 97.5 64.6 109.0 74.0 L127.0 61.0 C147.4 74.6 169.4 85.0 193.0 92.0 L175.0 63.0 L134.0 59.0 L170.0 56.0 C157.7 52.4 147.3 45.8 139.0 36.0 L91.0 35.0 C107.2 33.8 123.2 31.1 139.0 27.0 C148.7 37.7 160.7 44.0 175.0 46.0 L217.0 107.0 L195.0 143.0 C203.0 134.9 212.7 130.2 224.0 129.0 C230.4 133.1 234.7 138.8 237.0 146.0 C239.3 138.8 243.6 133.1 250.0 129.0 C261.3 130.2 271.0 134.9 279.0 143.0 L257.0 107.0 L299.0 46.0 C313.3 44.0 325.3 37.7 335.0 27.0 C350.8 31.1 366.8 33.8 383.0 35.0 L335.0 36.0 C326.7 45.8 316.3 52.4 304.0 56.0 L340.0 59.0 L299.0 63.0 L281.0 92.0 C304.6 85.0 326.6 74.6 347.0 61.0 L365.0 74.0 C376.5 64.6 384.8 52.9 390.0 39.0 L409.0 52.0 C414.4 49.6 418.8 46.0 422.0 41.0 L403.0 29.0 L429.0 37.0 C434.9 34.4 439.5 30.4 443.0 25.0 L424.0 13.0 L450.0 21.0 C458.0 17.2 464.4 11.6 469.0 4.0 L321.0 6.0 C309.1 23.1 293.1 34.4 273.0 40.0 C266.7 23.4 254.7 14.7 237.0 14.0 Z";
const FACE = "M237.0 52.0 C227.2 52.0 218.2 49.4 210.0 44.0 C210.0 64.4 219.0 79.4 237.0 89.0 C255.0 79.4 264.0 64.4 264.0 44.0 C255.8 49.4 246.8 52.0 237.0 52.0 Z";

export function SplashScreen() {
  return (
    <div aria-hidden className="splash">
      <div className="splash-mark">
        <div className="splash-layer splash-outline">
          <svg viewBox={VIEWBOX} fill="none">
            <path d={BODY} />
          </svg>
        </div>
        <div className="splash-layer splash-body">
          <svg viewBox={VIEWBOX}>
            <path d={BODY} />
          </svg>
        </div>
        <div className="splash-layer splash-face">
          <svg viewBox={VIEWBOX}>
            <path d={FACE} />
          </svg>
        </div>
        <div className="splash-layer splash-eyes">
          <svg viewBox={VIEWBOX}>
            <path d="M216.0 56.0 C221.2 58.0 226.5 59.3 232.0 60.0 L231.0 67.0 C224.9 64.8 219.9 61.2 216.0 56.0 Z" />
            <path d="M258.0 56.0 C254.1 61.2 249.1 64.8 243.0 67.0 L242.0 60.0 C247.5 59.3 252.8 58.0 258.0 56.0 Z" />
          </svg>
        </div>
        <div className="splash-wipe splash-wipe-left" />
        <div className="splash-wipe splash-wipe-right" />
      </div>
    </div>
  );
}
