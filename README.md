# Site officiel de l'association MEKA

Servi sur `associationmeka.github.io` (le Driver's Room reste sur `/DriversRoom/`, dans son propre repo).

## Organisation des fichiers

| Fichier | Contenu |
|---|---|
| `index.html` | Accueil |
| `association.html` | Histoire, valeurs, bureau, palmarès |
| `kfs.html`, `sparkross.html`, `simracing.html`, `evenementiel.html`, `initiations.html` | Pages projets |
| `partenaires.html` | Partenaires, défiscalisation, formulaire « devenir partenaire » |
| `rejoindre.html` | Recrutement et adhésion HelloAsso |
| `contact.html` | Coordonnées, carte, formulaire |
| `mentions-legales.html`, `confidentialite.html`, `404.html` | Pages obligatoires |
| `assets/css/style.css` | Toute la mise en forme (couleurs en haut du fichier) |
| `assets/js/main.js` | Menu, pied de page, animations, formulaires. **Réglages en haut du fichier** (Formspree, réseaux sociaux, HelloAsso) |
| `assets/js/gate.js` | Mot de passe provisoire du chantier |
| `assets/img/` | Photos ; `assets/img/partners/` : logos partenaires |

Le menu et le pied de page sont communs : on les modifie une seule fois dans `main.js`.

## À faire avant l'ouverture au public

1. Supprimer `assets/js/gate.js`, la ligne `<script src="assets/js/gate.js"></script>` et la balise `<meta name="robots" content="noindex, nofollow">` de chaque page.
2. Créer un formulaire sur formspree.io et coller son adresse dans `formEndpoint` (`main.js`). Sans ça, les formulaires ouvrent la messagerie de l'utilisateur.
3. Compléter les noms du bureau (`association.html`, repérés par « Nom à compléter »).
4. Ajouter les liens LinkedIn et Linktree dans `main.js`.
5. Vérifier les dates du Sparkross et les chiffres clés de l'accueil.
