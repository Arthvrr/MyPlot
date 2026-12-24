<p align="center">
  <img src="logo.png" alt="Logo MyPlot" width="120">
</p>

<h1 align="center">MyPlot</h1>

<p align="center">
  Un studio en ligne pour créer des graphiques épurés, de qualité éditoriale, prêts à publier.<br>
  Sans compte, sans serveur : tout tourne dans le navigateur.
</p>

<p align="center">
  <a href="https://arthvrr.github.io/MyPlot/"><b>Ouvrir MyPlot →</b></a>
</p>

---

## Pourquoi MyPlot ?

MyPlot allie la rapidité d'un éditeur sans code à une typographie et une mise en page soignées. Vous collez vos données, vous choisissez un style, et vous obtenez un graphique prêt pour un rapport, une présentation, un article ou les réseaux sociaux.

## Fonctionnalités

### 12 types de graphiques
- **Comparaison et évolution** : barres verticales et horizontales, combiné (barres, lignes et zones), courbe lissée, escalier, zone en dégradé, nuage de points, radar.
- **Répartition** : anneau avec total central, camembert, aire polaire, jauges radiales.

### Mise en forme éditoriale
- Titre, sous-titre, mention de source et badge discret.
- Mode clair et mode sombre complets.
- 12 palettes harmonisées, couleur personnalisable par série ou par donnée.
- 6 polices (Inter, Plus Jakarta Sans, Playfair Display, Lora, Space Grotesk, JetBrains Mono).
- 6 formats d'affichage et d'export : Auto, 16:9, 4:3, 1:1, 4:5, 9:16.
- Légende sur une seule ligne, valeurs affichées (réglables par série), ombres, fond transparent, mode empilé, formatage intelligent des nombres.
- **Couleurs conditionnelles** : valeurs positives en vert, négatives en rouge, avec une intensité proportionnelle à la valeur.

### Analyse
- Plusieurs séries, réordonnables par glisser-déposer.
- **Double axe Y**, avec des zéros alignés automatiquement, des titres et unités par axe, des bornes manuelles et une échelle logarithmique.
- Courbe de tendance (régression linéaire) et moyenne, affichées dans la légende.
- Valeurs estimées (pointillés et opacité réduite).
- Repères et annotations illimités sur les deux axes.

### Données
- Éditeur interactif : ajout, masquage, glisser-déposer, tri croissant ou décroissant réversible.
- Import **CSV, TSV et Excel** par sélection ou glisser-déposer, avec détection automatique des séparateurs et des en-têtes.

### Prise en main
- **Galerie d'exemples** : 8 graphiques prêts à modifier (bouton « Exemples » ou touche `G`).
- **Version mobile** avec onglets Réglages / Aperçu.
- **Interface en français et en anglais** (bouton FR / EN, ou `?lang=en` dans l'URL).
- **Installable comme une application** (PWA) et utilisable hors ligne.

### Raccourcis clavier

| Raccourci | Action |
| --- | --- |
| `Ctrl/⌘ + S` | Enregistrer dans la bibliothèque |
| `Ctrl/⌘ + E` | Ouvrir le menu Exporter |
| `Ctrl/⌘ + ⇧ + C` | Copier l'image HD |
| `Ctrl/⌘ + ⇧ + L` | Copier le lien éditable |
| `F` / `G` / `D` | Plein écran / Galerie / Mode clair-sombre |
| `?` | Afficher les raccourcis |

### Sauvegarde, partage et export
- Bibliothèque locale (stockage du navigateur) : enregistrer, mettre à jour, dupliquer, recharger.
- Mode plein écran pour les présentations.
- Lien de partage éditable, encodé dans l'URL, sans base de données.
- Code iframe pour intégrer un graphique interactif dans Notion, Substack, etc.
- Export **PNG HD, JPEG, WebP, SVG, PDF, HTML interactif autonome et CSV**.

## Créer un graphique avec une IA

MyPlot accepte un lien au format JSON lisible, qu'une IA (ChatGPT, Claude…) peut écrire sans exécuter de code :

```
https://arthvrr.github.io/MyPlot/#json=<JSON encodé avec encodeURIComponent>
```

Le bouton ✨ de la barre d'outils copie une notice prête à coller dans votre IA, suivie de vos données. L'IA répond avec un lien qui ouvre directement le graphique, entièrement modifiable.

Exemple de JSON minimal :

```json
{
  "title": "Ventes trimestrielles",
  "type": "bar",
  "labels": ["Q1", "Q2", "Q3", "Q4"],
  "series": [{ "name": "Ventes", "data": [120, 180, 250, 310] }]
}
```

<details>
<summary>Format complet</summary>

```json
{
  "title": "Titre", "subtitle": "Sous-titre", "source": "Source : …",
  "type": "bar | bar-horizontal | combo | line | step | area | scatter | radar | donut | pie | polarArea | radialBar",
  "labels": ["Q1 2025", "Q2 2025"],
  "series": [
    { "name": "Ventes", "data": [12.5, 14], "type": "column", "axis": "left", "color": "#2563eb", "showValues": true, "estimated": [false, true] },
    { "name": "Marge", "data": [8, 9], "type": "line", "axis": "right" }
  ],
  "axes": { "left": { "title": "Millions €", "unit": "M€", "min": 0, "max": null, "log": false }, "right": { "title": "Marge", "unit": "%" } },
  "options": {
    "values": true, "legend": true, "trend": false, "average": false, "stacked": false, "conditionalColors": false,
    "dark": false, "palette": "nordic", "font": "Inter", "ratio": "16:9", "decimals": "auto"
  },
  "annotations": [{ "axis": "y", "value": 100, "label": "Objectif", "color": "#f59e0b" }]
}
```

Palettes : `nordic`, `ocean`, `emerald`, `solar`, `iris`, `mono`, `finance`, `terracotta`, `cyber`, `pastel`, `sunset`, `matcha`.
</details>

## Technique

MyPlot est une application monopage contenue dans un seul fichier `index.html` : JavaScript natif, variables CSS pour les thèmes, aucune étape de compilation.

| Rôle | Bibliothèque |
| --- | --- |
| Rendu des graphiques | [ApexCharts](https://apexcharts.com/) |
| Captures haute définition | [html2canvas](https://html2canvas.hertzen.com/) |
| Export PDF | [jsPDF](https://github.com/parallax/jsPDF) |
| Lecture des tableurs | [SheetJS](https://sheetjs.com/) |
| Icônes | [Lucide](https://lucide.dev/) |
| Typographie | Google Fonts |

### Lancer en local

```bash
git clone https://github.com/Arthvrr/MyPlot.git
cd MyPlot
open index.html   # ou double-cliquez sur le fichier
```

Une connexion internet est nécessaire pour charger les bibliothèques depuis leurs CDN.

## Confidentialité

Aucune donnée ne quitte votre navigateur. Les graphiques sont enregistrés dans le stockage local, et les liens de partage contiennent les données elles-mêmes, sans serveur intermédiaire.

Des statistiques de visite anonymes et sans cookies peuvent être activées avec [GoatCounter](https://www.goatcounter.com/) (constante `ANALYTICS_GOATCOUNTER_CODE` dans `index.html`). Elles ne comptent que les pages vues et les actions (type de graphique, format d'export) : jamais le contenu des graphiques.

---

<p align="center">Fait avec soin par <a href="https://github.com/Arthvrr">Arthvrr</a></p>
