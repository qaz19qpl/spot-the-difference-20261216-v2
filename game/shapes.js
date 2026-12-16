// shapes.js — every picture element is a small hand-drawn SVG stamp.
// An item is { k: kind, x, y, s: size, c: main colour, c2: accent, r: rotation, f: flip }.
// drawItem returns SVG markup centred on (x, y); scenes.js composes items into pictures.

const P = (n) => Math.round(n * 10) / 10;

function starPath(r, inner = 0.45) {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * inner;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    d += `${i === 0 ? 'M' : 'L'}${P(Math.cos(a) * rad)},${P(Math.sin(a) * rad)}`;
  }
  return d + 'Z';
}

const DRAW = {
  sun: (s, c, c2) => {
    let rays = '';
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI / 4) * i;
      rays += `<line x1="${P(Math.cos(a) * s * 0.62)}" y1="${P(Math.sin(a) * s * 0.62)}" x2="${P(Math.cos(a) * s * 0.92)}" y2="${P(Math.sin(a) * s * 0.92)}" stroke="${c}" stroke-width="${s * 0.13}" stroke-linecap="round"/>`;
    }
    return rays + `<circle r="${s * 0.52}" fill="${c}"/><circle r="${s * 0.38}" fill="${c2 || '#ffe9a8'}"/>`;
  },
  moon: (s, c) =>
    `<path d="M${s * 0.55},${-s * 0.8} A${s * 0.85},${s * 0.85} 0 1,0 ${s * 0.55},${s * 0.8} A${s * 0.66},${s * 0.66} 0 1,1 ${s * 0.55},${-s * 0.8}Z" fill="${c}"/>`,
  star: (s, c) => `<path d="${starPath(s * 0.6)}" fill="${c}"/>`,
  sparkle: (s, c) =>
    `<path d="M0,${-s} Q${s * 0.16},${-s * 0.16} ${s},0 Q${s * 0.16},${s * 0.16} 0,${s} Q${-s * 0.16},${s * 0.16} ${-s},0 Q${-s * 0.16},${-s * 0.16} 0,${-s}Z" fill="${c}"/>`,
  cloud: (s, c) =>
    `<g fill="${c}"><ellipse cx="${-s * 0.45}" cy="${s * 0.12}" rx="${s * 0.5}" ry="${s * 0.34}"/><ellipse cx="${s * 0.1}" cy="${-s * 0.14}" rx="${s * 0.58}" ry="${s * 0.44}"/><ellipse cx="${s * 0.58}" cy="${s * 0.14}" rx="${s * 0.44}" ry="${s * 0.3}"/><rect x="${-s * 0.85}" y="${s * 0.05}" width="${s * 1.7}" height="${s * 0.36}" rx="${s * 0.18}"/></g>`,
  bird: (s, c) =>
    `<path d="M${-s},0 Q${-s * 0.45},${-s * 0.75} 0,${-s * 0.1} Q${s * 0.45},${-s * 0.75} ${s},0" fill="none" stroke="${c}" stroke-width="${s * 0.2}" stroke-linecap="round"/>`,
  mountain: (s, c, c2) =>
    `<path d="M${-s},${s * 0.7} L${-s * 0.15},${-s * 0.75} L${s * 0.35},${-s * 0.05} L${s * 0.62},${-s * 0.45} L${s},${s * 0.7}Z" fill="${c}"/>` +
    `<path d="M${-s * 0.38},${-s * 0.36} L${-s * 0.15},${-s * 0.75} L${s * 0.08},${-s * 0.36} L${-s * 0.04},${-s * 0.24} L${-s * 0.16},${-s * 0.38} L${-s * 0.27},${-s * 0.25}Z" fill="${c2 || '#ffffff'}"/>`,
  pine: (s, c, c2) =>
    `<rect x="${-s * 0.09}" y="${s * 0.42}" width="${s * 0.18}" height="${s * 0.4}" fill="${c2 || '#7a4a2b'}"/>` +
    `<path d="M0,${-s} L${s * 0.52},${-s * 0.1} L${s * 0.3},${-s * 0.1} L${s * 0.66},${s * 0.5} L${-s * 0.66},${s * 0.5} L${-s * 0.3},${-s * 0.1} L${-s * 0.52},${-s * 0.1}Z" fill="${c}"/>`,
  tree: (s, c, c2) =>
    `<path d="M${-s * 0.1},${s * 0.85} L${-s * 0.05},${s * 0.1} L${s * 0.05},${s * 0.1} L${s * 0.1},${s * 0.85}Z" fill="${c2 || '#7a4a2b'}"/>` +
    `<g fill="${c}"><circle cx="${-s * 0.42}" cy="${-s * 0.08}" r="${s * 0.46}"/><circle cx="${s * 0.42}" cy="${-s * 0.08}" r="${s * 0.46}"/><circle cx="0" cy="${-s * 0.48}" r="${s * 0.56}"/></g>` +
    `<circle cx="${-s * 0.3}" cy="${-s * 0.42}" r="${s * 0.1}" fill="#ffffff" opacity=".28"/><circle cx="${s * 0.34}" cy="${-s * 0.16}" r="${s * 0.09}" fill="#ffffff" opacity=".28"/>`,
  bush: (s, c) =>
    `<g fill="${c}"><circle cx="${-s * 0.5}" cy="${s * 0.14}" r="${s * 0.42}"/><circle cx="0" cy="${-s * 0.12}" r="${s * 0.52}"/><circle cx="${s * 0.5}" cy="${s * 0.14}" r="${s * 0.42}"/><rect x="${-s * 0.85}" y="${s * 0.1}" width="${s * 1.7}" height="${s * 0.42}" rx="${s * 0.2}"/></g>`,
  flower: (s, c, c2) => {
    let petals = '';
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i;
      petals += `<circle cx="${P(Math.cos(a) * s * 0.42)}" cy="${P(Math.sin(a) * s * 0.42 - s * 0.35)}" r="${s * 0.34}" fill="${c}"/>`;
    }
    return `<path d="M0,${s * 0.9} Q${s * 0.12},${s * 0.3} 0,${-s * 0.1}" stroke="#3e9e5f" stroke-width="${s * 0.14}" fill="none" stroke-linecap="round"/>` +
      `<path d="M0,${s * 0.45} Q${-s * 0.55},${s * 0.3} ${-s * 0.6},${s * 0.02} Q${-s * 0.2},${s * 0.05} 0,${s * 0.45}Z" fill="#4cb56e"/>` +
      petals + `<circle cy="${-s * 0.35}" r="${s * 0.3}" fill="${c2 || '#ffd166'}"/>`;
  },
  grass: (s, c) =>
    `<g stroke="${c}" stroke-width="${s * 0.16}" stroke-linecap="round" fill="none">` +
    `<path d="M${-s * 0.4},${s * 0.5} Q${-s * 0.5},${-s * 0.2} ${-s * 0.72},${-s * 0.5}"/>` +
    `<path d="M0,${s * 0.5} Q${s * 0.05},${-s * 0.3} ${-s * 0.08},${-s * 0.72}"/>` +
    `<path d="M${s * 0.4},${s * 0.5} Q${s * 0.52},${-s * 0.18} ${s * 0.74},${-s * 0.44}"/></g>`,
  mushroom: (s, c, c2) =>
    `<path d="M${-s * 0.26},${s * 0.75} L${-s * 0.18},${s * 0.05} L${s * 0.18},${s * 0.05} L${s * 0.26},${s * 0.75}Z" fill="#f3e5cf"/>` +
    `<path d="M${-s * 0.85},${s * 0.12} A${s * 0.85},${s * 0.72} 0 0,1 ${s * 0.85},${s * 0.12}Z" fill="${c}"/>` +
    `<g fill="${c2 || '#ffffff'}"><circle cx="${-s * 0.4}" cy="${-s * 0.28}" r="${s * 0.14}"/><circle cx="${s * 0.18}" cy="${-s * 0.45}" r="${s * 0.17}"/><circle cx="${s * 0.52}" cy="${-s * 0.12}" r="${s * 0.11}"/></g>`,
  house: (s, c, c2) =>
    `<rect x="${-s * 0.62}" y="${-s * 0.05}" width="${s * 1.24}" height="${s * 0.95}" rx="${s * 0.06}" fill="${c}"/>` +
    `<path d="M${-s * 0.85},${-s * 0.02} L0,${-s * 0.85} L${s * 0.85},${-s * 0.02}Z" fill="${c2 || '#b5524a'}"/>` +
    `<rect x="${-s * 0.17}" y="${s * 0.34}" width="${s * 0.34}" height="${s * 0.56}" rx="${s * 0.16}" fill="#6b4226"/>` +
    `<circle cx="${s * 0.09}" cy="${s * 0.62}" r="${s * 0.045}" fill="#ffd166"/>` +
    `<rect x="${-s * 0.5}" y="${s * 0.14}" width="${s * 0.3}" height="${s * 0.3}" rx="${s * 0.04}" fill="#ffe9a8"/>` +
    `<rect x="${s * 0.22}" y="${s * 0.14}" width="${s * 0.3}" height="${s * 0.3}" rx="${s * 0.04}" fill="#ffe9a8"/>`,
  building: (s, c, c2) => {
    let wins = '';
    for (let row = 0; row < 4; row++)
      for (let col = 0; col < 3; col++)
        wins += `<rect x="${-s * 0.42 + col * s * 0.32}" y="${-s * 0.72 + row * s * 0.4}" width="${s * 0.2}" height="${s * 0.26}" rx="${s * 0.03}" fill="${(row * 3 + col) % 3 === 0 ? '#8fa3c7' : '#ffe9a8'}"/>`;
    return `<rect x="${-s * 0.58}" y="${-s * 0.95}" width="${s * 1.16}" height="${s * 1.9}" rx="${s * 0.05}" fill="${c}"/>` +
      `<rect x="${-s * 0.58}" y="${-s * 0.95}" width="${s * 1.16}" height="${s * 0.14}" fill="${c2 || '#00000033'}"/>` + wins;
  },
  lighthouse: (s, c, c2) =>
    `<path d="M${-s * 0.34},${s * 0.95} L${-s * 0.2},${-s * 0.55} L${s * 0.2},${-s * 0.55} L${s * 0.34},${s * 0.95}Z" fill="${c}"/>` +
    `<path d="M${-s * 0.27},${s * 0.28} L${s * 0.27},${s * 0.28} L${s * 0.3},${s * 0.62} L${-s * 0.3},${s * 0.62}Z" fill="${c2 || '#d64550'}"/>` +
    `<path d="M${-s * 0.23},${-s * 0.34} L${s * 0.23},${-s * 0.34} L${s * 0.25},${-s * 0.02} L${-s * 0.25},${-s * 0.02}Z" fill="${c2 || '#d64550'}"/>` +
    `<rect x="${-s * 0.3}" y="${-s * 0.78}" width="${s * 0.6}" height="${s * 0.26}" rx="${s * 0.05}" fill="#ffe9a8"/>` +
    `<path d="M${-s * 0.42},${-s * 0.78} L0,${-s * 1.12} L${s * 0.42},${-s * 0.78}Z" fill="#37415c"/>` +
    `<rect x="${-s * 0.11}" y="${s * 0.58}" width="${s * 0.22}" height="${s * 0.37}" rx="${s * 0.1}" fill="#37415c"/>`,
  boat: (s, c, c2) =>
    `<line x1="0" y1="${s * 0.28}" x2="0" y2="${-s * 0.95}" stroke="#6b4226" stroke-width="${s * 0.09}"/>` +
    `<path d="M${s * 0.07},${-s * 0.92} L${s * 0.07},${s * 0.16} L${s * 0.72},${s * 0.16}Z" fill="${c2 || '#ffffff'}"/>` +
    `<path d="M${-s * 0.07},${-s * 0.7} L${-s * 0.07},${s * 0.16} L${-s * 0.55},${s * 0.16}Z" fill="#f2e3c6"/>` +
    `<path d="M${-s * 0.95},${s * 0.3} L${s * 0.95},${s * 0.3} L${s * 0.68},${s * 0.78} L${-s * 0.68},${s * 0.78}Z" fill="${c}"/>` +
    `<rect x="${-s * 0.95}" y="${s * 0.24}" width="${s * 1.9}" height="${s * 0.12}" rx="${s * 0.05}" fill="#0000002b"/>`,
  wave: (s, c) =>
    `<path d="M${-s},${s * 0.2} Q${-s * 0.5},${-s * 0.35} 0,${s * 0.2} Q${s * 0.5},${s * 0.72} ${s},${s * 0.2}" fill="none" stroke="${c}" stroke-width="${s * 0.22}" stroke-linecap="round"/>`,
  fish: (s, c, c2) =>
    `<path d="M${-s * 0.85},0 Q${-s * 0.2},${-s * 0.62} ${s * 0.45},0 Q${-s * 0.2},${s * 0.62} ${-s * 0.85},0Z" fill="${c}"/>` +
    `<path d="M${s * 0.4},0 L${s * 0.92},${-s * 0.5} L${s * 0.92},${s * 0.5}Z" fill="${c2 || c}"/>` +
    `<circle cx="${-s * 0.52}" cy="${-s * 0.1}" r="${s * 0.11}" fill="#ffffff"/><circle cx="${-s * 0.52}" cy="${-s * 0.1}" r="${s * 0.055}" fill="#22304a"/>` +
    `<path d="M${-s * 0.12},${-s * 0.4} Q${s * 0.05},0 ${-s * 0.12},${s * 0.4}" stroke="#00000030" stroke-width="${s * 0.09}" fill="none"/>`,
  crab: (s, c) =>
    `<ellipse rx="${s * 0.55}" ry="${s * 0.4}" fill="${c}"/>` +
    `<g stroke="${c}" stroke-width="${s * 0.13}" stroke-linecap="round" fill="none">` +
    `<path d="M${-s * 0.45},${s * 0.2} L${-s * 0.85},${s * 0.55}"/><path d="M${s * 0.45},${s * 0.2} L${s * 0.85},${s * 0.55}"/>` +
    `<path d="M${-s * 0.5},${-s * 0.05} L${-s * 0.8},${-s * 0.4}"/><path d="M${s * 0.5},${-s * 0.05} L${s * 0.8},${-s * 0.4}"/></g>` +
    `<circle cx="${-s * 0.85}" cy="${-s * 0.55}" r="${s * 0.24}" fill="${c}"/><circle cx="${s * 0.85}" cy="${-s * 0.55}" r="${s * 0.24}" fill="${c}"/>` +
    `<circle cx="${-s * 0.18}" cy="${-s * 0.18}" r="${s * 0.09}" fill="#22304a"/><circle cx="${s * 0.18}" cy="${-s * 0.18}" r="${s * 0.09}" fill="#22304a"/>`,
  shell: (s, c, c2) =>
    `<path d="M0,${s * 0.55} L${-s * 0.8},${-s * 0.25} A${s * 0.85},${s * 0.8} 0 0,1 ${s * 0.8},${-s * 0.25}Z" fill="${c}"/>` +
    `<g stroke="${c2 || '#0000002b'}" stroke-width="${s * 0.08}"><line x1="0" y1="${s * 0.55}" x2="${-s * 0.45}" y2="${-s * 0.62}"/><line x1="0" y1="${s * 0.55}" x2="0" y2="${-s * 0.78}"/><line x1="0" y1="${s * 0.55}" x2="${s * 0.45}" y2="${-s * 0.62}"/></g>`,
  lantern: (s, c, c2) =>
    `<line x1="0" y1="${-s * 1.05}" x2="0" y2="${-s * 0.62}" stroke="#4a3a2b" stroke-width="${s * 0.08}"/>` +
    `<ellipse cy="0" rx="${s * 0.58}" ry="${s * 0.68}" fill="${c}"/>` +
    `<ellipse cy="0" rx="${s * 0.34}" ry="${s * 0.68}" fill="none" stroke="${c2 || '#00000030'}" stroke-width="${s * 0.07}"/>` +
    `<ellipse cy="0" rx="${s * 0.12}" ry="${s * 0.68}" fill="none" stroke="${c2 || '#00000030'}" stroke-width="${s * 0.07}"/>` +
    `<rect x="${-s * 0.3}" y="${-s * 0.78}" width="${s * 0.6}" height="${s * 0.16}" rx="${s * 0.05}" fill="#8a5a2b"/>` +
    `<rect x="${-s * 0.3}" y="${s * 0.62}" width="${s * 0.6}" height="${s * 0.16}" rx="${s * 0.05}" fill="#8a5a2b"/>` +
    `<line x1="0" y1="${s * 0.78}" x2="0" y2="${s * 1.05}" stroke="#d64550" stroke-width="${s * 0.09}" stroke-linecap="round"/>`,
  balloon: (s, c, c2) =>
    `<ellipse cy="${-s * 0.25}" rx="${s * 0.62}" ry="${s * 0.78}" fill="${c}"/>` +
    `<path d="M${-s * 0.62},${-s * 0.25} A${s * 0.62},${s * 0.78} 0 0,1 ${s * 0.62},${-s * 0.25} L${s * 0.3},${s * 0.42} L${-s * 0.3},${s * 0.42}Z" fill="${c2 || '#ffffff55'}"/>` +
    `<ellipse cx="${-s * 0.24}" cy="${-s * 0.62}" rx="${s * 0.16}" ry="${s * 0.3}" fill="#ffffff" opacity=".45"/>` +
    `<path d="M0,${s * 0.55} Q${s * 0.3},${s * 0.85} 0,${s * 1.15}" stroke="#5a4a7a" stroke-width="${s * 0.06}" fill="none"/>`,
  kite: (s, c, c2) =>
    `<path d="M0,${-s} L${s * 0.62},${-s * 0.1} L0,${s * 0.85} L${-s * 0.62},${-s * 0.1}Z" fill="${c}"/>` +
    `<path d="M0,${-s} L${s * 0.62},${-s * 0.1} L0,${-s * 0.1}Z" fill="${c2 || '#ffffff66'}"/>` +
    `<path d="M0,${s * 0.85} Q${s * 0.5},${s * 1.2} ${s * 0.15},${s * 1.55}" stroke="#5a4a7a" stroke-width="${s * 0.06}" fill="none"/>` +
    `<path d="M${s * 0.3},${s * 1.12} l${s * 0.26},${-s * 0.12} l${-s * 0.04},${s * 0.3}Z" fill="#ff6b8a"/>`,
  tent: (s, c, c2) =>
    `<path d="M${-s},${s * 0.75} L0,${-s * 0.8} L${s},${s * 0.75}Z" fill="${c}"/>` +
    `<path d="M0,${-s * 0.8} L${s},${s * 0.75} L${s * 0.34},${s * 0.75}Z" fill="#00000022"/>` +
    `<path d="M${-s * 0.34},${s * 0.75} L0,${-s * 0.08} L${s * 0.34},${s * 0.75}Z" fill="${c2 || '#3d2c1e'}"/>` +
    `<line x1="0" y1="${-s * 0.8}" x2="0" y2="${-s * 1.08}" stroke="#6b4226" stroke-width="${s * 0.07}"/>` +
    `<path d="M0,${-s * 1.08} L${s * 0.42},${-s * 0.94} L0,${-s * 0.8}Z" fill="#ff6b8a"/>`,
  campfire: (s, c) =>
    `<g stroke="#7a4a2b" stroke-width="${s * 0.2}" stroke-linecap="round"><line x1="${-s * 0.7}" y1="${s * 0.72}" x2="${s * 0.6}" y2="${s * 0.42}"/><line x1="${s * 0.7}" y1="${s * 0.72}" x2="${-s * 0.6}" y2="${s * 0.42}"/></g>` +
    `<path d="M0,${-s * 0.95} Q${s * 0.62},${-s * 0.1} ${s * 0.42},${s * 0.42} Q${s * 0.2},${s * 0.72} 0,${s * 0.72} Q${-s * 0.2},${s * 0.72} ${-s * 0.42},${s * 0.42} Q${-s * 0.62},${-s * 0.1} 0,${-s * 0.95}Z" fill="${c || '#ff8a3d'}"/>` +
    `<path d="M0,${-s * 0.4} Q${s * 0.34},${s * 0.08} ${s * 0.2},${s * 0.45} Q0,${s * 0.66} ${-s * 0.2},${s * 0.45} Q${-s * 0.34},${s * 0.08} 0,${-s * 0.4}Z" fill="#ffd166"/>`,
  butterfly: (s, c, c2) =>
    `<g fill="${c}"><ellipse cx="${-s * 0.48}" cy="${-s * 0.3}" rx="${s * 0.5}" ry="${s * 0.36}" transform="rotate(-28 ${-s * 0.48} ${-s * 0.3})"/>` +
    `<ellipse cx="${s * 0.48}" cy="${-s * 0.3}" rx="${s * 0.5}" ry="${s * 0.36}" transform="rotate(28 ${s * 0.48} ${-s * 0.3})"/>` +
    `<ellipse cx="${-s * 0.4}" cy="${s * 0.34}" rx="${s * 0.4}" ry="${s * 0.3}" transform="rotate(24 ${-s * 0.4} ${s * 0.34})"/>` +
    `<ellipse cx="${s * 0.4}" cy="${s * 0.34}" rx="${s * 0.4}" ry="${s * 0.3}" transform="rotate(-24 ${s * 0.4} ${s * 0.34})"/></g>` +
    `<g fill="${c2 || '#ffffffaa'}"><circle cx="${-s * 0.55}" cy="${-s * 0.34}" r="${s * 0.13}"/><circle cx="${s * 0.55}" cy="${-s * 0.34}" r="${s * 0.13}"/></g>` +
    `<ellipse rx="${s * 0.13}" ry="${s * 0.55}" fill="#3a2c4d"/>` +
    `<path d="M0,${-s * 0.5} Q${-s * 0.4},${-s * 0.95} ${-s * 0.62},${-s * 0.9} M0,${-s * 0.5} Q${s * 0.4},${-s * 0.95} ${s * 0.62},${-s * 0.9}" stroke="#3a2c4d" stroke-width="${s * 0.07}" fill="none" stroke-linecap="round"/>`,
  lamp: (s, c) =>
    `<rect x="${-s * 0.07}" y="${-s * 0.3}" width="${s * 0.14}" height="${s * 1.25}" fill="#37415c"/>` +
    `<path d="M0,${-s * 0.3} Q0,${-s * 0.95} ${s * 0.55},${-s * 0.95}" stroke="#37415c" stroke-width="${s * 0.13}" fill="none"/>` +
    `<circle cx="${s * 0.62}" cy="${-s * 0.82}" r="${s * 0.34}" fill="${c || '#ffd166'}"/>` +
    `<circle cx="${s * 0.62}" cy="${-s * 0.82}" r="${s * 0.52}" fill="${c || '#ffd166'}" opacity=".22"/>` +
    `<rect x="${-s * 0.3}" y="${s * 0.9}" width="${s * 0.6}" height="${s * 0.14}" rx="${s * 0.05}" fill="#37415c"/>`,
  bench: (s, c) =>
    `<g fill="${c}"><rect x="${-s}" y="${-s * 0.55}" width="${s * 2}" height="${s * 0.2}" rx="${s * 0.09}"/>` +
    `<rect x="${-s}" y="${-s * 0.18}" width="${s * 2}" height="${s * 0.2}" rx="${s * 0.09}"/>` +
    `<rect x="${-s * 1.05}" y="${s * 0.28}" width="${s * 2.1}" height="${s * 0.22}" rx="${s * 0.09}"/></g>` +
    `<g fill="#37415c"><rect x="${-s * 0.85}" y="${s * 0.5}" width="${s * 0.16}" height="${s * 0.45}"/><rect x="${s * 0.69}" y="${s * 0.5}" width="${s * 0.16}" height="${s * 0.45}"/></g>`,
  cat: (s, c, c2) =>
    `<path d="M${s * 0.55},${s * 0.72} Q${s * 1.25},${s * 0.6} ${s * 1.1},${-s * 0.25}" stroke="${c}" stroke-width="${s * 0.24}" fill="none" stroke-linecap="round"/>` +
    `<ellipse cy="${s * 0.42}" rx="${s * 0.62}" ry="${s * 0.48}" fill="${c}"/>` +
    `<circle cy="${-s * 0.32}" r="${s * 0.48}" fill="${c}"/>` +
    `<path d="M${-s * 0.42},${-s * 0.62} L${-s * 0.34},${-s * 1.02} L${-s * 0.05},${-s * 0.74}Z" fill="${c}"/>` +
    `<path d="M${s * 0.42},${-s * 0.62} L${s * 0.34},${-s * 1.02} L${s * 0.05},${-s * 0.74}Z" fill="${c}"/>` +
    `<path d="M${-s * 0.34},${-s * 0.68} L${-s * 0.3},${-s * 0.9} L${-s * 0.14},${-s * 0.7}Z" fill="${c2 || '#ffb3c2'}"/>` +
    `<path d="M${s * 0.34},${-s * 0.68} L${s * 0.3},${-s * 0.9} L${s * 0.14},${-s * 0.7}Z" fill="${c2 || '#ffb3c2'}"/>` +
    `<circle cx="${-s * 0.18}" cy="${-s * 0.34}" r="${s * 0.07}" fill="#22304a"/><circle cx="${s * 0.18}" cy="${-s * 0.34}" r="${s * 0.07}" fill="#22304a"/>` +
    `<path d="M${-s * 0.07},${-s * 0.16} Q0,${-s * 0.08} ${s * 0.07},${-s * 0.16}" stroke="#22304a" stroke-width="${s * 0.05}" fill="none" stroke-linecap="round"/>`,
  pumpkin: (s, c) =>
    `<ellipse rx="${s * 0.85}" ry="${s * 0.68}" fill="${c}"/>` +
    `<ellipse rx="${s * 0.5}" ry="${s * 0.68}" fill="none" stroke="#00000026" stroke-width="${s * 0.08}"/>` +
    `<ellipse rx="${s * 0.2}" ry="${s * 0.68}" fill="none" stroke="#00000026" stroke-width="${s * 0.08}"/>` +
    `<path d="M${-s * 0.08},${-s * 0.62} Q0,${-s * 0.95} ${s * 0.28},${-s * 0.92} L${s * 0.16},${-s * 0.6}Z" fill="#4c8a3f"/>`,
  umbrella: (s, c, c2) =>
    `<path d="M${-s},${s * 0.1} A${s},${s * 0.95} 0 0,1 ${s},${s * 0.1} Q${s * 0.66},${-s * 0.14} ${s * 0.33},${s * 0.1} Q0,${-s * 0.14} ${-s * 0.33},${s * 0.1} Q${-s * 0.66},${-s * 0.14} ${-s},${s * 0.1}Z" fill="${c}"/>` +
    `<path d="M0,${-s * 0.85} L${s * 0.34},${s * 0.02} Q0,${-s * 0.2} ${-s * 0.34},${s * 0.02}Z" fill="${c2 || '#ffffff55'}"/>` +
    `<path d="M0,${-s * 0.9} L0,${s * 0.85} Q0,${s * 1.12} ${-s * 0.3},${s * 1.05}" stroke="#5a4632" stroke-width="${s * 0.1}" fill="none" stroke-linecap="round"/>`,
  jar: (s, c, c2) =>
    `<path d="M${-s * 0.42},${-s * 0.55} L${s * 0.42},${-s * 0.55} L${s * 0.55},${s * 0.55} Q${s * 0.55},${s * 0.85} ${s * 0.25},${s * 0.85} L${-s * 0.25},${s * 0.85} Q${-s * 0.55},${s * 0.85} ${-s * 0.55},${s * 0.55}Z" fill="${c}"/>` +
    `<rect x="${-s * 0.46}" y="${-s * 0.82}" width="${s * 0.92}" height="${s * 0.3}" rx="${s * 0.08}" fill="${c2 || '#8a5a2b'}"/>` +
    `<rect x="${-s * 0.34}" y="${-s * 0.05}" width="${s * 0.68}" height="${s * 0.44}" rx="${s * 0.08}" fill="#fff7e0"/>` +
    `<circle cy="${s * 0.17}" r="${s * 0.14}" fill="${c2 || '#d64550'}"/>`,
  cake: (s, c, c2) =>
    `<rect x="${-s * 0.85}" y="${s * 0.05}" width="${s * 1.7}" height="${s * 0.62}" rx="${s * 0.1}" fill="${c}"/>` +
    `<path d="M${-s * 0.85},${s * 0.18} Q${-s * 0.55},${s * 0.48} ${-s * 0.3},${s * 0.18} Q0,${s * 0.52} ${s * 0.3},${s * 0.18} Q${s * 0.55},${s * 0.48} ${s * 0.85},${s * 0.18} L${s * 0.85},${s * 0.02} L${-s * 0.85},${s * 0.02}Z" fill="${c2 || '#ffffff'}"/>` +
    `<rect x="${-s * 0.07}" y="${-s * 0.62}" width="${s * 0.14}" height="${s * 0.6}" rx="${s * 0.05}" fill="#ff8fab"/>` +
    `<path d="M0,${-s * 1.02} Q${s * 0.2},${-s * 0.78} 0,${-s * 0.64} Q${-s * 0.2},${-s * 0.78} 0,${-s * 1.02}Z" fill="#ffb84d"/>` +
    `<ellipse cy="${s * 0.78}" rx="${s * 1.02}" ry="${s * 0.14}" fill="#d9d4ea"/>`,
  sign: (s, c, c2) =>
    `<rect x="${-s * 0.08}" y="${-s * 0.2}" width="${s * 0.16}" height="${s * 1.1}" fill="#7a4a2b"/>` +
    `<rect x="${-s * 0.85}" y="${-s * 0.85}" width="${s * 1.7}" height="${s * 0.72}" rx="${s * 0.12}" fill="${c}"/>` +
    `<path d="${starPath(s * 0.3)}" transform="translate(${-s * 0.42},${-s * 0.49})" fill="${c2 || '#ffd166'}"/>` +
    `<g stroke="${c2 || '#ffd166'}" stroke-width="${s * 0.11}" stroke-linecap="round"><line x1="${-s * 0.02}" y1="${-s * 0.62}" x2="${s * 0.62}" y2="${-s * 0.62}"/><line x1="${-s * 0.02}" y1="${-s * 0.36}" x2="${s * 0.45}" y2="${-s * 0.36}"/></g>`,
  fence: (s, c) => {
    let posts = '';
    for (let i = 0; i < 5; i++) {
      const x = -s + i * s * 0.5;
      posts += `<path d="M${x - s * 0.13},${s * 0.6} L${x - s * 0.13},${-s * 0.42} L${x},${-s * 0.68} L${x + s * 0.13},${-s * 0.42} L${x + s * 0.13},${s * 0.6}Z" fill="${c}"/>`;
    }
    return posts + `<rect x="${-s * 1.1}" y="${-s * 0.18}" width="${s * 2.2}" height="${s * 0.16}" fill="${c}"/><rect x="${-s * 1.1}" y="${s * 0.28}" width="${s * 2.2}" height="${s * 0.16}" fill="${c}"/>`;
  },
  rock: (s, c) =>
    `<path d="M${-s * 0.9},${s * 0.55} L${-s * 0.55},${-s * 0.3} L${-s * 0.05},${-s * 0.62} L${s * 0.55},${-s * 0.35} L${s * 0.9},${s * 0.55}Z" fill="${c}"/>` +
    `<path d="M${-s * 0.55},${-s * 0.3} L${-s * 0.05},${-s * 0.62} L${s * 0.1},${s * 0.55} L${-s * 0.35},${s * 0.55}Z" fill="#ffffff2e"/>`,
  anchor: (s, c) =>
    `<g stroke="${c}" stroke-width="${s * 0.17}" fill="none" stroke-linecap="round">` +
    `<line x1="0" y1="${-s * 0.55}" x2="0" y2="${s * 0.75}"/><line x1="${-s * 0.5}" y1="${-s * 0.28}" x2="${s * 0.5}" y2="${-s * 0.28}"/>` +
    `<path d="M${-s * 0.85},${s * 0.1} Q${-s * 0.8},${s * 0.85} 0,${s * 0.85} Q${s * 0.8},${s * 0.85} ${s * 0.85},${s * 0.1}"/></g>` +
    `<circle cy="${-s * 0.78}" r="${s * 0.24}" fill="none" stroke="${c}" stroke-width="${s * 0.15}"/>` +
    `<path d="M${-s * 0.85},${-s * 0.22} L${-s * 0.6},${s * 0.18} L${-s * 1.08},${s * 0.2}Z" fill="${c}"/>` +
    `<path d="M${s * 0.85},${-s * 0.22} L${s * 0.6},${s * 0.18} L${s * 1.08},${s * 0.2}Z" fill="${c}"/>`,
  flag: (s, c, c2) =>
    `<line x1="${-s * 0.5}" y1="${-s}" x2="${-s * 0.5}" y2="${s}" stroke="#5a4632" stroke-width="${s * 0.1}" stroke-linecap="round"/>` +
    `<path d="M${-s * 0.5},${-s * 0.95} Q${s * 0.15},${-s * 1.18} ${s * 0.85},${-s * 0.88} Q${s * 0.2},${-s * 0.6} ${-s * 0.5},${-s * 0.38}Z" fill="${c}"/>` +
    `<circle cx="${s * 0.08}" cy="${-s * 0.78}" r="${s * 0.17}" fill="${c2 || '#ffffff'}"/>`,
  clock: (s, c, c2) =>
    `<circle r="${s * 0.85}" fill="${c}"/><circle r="${s * 0.68}" fill="#fff7e0"/>` +
    `<g stroke="#37415c" stroke-width="${s * 0.09}" stroke-linecap="round"><line x1="0" y1="0" x2="0" y2="${-s * 0.48}"/><line x1="0" y1="0" x2="${s * 0.36}" y2="${s * 0.14}"/></g>` +
    `<circle r="${s * 0.09}" fill="${c2 || '#d64550'}"/>` +
    `<g fill="#37415c"><circle cy="${-s * 0.56}" r="${s * 0.05}"/><circle cx="${s * 0.56}" r="${s * 0.05}"/><circle cy="${s * 0.56}" r="${s * 0.05}"/><circle cx="${-s * 0.56}" r="${s * 0.05}"/></g>`,
  train: (s, c, c2) =>
    `<rect x="${-s * 1.15}" y="${-s * 0.55}" width="${s * 1.7}" height="${s * 0.85}" rx="${s * 0.14}" fill="${c}"/>` +
    `<path d="M${s * 0.55},${-s * 0.55} L${s * 1.2},${-s * 0.1} L${s * 1.2},${s * 0.3} L${s * 0.55},${s * 0.3}Z" fill="${c}"/>` +
    `<rect x="${-s * 1.0}" y="${-s * 0.95}" width="${s * 0.34}" height="${s * 0.45}" rx="${s * 0.06}" fill="#37415c"/>` +
    `<g fill="#ffe9a8"><rect x="${-s * 0.95}" y="${-s * 0.38}" width="${s * 0.36}" height="${s * 0.36}" rx="${s * 0.06}"/><rect x="${-s * 0.42}" y="${-s * 0.38}" width="${s * 0.36}" height="${s * 0.36}" rx="${s * 0.06}"/><rect x="${s * 0.12}" y="${-s * 0.38}" width="${s * 0.36}" height="${s * 0.36}" rx="${s * 0.06}"/></g>` +
    `<rect x="${-s * 1.15}" y="${s * 0.12}" width="${s * 2.35}" height="${s * 0.18}" fill="${c2 || '#ffd166'}"/>` +
    `<g fill="#2b3350"><circle cx="${-s * 0.8}" cy="${s * 0.55}" r="${s * 0.24}"/><circle cx="${-s * 0.1}" cy="${s * 0.55}" r="${s * 0.24}"/><circle cx="${s * 0.75}" cy="${s * 0.55}" r="${s * 0.24}"/></g>` +
    `<g fill="#8fa3c7"><circle cx="${-s * 0.8}" cy="${s * 0.55}" r="${s * 0.1}"/><circle cx="${-s * 0.1}" cy="${s * 0.55}" r="${s * 0.1}"/><circle cx="${s * 0.75}" cy="${s * 0.55}" r="${s * 0.1}"/></g>`,
  coral: (s, c) =>
    `<g stroke="${c}" stroke-width="${s * 0.24}" stroke-linecap="round" fill="none">` +
    `<path d="M0,${s * 0.85} L0,${-s * 0.2}"/><path d="M0,${s * 0.25} Q${-s * 0.55},${s * 0.1} ${-s * 0.62},${-s * 0.5}"/>` +
    `<path d="M0,${s * 0.05} Q${s * 0.55},${-s * 0.05} ${s * 0.6},${-s * 0.7}"/><path d="M0,${-s * 0.2} Q${-s * 0.25},${-s * 0.6} ${-s * 0.15},${-s * 0.9}"/></g>` +
    `<g fill="${c}"><circle cx="${-s * 0.62}" cy="${-s * 0.55}" r="${s * 0.17}"/><circle cx="${s * 0.6}" cy="${-s * 0.75}" r="${s * 0.17}"/><circle cx="${-s * 0.15}" cy="${-s * 0.95}" r="${s * 0.17}"/></g>`,
  seaweed: (s, c) =>
    `<path d="M${-s * 0.3},${s * 0.9} Q${-s * 0.7},${s * 0.2} ${-s * 0.3},${-s * 0.5} Q${-s * 0.05},${-s * 0.85} ${-s * 0.3},${-s * 1.05} Q${s * 0.15},${-s * 0.6} ${s * 0.05},${-s * 0.1} Q${-s * 0.05},${s * 0.4} ${s * 0.05},${s * 0.9}Z" fill="${c}"/>` +
    `<path d="M${s * 0.42},${s * 0.9} Q${s * 0.15},${s * 0.3} ${s * 0.45},${-s * 0.35} Q${s * 0.75},${s * 0.25} ${s * 0.68},${s * 0.9}Z" fill="${c}" opacity=".75"/>`,
  bubble: (s, c) =>
    `<circle r="${s * 0.6}" fill="${c}" opacity=".28"/><circle r="${s * 0.6}" fill="none" stroke="${c}" stroke-width="${s * 0.09}" opacity=".8"/>` +
    `<ellipse cx="${-s * 0.22}" cy="${-s * 0.26}" rx="${s * 0.16}" ry="${s * 0.1}" fill="#ffffff" opacity=".85" transform="rotate(-30 ${-s * 0.22} ${-s * 0.26})"/>`,
  awning: (s, c, c2) => {
    let stripes = '';
    for (let i = 0; i < 6; i++) {
      const x = -s + i * (s / 3);
      stripes += `<path d="M${P(x)},${-s * 0.5} L${P(x + s / 3)},${-s * 0.5} L${P(x + s / 3 + s * 0.08)},${s * 0.28} A${s * 0.19},${s * 0.19} 0 0,1 ${P(x - s * 0.02)},${s * 0.28}Z" fill="${i % 2 ? (c2 || '#ffffff') : c}"/>`;
    }
    return stripes;
  },
  crate: (s, c, c2) =>
    `<rect x="${-s * 0.8}" y="${-s * 0.6}" width="${s * 1.6}" height="${s * 1.2}" rx="${s * 0.07}" fill="${c}"/>` +
    `<g stroke="${c2 || '#00000030'}" stroke-width="${s * 0.11}"><line x1="${-s * 0.8}" y1="${-s * 0.18}" x2="${s * 0.8}" y2="${-s * 0.18}"/><line x1="${-s * 0.8}" y1="${s * 0.24}" x2="${s * 0.8}" y2="${s * 0.24}"/><line x1="${-s * 0.8}" y1="${-s * 0.6}" x2="${s * 0.8}" y2="${s * 0.6}"/><line x1="${s * 0.8}" y1="${-s * 0.6}" x2="${-s * 0.8}" y2="${s * 0.6}"/></g>`,
  apple: (s, c) =>
    `<path d="M0,${-s * 0.42} Q${s * 0.62},${-s * 0.85} ${s * 0.72},${-s * 0.1} Q${s * 0.8},${s * 0.62} ${s * 0.3},${s * 0.82} Q0,${s * 0.66} ${-s * 0.3},${s * 0.82} Q${-s * 0.8},${s * 0.62} ${-s * 0.72},${-s * 0.1} Q${-s * 0.62},${-s * 0.85} 0,${-s * 0.42}Z" fill="${c}"/>` +
    `<path d="M0,${-s * 0.45} Q${s * 0.08},${-s * 0.85} ${s * 0.34},${-s * 0.95}" stroke="#6b4226" stroke-width="${s * 0.11}" fill="none" stroke-linecap="round"/>` +
    `<path d="M${s * 0.14},${-s * 0.78} Q${s * 0.62},${-s * 1.0} ${s * 0.78},${-s * 0.62} Q${s * 0.4},${-s * 0.48} ${s * 0.14},${-s * 0.78}Z" fill="#4cb56e"/>` +
    `<ellipse cx="${-s * 0.34}" cy="${-s * 0.18}" rx="${s * 0.15}" ry="${s * 0.3}" fill="#ffffff" opacity=".4" transform="rotate(-18 ${-s * 0.34} ${-s * 0.18})"/>`,
  snowman: (s, c, c2) =>
    `<circle cy="${s * 0.5}" r="${s * 0.62}" fill="${c}"/><circle cy="${-s * 0.42}" r="${s * 0.44}" fill="${c}"/>` +
    `<rect x="${-s * 0.52}" y="${-s * 0.92}" width="${s * 1.04}" height="${s * 0.14}" rx="${s * 0.06}" fill="#37415c"/>` +
    `<rect x="${-s * 0.34}" y="${-s * 1.3}" width="${s * 0.68}" height="${s * 0.42}" rx="${s * 0.06}" fill="#37415c"/>` +
    `<circle cx="${-s * 0.16}" cy="${-s * 0.5}" r="${s * 0.06}" fill="#22304a"/><circle cx="${s * 0.16}" cy="${-s * 0.5}" r="${s * 0.06}" fill="#22304a"/>` +
    `<path d="M0,${-s * 0.4} L${s * 0.42},${-s * 0.3} L0,${-s * 0.24}Z" fill="#ff8a3d"/>` +
    `<path d="M${-s * 0.4},${-s * 0.05} Q0,${s * 0.16} ${s * 0.4},${-s * 0.05} L${s * 0.4},${s * 0.14} Q0,${s * 0.36} ${-s * 0.4},${s * 0.14}Z" fill="${c2 || '#d64550'}"/>` +
    `<circle cy="${s * 0.44}" r="${s * 0.07}" fill="#22304a"/><circle cy="${s * 0.72}" r="${s * 0.07}" fill="#22304a"/>`,
  gift: (s, c, c2) =>
    `<rect x="${-s * 0.72}" y="${-s * 0.28}" width="${s * 1.44}" height="${s * 1.05}" rx="${s * 0.08}" fill="${c}"/>` +
    `<rect x="${-s * 0.82}" y="${-s * 0.62}" width="${s * 1.64}" height="${s * 0.4}" rx="${s * 0.08}" fill="${c}"/>` +
    `<rect x="${-s * 0.14}" y="${-s * 0.62}" width="${s * 0.28}" height="${s * 1.39}" fill="${c2 || '#ffd166'}"/>` +
    `<ellipse cx="${-s * 0.3}" cy="${-s * 0.82}" rx="${s * 0.34}" ry="${s * 0.2}" fill="none" stroke="${c2 || '#ffd166'}" stroke-width="${s * 0.13}" transform="rotate(-24 ${-s * 0.3} ${-s * 0.82})"/>` +
    `<ellipse cx="${s * 0.3}" cy="${-s * 0.82}" rx="${s * 0.34}" ry="${s * 0.2}" fill="none" stroke="${c2 || '#ffd166'}" stroke-width="${s * 0.13}" transform="rotate(24 ${s * 0.3} ${-s * 0.82})"/>`,
};

export function drawItem(item) {
  const fn = DRAW[item.k];
  if (!fn) return '';
  const flip = item.f ? -1 : 1;
  const rot = item.r || 0;
  return `<g transform="translate(${item.x},${item.y}) rotate(${rot}) scale(${flip},1)">${fn(item.s, item.c, item.c2)}</g>`;
}

export const KINDS = Object.keys(DRAW);
