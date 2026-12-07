/*
 * ÉNIGMES — données des affaires
 * -------------------------------------------------------------
 * rooms   : une chaîne par ligne, une lettre par case = pièce
 * names   : nom affiché de chaque pièce (lettre -> nom)
 * objects : {t, r, c}   (r = ligne, c = colonne, à partir de 0 ; sur les fiches d'extraction, (1,1) = case en haut à gauche)
 *           t = table | tv | plante | etagere | boite   (non occupables)
 *               fauteuil | tapis | lit                 (occupables)
 *           lit : d = 'h' (horizontal, tête à gauche) ou 'v' (vertical, tête en haut)
 * windows : {r, c, s}  s = côté de la case : n | s | e | w
 * suspects: {n: nom, k: lettre, clue: texte (<b> permis), look: apparence}
 * victim  : idem, sans indice
 * solution: {lettre: [ligne, colonne]}
 * killer  : lettre du meurtrier
 */
const TOTAL_AFFAIRES = 80;

const PUZZLES = [
  {
    id: 0,
    tuto: true,
    title: "Tutoriel — Pas à pas",
    subtitle: "Trois suspects, une victime, deux pièces. Je vais vous montrer comment faire.",
    note: "Placez Charlene en premier : elle n'a qu'une seule case possible. Ensuite, bloquez sa ligne et sa colonne avec des X.",
    rooms: ["AAAA", "AAAA", "BBBB", "BBBB"],
    names: { A: "Salon", B: "Chambre" },
    floors: { A: "planche-beige", B: "planche-beige" },
    objects: [
      { t: "table", r: 0, c: 2 },
      { t: "tv", r: 1, c: 0 },
      { t: "lit", r: 2, c: 1, d: "v" },
      { t: "plante", r: 3, c: 3 }
    ],
    windows: [{ r: 2, c: 3, s: "e" }],
    suspects: [
      { n: "Austin", k: "A", clue: "Il était <b>à côté</b> d'une <b>table</b>.", look: { hair: "court", hc: "#c9c9c9", skin: "#e8b48f", bg: "#9c4a3c" } },
      { n: "Brycen", k: "B", clue: "Il était sur un <b>lit</b>.", look: { hair: "boucle", hc: "#2b2422", skin: "#8a5a3c", bg: "#3f7a4a", glasses: true } },
      { n: "Charlene", k: "C", clue: "Elle était devant une <b>fenêtre</b>.", look: { hair: "long", hc: "#a0453b", skin: "#f0c2a0", bg: "#4f9a9a" } }
    ],
    victim: { n: "Vinny", k: "V", look: { hair: "court", hc: "#7a4a2a", skin: "#e2a77f", bg: "#c4483c" } },
    solution: { A: [1, 2], B: [3, 1], C: [2, 3], V: [0, 0] },
    killer: "A"
  },
  {
    id: 1,
    title: "Votre première affaire",
    subtitle: "Celle-ci ne devrait pas être trop compliquée. Appuyez-vous sur votre formation.",
    note: "On dit qu'on n'oublie jamais sa première affaire. C'était un peu différent pour moi… J'ai été mis K.O. par un suspect et je ne me souviens de rien. J'espère que vous aurez plus de chance !",
    rooms: ["AAABBB", "AAABBB", "AAABBB", "CCCDDD", "CCCDDD", "CCCDDD"],
    names: { A: "Salon", B: "Chambre", C: "Entrée", D: "Salle à manger" },
    floors: { A: "damier-vert", B: "planche-mauve", C: "planche-rose", D: "losange-bleu" },
    objects: [
      { t: "tapis", r: 1, c: 2 },
      { t: "lit", r: 1, c: 4, d: "v" },
      { t: "table", r: 3, c: 0 },
      { t: "plante", r: 4, c: 2 },
      { t: "table", r: 5, c: 0 },
      { t: "table", r: 3, c: 5 },
      { t: "plante", r: 4, c: 5 }
    ],
    windows: [{ r: 0, c: 1, s: "n" }, { r: 0, c: 4, s: "n" }],
    suspects: [
      { n: "Axel", k: "A", clue: "Il était devant une <b>fenêtre</b>.", look: { hair: "court", hc: "#2b2422", skin: "#f0c2a0", bg: "#9c4a3c" } },
      { n: "Bella", k: "B", clue: "Elle était dans <b>l'entrée</b>.", look: { hair: "long", hc: "#8a3b2e", skin: "#f0c2a0", bg: "#3f7a4a" } },
      { n: "Cora", k: "C", clue: "Elle était sur le <b>tapis</b>.", look: { hair: "chignon", hc: "#c2562c", skin: "#f3cfb0", bg: "#4f9a9a" } },
      { n: "Douglas", k: "D", clue: "Il était sur le <b>lit</b>.", look: { hair: "court", hc: "#e8c94a", skin: "#f0c2a0", bg: "#4a5a9a" } },
      { n: "Ella", k: "E", clue: "Elle était <b>à côté</b> d'une <b>plante</b>.", look: { hair: "long", hc: "#4a3428", skin: "#c99a74", bg: "#4a3a6a", glasses: true } }
    ],
    victim: { n: "Vincent", k: "V", look: { hair: "court", hc: "#5a3a26", skin: "#f0c2a0", bg: "#8a3a2e" } },
    solution: { A: [0, 1], B: [4, 0], C: [1, 2], D: [2, 4], E: [5, 5], V: [3, 3] },
    killer: "E"
  },
  {
    id: 2,
    title: "Location de vacances",
    subtitle: "Ils peuvent dire adieu à leur dépôt de location si personne ne nettoie ces taches de sang.",
    note: "Inspecteur, ce petit bloc-notes peut vous être bien utile pour prendre des notes. Vous me remercierez plus tard.",
    rooms: ["AABBCC", "AABBCC", "AABBCC", "AABBCC", "DDDDDD", "DDDDDD"],
    names: { A: "Chambre principale", B: "Salle de bain", C: "Chambre d'invités", D: "Salon" },
    floors: { A: "planche-menthe", B: "tuile-blanche", C: "planche-menthe", D: "damier-menthe" },
    objects: [
      { t: "fauteuil", r: 1, c: 0 },
      { t: "lit", r: 2, c: 0, d: "h" },
      { t: "table", r: 0, c: 2 },
      { t: "tv", r: 0, c: 4 },
      { t: "plante", r: 1, c: 5 },
      { t: "lit", r: 2, c: 4, d: "h" },
      { t: "plante", r: 4, c: 0 },
      { t: "tv", r: 5, c: 0 },
      { t: "table", r: 5, c: 3 }
    ],
    windows: [],
    suspects: [
      { n: "Arianna", k: "A", clue: "Elle était <b>à côté</b> d'une <b>TV</b>.", look: { hair: "carre", hc: "#b8954a", skin: "#f0c2a0", bg: "#e8e4ea", glasses: true } },
      { n: "Brycen", k: "B", clue: "Il était assis dans le <b>fauteuil</b>.", look: { hair: "court", hc: "#7a4a2a", skin: "#f0c2a0", bg: "#d8d8e0" } },
      { n: "Colleen", k: "C", clue: "Elle était dans la <b>salle de bain</b>.", look: { hair: "long", hc: "#2b2422", skin: "#d9a582", bg: "#a8c8d8" } },
      { n: "Dan", k: "D", clue: "Il était <b>à côté</b> d'une <b>plante</b> et sur un <b>lit</b>.", look: { hair: "court", hc: "#f2f2f2", skin: "#f0c2a0", bg: "#7a68a8", glasses: true } },
      { n: "Evan", k: "E", clue: "Il était <b>à côté</b> d'un <b>lit</b>.", look: { hair: "court", hc: "#1e1a18", skin: "#6e4630", bg: "#d8e4dc" } }
    ],
    victim: { n: "Virgil", k: "V", look: { hair: "court", hc: "#5a3a26", skin: "#e2a77f", bg: "#a83a30", beard: true } },
    solution: { A: [5, 1], B: [1, 0], C: [0, 3], D: [2, 5], E: [3, 4], V: [4, 2] },
    killer: "A"
  },
  {
    id: 3,
    title: "Le déjeuner anglais",
    subtitle: "Il avait l'air bon, mais bizarrement, je n'ai plus très faim…",
    note: "",
    rooms: ["ABBBCC", "ABBBCC", "ADDDCC", "ADDDEE", "AAEEEE", "AAEEEE"],
    names: { A: "Chambre d'invités", B: "Salle de bain", C: "Cuisine", D: "Chambre principale", E: "Salon" },
    floors: { A: "dalle-lavande", B: "dalle-lilas", C: "losange-mauve", D: "dalle-bleue", E: "brique-creme" },
    objects: [
      { t: "table", cells: [[0, 4], [0, 5]] },
      { t: "plante", r: 2, c: 4 },
      { t: "fauteuil", r: 1, c: 3 },
      { t: "table", r: 2, c: 3 },
      { t: "lit", r: 0, c: 0, d: "v" },
      { t: "tapis", cells: [[2, 0], [3, 0]] },
      { t: "lit", r: 3, c: 1, d: "h" },
      { t: "tapis", r: 3, c: 3 },
      { t: "plante", r: 3, c: 4 },
      { t: "fauteuil", r: 4, c: 2 },
      { t: "tv", r: 5, c: 2 }
    ],
    windows: [{ r: 3, c: 5, s: "e" }],
    suspects: [
      { n: "Alexander", k: "A", clue: "Il était sur un <b>lit</b>.", look: { hair: "court", hc: "#9a9a9e", skin: "#f0c2a0", bg: "#c8a6d8", glasses: true } },
      { n: "Briggs", k: "B", clue: "Il était dans la <b>cuisine</b>.", look: { hair: "long", hc: "#f0d040", skin: "#f3cfb0", bg: "#9ccfb0", beard: true } },
      { n: "Carissa", k: "C", clue: "Elle était <b>à côté</b> d'une <b>table</b>.", look: { hair: "long", hc: "#d9703c", skin: "#f3cfb0", bg: "#f2c9cf" } },
      { n: "Diana", k: "D", clue: "Elle était <b>à côté</b> de la <b>TV</b>.", look: { hair: "long", hc: "#1e1a18", skin: "#e0a880", bg: "#a8d8e8" } },
      { n: "Elsa", k: "E", clue: "Elle était devant la <b>fenêtre</b>.", look: { hair: "carre", hc: "#d8dae6", skin: "#7a4a2c", bg: "#f1e8c8" } }
    ],
    victim: { n: "Vin", k: "V", clue: "Il était dans la dernière case restante.", look: { hair: "court", hc: "#e8b860", skin: "#f0c2a0", bg: "#e06a3c" } },
    solution: { A: [0, 0], B: [1, 4], C: [2, 2], D: [5, 3], E: [3, 5], V: [4, 1] },
    killer: "A"
  },
  {
    id: 4,
    title: "Quatre fenêtres",
    subtitle: "Malgré les pièces lumineuses, l'obscurité a pris le dessus.",
    note: "",
    rooms: ["AAABBB", "AAABBB", "AAABBB", "CCCDDD", "CCCDDD", "CCCDDD"],
    names: { A: "Salon", B: "Chambre principale", C: "Salle de bain", D: "Chambre d'invités" },
    floors: { A: "carreau-rose", B: "carreau-jaune", C: "brique-beige", D: "damier-rose-jaune" },
    objects: [
      { t: "fauteuil", r: 1, c: 0 },
      { t: "tv", r: 1, c: 1 },
      { t: "table", r: 2, c: 2 },
      { t: "lit", r: 1, c: 3, d: "h" },
      { t: "fauteuil", r: 1, c: 5 },
      { t: "table", cells: [[4, 0], [4, 1]] },
      { t: "table", r: 5, c: 2 },
      { t: "plante", r: 3, c: 4 },
      { t: "plante", r: 4, c: 4 },
      { t: "fauteuil", r: 4, c: 5 }
    ],
    windows: [{ r: 0, c: 0, s: "w" }, { r: 0, c: 5, s: "e" }, { r: 5, c: 0, s: "w" }, { r: 5, c: 5, s: "e" }],
    suspects: [
      { n: "Antonio", k: "A", clue: "Il était dans un <b>coin</b>.", look: { hair: "court", hc: "#e4e4ea", skin: "#e0a07c", bg: "#e0b030" } },
      { n: "Ben", k: "B", clue: "Il était assis dans un <b>fauteuil</b>.", look: { hair: "court", hc: "#1e1a18", skin: "#7a4a2c", bg: "#9aad48", glasses: true } },
      { n: "Chelsea", k: "C", clue: "Elle était devant la <b>fenêtre</b>.", look: { hair: "long", hc: "#f0d050", skin: "#f3cfb0", bg: "#f0b090" } },
      { n: "Dahlia", k: "D", clue: "Elle n'était <b>pas à côté</b> d'un <b>mur</b>.", look: { hair: "boucle", hc: "#3a2a22", skin: "#f0c2a0", bg: "#f2dc9a" } },
      { n: "Emmy", k: "E", clue: "Elle était <b>à côté</b> d'une <b>plante</b>.", look: { hair: "carre", hc: "#c0453a", skin: "#f3cfb0", bg: "#d8b838" } }
    ],
    victim: { n: "Valeria", k: "V", clue: "Elle était dans la dernière case restante.", look: { hair: "long", hc: "#1e1a18", skin: "#f0c2a0", bg: "#b86a5a", glasses: true } },
    solution: { A: [0, 2], B: [4, 5], C: [5, 0], D: [1, 4], E: [3, 3], V: [2, 1] },
    killer: "A"
  }
];
