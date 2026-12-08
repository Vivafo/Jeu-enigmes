/* Dessins SVG originaux : objets, fenêtres, visages style polaroïd */

const ART = {
  table: `<svg viewBox="0 0 100 100"><rect x="14" y="70" width="8" height="24" fill="#3a3a44"/><rect x="78" y="70" width="8" height="24" fill="#3a3a44"/><rect x="8" y="10" width="84" height="66" rx="3" fill="#9e8fa6" stroke="#2c2c34" stroke-width="4"/><rect x="8" y="64" width="84" height="12" fill="#3a3a44"/></svg>`,
  tv: `<svg viewBox="0 0 100 100"><path d="M50 72v14" stroke="#2c2c34" stroke-width="6"/><rect x="28" y="84" width="44" height="8" rx="3" fill="#3a3a44"/><rect x="4" y="16" width="92" height="58" rx="4" fill="#2c2c34"/><rect x="10" y="22" width="80" height="46" rx="2" fill="#8fc0e8"/><path d="M10 22l40 0-28 46H10z" fill="#ffffff" opacity=".25"/><text x="50" y="54" font-size="20" font-weight="900" text-anchor="middle" fill="#2c2c34" font-family="sans-serif">TV</text></svg>`,
  plante: `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="84" rx="26" ry="8" fill="#2c2c34" opacity=".35"/><path d="M30 58h40l-5 28H35z" fill="#7f86b5" stroke="#2c2c34" stroke-width="4" stroke-linejoin="round"/><g fill="#5f9a4a" stroke="#2c4a22" stroke-width="3" stroke-linejoin="round"><path d="M50 60C46 40 38 22 22 10c10 18 16 32 22 50z"/><path d="M50 60C54 40 62 22 80 12 70 30 64 44 56 60z"/><path d="M48 60C40 50 26 44 10 44c14 6 24 12 32 18z"/><path d="M52 60c8-10 22-16 38-16-14 6-24 12-32 18z"/><path d="M50 60C50 40 50 24 50 6c6 18 6 36 4 54z"/></g></svg>`,
  etagere: `<svg viewBox="0 0 100 100"><rect x="12" y="6" width="76" height="88" rx="3" fill="#6a4a36" stroke="#2c2c34" stroke-width="4"/><g fill="#3e2a1e"><rect x="18" y="12" width="64" height="22"/><rect x="18" y="39" width="64" height="22"/><rect x="18" y="66" width="64" height="22"/></g><g fill="#eee"><rect x="22" y="16" width="5" height="18"/><rect x="29" y="18" width="5" height="16"/><rect x="58" y="43" width="6" height="18"/><rect x="66" y="45" width="6" height="16"/><rect x="26" y="70" width="5" height="18"/><rect x="34" y="70" width="5" height="18"/><rect x="42" y="72" width="5" height="16"/><rect x="62" y="70" width="5" height="18"/></g></svg>`,
  caisse: `<svg viewBox="0 0 100 100"><rect x="14" y="46" width="72" height="40" rx="3" fill="#6a5a6e" stroke="#2c2c34" stroke-width="4"/><rect x="22" y="16" width="34" height="30" rx="3" fill="#cfc6d6" stroke="#2c2c34" stroke-width="3"/><g fill="#2c2c34"><rect x="27" y="21" width="6" height="5"/><rect x="37" y="21" width="6" height="5"/><rect x="27" y="31" width="6" height="5"/><rect x="37" y="31" width="6" height="5"/></g><rect x="60" y="20" width="16" height="26" fill="#cfc6d6" stroke="#2c2c34" stroke-width="3"/></svg>`,
  casier: `<svg viewBox="0 0 100 100"><rect x="18" y="6" width="64" height="86" rx="3" fill="#5a6a9a" stroke="#2c2c34" stroke-width="4"/><rect x="26" y="14" width="48" height="70" fill="#7a8ab8" stroke="#2c2c34" stroke-width="2"/><g fill="#2c2c34"><rect x="46" y="24" width="20" height="3"/><rect x="46" y="31" width="20" height="3"/><rect x="46" y="38" width="20" height="3"/><circle cx="35" cy="34" r="4"/></g><rect x="26" y="86" width="8" height="8" fill="#2c2c34"/><rect x="66" y="86" width="8" height="8" fill="#2c2c34"/></svg>`,
  statue: `<svg viewBox="0 0 100 100"><rect x="14" y="82" width="72" height="12" rx="2" fill="#4a4a54" stroke="#2c2c34" stroke-width="3"/><path d="M40 82c-6-14-4-30 2-40-6-6-6-16 0-22 6-6 16-4 18 4 4 8-2 14-4 18 6 10 8 26 2 40z" fill="#8a8494" stroke="#2c2c34" stroke-width="3"/><path d="M42 60c6 4 12 4 18 0M44 72c6 4 10 4 14 0" stroke="#5a5664" stroke-width="3" fill="none"/></svg>`,
  sac: `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="84" rx="30" ry="8" fill="#2c2c34" opacity=".35"/><rect x="22" y="14" width="56" height="68" rx="12" fill="#c04a46" stroke="#2c2c34" stroke-width="4"/><ellipse cx="50" cy="18" rx="28" ry="8" fill="#d8645e" stroke="#2c2c34" stroke-width="3"/><path d="M22 36h56M22 62h56" stroke="#7a2a28" stroke-width="3"/></svg>`,
  voiture: `<svg viewBox="0 0 200 100"><ellipse cx="100" cy="88" rx="88" ry="7" fill="#2c2c34" opacity=".3"/><path d="M12 76V56Q12 48 20 46L48 42L68 22H128L152 42L180 48Q190 50 190 58V76Z" fill="#e6e6ee" stroke="#2c2c34" stroke-width="4" stroke-linejoin="round"/><path d="M72 40L84 27H100V40ZM108 27H124L140 40H108Z" fill="#a8b8c8" stroke="#2c2c34" stroke-width="3" stroke-linejoin="round"/><circle cx="52" cy="76" r="13" fill="#3a3a44" stroke="#2c2c34" stroke-width="3"/><circle cx="152" cy="76" r="13" fill="#3a3a44" stroke="#2c2c34" stroke-width="3"/><rect x="183" y="56" width="8" height="8" rx="2" fill="#f0d878" stroke="#2c2c34" stroke-width="2"/><rect x="9" y="56" width="6" height="8" rx="2" fill="#c04a46" stroke="#2c2c34" stroke-width="2"/></svg>`,
  cadeau: `<svg viewBox="0 0 100 100"><rect x="14" y="30" width="72" height="56" rx="4" fill="#b070b8" stroke="#2c2c34" stroke-width="4"/><rect x="44" y="30" width="12" height="56" fill="#9fc4e0" stroke="#2c2c34" stroke-width="2"/><path d="M50 30C36 6 14 14 28 28zM50 30C64 6 86 14 72 28z" fill="#9fc4e0" stroke="#2c2c34" stroke-width="3"/></svg>`,
  rocher: `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="82" rx="36" ry="8" fill="#2c2c34" opacity=".3"/><path d="M14 70C10 48 24 24 50 22c26-2 40 20 36 46-2 10-14 14-36 14S16 80 14 70z" fill="#7a7488" stroke="#2c2c34" stroke-width="4"/><path d="M30 40c6-8 16-12 24-10" stroke="#a49eb4" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`,
  debris: `<svg viewBox="0 0 100 100"><path d="M12 78l10-30 14-10 12-18 18 16 16 10 8 32z" fill="#7a7488" stroke="#2c2c34" stroke-width="4" stroke-linejoin="round"/><path d="M26 82L74 24" stroke="#b8905a" stroke-width="11" stroke-linecap="round"/><path d="M26 82L74 24" stroke="#2c2c34" stroke-width="3" stroke-linecap="round" opacity=".6"/><path d="M70 82L30 28" stroke="#9a7648" stroke-width="10" stroke-linecap="round"/></svg>`,
  boite: `<svg viewBox="0 0 100 100"><rect x="10" y="10" width="80" height="80" rx="3" fill="#c9a77e" stroke="#2c2c34" stroke-width="4"/><path d="M50 10v80" stroke="#2c2c34" stroke-width="3"/><path d="M10 50h40" stroke="#8a6a46" stroke-width="2"/></svg>`,
  fauteuil: `<svg viewBox="0 0 100 100"><rect x="14" y="16" width="72" height="72" rx="16" fill="#b8bcb8" opacity=".5"/><path d="M22 34c0-14 12-22 28-22s28 8 28 22v8H22z" fill="#fafafa" stroke="#6a6e6a" stroke-width="4"/><rect x="12" y="36" width="16" height="46" rx="7" fill="#fafafa" stroke="#6a6e6a" stroke-width="4"/><rect x="72" y="36" width="16" height="46" rx="7" fill="#fafafa" stroke="#6a6e6a" stroke-width="4"/><rect x="28" y="42" width="44" height="40" rx="5" fill="#fafafa" stroke="#6a6e6a" stroke-width="4"/></svg>`,
  tapis: `<svg viewBox="0 0 100 100"><rect x="14" y="14" width="72" height="72" fill="#8fb8c4" stroke="#3e5e6a" stroke-width="3"/><rect x="22" y="22" width="56" height="56" fill="#c6e2e6" stroke="#3e5e6a" stroke-width="2"/><rect x="28" y="28" width="44" height="44" fill="none" stroke="#8fb8c4" stroke-width="3"/></svg>`,
  litV: `<svg viewBox="0 0 100 200" preserveAspectRatio="none"><rect x="12" y="8" width="76" height="184" rx="5" fill="#f2f2f2" stroke="#6a6e6a" stroke-width="4"/><rect x="22" y="16" width="56" height="34" rx="6" fill="#ffffff" stroke="#8a8e8a" stroke-width="3"/><rect x="12" y="62" width="76" height="130" rx="4" fill="#c7b6d6" stroke="#6a6e6a" stroke-width="4"/><rect x="12" y="62" width="76" height="18" fill="#ddd2e6" stroke="#6a6e6a" stroke-width="3"/></svg>`,
  litH: `<svg viewBox="0 0 200 100" preserveAspectRatio="none"><rect x="8" y="12" width="184" height="76" rx="5" fill="#f2f2f2" stroke="#6a6e6a" stroke-width="4"/><rect x="16" y="22" width="34" height="56" rx="6" fill="#ffffff" stroke="#8a8e8a" stroke-width="3"/><rect x="62" y="12" width="130" height="76" rx="4" fill="#a8d2c2" stroke="#6a6e6a" stroke-width="4"/><rect x="62" y="12" width="18" height="76" fill="#cfe6dc" stroke="#6a6e6a" stroke-width="3"/></svg>`
};

/* Grande table sur plusieurs cases (carré, rectangle ou L).
   cells : [[r,c],...] relatives au coin haut-gauche ; même style que la table ronde, pattes longues */
function tableSVG(cells) {
  const W = Math.max(...cells.map(p => p[1])) + 1, H = Math.max(...cells.map(p => p[0])) + 1;
  const dans = (r, c) => cells.some(p => p[0] === r && p[1] === c);
  let pattes = "", bord = "", dessus = "", tablier = "";
  for (const [r, c] of cells) {
    const x = c * 100, y = r * 100;
    const g = dans(r, c - 1) ? 0 : 8, d = dans(r, c + 1) ? 0 : 8, h = dans(r - 1, c) ? 0 : 10;
    const basLibre = !dans(r + 1, c), bas = basLibre ? 76 : 100;
    if (basLibre) {
      if (!dans(r, c - 1)) pattes += `<rect x="${x + 14}" y="${y + 70}" width="8" height="24" fill="#3a3a44"/>`;
      if (!dans(r, c + 1)) pattes += `<rect x="${x + 78}" y="${y + 70}" width="8" height="24" fill="#3a3a44"/>`;
      tablier += `<rect x="${x + g}" y="${y + 64}" width="${100 - g - d}" height="12" fill="#3a3a44"/>`;
    }
    bord += `<rect x="${x + g}" y="${y + h}" width="${100 - g - d}" height="${bas - h}" fill="#2c2c34"/>`;
    const x1 = x + (g ? g + 3 : 0), y1 = y + (h ? h + 3 : 0), x2 = x + 100 - (d ? d + 3 : 0), y2 = y + (basLibre ? bas - 3 : 100);
    dessus += `<rect x="${x1}" y="${y1}" width="${x2 - x1}" height="${y2 - y1}" fill="#9e8fa6"/>`;
  }
  return `<svg viewBox="0 0 ${W * 100} ${H * 100}">${pattes}${bord}${dessus}${tablier}</svg>`;
}

/* Tapis de forme quelconque (L, etc.) : même style que le tapis simple */
function tapisSVG(cells) {
  const W = Math.max(...cells.map(p => p[1])) + 1, H = Math.max(...cells.map(p => p[0])) + 1;
  const dans = (r, c) => cells.some(p => p[0] === r && p[1] === c);
  let ext = "", mil = "", cadre = "";
  for (const [r, c] of cells) {
    const x = c * 100, y = r * 100;
    const g = dans(r, c - 1) ? 0 : 14, d = dans(r, c + 1) ? 0 : 14, h = dans(r - 1, c) ? 0 : 14, b = dans(r + 1, c) ? 0 : 14;
    ext += `<rect x="${x + g}" y="${y + h}" width="${100 - g - d}" height="${100 - h - b}" fill="#8fb8c4"/>`;
    const g2 = g ? 22 : 0, d2 = d ? 22 : 0, h2 = h ? 22 : 0, b2 = b ? 22 : 0;
    mil += `<rect x="${x + g2}" y="${y + h2}" width="${100 - g2 - d2}" height="${100 - h2 - b2}" fill="#c6e2e6"/>`;
    if (g) cadre += `<path d="M${x + 28} ${y + (h ? 28 : 0)}V${y + 100 - (b ? 28 : 0)}" stroke="#8fb8c4" stroke-width="3" fill="none"/>`;
    if (d) cadre += `<path d="M${x + 72} ${y + (h ? 28 : 0)}V${y + 100 - (b ? 28 : 0)}" stroke="#8fb8c4" stroke-width="3" fill="none"/>`;
    if (h) cadre += `<path d="M${x + (g ? 28 : 0)} ${y + 28}H${x + 100 - (d ? 28 : 0)}" stroke="#8fb8c4" stroke-width="3" fill="none"/>`;
    if (b) cadre += `<path d="M${x + (g ? 28 : 0)} ${y + 72}H${x + 100 - (d ? 28 : 0)}" stroke="#8fb8c4" stroke-width="3" fill="none"/>`;
  }
  return `<svg viewBox="0 0 ${W * 100} ${H * 100}">${ext}${mil}${cadre}</svg>`;
}

const OBJ_NOMS = {
  table: "Table", tv: "TV", plante: "Plante", etagere: "Étagère", boite: "Boîte", cadeau: "Cadeau", rocher: "Rocher", debris: "Débris", casier: "Casier", sac: "Sac de frappe", statue: "Statue", caisse: "Caisse enregistreuse",
  fauteuil: "Fauteuil", voiture: "Voiture", tapis: "Tapis", lit: "Lit", fenetre: "Fenêtre"
};
const OCCUPABLE = { fauteuil: true, tapis: true, lit: true, voiture: true };

/* Visage sans traits, style « portrait plat » */
function faceSVG(look, crossed) {
  const L = Object.assign({ hair: "court", hc: "#3a2a20", skin: "#f0c2a0", bg: "#888" }, look || {});
  const shade = "rgba(0,0,0,.12)";
  let back = "", front = "";
  switch (L.hair) {
    case "long":
      back = `<path d="M22 48c0-24 12-36 28-36s28 12 28 36v52H22z" fill="${L.hc}"/>`;
      front = `<path d="M29 44c2-16 10-24 21-24s19 8 21 24c-8-8-20-12-34-10z" fill="${L.hc}"/>`;
      break;
    case "chignon":
      back = `<circle cx="50" cy="13" r="10" fill="${L.hc}"/>`;
      front = `<path d="M29 46c0-18 9-27 21-27s21 9 21 27c-6-10-14-14-21-14s-15 4-21 14z" fill="${L.hc}"/>`;
      break;
    case "carre":
      back = `<path d="M24 46c0-20 12-32 26-32s26 12 26 32v26H24z" fill="${L.hc}"/>`;
      front = `<path d="M28 44c2-16 11-24 22-24s20 8 22 24c-10-6-22-12-36-6z" fill="${L.hc}"/>`;
      break;
    case "boucle":
      back = `<path d="M20 54c-4-30 12-44 30-44s34 14 30 44c2 14-4 28-10 30H30c-6-2-12-16-10-30z" fill="${L.hc}"/>`;
      front = `<path d="M29 42c4-14 12-20 21-20s17 6 21 20c-10-6-30-6-42 0z" fill="${L.hc}"/>`;
      break;
    case "chauve":
      break;
    default: /* court */
      front = `<path d="M28 44c-2-18 8-28 22-28s24 10 22 28c-4-8-12-12-22-12s-18 4-22 12z" fill="${L.hc}"/>`;
  }
  const glasses = L.glasses ? `<g fill="none" stroke="#2a2a2a" stroke-width="2.4"><rect x="33" y="44" width="14" height="9" rx="3"/><rect x="53" y="44" width="14" height="9" rx="3"/><path d="M47 48h6"/></g>` : "";
  const beard = L.beard ? `<path d="M34 56c2 14 8 20 16 20s14-6 16-20c-4 6-10 8-16 8s-12-2-16-8z" fill="${L.hc}"/>` : "";
  const cross = crossed ? `<g stroke="#d33" stroke-width="3" stroke-linecap="round" opacity=".85"><path d="M30 40L70 76"/><path d="M70 40L30 76"/></g>` : "";
  return `<svg viewBox="0 0 100 100" class="face">
    <rect width="100" height="100" fill="${L.bg}"/>
    ${back}
    <path d="M14 100c2-16 16-24 36-24s34 8 36 24z" fill="${shadeOf(L.bg)}"/>
    <rect x="42" y="62" width="16" height="18" fill="${L.skin}"/>
    <rect x="42" y="62" width="16" height="7" fill="${shade}"/>
    <path d="M32 46c0-14 8-22 18-22s18 8 18 22c0 16-8 26-18 26S32 62 32 46z" fill="${L.skin}"/>
    <path d="M50 24c10 0 18 8 18 22 0 16-8 26-18 26z" fill="${shade}"/>
    ${beard}${front}${glasses}${cross}
  </svg>`;
}
function shadeOf(hex) {
  const n = parseInt(hex.slice(1), 16);
  const f = v => Math.max(0, Math.round(v * 0.55));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
}

/* Le Chef Williams (moustache !) */
const CHEF_SVG = `<svg viewBox="0 0 100 100" class="chef"><path d="M10 100c2-18 18-28 40-28s38 10 40 28z" fill="#2e3348"/><path d="M42 72l8 14 8-14z" fill="#e8e8ee"/><rect x="42" y="58" width="16" height="16" fill="#c98a62"/><path d="M30 42c0-14 8-20 20-20s20 6 20 20c0 18-8 26-20 26S30 60 30 42z" fill="#d9996e"/><path d="M50 22c12 0 20 6 20 20 0 18-8 26-20 26z" fill="rgba(0,0,0,.1)"/><path d="M34 52c6-6 12-4 16 0 4-4 10-6 16 0-2 6-10 6-16 2-6 4-14 4-16-2z" fill="#3a2418"/><path d="M24 32c4-14 14-22 26-22s22 8 26 22z" fill="#2e3348"/><rect x="22" y="30" width="56" height="8" rx="3" fill="#1e2230"/><path d="M45 14h10l-2 10h-6z" fill="#e8c24a"/></svg>`;
