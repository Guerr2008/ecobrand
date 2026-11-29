# EcoBrand : fiche d'explications pour l'oral

Le site se trouve dans le dossier `EcoBrand/`. Pour le rendre, zippez **ce dossier seulement**, sans cette fiche.
Pour l'ouvrir, double-cliquez sur `index.html`.

## 1. Organisation des fichiers

```
EcoBrand/
  index.html        accueil : Who we are (168 mots), mission, 3 communautés, contact
  about.html        histoire, fondateurs (float), 5 principes, emplacement vidéo
  products.html     catalogue (EcoBrand + partenaires), profils de chaîne, CALCULATEUR
  impact.html       livraison sans carburant, calculateur de CO2 évité
  couriers.html     règles des points, sécurité, classement
  rewards.html      5 niveaux de récompenses
  partners.html     critères et producteurs partenaires
  methodology.html  "Our Data" : formules, facteurs, limites, sources
  faq.html          12 questions (afficher/masquer) + formulaire de feedback
  regpay.html       formulaire d'inscription + formulaire de paiement
  contact.html      e-mails, horaires, carte OpenStreetMap
  learning.html     reconnaissance d'image : propose une catégorie au vendeur
  style.css         un seul fichier CSS pour tout le site
  script.js         un seul fichier JS pour tout le site
  learning.js       le modèle d'image, utilisé par learning.html seulement
  images/           logo, fond, photos produits (apportées par Issa)
```

Toutes les pages ont la même barre de navigation (12 liens). Sur chaque page, le lien de la page affichée porte `class="current"`.

## 2. Ce qui vient de nos exemples de cours

| Élément | Origine | Modification |
|---|---|---|
| `#navigation`, `.current`, `:hover`, `:link`, `:visited`, `:active` | Homework `style.css` | `float` remplacé par `display: flex` + `flex-wrap: wrap` (Guide 2). Avec 12 liens, la barre passe sur plusieurs lignes au lieu de casser |
| `.intro`, `.section`, `.card`, `.price`, `.origin`, `.highlight`, `.important`, `#key-principle`, `#footer` | Homework | Identiques, sauf `.card` : largeur fixe de 260 px dans un conteneur `.products` en Flexbox |
| Fondateurs en `float` + `overflow: hidden` | Homework (`.products`) | Classe `.founder` |
| `calculateCarbon()` | `myscript.js` | Facteurs réels du cas, poids et mode de transport ajoutés, faute `garmenst` corrigée |
| `validateForm()` / `performOp()` | `myscript.js` | Sont devenues `register()` et `pay()`. Bug `.ariaValueMax` remplacé par `.value` |
| `toggleDetails()` + `.hidden` | `myscript.js` / `style.css` | On lui passe l'id en paramètre, pour qu'une seule fonction serve à toutes les réponses de la FAQ |
| `new Date().getFullYear()` | `myscript.js` | Année dans le footer de chaque page |
| `<script src="..." defer>` | VS code `index.html` | Identique |

Les bugs de `myscript.js` corrigés :
- `branName` au lieu de `brandName` : erreur qui arrête le script ;
- `.ariaValueMax` au lieu de `.value` ;
- `getElementById("number")`, un id qui n'existe pas ;
- l'id `garmenst` (faute de frappe) ;
- des ids en double (`confirm`, `code`).

## 2 bis. Ce que nous avons ajouté au-delà du cours (Guide 5)

| Ajout | Où | Pourquoi |
|---|---|---|
| Variables CSS (`:root`, `var(--nom)`) | début de `style.css` | Les couleurs de la palette sont écrites une seule fois. Changer une couleur change tout le site. |
| `position: relative` + `position: absolute` | `.card` et `.corner` (produits) | L'étiquette « GOTS certified » est épinglée dans le coin de la carte, au lieu de suivre le fil du texte. |
| `transition` + `transform: translateY(-4px)` | `.card:hover` | La carte se soulève doucement sous la souris. |
| `@keyframes fade-in` + `animation` | `.intro`, `.section` | Les blocs apparaissent en fondu à l'ouverture de la page. |
| `@media (prefers-reduced-motion: reduce)` | fin de `style.css` | Une personne qui a demandé moins d'animations à son ordinateur n'en voit aucune. |
| `@media (max-width: 700px)` | fin de `style.css` | Sur téléphone, les fondateurs passent l'un sous l'autre et les cartes prennent toute la largeur. Le cas rappelle que plus de 65 % de la navigation mode en France se fait sur téléphone. |
| `<table>` | classement (`couriers.html`), facteurs d'émission (`methodology.html`) | Des données en lignes et en colonnes : c'est l'élément fait pour ça. |
| Timeline CSS (`.timeline`) | profils de chaîne (`products.html`) | Les étapes sont numérotées, reliées par une ligne, avec une étiquette de couleur par mode de transport. |
| TensorFlow.js + Teachable Machine | `learning.html` | Reconnaissance d'image : clairement au-delà du cours. |
| `aria-live="polite"` et `<noscript>` | pages avec calculateur ou formulaire | Les résultats sont lus par un lecteur d'écran, et on prévient si JavaScript est désactivé. |

## 3. Les fonctions JavaScript (`script.js`)

Chaque formulaire a `onsubmit="return maFonction()"`. La fonction lit les champs avec `document.getElementById("...").value`, calcule, écrit le résultat avec `.innerHTML`, puis fait `return false` pour que la page ne se recharge pas.

### `calculateCarbon()`, page Produits (critère « JS Products »)
- **Formule** : CO2 (kg) = poids (tonnes) × distance (km) × facteur (kg CO2 par tonne-km).
- **Facteurs du cas EcoBrand** (McKinnon et al., 2015) : avion 0,21, route 0,12, bateau 0,008. Vélo ou à pied : 0.
- Le poids vient du `<select>` du produit : la `value` de chaque option est le poids en kg.
- On divise par 1000 pour passer des kg aux tonnes.
- `if / else if / else` donne une note : faible (≤ 0,1 kg), moyen (≤ 0,5 kg), élevé.
- La fonction calcule aussi le même trajet en avion, pour comparer.
- **Test (question 6 du cas)** : 0,4 kg sur 9 200 km donne 0,773 kg en avion et 0,029 kg en bateau, soit environ 26 fois plus en avion.

### `calculateSaving()`, page Impact
- Camionnette de référence = poids × distance × 0,12 (facteur route du cas).
- Coureur, vélo, bateau : 0 g pendant le trajet.
- CO2 évité = camionnette − mode doux. Le résultat est affiché en grammes, et aussi pour 1 000 colis.
- **Exemple** : un colis de 2 kg sur 5 km donne 1,2 g de CO2 évité.

### `register()` et `pay()`, page Register & Pay (critère « if, var, Op »)
- Elles utilisent `var`, parce que la grille de notation demande précisément « variable (var) ». Le reste du fichier utilise `const` et `let`, comme la leçon.
- `register()` vérifie dans l'ordre : champs vides (`||`), mot de passe de moins de 8 caractères (`.length < 8`), mots de passe différents (`!==`). Si tout est bon, elle affiche « Thank you for registering, … ».
- `register()` vérifie aussi que l'e-mail contient un `@` et un point (`indexOf`).
- `pay()` : total = prix × quantité + livraison. Avec le code `ECOB10`, elle retire 10 %. Elle vérifie le nom sur la carte, puis que le numéro a 16 caractères **et** qu'il est bien numérique (`isNaN(Number(card))` : « abcd » a 4 caractères mais n'est pas un nombre), puis la date avec `checkExpiry()`, qui contrôle le format `MM/YY` et un mois entre 01 et 12.
  - **Exemple** : 2 T-shirts livrés à vélo donnent 2 × 29 + 3,50 = 61,50 €, et 55,35 € avec le code.

### `learning.js`, page Recognition (reconnaissance d'image)

- Le modèle a été entraîné sur Teachable Machine (Google) avec des photos de nos produits. Il connaît 4 catégories : T-shirt, Sweater, Trousers, Shoes.
- `classifyPhoto()` est appelée par le formulaire et fait `return false`, comme les autres. Elle **ne peut pas** être `async` : une fonction `async` renvoie une promesse, jamais `false`, et la page se rechargerait avant d'afficher la réponse. Le travail long est fait par `readPhoto()`.
- `loadModel()` ne charge le modèle qu'une seule fois, et affiche un message clair si Internet ne répond pas (`try / catch`).
- `showPredictions()` cherche la catégorie la plus probable avec une boucle `for`, écrit les 4 scores, puis remplit la catégorie et le poids dans le formulaire du vendeur.
- `publishProduct()` vérifie le nom, le prix et le poids, comme `register()`.
- La photo n'est jamais envoyée : tout se passe dans le navigateur.

### `sendFeedback()`, FAQ
- Si le message est vide, elle demande de l'écrire. Sinon, elle affiche un remerciement. Si le nom est vide, elle écrit « friend ».

### `toggleDetails(id)`, FAQ
- `classList.toggle("hidden")` ajoute ou enlève la classe `.hidden` (`display: none`), ce qui affiche ou masque la réponse.

## 4. Les arguments à défendre (lien avec le cas)

- **Plateforme multi-faces** (exigence n° 1 de la fiche) : clients, producteurs partenaires et livreurs. L'inscription propose les 3 types de compte. EcoBrand apprend aussi de ce que disent les utilisateurs grâce au formulaire de feedback.
- **Anti-greenwashing** :
  - chaque calculateur a son avertissement de méthode ;
  - la page « Our Data » donne les formules et les sources ;
  - les données fictives sont signalées comme telles (footer, partenaires, classement) ;
  - le bateau à voile est présenté comme un projet, pas comme un service qui existe ;
  - la FAQ dit honnêtement que tout n'est pas « 100 % bio ».
- **Sécurité des livreurs** : pas de bonus de vitesse, seulement un bonus si le colis arrive dans le créneau du client.
- **Balises sémantiques** : `header`, `nav`, `main`, `section`, `article`, `footer`.
- **Accessibilité** : des `alt` sur les images et des `label for=` sur les champs.

## 5. Limites connues (à dire honnêtement si on vous interroge)

- Rien n'est enregistré ni envoyé : ni compte, ni paiement, ni feedback. C'est voulu par la fiche.
- Le classement est fixe, écrit dans le HTML. Il n'y a pas de base de données.
- La page Recognition a besoin d'Internet : les deux bibliothèques et le modèle viennent d'un CDN. Prévoir des captures d'écran si le Wi-Fi tombe le jour de l'oral.
- **Le modèle se trompe encore.** Testé sur nos propres photos : le T-shirt et les chaussures sont reconnus à 100 %, mais le pull et le pantalon sont classés « T-shirt ». Il faut le réentraîner avec plus de photos par catégorie, prises comme celles qu'un vendeur enverrait. C'est pour cela que la catégorie reste une **proposition**, jamais une décision.
- Les produits sont écrits en dur dans le HTML (cartes et listes déroulantes) : il n'y a ni base de données, ni tableau JavaScript unique.
- Le calculateur ne compte que le transport : ni la production, ni l'emballage, ni la fin de vie.

## 6. À faire par le groupe avant le rendu

1. **Photos** : il reste 15 boîtes `<div class="photo">…</div>` (about, impact, partners, rewards, products). Les remplacer par `<img src="images/xxx.jpg" alt="...">`. Prendre vos propres photos, ou des photos libres de droits dont vous citez la source dans un commentaire.
2. **Vidéo** (`about.html`) : remplacer la boîte par l'iframe donnée par YouTube (« Partager », puis « Intégrer »), ou par une balise `<video controls>`.
3. **Réentraîner le modèle** sur Teachable Machine : pour l'instant il confond le pull et le pantalon avec un T-shirt.
4. **Relire tous les textes en anglais**, qui valent 2 points en orthographe, et les adapter à votre façon de parler.
5. **Commit et push** avant de télécharger le ZIP, sinon le ZIP ne contiendra pas le travail récent.
6. Ouvrir `index.html` par un double-clic et cliquer sur les 12 liens de la barre, sur chaque page. Pour la page Recognition, passer par un petit serveur local : la webcam et le modèle ne fonctionnent pas en `file://`.
