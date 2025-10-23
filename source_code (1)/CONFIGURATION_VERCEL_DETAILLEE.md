# 📋 Configuration Vercel Détaillée - Royale Héritage

Guide complet de configuration pour déployer correctement votre application React sur Vercel.

---

## 📂 Partie 1 : Préparation des Fichiers

### Fichiers Nécessaires

Votre dossier `dist/` doit contenir :

```
dist/
├── index.html              # Page principale (OBLIGATOIRE)
├── vercel.json            # Configuration Vercel (OBLIGATOIRE)
├── yw_manifest.json       # Manifest de l'application
└── assets/                # Fichiers statiques
    ├── index-DPTzeO2l.css      # Styles compilés
    ├── index-P4LqBLUp.js       # JavaScript compilé
    └── index-P4LqBLUp.js.map   # Source map
```

### ✅ Vérification Pré-Déploiement

Avant de déployer, vérifiez :

1. **Le dossier `dist/` existe** et contient tous les fichiers
2. **Le fichier `vercel.json` est présent** dans `dist/`
3. **Les assets sont dans `dist/assets/`**
4. **Le fichier `index.html` est à la racine de `dist/`**

---

## ⚙️ Partie 2 : Configuration Vercel Étape par Étape

### 🌐 Interface Web Vercel

#### **Étape 1 : Création du Projet**

1. Connectez-vous à [https://vercel.com](https://vercel.com)
2. Cliquez sur **"Add New..."** en haut à droite
3. Sélectionnez **"Project"**

#### **Étape 2 : Import des Fichiers**

Deux options s'offrent à vous :

**Option A : Glisser-Déposer** (Recommandé)
- Glissez le dossier `dist/` complet dans la zone de dépôt
- Vercel détectera automatiquement les fichiers

**Option B : Sélection Manuel**
- Cliquez sur "Browse"
- Naviguez jusqu'au dossier `dist/`
- Sélectionnez tous les fichiers

#### **Étape 3 : Configuration du Projet** ⚠️ CRITIQUE

Voici les paramètres **EXACTS** à configurer :

```
┌─────────────────────────────────────────────────────┐
│ Project Settings                                     │
├─────────────────────────────────────────────────────┤
│                                                      │
│ Project Name:                                        │
│ ┌─────────────────────────────────────────────────┐ │
│ │ royale-heritage                                  │ │
│ └─────────────────────────────────────────────────┘ │
│                                                      │
│ Framework Preset:                                    │
│ ┌─────────────────────────────────────────────────┐ │
│ │ Other                          [▼]               │ │
│ └─────────────────────────────────────────────────┘ │
│                                                      │
│ Root Directory:                                      │
│ ┌─────────────────────────────────────────────────┐ │
│ │ ./                                               │ │
│ └─────────────────────────────────────────────────┘ │
│   (ou laissez vide)                                 │
│                                                      │
│ Build Settings:                                      │
│                                                      │
│ Build Command:                                       │
│ ┌─────────────────────────────────────────────────┐ │
│ │                                                  │ │
│ └─────────────────────────────────────────────────┘ │
│   ⚠️ LAISSEZ VIDE - Application déjà buildée       │
│                                                      │
│ Output Directory:                                    │
│ ┌─────────────────────────────────────────────────┐ │
│ │ .                                                │ │
│ └─────────────────────────────────────────────────┘ │
│   ⚠️ UN SEUL POINT - Indique la racine             │
│                                                      │
│ Install Command:                                     │
│ ┌─────────────────────────────────────────────────┐ │
│ │                                                  │ │
│ └─────────────────────────────────────────────────┘ │
│   ⚠️ LAISSEZ VIDE - Pas de dépendances à installer │
│                                                      │
└─────────────────────────────────────────────────────┘
```

#### **Paramètres Détaillés**

| Paramètre | Valeur | Importance | Explication |
|-----------|--------|------------|-------------|
| **Project Name** | `royale-heritage` | Moyenne | Nom de votre application (personnalisable) |
| **Framework Preset** | `Other` | ⚠️ CRITIQUE | Indique que c'est un déploiement personnalisé |
| **Root Directory** | `./` ou vide | Haute | Racine du projet |
| **Build Command** | **VIDE** | ⚠️ CRITIQUE | Application déjà buildée, pas de compilation |
| **Output Directory** | `.` | ⚠️ CRITIQUE | Un point = racine actuelle |
| **Install Command** | **VIDE** | ⚠️ CRITIQUE | Pas de `npm install` nécessaire |

#### **Étape 4 : Variables d'Environnement** (Optionnel)

Si vous avez des variables d'environnement :

1. Cliquez sur **"Environment Variables"**
2. Ajoutez vos variables :
   ```
   Nom: VITE_API_URL
   Valeur: https://backend.youware.com
   ```

**Note** : Pour Royale Héritage, aucune variable d'environnement n'est nécessaire car l'URL du backend est en dur dans le code.

#### **Étape 5 : Déploiement**

1. Vérifiez tous les paramètres
2. Cliquez sur **"Deploy"**
3. ⏱️ Attendez 1-3 minutes

---

## 📄 Partie 3 : Explication du Fichier `vercel.json`

### Structure Complète

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ],
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

### Explication Section par Section

#### 🔄 Section `rewrites`

```json
"rewrites": [
  {
    "source": "/(.*)",
    "destination": "/index.html"
  }
]
```

**Pourquoi c'est nécessaire ?**

Votre application est une **Single Page Application (SPA)** avec React Router. Cela signifie :

- **Sans réécriture** : 
  - ✅ `https://votre-app.vercel.app/` → Fonctionne
  - ❌ `https://votre-app.vercel.app/dashboard` → **404 Error**
  - ❌ `https://votre-app.vercel.app/minibar` → **404 Error**

- **Avec réécriture** :
  - ✅ `https://votre-app.vercel.app/` → Fonctionne
  - ✅ `https://votre-app.vercel.app/dashboard` → Fonctionne
  - ✅ `https://votre-app.vercel.app/minibar` → Fonctionne

**Comment ça marche ?**

1. Utilisateur accède à `https://votre-app.vercel.app/dashboard`
2. Vercel reçoit la requête
3. Au lieu de chercher un fichier `dashboard.html` (qui n'existe pas)
4. Vercel redirige vers `index.html`
5. React Router prend le relais et affiche la bonne page

**Détail Technique** :

- `"source": "/(.*)"` : Capture **TOUTES** les URLs (`.*` = n'importe quoi)
- `"destination": "/index.html"` : Redirige vers le fichier principal

#### 📦 Section `headers`

```json
"headers": [
  {
    "source": "/assets/(.*)",
    "headers": [
      {
        "key": "Cache-Control",
        "value": "public, max-age=31536000, immutable"
      }
    ]
  }
]
```

**Pourquoi c'est nécessaire ?**

Cette section optimise les performances de votre application.

**Explication** :

- `"source": "/assets/(.*)"` : S'applique à tous les fichiers dans `/assets/`
- `"key": "Cache-Control"` : Type d'en-tête HTTP
- `"value": "public, max-age=31536000, immutable"` : Configuration du cache

**Décomposition de la valeur** :

| Directive | Valeur | Signification |
|-----------|--------|---------------|
| `public` | - | Le fichier peut être mis en cache par tous (navigateurs, CDN) |
| `max-age` | `31536000` | Durée de cache : 1 an (en secondes) |
| `immutable` | - | Le fichier ne changera jamais (optimisation) |

**Bénéfices** :

1. ⚡ **Chargement ultra-rapide** : Les fichiers CSS/JS sont mis en cache
2. 💰 **Économie de bande passante** : Pas de re-téléchargement
3. 🚀 **Performance optimale** : Navigation instantanée

**Exemple Pratique** :

```
Première visite :
- Télécharge index-DPTzeO2l.css (50 KB)
- Télécharge index-P4LqBLUp.js (200 KB)

Visites suivantes :
- ✅ Utilise le cache (0 KB téléchargé)
- ⚡ Chargement instantané
```

---

## 🔧 Partie 4 : Configuration Avancée (Optionnel)

### Domaine Personnalisé

Pour utiliser votre propre domaine (ex: `www.royale-heritage.com`) :

1. **Dans Vercel** :
   - Allez dans "Settings" → "Domains"
   - Cliquez "Add Domain"
   - Entrez votre domaine : `www.royale-heritage.com`

2. **Chez votre registrar** (ex: GoDaddy, Namecheap) :
   - Ajoutez un enregistrement DNS de type `CNAME`
   ```
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   TTL: 3600
   ```

3. **Attendez la propagation** (5 minutes - 48 heures)

### Certificat SSL

**Bonne nouvelle** : Vercel génère automatiquement un certificat SSL/HTTPS gratuit pour :
- ✅ Tous les domaines `*.vercel.app`
- ✅ Tous les domaines personnalisés

Vous n'avez **RIEN à configurer**.

### Redirections HTTPS

Par défaut, Vercel force automatiquement HTTPS. Si vous voulez le personnaliser :

```json
{
  "redirects": [
    {
      "source": "http://(.*)",
      "destination": "https://$1",
      "permanent": true
    }
  ]
}
```

---

## 🔍 Partie 5 : Vérification Post-Déploiement

### Checklist de Vérification

Après le déploiement, testez ces points :

#### ✅ Navigation

- [ ] Page d'accueil (`/`) charge correctement
- [ ] Page de connexion (`/login`) fonctionne
- [ ] Dashboard (`/dashboard`) s'affiche
- [ ] Pages stations (Minibar, Couture, Studio) accessibles
- [ ] Page administrateur (`/admin/stations`) fonctionne
- [ ] Page identifiants (`/credentials`) accessible

#### ✅ Fonctionnalités

- [ ] Connexion avec codes d'accès fonctionne
- [ ] Déconnexion fonctionne
- [ ] Navigation entre pages fluide
- [ ] Animations s'affichent correctement
- [ ] Responsive design fonctionne (mobile + desktop)

#### ✅ Backend

- [ ] Appels API vers `backend.youware.com` fonctionnent
- [ ] Données s'affichent correctement
- [ ] Aucune erreur CORS dans la console

#### ✅ Performance

- [ ] Temps de chargement < 3 secondes
- [ ] Pas d'erreurs 404 dans la console
- [ ] Assets (CSS, JS) se chargent correctement

### Outils de Test

**Console du Navigateur** (F12) :
```
1. Ouvrez votre application
2. Appuyez sur F12
3. Vérifiez l'onglet "Console" → Aucune erreur rouge
4. Vérifiez l'onglet "Network" → Tous les fichiers en 200 OK
```

**Lighthouse** (Test de Performance) :
```
1. Ouvrez votre application
2. F12 → Onglet "Lighthouse"
3. Cliquez "Generate Report"
4. Vérifiez les scores (idéalement > 90)
```

---

## 🐛 Partie 6 : Résolution des Problèmes Courants

### Problème 1 : "Page Not Found" sur les Routes

**Symptôme** :
- `https://votre-app.vercel.app/` fonctionne
- `https://votre-app.vercel.app/dashboard` → 404

**Cause** : Le fichier `vercel.json` est manquant ou mal configuré

**Solution** :
1. Vérifiez que `dist/vercel.json` existe
2. Vérifiez le contenu (section rewrites)
3. Redéployez

### Problème 2 : Erreurs CORS Backend

**Symptôme** :
```
Access to fetch at 'https://backend.youware.com' from origin 
'https://votre-app.vercel.app' has been blocked by CORS policy
```

**Cause** : Le backend n'autorise pas votre domaine Vercel

**Solution** : Contactez l'administrateur du backend pour ajouter votre domaine Vercel dans la whitelist CORS

### Problème 3 : Assets (CSS/JS) Ne Se Chargent Pas

**Symptôme** :
- Page blanche
- Erreurs 404 pour les fichiers `.css` et `.js`

**Cause** : Les chemins des assets sont incorrects

**Solution** :
1. Vérifiez que le dossier `assets/` est dans `dist/`
2. Vérifiez le fichier `index.html` :
   ```html
   <!-- Bon -->
   <link rel="stylesheet" href="/assets/index-DPTzeO2l.css">
   
   <!-- Mauvais -->
   <link rel="stylesheet" href="assets/index-DPTzeO2l.css">
   ```

### Problème 4 : "Build Failed"

**Symptôme** : Vercel affiche une erreur lors du déploiement

**Cause** : Vous avez laissé une commande de build active

**Solution** :
1. Allez dans "Project Settings" → "Build & Development Settings"
2. **Build Command** : Laissez VIDE
3. **Output Directory** : Mettez `.`
4. Redéployez

### Problème 5 : Déploiement Réussi Mais Page Blanche

**Symptôme** : Déploiement OK, mais page blanche

**Diagnostic** :
1. Ouvrez la console (F12)
2. Recherchez des erreurs JavaScript

**Solutions Possibles** :

**Erreur 1** : `Uncaught ReferenceError: process is not defined`
```json
// Ajoutez dans vercel.json
{
  "build": {
    "env": {
      "NODE_ENV": "production"
    }
  }
}
```

**Erreur 2** : `Failed to load module`
```
→ Vérifiez que TOUS les fichiers de dist/ ont été uploadés
```

---

## 📊 Partie 7 : Monitoring et Analytics

### Vercel Analytics (Gratuit)

Pour activer les analytics :

1. Dans votre projet Vercel → "Analytics"
2. Cliquez "Enable Analytics"
3. Acceptez les conditions

**Métriques Disponibles** :
- 📈 Visiteurs uniques
- 🌍 Géolocalisation des utilisateurs
- ⏱️ Temps de chargement
- 📱 Répartition Desktop vs Mobile
- 🔗 Pages les plus visitées

### Logs en Temps Réel

Pour voir les logs de votre application :

1. Allez dans "Deployments"
2. Cliquez sur le déploiement actif
3. Onglet "Function Logs" (si vous utilisez des functions)

**Pour votre application** : Comme c'est du frontend statique, il n'y a pas de logs serveur.

---

## 🚀 Partie 8 : Optimisations Recommandées

### 1. Compression Brotli

Vercel active automatiquement la compression Brotli pour tous vos assets. Aucune configuration nécessaire.

**Gain** : Réduction de 70-80% de la taille des fichiers

### 2. CDN Global

Vercel utilise un CDN global automatiquement. Vos fichiers sont distribués sur :
- 🌍 +70 points de présence mondiaux
- ⚡ Latence minimale partout dans le monde

### 3. HTTP/2 et HTTP/3

Activés par défaut. Aucune configuration nécessaire.

**Bénéfice** : Chargement parallèle des ressources

### 4. Image Optimization (Optionnel)

Si vous ajoutez des images plus tard :

```json
{
  "images": {
    "domains": ["votre-domaine-images.com"],
    "deviceSizes": [640, 750, 828, 1080, 1200],
    "imageSizes": [16, 32, 48, 64, 96]
  }
}
```

---

## 📝 Récapitulatif Configuration Minimale

Pour déployer Royale Héritage, vous avez besoin de :

### Fichiers Obligatoires

```
dist/
├── index.html          ✅ OBLIGATOIRE
├── vercel.json        ✅ OBLIGATOIRE
└── assets/            ✅ OBLIGATOIRE
    ├── *.css
    └── *.js
```

### Configuration Vercel

```
Framework Preset:    Other
Root Directory:      ./
Build Command:       (vide)
Output Directory:    .
Install Command:     (vide)
```

### Fichier vercel.json

```json
{
  "rewrites": [{"source": "/(.*)", "destination": "/index.html"}],
  "headers": [{
    "source": "/assets/(.*)",
    "headers": [{"key": "Cache-Control", "value": "public, max-age=31536000, immutable"}]
  }]
}
```

---

## ✅ Checklist Finale

Avant de déployer, vérifiez :

- [ ] Fichier `dist/vercel.json` existe
- [ ] Dossier `dist/assets/` contient les fichiers CSS et JS
- [ ] Fichier `dist/index.html` existe
- [ ] Configuration Vercel : Framework = "Other"
- [ ] Configuration Vercel : Build Command = (vide)
- [ ] Configuration Vercel : Output Directory = "."
- [ ] Compte Vercel créé et vérifié

**Une fois tous ces points vérifiés, vous pouvez déployer en toute confiance ! 🚀**

---

**Support** : Si vous rencontrez des problèmes non couverts par ce guide, consultez :
- [Documentation Vercel](https://vercel.com/docs)
- [Support Vercel](https://vercel.com/support)
- Guide `GUIDE_VERCEL.md` pour les instructions générales
