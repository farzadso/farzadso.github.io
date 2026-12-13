type Rgb = [number, number, number];

function parse(hex: string): Rgb {
  const h = hex.replace('#', '');
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
}

const toHex = (rgb: Rgb) =>
  '#' + rgb.map((c) => Math.round(Math.min(255, Math.max(0, c))).toString(16).padStart(2, '0')).join('');

/** WCAG relative luminance, 0 (black) to 1 (white). */
function luminance([r, g, b]: Rgb): number {
  const f = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

const mix = (a: Rgb, b: Rgb, t: number): Rgb =>
  [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

/**
 * A brand colour per theme. Several marks are near-black (Next.js, Swift's
 * wordmark) or near-white, so using the raw hex would make them vanish into
 * one background or the other. Those get pulled toward the opposite end just
 * far enough to stay visible, and everything else is left exactly as the
 * brand specifies it.
 */
export function brandPair(hex: string): { dark: string; light: string } {
  const rgb = parse(hex);
  const l = luminance(rgb);

  return {
    dark: l < 0.12 ? toHex(mix(rgb, [255, 255, 255], 0.82)) : hex,
    light: l > 0.62 ? toHex(mix(rgb, [0, 0, 0], 0.45)) : hex,
  };
}
