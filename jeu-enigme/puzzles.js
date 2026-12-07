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
 * encadres: [{titre, texte, icone?, astuce?}]  encadrés de la page (définition, astuce…), affichés sous les noms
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
    encadres: [{ titre: "coin", texte: "case où deux murs d'une pièce se touchent" }],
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
  },
  {
    id: 5,
    title: "La séance d'étude",
    subtitle: "Il pensait sans doute que couler ses examens était la pire chose qu'il puisse lui arriver.",
    note: "",
    encadres: [{ titre: "Astuce", astuce: true, texte: "Si vous savez qu'Aaron se trouve sur un lit précis, alors personne d'autre ne peut être dans sa ligne. Vous pouvez barrer les cases !" }],
    rooms: ["AACCEE", "AACCEE", "AACCEE", "AADDEE", "AADDEE", "AADDEE"],
    names: { A: "Salon", C: "Bureau", D: "Salle de bain", E: "Chambre principale" },
    floors: { A: "planche-beige", C: "planche-menthe", D: "planche-rose", E: "planche-mauve" },
    objects: [
      { t: "fauteuil", r: 0, c: 0 },
      { t: "fauteuil", r: 2, c: 1 },
      { t: "fauteuil", r: 1, c: 2 },
      { t: "fauteuil", r: 4, c: 3 },
      { t: "plante", r: 2, c: 2 },
      { t: "plante", r: 5, c: 2 },
      { t: "tv", r: 4, c: 0 },
      { t: "table", r: 4, c: 2 },
      { t: "table", r: 2, c: 5 },
      { t: "table", r: 5, c: 5 },
      { t: "lit", r: 3, c: 4, d: "h" }
    ],
    windows: [{ r: 0, c: 1, s: "n" }, { r: 0, c: 4, s: "n" }, { r: 3, c: 0, s: "w" }],
    suspects: [
      { n: "Aaron", k: "A", clue: "Il était sur le <b>lit</b>.", look: { hair: "court", hc: "#f0e060", skin: "#b08a6a", bg: "#e0a040" } },
      { n: "Bruno", k: "B", clue: "C'était la <b>seule</b> personne assise dans un <b>fauteuil</b>.", look: { hair: "court", hc: "#1e1a18", skin: "#e0a07c", bg: "#6aa84a" } },
      { n: "Clara", k: "C", clue: "C'était la <b>seule</b> personne devant une <b>fenêtre</b>.", look: { hair: "chignon", hc: "#f0d060", skin: "#f3cfb0", bg: "#5aa8b0", glasses: true } },
      { n: "Donna", k: "D", clue: "Elle était dans la <b>salle de bain</b>.", look: { hair: "long", hc: "#b05aa8", skin: "#f3cfb0", bg: "#7a8ac8" } },
      { n: "Evelyn", k: "E", clue: "Elle était <b>à côté</b> d'une <b>TV</b>.", look: { hair: "long", hc: "#1e1a18", skin: "#f3cfb0", bg: "#7a5aa8" } }
    ],
    victim: { n: "Vince", k: "V", clue: "Il était dans la dernière case restante.", look: { hair: "court", hc: "#1e1a18", skin: "#6a4430", bg: "#d85a3a" } },
    solution: { A: [3, 5], B: [1, 2], C: [0, 4], D: [5, 3], E: [4, 1], V: [2, 0] },
    killer: "E"
  },
  {
    id: 6,
    title: "La librairie du coin",
    subtitle: "Personne n'aime voir un dos cassé.",
    note: "",
    encadres: [
      { titre: "au sud de", texte: "dans une ligne inférieure, pas nécessairement dans la même pièce" },
      { titre: "Caisse enregistreuse", icone: "caisse", texte: "ne peut pas être occupée" }
    ],
    rooms: ["AAABBB", "AAABBB", "CCCCBB", "CCCCDD", "EEEEDD", "EEEEDD"],
    names: { A: "Romans policiers", B: "Romans d'amour", C: "Documentaires", D: "Caisse", E: "Meilleures ventes" },
    floors: { A: "planche-beige", B: "planche-rose", C: "planche-jaune", D: "planche-mauve", E: "losange-creme" },
    objects: [
      { t: "etagere", r: 0, c: 1 },
      { t: "etagere", r: 0, c: 3 },
      { t: "etagere", r: 1, c: 5 },
      { t: "etagere", r: 2, c: 3 },
      { t: "etagere", r: 2, c: 5 },
      { t: "etagere", r: 3, c: 0 },
      { t: "etagere", r: 3, c: 2 },
      { t: "etagere", r: 4, c: 1 },
      { t: "etagere", r: 4, c: 3 },
      { t: "etagere", r: 5, c: 0 },
      { t: "etagere", r: 5, c: 1 },
      { t: "etagere", r: 5, c: 3 },
      { t: "etagere", r: 5, c: 5 },
      { t: "table", r: 0, c: 2 },
      { t: "caisse", r: 4, c: 5 }
    ],
    windows: [],
    suspects: [
      { n: "Aria", k: "A", clue: "Elle était dans la salle des <b>meilleures ventes</b>.", look: { hair: "long", hc: "#1e1a18", skin: "#7a4a3a", bg: "#c068c0" } },
      { n: "Bruce", k: "B", clue: "Il était <b>à côté</b> de la <b>table</b>.", look: { hair: "court", hc: "#cfcfd6", skin: "#6a4430", bg: "#f0e050" } },
      { n: "Calvin", k: "C", clue: "Il n'était <b>pas à côté</b> d'une <b>étagère</b>.", look: { hair: "court", hc: "#d8d8e0", skin: "#e8b090", bg: "#9a6ab0", beard: true } },
      { n: "Don", k: "D", clue: "Il était <b>au sud</b> d'<b>Aria</b>.", look: { hair: "court", hc: "#6a4a38", skin: "#e0a07c", bg: "#e8e098", glasses: true, beard: true } },
      { n: "Everly", k: "E", clue: "Elle était dans la salle des <b>romans d'amour</b>.", look: { hair: "boucle", hc: "#eeeeee", skin: "#9a6a4a", bg: "#8a6a5a", glasses: true } }
    ],
    victim: { n: "Vicky", k: "V", clue: "Elle était dans la dernière case restante, <b>seule</b> avec le <b>meurtrier</b>.", look: { hair: "long", hc: "#f0d050", skin: "#f3cfb0", bg: "#b0604a" } },
    solution: { A: [4, 0], B: [1, 2], C: [2, 1], D: [5, 4], E: [0, 5], V: [3, 3] },
    killer: "C"
  },
  {
    id: 30,
    title: "Jour de pluie",
    subtitle: "Qu'est-ce qui a bien pu précipiter un geste aussi cruel ?",
    note: "",
    rooms: ["AABBBBBBB", "AABBBBBBB", "AACCCCCBB", "AACCCCCEE", "AACCCCCEE", "DDDDEEEEE", "DDDDEEEEE", "DDDDFFFFF", "DDDDFFFFF"],
    names: { A: "Cuisine", B: "Salon", C: "Salle à manger", D: "Chambre principale", E: "Chambre d'invités", F: "Salle de bain" },
    floors: { A: "damier-menthe", B: "losange-menthe", C: "losange-gris", D: "planche-menthe", E: "brique-menthe", F: "damier-vert" },
    objects: [
      { t: "table", cells: [[0, 0], [0, 1], [1, 1]] },
      { t: "table", r: 4, c: 0 },
      { t: "table", r: 2, c: 7 },
      { t: "table", cells: [[3, 3], [3, 4], [3, 5]] },
      { t: "table", r: 7, c: 6 },
      { t: "table", r: 7, c: 8 },
      { t: "tapis", cells: [[1, 2], [1, 3]] },
      { t: "tapis", cells: [[4, 8], [5, 8]] },
      { t: "tapis", cells: [[8, 4], [8, 5]] },
      { t: "tv", r: 0, c: 5 },
      { t: "tv", r: 5, c: 0 },
      { t: "etagere", r: 0, c: 4 },
      { t: "etagere", r: 0, c: 6 },
      { t: "etagere", r: 6, c: 0 },
      { t: "etagere", r: 6, c: 4 },
      { t: "plante", r: 1, c: 8 },
      { t: "plante", r: 4, c: 5 },
      { t: "plante", r: 6, c: 8 },
      { t: "plante", r: 7, c: 2 },
      { t: "fauteuil", r: 1, c: 4 },
      { t: "fauteuil", r: 1, c: 6 },
      { t: "fauteuil", r: 2, c: 8 },
      { t: "fauteuil", r: 2, c: 5 },
      { t: "fauteuil", r: 3, c: 2 },
      { t: "fauteuil", r: 3, c: 6 },
      { t: "fauteuil", r: 6, c: 1 },
      { t: "fauteuil", r: 7, c: 3 },
      { t: "fauteuil", r: 7, c: 7 },
      { t: "lit", r: 5, c: 5, d: "h" },
      { t: "lit", r: 7, c: 1, d: "v" }
    ],
    windows: [],
    suspects: [
      { n: "Albert", k: "A", clue: "Il était <b>à côté</b> d'une <b>TV</b>.", look: { hair: "court", hc: "#1e1a18", skin: "#e0a07c", bg: "#5a5a98" } },
      { n: "Betty", k: "B", clue: "Elle était <b>seule</b> dans la <b>cuisine</b>.", look: { hair: "long", hc: "#1e1a18", skin: "#f0c2a0", bg: "#a89cc8", glasses: true } },
      { n: "Cyrus", k: "C", clue: "Il était <b>à côté</b> d'une <b>table</b>. Il n'était <b>pas</b> dans la <b>salle à manger</b>.", look: { hair: "court", hc: "#d9a54a", skin: "#e8a860", bg: "#7a5a9a", glasses: true } },
      { n: "Donna", k: "D", clue: "C'était la <b>seule</b> personne assise dans un <b>fauteuil</b>.", look: { hair: "long", hc: "#dcdce4", skin: "#d9a47c", bg: "#7a6aaa" } },
      { n: "Esther", k: "E", clue: "Elle était sur un <b>tapis</b>.", look: { hair: "carre", hc: "#9a3a30", skin: "#f3cfb0", bg: "#a8d0e8" } },
      { n: "Finlay", k: "F", clue: "Il était <b>à côté</b> d'une <b>plante</b>.", look: { hair: "court", hc: "#d0d0d0", skin: "#e0a07c", bg: "#9ab0a0", glasses: true, beard: true } },
      { n: "Graham", k: "G", clue: "Il était sur un <b>lit</b>.", look: { hair: "court", hc: "#f0d040", skin: "#f3cfb0", bg: "#6aa8a8" } },
      { n: "Hannah", k: "H", clue: "Elle était dans un <b>coin</b>.", look: { hair: "boucle", hc: "#1e1a18", skin: "#8a5a38", bg: "#5a5a70", glasses: true } }
    ],
    victim: { n: "Victor", k: "V", clue: "Il était <b>seul</b> avec le <b>meurtrier</b>.", look: { hair: "court", hc: "#1e1a18", skin: "#e0a07c", bg: "#9a5a4a", glasses: true, beard: true } },
    solution: { A: [1, 5], B: [2, 0], C: [8, 6], D: [3, 2], E: [4, 8], F: [6, 7], G: [7, 1], H: [5, 4], V: [0, 3] },
    killer: "A"
  }
];
