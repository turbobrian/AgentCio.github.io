// One subject, an eye that looks back, drawn once per style. Each entry returns SVG or HTML.
// Anything with class "iris" follows the pointer; --m is how far, in drawing units.
const ART = {};
{
const N = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const r1 = (v) => Math.round(v * 10) / 10;
const rng = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const svg = (w, h, inner, extra = '') => `<svg viewBox="0 0 ${w} ${h}" ${extra}>${inner}</svg>`;
const pol = (cx, cy, r, deg) => { const a = (deg * Math.PI) / 180; return [r1(cx + r * Math.cos(a)), r1(cy + r * Math.sin(a))]; };
const star = (cx, cy, R, r, n, rot = -90) => 'M' + Array.from({ length: n * 2 }, (_, i) => pol(cx, cy, i % 2 ? r : R, rot + (i * 180) / n).join(' ')).join('L') + 'Z';
const spark = (x, y, s) => `M${x} ${y - s}Q${x} ${y} ${x + s} ${y}Q${x} ${y} ${x} ${y + s}Q${x} ${y} ${x - s} ${y}Q${x} ${y} ${x} ${y - s}Z`;
const almond = (cx, cy, w, h) => `M${cx - w} ${cy}Q${cx} ${cy - h * 2} ${cx + w} ${cy}Q${cx} ${cy + h * 2} ${cx - w} ${cy}Z`;

// Shading of an engraved or photographed eye. x in -1.5..1.5, y in -1..1, returns darkness 0..1.
function shade(x, y) {
  const up = 0.66 * (1 - (x / 1.3) ** 2), lo = -0.5 * (1 - (x / 1.3) ** 2), v = -y;
  const ang = Math.atan2(y, x), r = Math.hypot(x, y + 0.04);
  if (Math.abs(x) < 1.3 && v < up && v > lo) {
    let d = 0.05 + 0.38 * Math.max(0, Math.abs(x) - 0.55) + Math.max(0, 0.34 - (up - v) * 1.5);
    if (r < 0.5) {
      d = 0.42 + 0.2 * Math.sin(ang * 26) * (r > 0.24) + (r > 0.42 ? 0.34 : 0) + (up - v < 0.2 ? 0.22 : 0) - (y > 0.05 ? 0.16 : 0);
      if (r < 0.22) d = 1;
      if (Math.hypot(x + 0.15, y + 0.2) < 0.095) d = 0;
    }
    return Math.min(1, Math.max(0, d));
  }
  const over = v - up;
  if (Math.abs(x) < 1.34 && over >= 0 && over < 0.09) return 1;
  if (Math.abs(x) < 1.25 && over > 0 && over < 0.27 && Math.sin((x * 1.25 + over * x * 1.1) * 26) > 0.35) return 0.85;
  const crease = Math.abs(v - (0.93 * (1 - (x / 1.65) ** 2)));
  let d = 0.2 + 0.12 * Math.abs(x) + (v < lo && v > lo - 0.09 ? 0.42 : 0);
  if (crease < 0.05) d = 0.72;
  else if (v > 0 && over > 0 && v < 0.93 * (1 - (x / 1.65) ** 2)) d = 0.32;
  return Math.min(1, d);
}

/* House Style has no picture: a faint network drifts behind the page instead (site.js) */
ART.house = { bg: () => '<canvas class="field"></canvas>', art: () => '' };

/* Claymorphism: a squashy eyeball creature on a clay plinth */
ART.claymorphism = { art: () => svg(600, 600, `<defs>
<radialGradient id="a" cx=".36" cy=".28" r=".85"><stop stop-color="#fff"/><stop offset=".6" stop-color="#fbeee6"/><stop offset="1" stop-color="#e3b9ad"/></radialGradient>
<radialGradient id="b" cx=".35" cy=".25" r=".9"><stop stop-color="#ffb09c"/><stop offset=".55" stop-color="#ff8069"/><stop offset="1" stop-color="#d9543f"/></radialGradient>
<radialGradient id="c" cx=".35" cy=".28" r=".85"><stop stop-color="#a3dcff"/><stop offset=".6" stop-color="#5aa9f2"/><stop offset="1" stop-color="#3373c4"/></radialGradient>
<radialGradient id="d" cx=".35" cy=".25" r=".9"><stop stop-color="#5e4a78"/><stop offset="1" stop-color="#2a1b3d"/></radialGradient>
<radialGradient id="e" cx=".35" cy=".25" r=".9"><stop stop-color="#fff0ae"/><stop offset=".6" stop-color="#ffd25e"/><stop offset="1" stop-color="#e8a52e"/></radialGradient>
<radialGradient id="f" cx=".35" cy=".2" r=".95"><stop stop-color="#d6f5dc"/><stop offset=".6" stop-color="#98dfae"/><stop offset="1" stop-color="#5eb47c"/></radialGradient>
<radialGradient id="s"><stop stop-color="#b56a5a" stop-opacity=".55"/><stop offset="1" stop-color="#b56a5a" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="300" cy="556" rx="270" ry="38" fill="url(#s)"/>
<rect x="110" y="478" width="380" height="76" rx="38" fill="url(#f)"/><ellipse cx="300" cy="490" rx="150" ry="18" fill="#4e9d6b" opacity=".45"/>
<rect x="212" y="424" width="58" height="72" rx="29" fill="url(#b)"/><rect x="330" y="424" width="58" height="72" rx="29" fill="url(#b)"/>
<circle cx="300" cy="268" r="186" fill="url(#a)"/>
<g class="iris" style="--m:34"><circle cx="300" cy="286" r="96" fill="url(#c)"/><circle cx="300" cy="286" r="50" fill="url(#d)"/><ellipse cx="268" cy="250" rx="24" ry="19" fill="#fff" opacity=".95" transform="rotate(-30 268 250)"/><circle cx="326" cy="316" r="9" fill="#fff" opacity=".7"/></g>
<path d="M108 238C96 128 190 62 300 62S504 128 492 238C494 262 470 268 456 246C420 196 364 178 300 178S180 196 144 246C130 268 106 262 108 238Z" fill="url(#b)"/>
<path d="M172 142Q220 92 292 90" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" opacity=".5"/>
<circle cx="84" cy="420" r="44" fill="url(#e)"/><circle cx="534" cy="120" r="34" fill="url(#c)"/><path d="M516 372c-22-26-58 2-38 32 10 16 30 26 38 36 8-10 28-20 38-36 20-30-16-58-38-32Z" fill="url(#b)"/>`) };

/* Cybercore: a wireframe eye, plotted */
ART.cybercore = {
  art: () => svg(600, 600, `<g fill="none" stroke="#0a0c12">
${N(9, (i) => `<ellipse cx="300" cy="300" rx="${r1(262 * Math.sin(((i + 1) * Math.PI) / 18))}" ry="262" stroke-width="1.3"/>`)}
${N(11, (i) => { const y = -220 + i * 44, w = Math.sqrt(262 ** 2 - y * y); return `<ellipse cx="300" cy="${300 + y}" rx="${r1(w)}" ry="${r1(w * 0.12)}" stroke-width="1"/>`; })}
<circle cx="300" cy="300" r="262" stroke-width="3"/><circle cx="300" cy="300" r="286" stroke-dasharray="2 10" stroke-width="10"/></g>
<path d="${almond(300, 300, 296, 118)}" fill="#cfd6df" stroke="#0a0c12" stroke-width="3"/>
<g class="iris" style="--m:26"><circle cx="300" cy="300" r="104" fill="#0a0c12"/>
${N(4, (k) => N(30, (i) => { const [x, y] = pol(300, 300, 52 + k * 13, i * 12 + k * 6); return `<circle cx="${x}" cy="${y}" r="${2 + k * 0.6}" fill="${k === 3 ? '#fff' : '#c6ff1a'}"/>`; }))}
<circle cx="300" cy="300" r="34" fill="#c6ff1a"/><path d="${spark(300, 300, 28)}" fill="#0a0c12"/></g>
<path d="${spark(80, 96, 62)}M0 0" fill="#0a0c12"/><path d="${spark(526, 502, 46)}" fill="#2a3bff"/><path d="${spark(516, 84, 24)}" fill="#0a0c12"/>
<path d="M4 300H-20M596 300H620M300 4V-20M300 596V620" stroke="#0a0c12" stroke-width="3"/>`),
  bg: () => svg(1200, 800, `${N(40, (i) => `<path d="M${i * 32} 0V800M0 ${i * 32}H1200" stroke="#0a0c12" stroke-opacity=".09"/>`)}`, 'preserveAspectRatio="xMidYMin slice"'),
};

/* Neo-Brutalism */
ART['neo-brutalism'] = { art: () => svg(600, 560, `<path d="${star(312, 292, 268, 206, 16)}" fill="#000"/><path d="${star(300, 280, 268, 206, 16)}" fill="#ff5ca8" stroke="#000" stroke-width="8" stroke-linejoin="round"/>
<g stroke="#000" stroke-width="16" stroke-linecap="square">${[[-150, -88], [-82, -122], [0, -134], [82, -122], [150, -88]].map(([x, y]) => `<path d="M${300 + x} ${280 + y}L${300 + x * 1.28} ${280 + y * 1.5}"/>`).join('')}</g>
<path d="${almond(312, 294, 232, 126)}" fill="#000"/><path d="${almond(300, 280, 232, 126)}" fill="#fff" stroke="#000" stroke-width="10"/>
<g class="iris" style="--m:30"><circle cx="300" cy="280" r="92" fill="#2f6bff" stroke="#000" stroke-width="10"/><circle cx="300" cy="280" r="42"/><rect x="306" y="222" width="38" height="38" fill="#fff" stroke="#000" stroke-width="6"/></g>
<g transform="rotate(12 500 470)"><rect x="446" y="426" width="110" height="80" fill="#000"/><rect x="436" y="416" width="110" height="80" fill="#4be08a" stroke="#000" stroke-width="8"/><path d="M478 440q0-14 14-14t14 14q0 10-14 14v10M491 478v4" fill="none" stroke="#000" stroke-width="10"/></g>`) };

/* Surrealism: an eye risen from the plain, with a door for a pupil */
ART.surrealism = {
  bg: () => svg(1600, 1000, `<defs><linearGradient id="a" x2="0" y2="1"><stop stop-color="#1f5f78"/><stop offset=".42" stop-color="#e9a07a"/><stop offset=".66" stop-color="#fbd79c"/></linearGradient><linearGradient id="b" x2="0" y2="1"><stop stop-color="#d98a4e"/><stop offset="1" stop-color="#a94f35"/></linearGradient>
<radialGradient id="i" cx=".5" cy=".45"><stop stop-color="#5fc0bb"/><stop offset=".7" stop-color="#1f7f86"/><stop offset="1" stop-color="#0d4452"/></radialGradient><linearGradient id="w" x2="0" y2="1"><stop stop-color="#fffdf4"/><stop offset="1" stop-color="#e7bfa6"/></linearGradient><linearGradient id="l" x2="1" y2="1"><stop stop-color="#f6bf9d"/><stop offset="1" stop-color="#b2553f"/></linearGradient><clipPath id="k"><path d="M900 520Q1160 250 1420 520Q1160 720 900 520Z"/></clipPath></defs>
<rect width="1600" height="1000" fill="url(#a)"/>
<g fill="#fff3df" opacity=".75"><path d="M1130 190h210q-6-34-44-30-16-42-62-28-40-10-50 26-46-2-54 32Z"/><path d="M640 130h170q-4-26-36-24-14-32-50-22-34-8-40 20-38 0-44 26Z"/></g>
<path d="M0 690L200 610 330 680 520 640 700 690H1600V720H0Z" fill="#a4586a" opacity=".6"/><rect y="690" width="1600" height="310" fill="url(#b)"/>
<path d="M930 745L200 1000H1500L1390 745Z" fill="#6d2c33" opacity=".5"/>
<path d="M880 530Q1160 170 1440 530Q1420 700 1300 750H1020Q900 700 880 530Z" fill="url(#l)"/><path d="M900 520Q1160 250 1420 520Q1160 720 900 520Z" fill="url(#w)"/>
<g clip-path="url(#k)"><g class="iris" style="--m:26"><circle cx="1160" cy="500" r="112" fill="url(#i)"/>${N(36, (i) => `<path d="M${pol(1160, 500, 70, i * 10)}L${pol(1160, 500, 106, i * 10 + 3)}" stroke="#bfeee2" stroke-opacity=".5" stroke-width="3"/>`)}
<path d="M1126 570V482a34 34 0 0 1 68 0V570Z" fill="#160b1c"/><path d="M1194 570V482a34 34 0 0 0-20-31V590Z" fill="#c8452f"/><circle cx="1181" cy="522" r="3.5" fill="#fbd79c"/><path d="M1126 570L1174 590 1194 570Z" fill="#fbd79c"/></g></g>
<path d="M880 530Q1160 200 1440 530Q1160 290 880 530Z" fill="#33163a"/>
<g stroke="#33163a" stroke-width="7" stroke-linecap="round"><path d="M1040 800L1118 574M1078 808L1152 580"/>${N(8, (i) => `<path d="M${1046 + i * 9.6} ${782 - i * 27}l36 6" stroke-width="5"/>`)}</g>
<g fill="#33163a"><circle cx="770" cy="812" r="9"/><path d="M760 824h20l5 40h-7l-2 34h-12l-2-34h-7Z"/><path d="M762 898L520 960 536 966 778 898Z" opacity=".5"/></g>
<g><path d="M1498 330q40-52 80 0q-40 38-80 0Z" fill="#fff3df"/><circle cx="1538" cy="330" r="15" fill="#33163a"/></g>`, 'preserveAspectRatio="xMaxYMax slice"'),
  art: () => '', // on the home page the scene is the backdrop
};
ART.surrealism.small = () => ART.surrealism.bg().replace('viewBox="0 0 1600 1000"', 'viewBox="850 220 620 620"').replace('<svg ', '<svg style="overflow:hidden;border-radius:50%" ');

/* Y2K */
ART['y2k-aesthetic'] = { art: () => svg(600, 600, `<defs><linearGradient id="a" x2=".3" y2="1"><stop stop-color="#fff"/><stop offset=".28" stop-color="#a9b8cc"/><stop offset=".46" stop-color="#f7fbff"/><stop offset=".56" stop-color="#5b6d8a"/><stop offset=".78" stop-color="#d7e2f0"/><stop offset="1" stop-color="#7f90ab"/></linearGradient>
<radialGradient id="b" cx=".5" cy=".85" r=".9"><stop stop-color="#8ff3ff"/><stop offset=".5" stop-color="#1b9df2"/><stop offset="1" stop-color="#0a43a8"/></radialGradient><radialGradient id="c" cx=".5" cy=".8" r=".8"><stop stop-color="#ffd1ee"/><stop offset=".6" stop-color="#ff5cb8"/><stop offset="1" stop-color="#b81580"/></radialGradient>
<linearGradient id="g" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity=".05"/></linearGradient><radialGradient id="w" cx=".5" cy=".7"><stop stop-color="#fff"/><stop offset="1" stop-color="#cfe3f7"/></radialGradient></defs>
<g fill="none" stroke="url(#a)"><ellipse cx="300" cy="300" rx="286" ry="112" stroke-width="20" transform="rotate(-24 300 300)"/></g>
<circle cx="300" cy="300" r="212" fill="url(#a)"/><circle cx="300" cy="300" r="180" fill="url(#w)"/>
<g class="iris" style="--m:26"><circle cx="300" cy="300" r="118" fill="url(#b)"/><circle cx="300" cy="300" r="118" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3"/><circle cx="300" cy="306" r="52" fill="#071b4d"/><ellipse cx="300" cy="238" rx="78" ry="42" fill="url(#g)"/></g>
<path d="M130 250A180 180 0 0 1 470 250Q300 190 130 250Z" fill="url(#g)" opacity=".7"/>
<path d="M39 416A286 112 -24 0 0 561 184" fill="none" stroke="url(#a)" stroke-width="22"/>
${[[92, 128, 46, 'c'], [506, 452, 62, 'c'], [470, 74, 28, 'b'], [118, 498, 34, 'b'], [180, 556, 16, 'c'], [560, 340, 15, 'b']].map(([x, y, r, f]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${f})"/><ellipse cx="${x}" cy="${y - r * 0.48}" rx="${r * 0.62}" ry="${r * 0.34}" fill="url(#g)"/>`).join('')}
<path d="${spark(196, 92, 44)}" fill="#fff"/><path d="${spark(546, 226, 26)}" fill="#fff"/><path d="${spark(60, 330, 24)}" fill="#fff"/>`) };

/* Pixel Art */
ART['pixel-art'] = {
  art: () => { const map = [
'..........kkkkkkkk..........', '......kkkkppppppppkkkk......', '....kkppppPPPPPPPPppppkk....', '...kpppPPPkkkkkkkkPPPpppk...', '..kppPPkkkwwwwwwwwkkkPPppk..', '.kppPkkwwwwwwwwwwwwwwkkPppk.', '.kpkkwwwwwwwwwwwwwwwwwwkkpk.', 'kkkwwwwwwwwwwwwwwwwwwwwwwkkk', 'kksswwwwwwwwwwwwwwwwwwwwsskk', '.kkssswwwwwwwwwwwwwwwwssskk.', '...kksssswwwwwwwwwwsssskk...', '.....kkkssssssssssssskk.....', '........kkkkkkkkkkkkk.......'];
    const iris = ['..bbbb..', '.bBBBBb.', 'bBwwkkBb', 'bBwwkkBb', 'bBkkkkBb', 'bBkkkkCb', '.bBCCCb.', '..bbbb..'];
    const C = { k: '#0d1026', p: '#ff7a59', P: '#c94a4a', w: '#fff6d6', s: '#c9b9b0', b: '#0f5f8f', B: '#2fb6d9', C: '#8ff0e0', g: '#1d5a4a' };
    const draw = (m, ox, oy) => m.map((row, y) => [...row].map((c, x) => (C[c] ? `<rect x="${ox + x}" y="${oy + y}" width="1.02" height="1.02" fill="${C[c]}"/>` : '')).join('')).join('');
    const R = rng(4);
    return svg(34, 30, `${N(34, () => `<rect x="${Math.floor(R() * 34)}" y="${Math.floor(R() * 20)}" width="${R() > 0.8 ? 1 : 0.5}" height="${R() > 0.8 ? 1 : 0.5}" fill="${R() > 0.5 ? '#fff6d6' : '#7f8fd6'}"/>`)}
${draw(['...gg....gg.....g...', '..gggg..gggg...ggg..', 'gggggggggggggggggggg'].map((r) => (r + r).slice(0, 34)), 0, 21)}
<rect y="24" width="34" height="6" fill="#2f7d4f"/><rect y="24" width="34" height="1" fill="#7ad86b"/>${N(17, (i) => `<rect x="${i * 2 + (i % 3)}" y="${26 + (i % 3)}" width="1" height="1" fill="#205c41"/>`)}
<rect x="12" y="19" width="2" height="5" fill="#0d1026"/><rect x="20" y="19" width="2" height="5" fill="#0d1026"/><rect x="11" y="23" width="3" height="1" fill="#ff7a59"/><rect x="20" y="23" width="3" height="1" fill="#ff7a59"/>
<g>${draw(map, 3, 7)}</g><g class="iris" style="--m:2">${draw(iris, 13, 10)}</g>
<g class="hop"><rect x="27" y="4" width="4" height="4" fill="#0d1026"/><rect x="27.5" y="4.5" width="3" height="3" fill="#ffb238"/><rect x="28.5" y="5" width="1" height="1" fill="#0d1026"/><rect x="28.5" y="6.5" width="1" height=".5" fill="#0d1026"/></g>`, 'shape-rendering="crispEdges"'); },
};

/* Synthwave: the sun is the iris, the horizon is the lid */
ART.synthwave = { art: () => { const R = rng(11);
  return svg(1600, 620, `<defs><linearGradient id="a" x2="0" y2="1"><stop stop-color="#12062e"/><stop offset=".7" stop-color="#5a1a7a"/><stop offset="1" stop-color="#ff3fa4"/></linearGradient><linearGradient id="b" x2="0" y2="1"><stop stop-color="#ffe45e"/><stop offset=".5" stop-color="#ff7a59"/><stop offset="1" stop-color="#ff2f92"/></linearGradient><linearGradient id="f" x2="0" y2="1"><stop stop-color="#2a0b52"/><stop offset="1" stop-color="#0d0420"/></linearGradient>
<clipPath id="c">${N(9, (i) => `<rect x="500" y="${i < 4 ? 120 + i * 40 : 280 + (i - 4) * 34}" width="600" height="${i < 4 ? 40.5 : 27 - (i - 4) * 4}"/>`)}</clipPath><clipPath id="h"><rect width="1600" height="430"/></clipPath></defs>
<rect width="1600" height="430" fill="url(#a)"/>${N(90, () => `<circle cx="${r1(R() * 1600)}" cy="${r1(R() * 300)}" r="${r1(0.6 + R() * 1.6)}" fill="#fff" opacity="${r1(0.3 + R() * 0.7)}"/>`)}
<g clip-path="url(#h)"><g fill="none"><path d="M330 430Q800 -200 1270 430" stroke="#00e5ff" stroke-width="22" opacity=".18"/><path d="M330 430Q800 -200 1270 430" stroke="#00e5ff" stroke-width="10" opacity=".35"/><path d="M330 430Q800 -200 1270 430" stroke="#c9fbff" stroke-width="3.5"/></g>
<circle cx="800" cy="320" r="205" fill="#ff3fa4" opacity=".16"/><g clip-path="url(#c)"><circle cx="800" cy="320" r="182" fill="url(#b)"/></g></g>
<path d="M0 430L90 330 170 390 260 300 380 400 430 430ZM1170 430L1240 380 1330 290 1420 385 1510 320 1600 400V430Z" fill="#1c0b3b" stroke="#ff3fa4" stroke-width="2.5"/>
<rect y="430" width="1600" height="190" fill="url(#f)"/><g stroke="#ff3fa4" stroke-width="2">${N(33, (i) => `<path d="M${800 + (i - 16) * 34} 430L${800 + (i - 16) * 190} 620"/>`)}${N(9, (i) => `<path d="M0 ${r1(430 + 190 * ((i / 9) ** 2))}H1600"/>`)}</g><path d="M0 430H1600" stroke="#ffd1f0" stroke-width="4"/>
<path d="M1010 430L1160 620H440L590 430Z" fill="#ff7a59" opacity=".16"/>`, 'preserveAspectRatio="xMidYMid slice"'); } };

/* Glassmorphism */
ART.glassmorphism = {
  bg: () => svg(1200, 900, `<defs><linearGradient id="a" x2="1" y2="1"><stop stop-color="#2447c9"/><stop offset=".5" stop-color="#4f7df0"/><stop offset="1" stop-color="#1fa8b8"/></linearGradient><linearGradient id="b" x2="1" y2="1"><stop stop-color="#ffb37a"/><stop offset="1" stop-color="#ff5d8f"/></linearGradient><linearGradient id="c" x2="1" y2="1"><stop stop-color="#8ff5d2"/><stop offset="1" stop-color="#17b3b0"/></linearGradient></defs>
<rect width="1200" height="900" fill="url(#a)"/><circle cx="1010" cy="210" r="250" fill="url(#b)"/><circle cx="640" cy="640" r="170" fill="url(#c)"/><circle cx="90" cy="120" r="190" fill="url(#c)" opacity=".8"/><circle cx="170" cy="800" r="210" fill="url(#b)" opacity=".9"/><circle cx="1120" cy="800" r="150" fill="#ffe08a"/>`, 'preserveAspectRatio="xMidYMid slice"'),
  art: () => `<div class="gl g1"><div class="gl g2"></div><div class="iris" style="--m:26"><div class="gl g3"></div><div class="g4"></div></div></div>`,
};

/* Neumorphism */
ART.neumorphism = { art: () => `<div class="nu n1"><div class="nu n2"><div class="nu n3"><div class="iris" style="--m:20"><div class="nu n4"><i></i></div></div></div></div></div>` };

/* Editorial: a halftone eye */
ART['editorial-design'] = { art: () => { let d = ''; const g = 9.2, c = Math.cos(0.42), s = Math.sin(0.42);
  for (let i = -90; i < 90; i++) for (let j = -90; j < 90; j++) { const x = 400 + (i * c - j * s) * g, y = 260 + (i * s + j * c) * g; if (x < -6 || x > 806 || y < -6 || y > 526) continue;
    const r = Math.sqrt(shade((x - 400) / 280, (y - 268) / 280)) * g * 0.68; if (r > 0.7) d += `M${r1(x - r)} ${r1(y)}a${r1(r)} ${r1(r)} 0 1 0 ${r1(2 * r)} 0a${r1(r)} ${r1(r)} 0 1 0 ${r1(-2 * r)} 0`; }
  return svg(800, 520, `<rect width="800" height="520" fill="#dfe4f7"/><path d="${d}" fill="#1238e0"/>`, 'preserveAspectRatio="xMidYMid slice"'); } };

/* Swiss */
ART['swiss-design'] = { art: () => svg(600, 600, `<defs><clipPath id="a"><path d="M0 0H600V300H0Z"/></clipPath><clipPath id="b"><path d="M0 300H600V600H0Z"/></clipPath></defs>
<g clip-path="url(#a)">${[300, 250, 200, 150].map((r, i) => `<circle cx="300" cy="300" r="${r}" fill="${i % 2 ? '#e4002b' : '#fff'}"/>`).join('')}</g>
<g clip-path="url(#b)">${[250, 200, 150, 100].map((r, i) => `<circle cx="350" cy="300" r="${r}" fill="${i % 2 ? '#e4002b' : '#000'}"/>`).join('')}</g>
<g class="iris" style="--m:24"><circle cx="325" cy="300" r="84" fill="#fff"/><circle cx="325" cy="300" r="44" fill="#000"/></g>`) };

/* Minimalism */
ART.minimalism = { art: () => svg(400, 400, `<path d="M60 200Q200 70 340 200" fill="none" stroke="#1a1a1a" stroke-width="1.5"/><g class="iris" style="--m:26"><circle cx="200" cy="204" r="17" fill="#1a1a1a"/></g>`) };

/* Maximalism: every tile a different eye */
ART.maximalism = { art: () => { const P = ['#e4186f', '#00a878', '#ffb000', '#1f3fd1', '#ff6a2b', '#7a1fa2', '#fff3c9', '#0f1a3c', '#ff9ecb', '#7fe0d0']; const R = rng(21), n = 5, s = 120; let o = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const k = y * n + x, bg = P[(k * 3 + y) % 10], a = P[(k * 7 + 4 + y) % 10], b = P[(k * 3 + y + 5) % 10], cx = x * s + 60, cy = y * s + 60; o += `<clipPath id="t${k}"><path d="M${x * s} ${y * s}h${s}v${s}h-${s}Z"/></clipPath><g clip-path="url(#t${k})"><rect x="${x * s}" y="${y * s}" width="${s + 1}" height="${s + 1}" fill="${bg}"/>`;
    const t = k % 5; if (t === 0) o += `<path d="${star(cx, cy, 58, 34, 12)}" fill="${b}"/>`; if (t === 1) o += N(6, (i) => `<rect x="${x * s + i * 20}" y="${y * s}" width="10" height="${s}" fill="${b}"/>`); if (t === 2) o += N(16, (i) => `<circle cx="${x * s + 15 + (i % 4) * 30}" cy="${y * s + 15 + ((i / 4) | 0) * 30}" r="8" fill="${b}"/>`); if (t === 3) o += N(4, (i) => `<circle cx="${cx}" cy="${cy}" r="${58 - i * 9}" fill="${i % 2 ? bg : b}"/>`); if (t === 4) o += N(8, (i) => `<path d="M${cx} ${cy}L${pol(cx, cy, 84, i * 45)}L${pol(cx, cy, 84, i * 45 + 22)}Z" fill="${b}"/>`);
    o += '</g>'; const h = 22 + R() * 12; o += `<path d="${almond(cx, cy, 50, h)}" fill="#fff" stroke="#0f1a3c" stroke-width="5"/><g class="iris" style="--m:9"><circle cx="${cx}" cy="${cy}" r="${r1(h * 0.78)}" fill="${a === '#fff3c9' ? '#1f3fd1' : a}" stroke="#0f1a3c" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="${r1(h * 0.38)}" fill="#0f1a3c"/><circle cx="${r1(cx - h * 0.25)}" cy="${r1(cy - h * 0.3)}" r="3.5" fill="#fff"/></g>`; }
  return svg(600, 600, o, 'preserveAspectRatio="xMidYMid slice"'); } };

/* Luxury Typography: hairlines */
ART['luxury-typography'] = { art: () => svg(1200, 420, `<g fill="none" stroke="#ecd3b4" stroke-width=".9">${N(26, (i) => `<path d="M20 210Q600 ${210 - 400 + i * 15.4} 1180 210Q600 ${210 + 400 - i * 15.4} 20 210Z" opacity="${r1(0.3 + i * 0.028)}"/>`)}</g><g class="iris" style="--m:26"><circle cx="600" cy="210" r="104" fill="#2a0f1c"/>${N(17, (i) => `<circle cx="600" cy="210" r="${104 - i * 4}" fill="none" stroke="#ecd3b4" stroke-width=".8"/>`)}<circle cx="600" cy="210" r="34" fill="#ecd3b4"/></g>`) };

/* Conceptual Sketch: graphite, construction lines and a red pencil */
ART['conceptual-sketch'] = { art: () => { const R = rng(5);
  const rough = (pts, k = 3, j = 5) => N(k, () => 'M' + pts.map(([x, y]) => `${r1(x + (R() - 0.5) * j)} ${r1(y + (R() - 0.5) * j)}`).join('L'));
  const arc = (cx, cy, rx, ry, a, b, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const t = ((a + ((b - a) * i) / n) * Math.PI) / 180; return [cx + rx * Math.cos(t), cy + ry * Math.sin(t)]; });
  const lid = (s) => Array.from({ length: 31 }, (_, i) => { const t = i / 30; return [50 + 500 * t, 270 - s * 4 * t * (1 - t)]; });
  const p = (d, w = 1.4, o = 0.75, c = '#33363b') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${o}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const hatch = N(38, (i) => { const [x, y] = pol(300, 262, 106, 200 + i * 3.7); return `M${x} ${y}l${r1(-16 + R() * 8)} ${r1(26 + R() * 18)}`; });
  return svg(600, 560, `${p(rough([[20, 270], [585, 270]], 1), 1, 0.45)}${p(rough([[300, 20], [300, 520]], 1), 1, 0.45)}${p(rough(arc(300, 270, 252, 252, 0, 360, 70), 2, 4), 0.9, 0.35)}${p(rough([[50, 128], [550, 128], [550, 392], [50, 392], [50, 128]], 1, 6), 0.9, 0.4)}${p('M50 128L550 392M550 128L50 392', 0.8, 0.25)}
${p(rough(lid(142), 4, 6), 1.7, 0.8)}${p(rough(lid(-122), 3, 5), 1.3, 0.7)}${p(rough(lid(186).slice(3, 28), 2, 7), 1.1, 0.5)}
<g class="iris" style="--m:14">${p(rough(arc(300, 262, 108, 108, 0, 372), 4, 5), 1.5, 0.8)}${p(rough(arc(300, 262, 48, 48, 0, 380), 5, 6), 1.8, 0.8)}${p(rough(Array.from({ length: 60 }, (_, i) => { const t = i / 59, x = -42 + 84 * t, h = Math.sqrt(Math.max(0, 46 ** 2 - x * x)); return [300 + x, 262 + (i % 2 ? h : -h)]; }), 2, 4), 1.6, 0.75)}${p(hatch, 1.2, 0.6)}${p(N(40, (i) => { const a = pol(300, 262, 54 + R() * 8, i * 9), b = pol(300, 262, 82 + R() * 20, i * 9 + 2); return `M${a}L${b}`; }), 1, 0.55)}</g>
${p(N(13, (i) => { const t = (i + 1) / 14, x = 50 + 500 * t, y = 270 - 568 * t * (1 - t); return `M${r1(x)} ${r1(y)}q${r1((t - 0.5) * 30)} -20 ${r1((t - 0.5) * 84)} ${r1(-36 - R() * 10)}`; }), 1.8, 0.8)}
${p(rough([[50, 450], [550, 450]], 1, 2) + 'M50 438V462M550 438V462M62 444L50 450L62 456M538 444L550 450L538 456', 1.6, 0.95, '#d8402f')}${p(rough(arc(300, 262, 134, 124, -60, 330), 2, 8), 2.2, 0.85, '#d8402f')}${p('M408 338Q470 420 446 494M436 480L446 496L460 484', 2, 0.9, '#d8402f')}
<text x="318" y="528" font-family="Architects Daughter" font-size="25" fill="#d8402f" transform="rotate(-3 400 528)">How would anyone know?</text>`); } };

/* Ethereal */
ART.ethereal = {
  bg: () => svg(1200, 900, `<defs><linearGradient id="a" x2=".6" y2="1"><stop stop-color="#cfd9f6"/><stop offset=".5" stop-color="#ece2f6"/><stop offset="1" stop-color="#fbe4e6"/></linearGradient>${[['b', '#fff'], ['c', '#f7c6dd'], ['d', '#b5ccfa'], ['e', '#fff1d4']].map(([i, c]) => `<radialGradient id="${i}"><stop stop-color="${c}" stop-opacity=".95"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('')}</defs><rect width="1200" height="900" fill="url(#a)"/><ellipse cx="260" cy="260" rx="430" ry="260" fill="url(#d)"/><ellipse cx="960" cy="640" rx="460" ry="330" fill="url(#c)"/><ellipse cx="620" cy="380" rx="430" ry="330" fill="url(#b)"/><ellipse cx="180" cy="780" rx="380" ry="230" fill="url(#e)"/>`, 'preserveAspectRatio="xMidYMid slice"'),
  art: () => { const R = rng(9); return svg(900, 460, `<defs><radialGradient id="p"><stop stop-color="#fff"/><stop offset=".3" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><linearGradient id="q" x2="1"><stop stop-color="#8fa4ea" stop-opacity="0"/><stop offset=".5" stop-color="#a08fd8" stop-opacity=".8"/><stop offset="1" stop-color="#eba3c0" stop-opacity="0"/></linearGradient><radialGradient id="r" cx=".5" cy=".6"><stop stop-color="#fff"/><stop offset=".4" stop-color="#d9d4fa"/><stop offset=".8" stop-color="#a9b6f0"/><stop offset="1" stop-color="#e9b8d6" stop-opacity=".3"/></radialGradient></defs>
<circle cx="450" cy="230" r="228" fill="url(#p)"/><g fill="none" stroke="url(#q)">${N(16, (i) => `<path d="M${10 + i * 7} 230Q450 ${-150 + i * 17} ${890 - i * 7} 230.1Q450 ${610 - i * 17} ${10 + i * 7} 230" stroke-width="${r1(0.6 + (i % 4) * 0.4)}"/>`)}</g>
<g class="iris" style="--m:18"><circle cx="450" cy="230" r="92" fill="url(#r)"/><circle cx="450" cy="230" r="112" fill="none" stroke="#fff" stroke-width="1.5"/><circle cx="450" cy="230" r="60" fill="url(#p)"/><circle cx="450" cy="230" r="15" fill="#6c69a8"/></g>
${N(46, () => `<circle cx="${r1(R() * 900)}" cy="${r1(R() * 460)}" r="${r1(0.8 + R() * 2.6)}" fill="#fff" opacity="${r1(0.5 + R() * 0.5)}"/>`)}`); },
};

/* Bohemian: a sun with an eye in it, under an arch */
ART.bohemian = { art: () => { const ring = (n, r, f) => N(n, (i) => `<g transform="rotate(${(i * 360) / n} 300 300) translate(300 ${300 - r})">${f(i)}</g>`);
  return svg(600, 680, `<path d="M20 680V300a280 280 0 0 1 560 0V680Z" fill="#e9a62e"/><path d="M44 680V300a256 256 0 0 1 512 0V680Z" fill="#1f5a57"/><path d="M58 680V300a242 242 0 0 1 484 0V680Z" fill="none" stroke="#f6dfb4" stroke-width="3" stroke-dasharray="1 11" stroke-linecap="round"/>
${ring(24, 212, (i) => (i % 2 ? `<path d="M-10 24Q-14 0 0 -22Q14 0 10 24Z" fill="#f6dfb4"/>` : `<path d="M-13 28Q-18 0 0 -16Q18 0 13 28Z" fill="#d9663f"/><circle cy="8" r="4" fill="#f6dfb4"/>`))}
<circle cx="300" cy="300" r="182" fill="#b5472f"/>${ring(32, 170, () => '<circle r="4.5" fill="#f6dfb4"/>')}${ring(16, 136, () => `<path d="M-20 22Q0 -34 20 22Z" fill="#e9a62e"/><path d="M-9 22Q0 -8 9 22Z" fill="#7c2a22"/>`)}<circle cx="300" cy="300" r="118" fill="#f6dfb4"/>
<path d="${almond(300, 300, 104, 58)}" fill="#fff9ea" stroke="#5c1f1b" stroke-width="7"/><g class="iris" style="--m:14"><circle cx="300" cy="300" r="46" fill="#2f8f86"/>${N(16, (i) => `<path d="M${pol(300, 300, 24, i * 22.5)}L${pol(300, 300, 42, i * 22.5)}" stroke="#f6dfb4" stroke-width="3"/>`)}<circle cx="300" cy="300" r="21" fill="#3a1512"/><circle cx="291" cy="291" r="6" fill="#fff"/></g>
<g fill="#f6dfb4"><circle cx="300" cy="582" r="26"/><path d="M214 556a26 26 0 1 0 0 52 34 34 0 0 1 0-52ZM386 556a26 26 0 1 1 0 52 34 34 0 0 0 0-52Z"/><circle cx="140" cy="582" r="6"/><circle cx="460" cy="582" r="6"/></g>
${[[120, 1], [480, -1]].map(([x, d]) => `<g transform="translate(${x} 668) scale(${d} 1)"><path d="M0 0Q-6 -70 -30 -120" stroke="#e9a62e" stroke-width="4" fill="none"/>${N(6, (i) => `<ellipse cx="${-3 - i * 4 + (i % 2 ? 13 : -13)}" cy="${-18 - i * 18}" rx="14" ry="6" fill="#e9a62e" transform="rotate(${i % 2 ? -34 : 34} ${-3 - i * 4 + (i % 2 ? 13 : -13)} ${-18 - i * 18})"/>`)}</g>`).join('')}`); } };

/* Victorian: a line engraving; line weight carries the tone */
ART.victorian = { art: () => { let d = ''; const cx = 300, cy = 300;
  for (let y = 112; y < 490; y += 5.2) { const w = Math.sqrt(Math.max(0, 190 ** 2 - (y - cy) ** 2)); if (w < 6) continue; const top = [], bot = [];
    for (let x = cx - w; x <= cx + w; x += 2.6) { const wave = 5 * Math.sin((x - cx) / 58), t = 0.35 + shade((x - cx) / 128, (y + wave - cy) / 128) * 4.4; top.push(`${r1(x)} ${r1(y + wave - t / 2)}`); bot.push(`${r1(x)} ${r1(y + wave + t / 2)}`); }
    d += 'M' + top.join('L') + 'L' + bot.reverse().join('L') + 'Z'; }
  const curl = (sx, sy) => `<g transform="translate(300 300) scale(${sx} ${sy})" fill="none" stroke="#24140e" stroke-width="4" stroke-linecap="round"><path d="M284 170V284H170"/><path d="M284 190Q262 194 258 218T232 250 200 262 190 284"/><path d="M258 218a16 16 0 1 0-20-14M232 250a16 16 0 1 0-14-20"/><circle cx="266" cy="266" r="5" fill="#8c1c1c" stroke="none"/></g>`;
  return svg(600, 600, `<g fill="none" stroke="#24140e"><rect x="8" y="8" width="584" height="584" stroke-width="5"/><rect x="18" y="18" width="564" height="564" stroke-width="1.5"/></g>${N(96, (i) => `<path d="M${pol(cx, cy, 212, i * 3.75)}L${pol(cx, cy, i % 4 === 0 ? 268 : i % 2 ? 232 : 250, i * 3.75)}" stroke="#24140e" stroke-width="${i % 4 ? 1.4 : 2.6}"/>`)}
<circle cx="300" cy="300" r="205" fill="#f4e8cb" stroke="#24140e" stroke-width="5"/><circle cx="300" cy="300" r="197" fill="none" stroke="#24140e" stroke-width="1.5"/><path d="${d}" fill="#24140e"/>${curl(1, 1)}${curl(-1, 1)}${curl(1, -1)}${curl(-1, -1)}`); } };

/* Cyberpunk: a sign over the city */
ART.cyberpunk = {
  bg: () => { const R = rng(33); const row = (base, c, lit, n, min, max) => { let o = '', x = -20; while (x < 1620) { const w = 50 + R() * 90, h = min + R() * (max - min); o += `<rect x="${r1(x)}" y="${r1(base - h)}" width="${r1(w)}" height="${r1(h)}" fill="${c}"/>`; if (R() > 0.6) o += `<rect x="${r1(x + w / 2)}" y="${r1(base - h - 40)}" width="3" height="40" fill="${c}"/>`; for (let k = 0; k < n; k++) o += `<rect x="${r1(x + 6 + R() * (w - 16))}" y="${r1(base - h + 10 + R() * (h - 20))}" width="${R() > 0.5 ? 5 : 10}" height="4" fill="${lit[(R() * lit.length) | 0]}"/>`; x += w + R() * 8; } return o; };
    return svg(1600, 900, `<defs><linearGradient id="a" x2="0" y2="1"><stop stop-color="#0b0a14"/><stop offset=".65" stop-color="#2b0f3d"/><stop offset="1" stop-color="#8a1552"/></linearGradient><linearGradient id="z" x2="0" y2="1"><stop stop-color="#0b0a14" stop-opacity="0"/><stop offset="1" stop-color="#0b0a14"/></linearGradient></defs><rect width="1600" height="900" fill="url(#a)"/>${row(900, '#3a1450', ['#ff2f87', '#8a4bd0'], 5, 300, 560)}${row(900, '#1c0d2e', ['#00e5ff', '#f8ef22', '#ff2f87'], 9, 160, 400)}${row(900, '#0b0a14', ['#00e5ff', '#f8ef22'], 4, 60, 220)}<rect y="560" width="1600" height="340" fill="url(#z)"/><g stroke="#9fdcff" stroke-opacity=".2">${N(90, () => { const x = R() * 1700, y = R() * 860; return `<path d="M${r1(x)} ${r1(y)}l-10 44"/>`; })}</g>`, 'preserveAspectRatio="xMidYMax slice"'); },
  art: () => { const eye = (c, dx) => `<g transform="translate(${dx} 0)" fill="none" stroke="${c}" stroke-width="9"><path d="M40 300L190 170H410L560 300L410 430H190Z"/><path d="M130 150L180 120H420L470 150" stroke-width="5"/></g>`;
    return svg(600, 600, `<path d="M40 300L190 170H410L560 300L410 430H190Z" fill="#0b0a14" fill-opacity=".86"/>${eye('#ff2f87', -7)}${eye('#00e5ff', 7)}${eye('#f4fbff', 0)}
<g class="iris" style="--m:34"><circle cx="300" cy="300" r="96" fill="#0b0a14" stroke="#f8ef22" stroke-width="6"/><circle cx="300" cy="300" r="112" fill="none" stroke="#f8ef22" stroke-width="10" stroke-dasharray="4 13.6"/><path d="M300 236a64 64 0 0 1 64 64M300 364a64 64 0 0 1-64-64" fill="none" stroke="#00e5ff" stroke-width="12"/><circle cx="300" cy="300" r="34" fill="#ff2f87"/><path d="M300 180V214M300 386V420M180 300H214M386 300H420" stroke="#f8ef22" stroke-width="5"/></g>
<g fill="#00e5ff"><rect x="60" y="246" width="96" height="9"/><rect x="452" y="338" width="122" height="7"/></g><g fill="#ff2f87"><rect x="24" y="262" width="60" height="6"/><rect x="494" y="352" width="58" height="12"/></g>
<g transform="translate(120 470)"><path d="M0 0H360L344 34H-16Z" fill="#f8ef22"/>${N(9, (i) => `<path d="M${10 + i * 40} 0h20l-16 34h-20Z" fill="#0b0a14"/>`)}</g>`); },
};

/* Wabi-Sabi: a brushed ring, a mended bowl */
ART['wabi-sabi'] = { art: () => { const R = rng(14); let o = '';
  for (let k = 0; k < 46; k++) { const r = 186 + (k - 23) * 1.25 + (R() - 0.5) * 3, a0 = -62 + R() * 10 + Math.abs(k - 23) * 0.35, sweep = 262 + R() * 62 - Math.abs(k - 20) * 1.1; const p = []; for (let i = 0; i <= 50; i++) { const a = a0 + (sweep * i) / 50; const [x, y] = pol(300, 290, r + 5 * Math.sin(a / 40) + (i / 50) * (k - 23) * -0.35, a); p.push(`${x} ${y}`); } o += `<path d="M${p.join('L')}" fill="none" stroke="#2c2622" stroke-width="${r1(1 + R() * 2.4)}" opacity="${r1(0.35 + R() * 0.55)}" stroke-linecap="round"/>`; }
  return svg(600, 640, `${o}<g class="iris" style="--m:20"><path d="M300 252C326 250 342 268 340 292C338 316 320 330 298 328C274 326 260 308 262 286C264 266 280 253 300 252Z" fill="#2c2622"/></g>
<path d="M118 196L168 232 160 268 206 296 198 330" fill="none" stroke="#a97f36" stroke-width="5" stroke-linejoin="round"/><path d="M160 268L128 292M168 232L196 222" stroke="#a97f36" stroke-width="3.5"/>
<rect x="470" y="540" width="42" height="42" rx="5" fill="#9a3b2a"/><path d="M480 561q11-14 22 0q-11 11-22 0Z" fill="none" stroke="#e6ddd0" stroke-width="2.5"/>`); } };
}
