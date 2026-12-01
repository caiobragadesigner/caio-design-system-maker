// Each photo ships at these widths, all 3:2. Sources and licenses are in docs/ASSETS-DO-SITE.json.
const widths = [480, 960, 1600, 2400];

export const photoSrc = (name: string) => `/images/${name}-1600.webp`;
export const photoSrcset = (name: string) => widths.map(width => `/images/${name}-${width}.webp ${width}w`).join(', ');
