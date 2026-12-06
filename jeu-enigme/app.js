/* ============================================================
 *  LE MEURTRIER EST… — jeu d'énigmes multijoueur (profils)
 *  Tout est sauvegardé sur la tablette (localStorage).
 * ============================================================ */
(() => {
"use strict";

const $ = (s, el = document) => el.querySelector(s);
const app = $("#app");
const KEY = "enigme.v1";
const COULEURS = ["#c4483c", "#3f7a4a", "#4a5a9a", "#c98a2a", "#7a4a9a", "#2a8a8a", "#b0507a", "#5a5a5a"];
const MAX_HIST = 400;

/* ---------- Sauvegarde ---------- */
let store = load();
function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || { profiles: [], data: {} }; }
  catch (e) { return { profiles: [], data: {} }; }
}
let stockageOK = true;
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(store)); stockageOK = true; }
  catch (e) { stockageOK = false; }
}
try { localStorage.setItem(KEY + ".test", "1"); localStorage.removeItem(KEY + ".test"); } catch (e) { stockageOK = false; }
function profil() { return store.profiles.find(p => p.id === store.current); }
function pdata() {
  const id = store.current;
  if (!store.data[id]) store.data[id] = { last: null, p: {} };
  return store.data[id];
}
function partie(pid) {
  const d = pdata();
  if (!d.p[pid]) d.p[pid] = { cells: {}, hist: [], fut: [], time: 0, errors: 0, solved: false, notes: "", autoX: false };
  return d.p[pid];
}
const puzzleById = id => PUZZLES.find(p => p.id === id);
const nbResolues = () => Object.entries(pdata().p).filter(([id, g]) => g.solved && !puzzleById(+id)?.tuto).length;

/* ---------- Utilitaires ---------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fmtTemps = s => { const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = s % 60; return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(x).padStart(2, "0"); };
function modal(html, cls = "") {
  const m = $("#modal");
  $(".modal-box", m).className = "modal-box " + cls;
  $(".modal-body", m).innerHTML = html;
  m.classList.remove("hidden");
  return $(".modal-body", m);
}
function fermerModal() { $("#modal").classList.add("hidden"); }
$("#modal .modal-close").onclick = fermerModal;
$("#modal").addEventListener("click", e => { if (e.target.id === "modal") fermerModal(); });

/* ============================================================
 *  ÉCRAN 1 : PROFILS
 * ============================================================ */
function ecranProfils() {
  arreterChrono();
  const cartes = store.profiles.map(p => {
    const d = store.data[p.id] || { p: {} };
    const n = Object.entries(d.p).filter(([id, g]) => g.solved && !puzzleById(+id)?.tuto).length;
    return `<div class="profil-carte" data-id="${p.id}">
      <div class="polaroid"><div class="avatar" style="background:${p.color}">${esc(p.name[0].toUpperCase())}</div><div class="nom-script">${esc(p.name)}</div></div>
      <div class="bulle">${n} / ${TOTAL_AFFAIRES} affaires</div>
      <button class="mini suppr" data-suppr="${p.id}" title="Supprimer">🗑</button>
    </div>`;
  }).join("");
  app.innerHTML = `
  <div class="ecran profils">
    <div class="titre-jeu"><span class="petit">Dossiers d'enquête</span>Le meurtrier est…</div>
    <div class="chef-bulle">${CHEF_SVG}<div class="bulle-bleue"><b>Bienvenue, inspecteur !</b><br>Qui mène l'enquête aujourd'hui ?</div></div>
    <div class="profils-liste">${cartes}
      <div class="profil-carte nouveau" id="nouveau"><div class="polaroid"><div class="avatar plus">+</div><div class="nom-script">Nouveau</div></div><div class="bulle">Ajouter un joueur</div></div>
    </div>
    ${stockageOK ? "" : `<p class="alerte">⚠ Ce navigateur ne garde pas les sauvegardes. Ouvre le fichier avec <b>Chrome</b> et utilise « Copie de sécurité » à la fin de chaque partie.</p>`}
    <button class="btn" id="copie">💾 Copie de sécurité</button>
  </div>`;
  $("#copie").onclick = copieSecurite;
  app.querySelectorAll(".profil-carte[data-id]").forEach(el => el.onclick = e => {
    if (e.target.closest("[data-suppr]")) return;
    store.current = el.dataset.id; save(); ecranAccueil();
  });
  app.querySelectorAll("[data-suppr]").forEach(b => b.onclick = () => {
    const p = store.profiles.find(x => x.id === b.dataset.suppr);
    const box = modal(`<h2>Supprimer ${esc(p.name)} ?</h2><p>Toute sa progression sera effacée. C'est définitif.</p>
      <div class="rangee"><button class="btn" id="non">Annuler</button><button class="btn rouge" id="oui">Supprimer</button></div>`);
    $("#non", box).onclick = fermerModal;
    $("#oui", box).onclick = () => {
      store.profiles = store.profiles.filter(x => x.id !== p.id);
      delete store.data[p.id];
      if (store.current === p.id) store.current = null;
      save(); fermerModal(); ecranProfils();
    };
  });
  $("#nouveau").onclick = nouveauProfil;
}

/* Copie de sécurité : exporter / importer toutes les sauvegardes dans un fichier */
function copieSecurite() {
  const box = modal(`<h2>Copie de sécurité</h2>
    <p>Enregistre la progression de tous les joueurs dans un fichier (dossier <b>Téléchargements</b>). Utile avant de vider Chrome, de changer de tablette ou de remplacer le jeu par une nouvelle version.</p>
    <div class="rangee"><button class="btn vert" id="exp">⬇ Enregistrer une copie</button></div>
    <p>Pour récupérer une copie :</p>
    <div class="rangee"><label class="btn">⬆ Charger une copie<input type="file" id="imp" accept=".json,application/json" hidden></label></div>
    <p id="msg"></p>`);
  $("#exp", box).onclick = () => {
    const d = new Date(), j = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    const blob = new Blob([JSON.stringify({ jeu: "le-meurtrier-est", version: 1, store }, null, 1)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "meurtrier-sauvegarde-" + j + ".json";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    $("#msg", box).textContent = "Copie enregistrée dans Téléchargements.";
  };
  $("#imp", box).onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const o = JSON.parse(r.result), s = o.store || o;
        if (!Array.isArray(s.profiles) || typeof s.data !== "object") throw 0;
        const box2 = modal(`<h2>Remplacer les sauvegardes ?</h2><p>La copie contient ${s.profiles.length} joueur(s) : ${s.profiles.map(p => esc(p.name)).join(", ")}.<br>La progression actuelle sur cette tablette sera remplacée.</p>
          <div class="rangee"><button class="btn" id="non">Annuler</button><button class="btn rouge" id="oui">Remplacer</button></div>`);
        $("#non", box2).onclick = fermerModal;
        $("#oui", box2).onclick = () => { store = s; store.current = null; save(); fermerModal(); ecranProfils(); };
      } catch (err) { $("#msg", box).textContent = "Ce fichier n'est pas une copie valide."; }
    };
    r.readAsText(f);
  };
}

function nouveauProfil() {
  let couleur = COULEURS[store.profiles.length % COULEURS.length];
  const box = modal(`<h2>Nouvel inspecteur</h2>
    <label class="champ">Nom<input id="nom" maxlength="16" autocomplete="off" placeholder="Ton prénom"></label>
    <div class="couleurs">${COULEURS.map(c => `<button class="pastille${c === couleur ? " sel" : ""}" data-c="${c}" style="background:${c}"></button>`).join("")}</div>
    <div class="rangee"><button class="btn" id="non">Annuler</button><button class="btn vert" id="oui">Créer</button></div>`);
  const inp = $("#nom", box);
  setTimeout(() => inp.focus(), 50);
  box.querySelectorAll(".pastille").forEach(b => b.onclick = () => {
    couleur = b.dataset.c;
    box.querySelectorAll(".pastille").forEach(x => x.classList.toggle("sel", x === b));
  });
  $("#non", box).onclick = fermerModal;
  const ok = () => {
    const nom = inp.value.trim();
    if (!nom) { inp.focus(); return; }
    const id = "p" + Date.now().toString(36);
    store.profiles.push({ id, name: nom, color: couleur });
    store.current = id; save(); fermerModal(); ecranAccueil();
  };
  $("#oui", box).onclick = ok;
  inp.onkeydown = e => { if (e.key === "Enter") ok(); };
}

/* ============================================================
 *  ÉCRAN 2 : ACCUEIL D'UN JOUEUR (progression)
 * ============================================================ */
function ecranAccueil() {
  arreterChrono();
  const p = profil();
  if (!p) return ecranProfils();
  const d = pdata();
  const n = nbResolues();
  const pct = Math.round(n / TOTAL_AFFAIRES * 100);
  // Où j'en suis : dernière affaire ouverte non résolue, sinon la prochaine disponible
  let suite = d.last != null && puzzleById(d.last) && !partie(d.last).solved ? puzzleById(d.last) : null;
  if (!suite) suite = PUZZLES.find(z => !z.tuto && !(d.p[z.id] && d.p[z.id].solved));
  const tempsTotal = Object.values(d.p).reduce((a, g) => a + (g.time || 0), 0);

  let tuiles = "";
  for (let i = 1; i <= TOTAL_AFFAIRES; i++) {
    const z = puzzleById(i);
    if (!z) { tuiles += `<div class="tuile verrou" title="À venir">${i}<span>🔒</span></div>`; continue; }
    const g = d.p[i];
    const etat = g && g.solved ? "resolue" : g && (Object.keys(g.cells).length || g.time > 5) ? "commencee" : "";
    const icone = etat === "resolue" ? "✔" : etat === "commencee" ? "✎" : "";
    tuiles += `<button class="tuile ${etat}" data-id="${i}" title="${esc(z.title)}">${i}<span>${icone}</span></button>`;
  }
  const tuto = d.p[0] && d.p[0].solved;

  app.innerHTML = `
  <div class="ecran accueil">
    <header class="barre">
      <button class="btn-icone" id="changer" title="Changer de joueur">👥</button>
      <div class="qui"><span class="pastille-j" style="background:${p.color}">${esc(p.name[0].toUpperCase())}</span>Inspecteur <b>${esc(p.name)}</b></div>
      <button class="btn-icone" id="regles" title="Règles">📖</button>
    </header>
    <section class="progression">
      <div class="compteur"><b>${n}</b> / ${TOTAL_AFFAIRES} <span>affaires résolues</span></div>
      <div class="jauge"><div style="width:${pct}%"></div></div>
      <div class="stats">${pct} % · temps total ${fmtTemps(tempsTotal)} · ${PUZZLES.filter(z => !z.tuto).length} affaires disponibles</div>
      ${suite ? `<button class="btn grand vert" id="continuer">▶ ${d.p[suite.id] && (d.p[suite.id].time || Object.keys(d.p[suite.id].cells).length) ? "Continuer" : "Commencer"} : Affaire ${suite.id} — ${esc(suite.title)}</button>`
              : `<div class="bravo">Toutes les affaires disponibles sont résolues ! 🎉</div>`}
    </section>
    <button class="tuto ${tuto ? "fait" : ""}" id="tuto">🎓 Tutoriel pas à pas ${tuto ? "✔" : ""}</button>
    <h3 class="sous-titre">Les affaires</h3>
    <div class="tuiles">${tuiles}</div>
    <div class="legende"><span>✔ résolue</span><span>✎ commencée</span><span>🔒 à venir</span></div>
  </div>`;
  $("#changer").onclick = () => { store.current = null; save(); ecranProfils(); };
  $("#regles").onclick = () => afficherRegles();
  $("#tuto").onclick = () => ecranJeu(0);
  if ($("#continuer")) $("#continuer").onclick = () => ecranJeu(suite.id);
  app.querySelectorAll(".tuile[data-id]").forEach(b => b.onclick = () => ecranJeu(+b.dataset.id));
}

/* ============================================================
 *  ÉCRAN 3 : JEU
 * ============================================================ */
let Z = null;    // énigme en cours
let G = null;    // partie en cours (sauvegarde)
let selK = null; // pion sélectionné
let chrono = null;

function ecranJeu(id) {
  Z = puzzleById(id);
  G = partie(id);
  selK = null;
  pdata().last = id; save();
  const R = Z.rooms.length, C = Z.rooms[0].length;
  const persos = [...Z.suspects, Object.assign({ victime: true }, Z.victim)];

  app.innerHTML = `
  <div class="ecran jeu">
    <header class="barre">
      <button class="btn-icone" id="retour" title="Retour">◀</button>
      <div class="titre-affaire">${Z.tuto ? "" : `<span class="num">${Z.id}.</span> `}${esc(Z.title)}</div>
      <div class="chrono" id="chrono">⏱ ${fmtTemps(G.time)}</div>
      <button class="btn-icone" id="regles" title="Règles">📖</button>
    </header>
    <div class="outils">
      <button class="btn-outil" id="undo" title="Reculer">↶ Reculer</button>
      <button class="btn-outil" id="redo" title="Avancer">Avancer ↷</button>
      <button class="btn-outil bascule" id="autox" title="Bloquer automatiquement la ligne et la colonne quand on place un pion">✕ Auto</button>
      <button class="btn-outil" id="notes">🗒 Bloc-notes</button>
      <button class="btn-outil" id="effacer">🧽 Effacer</button>
    </div>
    <div class="zone-jeu">
      <div class="colonne-plan">
        <p class="accroche">${esc(Z.subtitle)}</p>
        <div class="plan" id="plan" style="--R:${R};--C:${C}"></div>
        <p class="aide-geste">Glisse un pion sur une case (ou touche le pion puis la case). Touche une case vide pour un ✕.</p>
      </div>
      <div class="colonne-suspects">
        <div class="suspects">${persos.map(carteSuspect).join("")}</div>
        <div class="accuser">
          <div class="papier">Le meurtrier est…<div class="ligne-reponse" id="reponse">${G.solved ? esc(nomDe(Z.killer)) : ""}</div></div>
          <button class="btn grand rouge" id="accuser" ${G.solved ? "disabled" : ""}>${G.solved ? "Affaire résolue ✔" : "🔎 Accuser"}</button>
          ${G.errors ? `<div class="erreurs">Fausses accusations : ${G.errors}</div>` : ""}
        </div>
        ${Z.note ? `<div class="postit">${esc(Z.note)}<div class="signe">Chef Williams</div></div>` : ""}
      </div>
    </div>
  </div>`;

  dessinerPlan();
  majPions();
  $("#retour").onclick = () => { save(); ecranAccueil(); };
  $("#regles").onclick = () => afficherRegles();
  $("#undo").onclick = annuler;
  $("#redo").onclick = refaire;
  $("#autox").onclick = () => { G.autoX = !G.autoX; save(); majOutils(); };
  $("#notes").onclick = blocNotes;
  $("#effacer").onclick = () => {
    if (G.solved) return;
    const box = modal(`<h2>Effacer la grille ?</h2><p>Tous les pions et les ✕ seront retirés. Tu pourras revenir en arrière avec ↶.</p>
      <div class="rangee"><button class="btn" id="non">Annuler</button><button class="btn rouge" id="oui">Effacer</button></div>`);
    $("#non", box).onclick = fermerModal;
    $("#oui", box).onclick = () => { appliquer({}); fermerModal(); };
  };
  $("#accuser").onclick = accuser;
  majOutils();
  demarrerChrono();
  if (Z.tuto && !G.time && !Object.keys(G.cells).length) tutorielIntro();
}

function nomDe(k) { return (Z.suspects.find(s => s.k === k) || Z.victim).n; }

function carteSuspect(s) {
  return `<div class="carte-suspect${s.victime ? " victime" : ""}" data-carte="${s.k}">
    <div class="polaroid petit">${faceSVG(s.look, s.victime)}<div class="nom-script">${esc(s.n)}</div></div>
    <div class="bulle-indice">${s.victime ? "<b>La victime.</b><br>Dans la dernière case restante." : s.clue}</div>
    <div class="token pion${s.victime ? " v" : ""}" data-k="${s.k}">${s.k}</div>
  </div>`;
}

/* ---------- Dessin du plan ---------- */
function roomAt(r, c) { return Z.rooms[r] && Z.rooms[r][c]; }

function dessinerPlan() {
  const plan = $("#plan");
  const R = Z.rooms.length, C = Z.rooms[0].length;
  let sol = "", cases = "";
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
    const rm = roomAt(r, c);
    sol += `<div class="sol ${Z.floors?.[rm] || "planche-beige"}" style="grid-row:${r + 1};grid-column:${c + 1}"></div>`;
    cases += `<div class="case" data-r="${r}" data-c="${c}" style="grid-row:${r + 1};grid-column:${c + 1}"></div>`;
  }
  // objets
  let objets = "";
  for (const o of Z.objects) {
    let w = 1, h = 1, svg = ART[o.t];
    if (o.t === "lit") { if (o.d === "h") { w = 2; svg = ART.litH; } else { h = 2; svg = ART.litV; } }
    objets += `<div class="objet o-${o.t}" style="left:${o.c / C * 100}%;top:${o.r / R * 100}%;width:${w / C * 100}%;height:${h / R * 100}%">${svg}</div>`;
  }
  // fenêtres
  for (const f of Z.windows || []) {
    const horiz = f.s === "n" || f.s === "s";
    const x = f.s === "e" ? f.c + 1 : f.c, y = f.s === "s" ? f.r + 1 : f.r;
    const style = horiz
      ? `left:${(x + 0.2) / C * 100}%;top:${y / R * 100}%;width:${0.6 / C * 100}%;`
      : `left:${x / C * 100}%;top:${(y + 0.2) / R * 100}%;height:${0.6 / R * 100}%;`;
    objets += `<div class="fenetre ${horiz ? "h" : "v"}" style="${style}"></div>`;
  }
  // murs et lignes
  let fines = "", murs = "", crime = "";
  const vicRoom = G.solved ? roomAt(...Z.solution.V) : null;
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
    const rm = roomAt(r, c);
    const bords = [[r, c + 1, `M${c + 1} ${r}V${r + 1}`], [r + 1, c, `M${c} ${r + 1}H${c + 1}`],
                   [r, c - 1, `M${c} ${r}V${r + 1}`], [r - 1, c, `M${c} ${r}H${c + 1}`]];
    bords.forEach(([rr, cc, d], i) => {
      const autre = roomAt(rr, cc);
      if (autre !== rm) { if (i < 2 || !autre) murs += d; if (vicRoom && rm === vicRoom) crime += d; }
      else if (i < 2) fines += d;
    });
  }
  // étiquettes des pièces (sur la rangée du bas de chaque pièce)
  let etiquettes = "";
  for (const k of Object.keys(Z.names)) {
    let bas = -1, cs = [];
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) if (roomAt(r, c) === k) { if (r > bas) { bas = r; cs = []; } if (r === bas) cs.push(c); }
    const milieu = (Math.min(...cs) + Math.max(...cs) + 1) / 2;
    etiquettes += `<div class="etiquette" style="left:${milieu / C * 100}%;top:${(bas + 1) / R * 100}%">${esc(Z.names[k].toUpperCase())}</div>`;
  }
  plan.innerHTML = `
    <div class="couche grille">${sol}</div>
    <div class="couche">${objets}</div>
    <svg class="couche lignes" viewBox="-0.05 -0.05 ${C + 0.1} ${R + 0.1}" preserveAspectRatio="none">
      <path d="${fines}" class="fine"/><path d="${murs}" class="mur"/>${crime ? `<path d="${crime}" class="crime"/>` : ""}
    </svg>
    <div class="couche">${etiquettes}</div>
    <div class="couche grille cases">${cases}</div>`;
  plan.querySelectorAll(".case").forEach(el => el.addEventListener("click", e => {
    if (e.target.closest(".token")) return;
    toucherCase(+el.dataset.r, +el.dataset.c);
  }));
}

function majPions() {
  const plan = $("#plan");
  plan.querySelectorAll(".case").forEach(el => {
    const v = G.cells[el.dataset.r + "," + el.dataset.c];
    if (!v) { el.innerHTML = ""; el.className = "case"; return; }
    if (v === "X") { el.innerHTML = `<span class="croix">✕</span>`; el.className = "case"; return; }
    const coupable = G.solved && v === Z.killer;
    el.className = "case";
    el.innerHTML = `<div class="token pion pose${v === "V" ? " v" : ""}${coupable ? " coupable" : ""}" data-k="${v}">${v}</div>`;
  });
  const places = new Set(Object.values(G.cells));
  document.querySelectorAll(".carte-suspect").forEach(el => {
    const k = el.dataset.carte;
    el.classList.toggle("placee", places.has(k));
    el.classList.toggle("choisie", selK === k);
    el.classList.toggle("coupable", G.solved && k === Z.killer);
  });
  majOutils();
}

function majOutils() {
  if (!$("#undo")) return;
  $("#undo").disabled = !G.hist.length || G.solved;
  $("#redo").disabled = !G.fut.length || G.solved;
  $("#autox").classList.toggle("actif", !!G.autoX);
  $("#effacer").disabled = G.solved;
}

/* ---------- Actions + historique ---------- */
function appliquer(nouv) {
  if (G.solved) return;
  if (JSON.stringify(nouv) === JSON.stringify(G.cells)) return;
  G.hist.push(G.cells);
  if (G.hist.length > MAX_HIST) G.hist.shift();
  G.fut = [];
  G.cells = nouv;
  save(); majPions();
}
function annuler() { if (!G.hist.length || G.solved) return; G.fut.push(G.cells); G.cells = G.hist.pop(); save(); majPions(); }
function refaire() { if (!G.fut.length || G.solved) return; G.hist.push(G.cells); G.cells = G.fut.pop(); save(); majPions(); }

function toucherCase(r, c) {
  if (G.solved) return;
  const key = r + "," + c;
  const v = G.cells[key];
  if (selK) { placer(selK, r, c); return; }
  const n = Object.assign({}, G.cells);
  if (!v) n[key] = "X"; else delete n[key];
  appliquer(n);
}

function placer(k, r, c) {
  const n = {};
  for (const [key, v] of Object.entries(G.cells)) if (v !== k) n[key] = v;
  n[r + "," + c] = k;
  if (G.autoX) {
    const R = Z.rooms.length, C = Z.rooms[0].length;
    for (let i = 0; i < C; i++) if (!n[r + "," + i]) n[r + "," + i] = "X";
    for (let i = 0; i < R; i++) if (!n[i + "," + c]) n[i + "," + c] = "X";
  }
  selK = null;
  appliquer(n);
  majPions();
}
function retirer(k) {
  const n = {};
  for (const [key, v] of Object.entries(G.cells)) if (v !== k) n[key] = v;
  appliquer(n);
}

/* ---------- Glisser-déposer des pions (doigt ou souris) ---------- */
let drag = null;
document.addEventListener("pointerdown", e => {
  const t = e.target.closest(".token[data-k]");
  if (!t || !Z || G.solved || t.classList.contains("ghost")) return;
  e.preventDefault();
  drag = { k: t.dataset.k, x: e.clientX, y: e.clientY, moved: false, depuisPlan: t.classList.contains("pose"), id: e.pointerId };
});
document.addEventListener("pointermove", e => {
  if (!drag || e.pointerId !== drag.id) return;
  if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 8) return;
  const gh = $("#ghost");
  if (!drag.moved) {
    drag.moved = true;
    gh.textContent = drag.k;
    gh.className = "token pion ghost" + (drag.k === "V" ? " v" : "");
  }
  gh.style.left = e.clientX + "px"; gh.style.top = e.clientY + "px";
  document.querySelectorAll(".case.survol").forEach(x => x.classList.remove("survol"));
  const sous = document.elementFromPoint(e.clientX, e.clientY)?.closest(".case");
  if (sous) sous.classList.add("survol");
});
document.addEventListener("pointerup", e => {
  if (!drag || e.pointerId !== drag.id) return;
  const d = drag; drag = null;
  $("#ghost").className = "token ghost hidden";
  document.querySelectorAll(".case.survol").forEach(x => x.classList.remove("survol"));
  if (d.moved) {
    const sous = document.elementFromPoint(e.clientX, e.clientY)?.closest(".case");
    if (sous) placer(d.k, +sous.dataset.r, +sous.dataset.c);
    else if (d.depuisPlan) retirer(d.k);
    return;
  }
  // simple toucher
  if (d.depuisPlan) { retirer(d.k); return; }
  selK = selK === d.k ? null : d.k;
  majPions();
});
document.addEventListener("pointercancel", () => { drag = null; $("#ghost").className = "token ghost hidden"; });

/* ---------- Accusation ---------- */
const TAQUINERIES = [
  "Hmm… Ce suspect a un alibi en béton. Revoyez vos notes, inspecteur.",
  "Mauvaise piste ! Le vrai coupable doit bien rire en ce moment.",
  "On ne peut pas arrêter quelqu'un juste parce qu'il a une tête louche.",
  "Ce n'est pas ça. Vérifiez qui était seul avec la victime.",
  "Le juge va me tirer les oreilles… Essayez encore."
];
function accuser() {
  if (G.solved) return;
  const box = modal(`<h2>Qui est le meurtrier ?</h2>
    <p>Le meurtrier était seul avec la victime dans la même pièce.</p>
    <div class="choix-suspects">${Z.suspects.map(s => `<button class="choix" data-k="${s.k}"><div class="polaroid petit">${faceSVG(s.look)}<div class="nom-script">${esc(s.n)}</div></div></button>`).join("")}</div>`);
  box.querySelectorAll(".choix").forEach(b => b.onclick = () => {
    if (b.dataset.k === Z.killer) victoire();
    else {
      G.errors++; save();
      const msg = TAQUINERIES[(G.errors - 1) % TAQUINERIES.length];
      modal(`<div class="chef-bulle">${CHEF_SVG}<div class="bulle-bleue"><b>${esc(nomDe(b.dataset.k))} ?</b><br>${msg}</div></div>
        <div class="rangee"><button class="btn" onclick="document.querySelector('#modal').classList.add('hidden')">Retour à l'enquête</button></div>`);
      const er = $(".erreurs");
      if (er) er.textContent = "Fausses accusations : " + G.errors;
      else $("#accuser").insertAdjacentHTML("afterend", `<div class="erreurs">Fausses accusations : ${G.errors}</div>`);
    }
  });
}
function victoire() {
  G.hist.push(G.cells);
  G.cells = {};
  for (const [k, [r, c]] of Object.entries(Z.solution)) G.cells[r + "," + c] = k;
  G.solved = true; G.fut = [];
  arreterChrono(); save();
  const id = Z.id;
  ecranJeu(id);
  const tueur = Z.suspects.find(s => s.k === Z.killer);
  const suiv = PUZZLES.find(z => z.id > id && !z.tuto && !(pdata().p[z.id] && pdata().p[z.id].solved));
  const box = modal(`
    <div class="prison"><div class="polaroid">${faceSVG(tueur.look)}<div class="barreaux"></div><div class="nom-script">${esc(tueur.n)}</div></div></div>
    <div class="chef-bulle">${CHEF_SVG}<div class="bulle-bleue"><b>${esc(tueur.n)}, hein ?</b><br>Je savais bien qu'il y avait quelque chose de louche. Arrêtons-${tueur.clue.includes("Elle ") ? "la" : "le"} !</div></div>
    <p class="resume">Résolue en <b>${fmtTemps(G.time)}</b>${G.errors ? ` · ${G.errors} fausse${G.errors > 1 ? "s" : ""} accusation${G.errors > 1 ? "s" : ""}` : " · du premier coup !"}</p>
    <p class="resume">${nbResolues()} / ${TOTAL_AFFAIRES} affaires résolues</p>
    <div class="rangee"><button class="btn" id="voir">Voir le plan</button>${suiv ? `<button class="btn vert" id="suiv">Affaire suivante ▶</button>` : `<button class="btn vert" id="acc">Accueil</button>`}</div>`, "victoire");
  $("#voir", box).onclick = fermerModal;
  if (suiv) $("#suiv", box).onclick = () => { fermerModal(); ecranJeu(suiv.id); };
  else $("#acc", box).onclick = () => { fermerModal(); ecranAccueil(); };
}

/* ---------- Bloc-notes ---------- */
function blocNotes() {
  const box = modal(`<h2>🗒 Bloc-notes</h2><textarea id="txt" class="bloc" placeholder="Vos notes d'enquête…">${esc(G.notes || "")}</textarea>`, "notes");
  const t = $("#txt", box);
  t.oninput = () => { G.notes = t.value; save(); };
}

/* ---------- Chronomètre ---------- */
function demarrerChrono() {
  arreterChrono();
  if (G.solved) return;
  chrono = setInterval(() => {
    if (document.hidden || !G || G.solved) return;
    G.time++;
    const el = $("#chrono"); if (el) el.textContent = "⏱ " + fmtTemps(G.time);
    if (G.time % 10 === 0) save();
  }, 1000);
}
function arreterChrono() { if (chrono) clearInterval(chrono); chrono = null; }
document.addEventListener("visibilitychange", () => { if (document.hidden) save(); });

/* ---------- Tutoriel ---------- */
function tutorielIntro() {
  modal(`<div class="chef-bulle">${CHEF_SVG}<div class="bulle-bleue"><b>Bienvenue, inspecteur !</b><br>
    Il y a eu un meurtre hier soir. Votre objectif : trouver qui était <b>seul avec la victime dans la même pièce</b>.</div></div>
    <ol class="etapes">
      <li>Chaque personne occupe une <b>ligne</b> et une <b>colonne</b> différentes.</li>
      <li>On peut être sur un lit, un fauteuil ou un tapis, mais pas sur une table, une TV ou une plante.</li>
      <li>Charlene n'a qu'une case possible, devant la fenêtre : glissez son pion <b>C</b> là.</li>
      <li>Touchez les cases pour y mettre des ✕ (ou activez <b>✕ Auto</b>).</li>
      <li>La victime va dans la <b>dernière case restante</b>. Puis, accusez !</li>
    </ol>
    <div class="rangee"><button class="btn vert" onclick="document.querySelector('#modal').classList.add('hidden')">C'est parti !</button></div>`);
}

/* ============================================================
 *  RÈGLES (toujours accessibles)
 * ============================================================ */
function miniGrille(spec) {
  // spec : tableau de chaînes ; . vide, x croix, v coche, a/b lettre, o objet, g = case verte (autre pièce)
  return `<div class="mini" style="--n:${spec[0].length}">${spec.map(l => [...l].map(ch => {
    const vert = ch === ch.toUpperCase() && ch !== "." && /[A-Z]/.test(ch) ? " g" : "";
    const c = ch.toLowerCase();
    const contenu = c === "x" ? "✕" : c === "v" ? "✔" : c === "o" ? "●" : c === "a" || c === "b" ? c : "";
    return `<span class="m${vert}${c === "v" ? " ok" : ""}${c === "x" ? " ko" : ""}">${contenu}</span>`;
  }).join("")).join("")}</div>`;
}
function afficherRegles(onglet = "regles") {
  const objets = (liste) => liste.map(t => `<div class="obj"><div class="ico">${t === "lit" ? ART.litH : ART[t]}</div>${OBJ_NOMS[t]}</div>`).join("");
  const pages = {
    regles: `<h3>Votre objectif</h3><p>Identifier le meurtrier en trouvant qui était dans la même pièce que la victime.</p>
      <h3>En résumé</h3><p>Localisez chaque suspect grâce aux indices, en respectant ces règles :</p>
      <ul><li>Chaque personne se trouve dans une <b>ligne</b> et une <b>colonne</b> différentes.</li>
      <li>Les <b>lits, fauteuils et tapis</b> sont les seuls objets qui peuvent être occupés. Les tables, TV, plantes, étagères et boîtes ne peuvent pas l'être.</li>
      <li>La <b>victime</b> se trouve dans la dernière case disponible. La personne qui se trouvait <b>seule avec elle</b> dans la même pièce est le meurtrier.</li></ul>
      <h3>Dans l'application</h3><ul><li><b>Glissez</b> un pion sur une case, ou touchez le pion puis la case.</li><li>Touchez un pion posé pour le retirer.</li><li>Touchez une case vide pour un <b>✕</b>, retouchez pour l'enlever.</li><li><b>✕ Auto</b> : place les ✕ sur la ligne et la colonne du pion posé.</li><li><b>↶ / ↷</b> : reculer et avancer, sans limite.</li><li>Quand vous êtes sûr, touchez <b>Accuser</b>.</li></ul>`,
    objets: `<h3>Peuvent être occupés</h3><div class="objs vert">${objets(["fauteuil", "tapis", "lit"])}</div>
      <h3>Ne peuvent pas être occupés</h3><div class="objs rouge">${objets(["table", "tv", "plante", "etagere", "boite"])}</div>
      <h3>Fenêtre</h3><div class="objs bleu"><div class="obj"><div class="ico"><div class="fenetre-ex"></div></div>Fenêtre</div></div>
      <p>Une fenêtre est un objet particulier qui n'apparaît que sur les lignes épaisses de la grille. Elle peut se trouver au bord de la grille ou entre deux cases : dans ce cas, elle est adjacente aux deux cases.</p>`,
    glossaire: `<div class="gloss">
      <div><h4>seul</h4><p>Personne d'autre n'était dans la pièce (pas même la victime).</p>${miniGrille(["xxG", "xaG", "xGG"])}</div>
      <div><h4>seul avec (b)</h4><p>Il n'y avait que ces deux personnes dans la pièce.</p>${miniGrille(["xxG", "xaG", "bGG"])}</div>
      <div><h4>vide</h4><p>Personne n'était dans la pièce (pas même la victime).</p>${miniGrille(["xxG", "xxG", "xGG"])}</div>
      <div><h4>à côté de</h4><p>Directement au-dessus, en dessous, à gauche ou à droite, <b>et</b> dans la même pièce.</p>${miniGrille(["xvX", "voX", "xXX"])}</div>
      <div><h4>coin</h4><p>Une case où deux murs d'une pièce se touchent.</p></div>
      <div><h4>devant une fenêtre</h4><p>Une case qui touche la fenêtre ; entre deux cases, les deux comptent.</p></div>
      <div><h4>ligne / colonne</h4><p>Toute la ligne ou toute la colonne de la grille, même à travers les murs.</p></div>
      <div><h4>à l'ouest de (a) / à l'est de (a)</h4><p>N'importe quelle case dans une colonne à gauche (ouest) ou à droite (est) de (a), peu importe la ligne.</p></div>
      <div><h4>la seule personne dans un fauteuil</h4><p>Personne d'autre n'était dans un fauteuil, pas même la victime. Même chose pour la seule personne sur un tapis, à côté d'une table, etc.</p></div>
      <div><h4>pièce</h4><p>Toutes les zones fermées sont appelées « pièce », y compris les ruelles, les jacuzzis, etc.</p></div></div>`,
    conseils: `<h3>1. Analysez la grille ligne par ligne, colonne par colonne</h3><p>Il n'y a qu'une personne par ligne et par colonne. Si une ligne ou une colonne n'a qu'une case vide, celle-ci doit être occupée, même si vous ne savez pas encore par qui.</p>
      <h3>2. Analysez la grille pièce par pièce</h3><p>Au lieu de chercher l'emplacement de chaque personne, cherchez qui peut être ou ne pas être dans chaque pièce. Très utile quand un indice dit : « Il n'y a pas de pièce vide ».</p>
      <h3>3. Éliminez les « cases de croisement »</h3><p>Si une personne ne peut occuper que deux cases, voyez-les comme les coins d'un rectangle : personne d'autre ne peut occuper les deux autres coins. Même logique quand toutes les cases possibles s'alignent dans une seule ligne ou colonne.</p>`
  };
  const noms = { regles: "Règles", objets: "Objets", glossaire: "Glossaire", conseils: "Conseils de pro" };
  const box = modal(`<h2>📖 Règles du jeu</h2>
    <div class="onglets">${Object.keys(pages).map(k => `<button class="onglet${k === onglet ? " actif" : ""}" data-o="${k}">${noms[k]}</button>`).join("")}</div>
    <div class="page-regle">${pages[onglet]}</div>`, "regles");
  box.querySelectorAll(".onglet").forEach(b => b.onclick = () => afficherRegles(b.dataset.o));
}

/* ---------- Démarrage ---------- */
if (store.current && profil()) ecranAccueil(); else ecranProfils();
})();
