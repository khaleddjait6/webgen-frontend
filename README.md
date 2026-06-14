# Lou Frontend

Interface frontend pour le projet Lou - Construite avec Webpack et Vue.js.

## Installation

```bash
npm install
```

## Développement

Démarrer le serveur de développement avec hot reload:
```bash
npm run dev
```

Le serveur s'exécutera sur `http://localhost:8080` par défaut.

## Production

Construire l'application pour la production:
```bash
npm run build
```

Les fichiers optimisés seront générés dans le dossier `dist/`.

## Configuration

### Fichiers de configuration
- `webpack.config.js` - Configuration Webpack
- `prepros-6.config` - Configuration PREPROS (compilation SCSS)

### Variables d'environnement
Créer un fichier `.env` à la racine (optionnel):
```
VUE_APP_API_BASE_URL=http://localhost:5000
VUE_APP_ENVIRONMENT=development
```

## Structure du projet

```
├── frontend/         # Code Vue.js et composants
├── scss/            # Fichiers de style SCSS
├── fonts/           # Ressources de polices
├── main.js          # Point d'entrée
├── webpack.config.js # Configuration Webpack
└── README.md        # Ce fichier
```

## Scripts disponibles

- `npm run dev` - Serveur de développement avec hot reload
- `npm run build` - Construire pour la production
- `npm run start` - Alias pour `npm run dev`
- `npm run lint` - Exécuter ESLint sur les fichiers JS

## Backend

Cette application frontend communique avec le backend Lou situé dans le dossier `../back-lou`.

Assurez-vous que le backend est en cours d'exécution sur `http://localhost:5000`.

## Technologies utilisées

- **Webpack** - Bundler
- **Vue.js** - Framework frontend
- **Babel** - Transpiler JavaScript
- **SCSS** - Préprocesseur CSS

## Notes

- Le frontend suppose que le backend est disponible sur `http://localhost:5000`
- Les fichiers SCSS sont compilés automatiquement
- Webpack dev server supporte le hot module replacement (HMR)
