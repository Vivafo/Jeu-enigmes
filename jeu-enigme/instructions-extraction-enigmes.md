# Instructions : extraire une affaire du livre « Le meurtrier est… »

Tu reçois des photos de pages d'un livre d'énigmes. Chaque affaire montre une grille carrée vue de haut (de 6×6 à 15×15 cases), divisée en pièces, avec des meubles, des fenêtres, des suspects et une victime.

Ton travail se limite à **transcrire fidèlement**. Ne résous pas l'énigme, n'invente rien et ne « corrige » rien.

## Règle d'or : être sûr, sinon demander

- Tu dois être **certain** de chaque information transcrite : pièce de chaque case, meubles, fenêtres, indices et noms.
- Ne devine **jamais**. Dès que tu as un doute, même petit, mets `??Q<numéro>` à l'endroit concerné. Par exemple : `(3,??Q2) n` ou une lettre de pièce remplacée par `?` dans la GRILLE avec la question correspondante.
- Regroupe tous tes doutes dans la section **QUESTIONS**, numérotés **Q1, Q2, Q3…** dans l'ordre. Chaque question indique :
  - la case ou l'élément concerné (ligne, colonne, suspect…) ;
  - ce que tu vois ;
  - les choix possibles, avec des lettres : **a)**, **b)**, **c)**.
- L'utilisateur répondra par numéro, par exemple : `Q1 b, Q2 a, Q3 : c'est une étagère`.
- Après ses réponses, renvoie la fiche **complète et corrigée**, sans aucun `?`, avec `QUESTIONS: AUCUNE`.
- Si tu n'as aucun doute, écris `QUESTIONS: AUCUNE` dès la première réponse.
- S'il manque une photo (indices sur une autre page, page de solution…), pose aussi la question.

## Règles de lecture

- **Photos tournées** : la photo est souvent prise de côté (90° ou 180°). Avant de lire, redresse la grille pour que le **titre de la page soit à l'endroit**. La ligne 1 est alors celle du haut. Si tu traites l'image par programme, applique d'abord l'orientation EXIF (`ImageOps.exif_transpose`) avant toute rotation, sinon le résultat sera de travers.
- **Titre et contexte** : note le numéro, le titre (ex. « 8. Jacuzzi dans le jardin ») et la phrase en italique juste en dessous.
- **Pièces imbriquées** : une pièce peut se trouver entièrement à l'intérieur d'une autre (ex. JACUZZI au centre de TERRASSE). Elle reçoit sa propre lettre. Les murs noirs épais séparent les pièces.
- **Post-it du Chef Williams** : recopie-le mot pour mot dans NOTE. Il contient parfois une règle de jeu (ex. « la terrasse et le jacuzzi sont des pièces différentes »).
- **Indices généraux** : les bulles avec une **loupe** 🔍 en bas de page (ex. « Il n'y avait pas de pièce vide. », « Quelqu'un était sur le lit. ») ne sont rattachées à personne. Mets-les dans INDICES GÉNÉRAUX.
- **Indice de la victime** : la victime a elle aussi un texte (ex. « Elle était seule avec le meurtrier. »). Recopie-le.
- **Encadrés de la page** : de petits cadres (souvent bleu-lavande, parfois un papier jaune « Astuce ») sont placés sous les noms. Ils contiennent une **définition** (ex. « coin : case où deux murs d'une pièce se touchent », « au sud de : dans une ligne inférieure, pas nécessairement dans la même pièce »), une **règle sur un objet** (ex. « Caisse enregistreuse : ne peut pas être occupée ») ou une **astuce**. Recopie chacun mot pour mot dans ENCADRÉS : le jeu les affiche au joueur dès l'ouverture de l'affaire. Ne les confonds pas avec le post-it du Chef Williams (NOTE). Ignore seulement le petit dessin d'exemple qui les accompagne, mais mentionne le meuble s'il en montre un (ex. la caisse).
- **Petit quadrillage vide et case « Le meurtrier est… »** : ce sont des zones pour le joueur. Ignore-les.

- **Coordonnées** : `(ligne,colonne)` et **les deux commencent à 1** : la case en haut à gauche est **(1,1)**, et non (0,0). Lors de l'intégration dans `puzzles.js` (qui compte à partir de 0), on soustrait 1.
- Avant de commencer, **compte les cases** d'un côté de la grille. Toutes les lignes doivent avoir exactement ce nombre de lettres.
- **Pièces** : les pièces ne sont pas forcément rectangulaires (formes en L, en T, en U, etc.). Repère les murs épais et les changements de plancher. **Chaque case** doit recevoir la lettre de sa pièce, sans exception.
- **Meubles qui couvrent plusieurs cases** (lit, tapis, table longue, canapé…) : donne **toutes** les cases couvertes, et non seulement la première.
- **Fenêtres** : une fenêtre est posée sur un mur extérieur. Donne la case qui la touche et le côté du mur : `n` (haut), `s` (bas), `e` (droite), `w` (gauche). Une fenêtre qui longe 2 cases compte pour 2 entrées.
- **Portes** : ne les note pas, sauf si un indice en parle.
- **Indices** : chaque suspect peut avoir un indice, mais pas forcément. Il arrive aussi qu'un indice se trouve sur une autre page que la grille. Recopie le texte **mot pour mot**, en français. Si la page est en anglais, traduis-la et donne aussi l'original. S'il n'y a pas d'indice, écris `AUCUN`. Note aussi le texte d'introduction et toute note de bas de page.

## Reconnaître les formes (dessins vus de haut)

Identifie chaque meuble **d'abord par sa forme**, jamais par sa couleur : la couleur dépend de la **pièce**, pas de l'objet.

| Meuble | Forme à reconnaître |
|---|---|
| `table` | Rectangle ou carré avec des **pattes** visibles aux coins (brun ou bleu-vert selon la pièce). Peut couvrir 2 cases ou plus. |
| `tapis` | Rectangle plat avec **deux lignes de contour** (un cadre dans un cadre), sans pattes. Couvre 1 case ou plus. |
| `lit` | Rectangle de **2 cases** avec un **oreiller** à une extrémité : c'est là que se trouve la tête. |
| `fauteuil` | Siège d'**une case** avec un dossier épais d'un côté et des accoudoirs. |
| `tv` | Petit rectangle plat et sombre (écran), une case. |
| `plante` | Feuillage vert dans un pot rond, une case. |
| `etagere` | Meuble étroit rempli de petits rectangles (livres, tiroirs). |
| `boite` | Carré avec rabats ou ruban (carton, caisse de rangement). |
| `caisse` | Caisse enregistreuse : petit appareil gris avec écran et rangée de boutons posé sur un comptoir. Non occupable. |
| `casier` | Armoire métallique bleu foncé avec fentes d'aération et poignée (vestiaire). Peut couvrir 2 cases. Non occupable. |
| `sac` | Sac de frappe : cylindre rouge vu de haut. Non occupable. |
| `statue` | Statue grise sur un socle (galerie d'un manoir). Non occupable ; la page l'indique dans un encadré « Statue : ne peut pas être occupée ». |
| *rectangle plein foncé sans pattes ni oreiller* | Souvent un comptoir ou un banc vu de haut : note-le `table` et signale-le dans QUESTIONS (seul le contrôle d'unicité de la solution permet de trancher). |
| *fauteuil posé sur un tapis* | Les deux objets existent : liste le tapis sur **toutes** ses cases (fauteuil compris) **et** le fauteuil. |

- Il n'y a **pas de baignoire** dans ces fiches : un meuble brun ou bleu-vert avec des pattes est une table.
- Les formes ci-dessus décrivent les fiches déjà vues. Si une forme ne correspond à aucune ligne du tableau, ne devine pas : pose une question avec `autre:<description>`.
- Les **fenêtres** sont des cadres bleu clair posés sur le bord extérieur de la grille.
- Le **post-it du Chef Williams** n'existe pas sur toutes les fiches : s'il n'est pas sur la page, écris `NOTE: AUCUNE`.
- Chaque affaire a son propre nombre de personnages et ses propres indices, sans lien avec les autres.
- La règle du jeu est toujours : une seule personne par ligne et par colonne.

## Vocabulaire des indices (à recopier tel quel, sans l'interpréter)

Ne remplace jamais ces expressions par une coordonnée : recopie le texte du livre. L'intégration les interprète ensuite avec les définitions du glossaire du jeu.

- **à côté de** : case voisine à gauche, à droite, en haut ou en bas (jamais en diagonale), dans la même pièce.
- **coin** : case où deux murs d'une même pièce se rejoignent.
- **devant la fenêtre** : case qui touche une fenêtre.
- **à côté d'un mur** : case qui touche une ligne épaisse (mur entre deux pièces ou bord extérieur de la grille). Le livre ne le définit pas : si l'indice apparaît, note-le dans QUESTIONS pour confirmation.
- **au sud de (X) / au nord de (X)** : n'importe quelle case dans une ligne plus basse (sud) ou plus haute (nord) que X, pas nécessairement dans la même pièce. **à l'est de / à l'ouest de** : même chose pour les colonnes.
- **dans la salle des … / dans la <pièce>** : la case appartient à la pièce portant ce nom.
- **à exactement une colonne à l'est / une ligne au sud d'elle** : décalage de **1** exactement (colonne+1 ou ligne+1).
- **cinquième ligne / troisième colonne** : comptées à partir de 1, depuis le haut ou la gauche de la grille.
- **debout** : pas sur un fauteuil. **la plus à l'est de sa pièce** : colonne la plus grande parmi les personnes debout de la pièce.
- **un autre homme et une femme dans sa pièce / deux hommes dans sa pièce** : le sexe se lit sur le portrait ; recopie l'indice et note le sexe de chaque portrait dans QUESTIONS si c'est ambigu.
- **portaient des lunettes** : se vérifie sur les portraits (lunettes visibles) ; liste dans la réponse les suspects qui en portent.
- **Pas de pièce vide / exactement deux cabines vides** : encadré « astuce » au bas de la page, à recopier dans ENCADRÉS (il sert de contrainte).
- **dans la même pièce et la même colonne qu'une TV** : la TV est dans la même pièce que la personne et dans sa colonne (n'importe quelle rangée). **dans la dernière colonne** : la colonne N. **dans le rayon des …** : la pièce portant ce nom.
- **n'était pas à côté d'une étagère, d'une table ou d'une boîte** : aucune de ces trois sortes de meubles n'est voisine de la case.
- **la seule personne …** : personne d'autre, victime comprise, n'est dans cette situation.
- **seul avec la victime / dans la même pièce** : la victime et le meurtrier occupent la même pièce.
- **sur un lit / un fauteuil / un tapis** : seuls ces meubles sont occupables. Table, tv, plante, étagère, boîte, caisse enregistreuse, casier et sac de frappe ne le sont pas : le jeu refuse de poser un pion dessus.

## Noms de meubles à utiliser

`table`, `tv`, `plante`, `etagere` (bibliothèque, commode, meuble de rangement), `boite` (carton, caisse de rangement), `caisse` (caisse enregistreuse), `casier`, `sac` (sac de frappe), `statue`, `fauteuil`, `chaise`, `canape`, `tapis`, `lit`, `toilette`, `baignoire`, `douche`, `lavabo`, `comptoir`, `cuisiniere`, `frigo`, `piano`, `foyer`, `bureau`.
Si un meuble n'entre dans aucune de ces catégories, écris `autre:<description>`.

Les **tables** et les **comptoirs** peuvent couvrir 2 cases ou plus : liste-les toutes. Pour le **lit**, précise où se trouve la tête (l'oreiller) : `tete=haut`, `bas`, `gauche` ou `droite`.

## Format de sortie (à respecter exactement)

```
AFFAIRE: <numéro>
TITRE: <titre>
INTRO: <texte d'introduction>
NOTE: <texte du post-it, ou AUCUNE>
TAILLE: <N>x<N>

PIECES:
A = <nom>  (plancher: <couleur et motif, ex. planche beige, damier vert, tuile blanche>)
B = <nom>  (plancher: ...)
...

GRILLE:          (une ligne par rangée, N lettres sans espaces)
AAABBBCC
AAABBBCC
...

MEUBLES:         (une ligne par meuble, avec toutes ses cases)
lit tete=haut : (1,4) (2,4)
tapis : (3,1) (3,2) (4,1) (4,2)
tv : (1,7)
...

FENETRES:
(1,2) n
(6,8) e
...

SUSPECTS:        (dans l'ordre du livre)
<Nom> | <homme/femme> | indice: <texte exact ou AUCUN> | apparence: <cheveux (style, couleur), peau, lunettes, barbe, couleur du fond>
...

VICTIME: <Nom> | femme/homme | indice: <texte exact> | apparence: ...

INDICES GÉNÉRAUX:   (bulles avec loupe, ou AUCUN)
- <texte exact>

ENCADRÉS:        (cadres sous les noms, ou AUCUN)
- <titre> : <texte exact>

SOLUTION:        (recopie la page de résolution du livre si elle est fournie, sinon NON FOURNIE)
<Nom> (r,c)
...
MEURTRIER: <Nom>

QUESTIONS:       (ou AUCUNE)
Q1. <case ou élément> : <ce que tu vois>. Est-ce a) … b) … c) … ?
Q2. …
```

## Pièges déjà rencontrés

- **Plancher** : décris le motif **et** les couleurs (ex. « dalle lilas », « losange mauve », « brique crème », « damier rose et jaune »). Deux pièces voisines ont toujours des planchers différents.
- **Lit** : la tête est du côté de l'oreiller. Donne les 2 cases du lit **et** la position de la tête.
- **Tapis et table sur plusieurs cases** : liste chaque case de l'objet.
- **Fenêtre dans un coin de la grille** : précise le côté (`n`, `s`, `e`, `w`). Une case d'angle peut avoir une fenêtre sur le côté gauche **ou** haut : si tu hésites, pose la question.
- **Pièce en L ou en U** : vérifie case par case ; la lettre doit suivre le mur noir, pas la forme du meuble.
- **Tapis en L** : liste chaque case ; le jeu le dessine en L.
- **Étiquettes cachant un meuble** : un nom de pièce (ex. « Boulangerie ») peut recouvrir le bas d'un meuble ; compte les cases d'après les pattes ou le motif visibles.
- **Rangées de la grille vierge** : compte-les sur la grille vierge de la page (traits fins = cases, traits épais = murs) pour confirmer la taille ; la perspective de la photo fausse la hauteur apparente des rangées.
- **Photo recadrée trop serré** : la grille est souvent coupée sur un côté quand on la recadre ; recadre avec une marge (≈ 5 % de plus) avant de compter les colonnes et les rangées. Compte-les par pièce (ex. 4 + 5 colonnes = 9).
- **Pièce qui déborde d'une rangée** : une case isolée peut appartenir à la pièce voisine (ex. la case sous un mur partiel) ; suis toujours le mur épais, pas la rangée apparente.
- **Tapis vert clair à double contour** (formes en L, en T, en « 7 ») : liste chaque case ; il se distingue d'une table par ses deux lignes de contour et l'absence de pattes. Un grand rectangle foncé **avec pattes** visibles est une table.
- **Crâne chauve** : coiffure `chauve` dans les portraits (cheveux visibles seulement derrière la tête, ou aucun).
- **Nom tronqué** : recopie le nom complet du suspect même s'il est long (ex. Alexander).
- **Indice sans meuble ni pièce** (ex. « pas à côté d'un mur ») : recopie-le tel quel, il sert plus tard à départager les cases.

## Vérifications avant de répondre

1. La GRILLE compte exactement N lignes de N lettres.
2. Chaque lettre de la GRILLE apparaît dans PIECES, et inversement.
3. Aucune case de meuble ne sort de la grille.
4. Chaque suspect apparaît une seule fois, et le nombre de suspects correspond à la page.
5. Relis chaque indice en le comparant à la photo, mot pour mot.
6. Les coordonnées commencent à (1,1) en haut à gauche et ne dépassent jamais (N,N).
7. Si la solution est fournie, vérifie qu'il y a une seule personne par ligne et par colonne, la victime comprise.
8. Si la solution n'est pas fournie, écris `NON FOURNIE` : l'intégration la déduira par résolution et la vérifiera (solution unique).
9. Chaque encadré de la page est recopié dans ENCADRÉS, avec son titre.

Chaque photo montre **une seule fiche** (une affaire). Traite une affaire par réponse.
