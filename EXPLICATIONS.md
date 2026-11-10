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
  style.css         un seul fichier CSS pour tout le site
  script.js         un seul fichier JS pour tout le site
  images/           logo, fond, photos produits (apportées par Issa)
```

Toutes les pages ont la même barre de navigation (11 liens). Sur chaque page, le lien de la page affichée porte `class="current"`.

## 2. Ce qui vient de nos exemples de cours

| Élément | Origine | Modification |
|---|---|---|
| `#navigation`, `.current`, `:hover`, `:link`, `:visited`, `:active` | Homework `style.css` | `float` remplacé par `display: flex` + `flex-wrap: wrap` (Guide 2). Avec 11 liens, la barre passe sur plusieurs lignes au lieu de casser |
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
- `pay()` : total = prix × quantité + livraison. Avec le code `ECOB10`, elle retire 10 %. Elle vérifie aussi que le numéro de carte a 16 chiffres.
  - **Exemple** : 2 T-shirts livrés à vélo donnent 2 × 29 + 3,50 = 61,50 €, et 55,35 € avec le code.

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
- Il n'y a pas de tableaux HTML (`<table>`) : nous ne les avons pas encore vus. Le classement est une liste `<ol>` mise en forme avec Flexbox. Si vous voyez `<table>` au Guide 5, c'est l'endroit naturel pour l'utiliser.
- Il n'y a pas de media query : sur téléphone, les fondateurs (en `float`) restent sur 3 colonnes étroites.
- Le calculateur ne compte que le transport : ni la production, ni l'emballage, ni la fin de vie.

## 6. À faire par le groupe avant le rendu

1. **Photos** : remplacer chaque `<div class="photo">…</div>` par `<img src="images/xxx.jpg" alt="...">`. Prendre vos propres photos, ou des photos libres de droits dont vous citez la source.
2. **Vidéo** (`about.html`) : remplacer la boîte par l'iframe donnée par YouTube (« Partager », puis « Intégrer »).
3. **Relire tous les textes en anglais**, qui valent 2 points en orthographe, et les adapter à votre façon de parler.
4. Ouvrir `index.html` par un double-clic et cliquer sur chaque lien de la barre, sur chaque page.
