// The Stone piece set, drawn here as SVG: cartoon pieces in pale stone and mossy green.
// Each piece is an outline, plus shading that gets clipped to that outline.

const base = (cx) =>
  `M${cx - 14.2} 43.1V41Q${cx - 14.2} 35.3 ${cx - 8} 35Q${cx} 34.2 ${cx + 8} 35Q${cx + 14.2} 35.3 ${cx + 14.2} 41V43.1Z`

/** Two chips in the stone. */
const chips = (x, y) =>
  `<ellipse cx="${x}" cy="${y}" rx=".95" ry="1.7" transform="rotate(25 ${x} ${y})"/>` +
  `<ellipse cx="${x + 3.4}" cy="${y - 2.2}" rx=".45" ry=".95" transform="rotate(25 ${x + 3.4} ${y - 2.2})"/>`

const pieces = {
  P: {
    parts: [
      {
        d: 'M11.6 43.1C11.8 38.5 14 36.5 17 34.8C20 33 21 30 21 27H18L16.5 24.3L20.6 22C18.8 20.5 18 18.5 18 16C18 11.8 21 8.8 24.3 8.8C27.6 8.8 30.7 11.8 30.7 16C30.7 18.5 29.9 20.5 28 22L32.2 24.3L30.7 27H27.7C27.7 30 28.8 33 31.8 34.8C35 36.5 37.1 38.5 37.3 43.1Z',
        shade: 'M21 27H27.7C27.7 30 28.8 33 32.5 36C27.5 34.6 24 31.5 21 27ZM29 11C30 15.5 28.6 20 24.5 22H29L32 16Z',
        chips: chips(24.8, 18.2),
      },
    ],
  },
  R: {
    parts: [
      {
        d: 'M15.8 19L14.2 35.5H34.8L33.1 19Z',
        shade: 'M23 19C29 21 31 27 31 36H36V18Z',
        chips: chips(22.4, 30),
      },
      { d: base(24.5) },
      {
        d: 'M12.4 8.9L17.6 7.8L18.5 12.7H20.8L21.2 7.4Q24.5 6.8 27.7 7.4L28.3 12.7H30.6L31.4 7.8L36.5 8.9L35.8 15.5Q35.2 18.6 32.7 19.3Q24.5 18 16.3 19.3Q13.7 18.6 13.1 15.5Z',
        shade: 'M34.4 8C34.6 14 33.5 17 30.5 19.5H37V8Z',
      },
    ],
  },
  N: {
    parts: [
      {
        d: 'M15.5 35.5C17 31.5 18.5 29.8 21 28C24 26 25.4 24 24.3 20.6C22.5 23.5 20 25 16.3 24.8C15 25.5 15 26.5 14 27.7C11.5 28 8.5 26.8 7.6 24.7C7.2 23 8.5 21.5 10 19.5C12.5 16.5 13 12 15.5 9.9C17.6 8.3 17 6 19.2 4.2C20.5 4.8 21.5 6.7 23.3 8C28 8.2 32 10.5 34.7 13.8C36 13.5 36.5 12 38 12.2C39 13 38 15.5 37.3 18.8C38.5 18.7 39.8 17.6 41.3 18.4C41.6 20.5 40.3 22.5 38.7 24C39 28 38 31 37.2 35.5Z',
        shade: 'M30.5 10C37 17.5 35.5 28 28.5 35.5H38L39.5 24L36.8 19L34.7 13.8ZM24.3 20.6C25.4 19.8 25.8 18.4 25.9 17C26.8 20 26.4 22.5 24.9 24.5Z',
        chips: chips(26.7, 31) + '<path d="M15 24.9C15.4 23 17.2 22.8 18 24.7Z"/>',
        dark: 'M17.6 14.9C17.9 11.8 21.3 11.6 21.3 14C21.1 15.1 19.5 14.9 17.6 14.9Z',
      },
      { d: base(25.9) },
    ],
  },
  B: {
    parts: [
      {
        d: 'M20.9 9.6C16 13.5 12.7 18.5 12.7 24.5C12.7 29 14.5 32 17.3 35.5H32.3C35.2 32 36.4 29 36.4 24.5C36.2 19.5 33.3 14.5 29.3 11C27.7 14.5 27.2 19 27 24.4H22.7C22.8 19 23.6 13.8 26.6 9.4C29 6.8 27.6 3 24.2 3C20.5 3 19.2 7 20.9 9.6Z',
        shade:
          'M12 24C15 29 20 31.2 24.5 31.2C29 31.2 34 29 37 24V36H12ZM33 14C35 19 35 24 33 28.5L38 26V18ZM27 8.5C23.6 13.8 22.8 19 22.7 24.6L21 23.6C20.4 18 22.8 12.5 26 8.5Z',
        chips: chips(30.4, 24.6).replace(/<ellipse cx="33.*$/, '') + '<circle cx="27.7" cy="26.6" r=".6"/>',
        dark: 'M14.6 27C16.8 29.8 19.4 31.2 22 31.5C19.8 33.4 15.8 33.2 14.6 27ZM34.4 27C32.2 29.8 29.6 31.2 27 31.5C29.2 33.4 33.2 33.2 34.4 27Z',
      },
      { d: base(24.5) },
    ],
  },
  Q: {
    parts: [
      {
        d: 'M14.8 35.5L8.9 19.6A3.75 3.75 0 1 1 12.9 17L17 22.9L17.6 12A3.8 3.8 0 1 1 21.5 11.3L24.7 21L28 12A3.8 3.8 0 1 1 32.2 11.9L32.4 22.7L37 18A3.75 3.75 0 1 1 40.8 19.6L35 35.5Z',
        shade: 'M42 17.5C38 27 33.5 32.5 26 35.5H36L42 20ZM22 5C22.4 8.5 21 10.5 19.6 11.6L22 13L24 8ZM33.6 5C34 8.5 32.4 10.5 30.8 11.6L31.5 22H33L35 8Z',
        chips: chips(29.5, 27.5).replace(/<ellipse cx="32.*$/, '') + '<ellipse cx="26.2" cy="31.7" rx=".6" ry="1.2" transform="rotate(25 26.2 31.7)"/>',
      },
      { d: base(24.7) },
    ],
  },
  K: {
    parts: [
      {
        d: 'M14.2 35.5C12 31.5 6 28 6 22C6 16.5 10 13 15.3 13C17.8 13 19.8 13.5 21.7 14.5L22.5 11H18.9V6.2H22.2V2.9H27.4V6.2H30.7V11H27.1L27.9 14.5C29.8 13.5 31.8 13 34.3 13C39.6 13 43.6 16.5 43.6 22C43.6 28 37.6 31.5 35.4 35.5ZM21 29.2H19.2C17 26.5 14.2 25 14.2 22.3C14.2 19.5 18.5 19.3 21 21.5ZM28.6 29.2H30.4C32.6 26.5 35.4 25 35.4 22.3C35.4 19.5 31.1 19.3 28.6 21.5Z',
        shade: 'M41 14.5C43.5 24 38.5 28.5 32.5 35.5H36L45 24Z',
        chips: chips(39.6, 23.2).replace(/<ellipse cx="43.*$/, '') + '<ellipse cx="36.4" cy="27.8" rx=".6" ry="1.2" transform="rotate(25 36.4 27.8)"/>',
      },
      { d: base(24.8) },
    ],
  },
}

const colors = {
  w: { top: '#e3ddd9', bottom: '#dfd9d4', light: '#fffaf5', shade: '#b8ab9e', chip: '#a59d98', dark: '#43382f', line: '#2e2a2d' },
  b: { top: '#86b957', bottom: '#45958b', light: '#8ee0bd', shade: '#39736a', chip: '#3c7a5c', dark: '#12373d', line: '#0e2b3a' },
}

/** One piece as SVG text: color is 'w' or 'b', role is one of PNBRQK. */
export function stonePiece(color, role) {
  const c = colors[color]
  let defs = `<linearGradient id="g" gradientUnits="userSpaceOnUse" x1="0" y1="6" x2="0" y2="40"><stop stop-color="${c.top}"/><stop offset="1" stop-color="${c.bottom}"/></linearGradient>`
  let body = ''
  pieces[role].parts.forEach((p, i) => {
    defs += `<clipPath id="c${i}"><path clip-rule="evenodd" d="${p.d}"/></clipPath>`
    // The light edge is the shape in the highlight colour with the main colour shifted down and right on top.
    body += `<g clip-path="url(#c${i})"><path fill="${c.light}" d="${p.d}"/><path fill="url(#g)" fill-rule="evenodd" stroke="url(#g)" stroke-width=".4" d="${p.d}" transform="translate(1.3 1.4)"/>`
    if (p.shade) body += `<path fill="${c.shade}" d="${p.shade}"/>`
    if (p.chips) body += `<g fill="${c.chip}">${p.chips}</g>`
    if (p.dark) body += `<path fill="${c.dark}" d="${p.dark}"/>`
    body += `</g><path fill="none" stroke="${c.line}" stroke-width="1.1" stroke-linejoin="round" d="${p.d}"/>`
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-.3 -1.4 50 50"><defs>${defs}</defs>${body}</svg>\n`
}
