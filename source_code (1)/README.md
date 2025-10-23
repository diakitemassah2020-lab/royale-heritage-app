# 🏛️ Royale Héritage - Système de Gestion de Caisse

Application web moderne de gestion de caisse multi-stations pour l'établissement Royale Héritage.

## 📋 Vue d'ensemble

Royale Héritage est un système de point de vente sophistiqué qui gère trois stations de caisse distinctes :
- **Mini-bar / Game Center** - Ventes de boissons et services de jeux
- **Atelier Couture / Showroom** - Services de couture et vente en showroom
- **Studio Photo** - Services photographiques professionnels

Le système comprend un **accès propriétaire** avec dashboard centralisé et gestion administrative complète.

## ✨ Fonctionnalités Principales

### Pour le Propriétaire
- 📊 **Dashboard centralisé** avec vue d'ensemble des ventes
- 👥 **Gestion des utilisateurs** et des permissions
- 🔑 **Gestion des stations de caisse** et mots de passe
- 📈 **Statistiques en temps réel** de toutes les caisses
- ⚠️ **Alertes de stock** automatiques
- 🔐 **Accès aux codes d'accès** de toutes les stations

### Pour les Caissiers
- 💰 **Interface de vente** intuitive et rapide
- 📝 **Génération de reçus** professionnels
- 📦 **Gestion du stock** avec alertes
- 🎯 **Accès limité** à leur station spécifique

## 🎨 Design Moderne

- **Palette de couleurs sophistiquée** - Tons terreux élégants (beiges chauds, bruns profonds)
- **Animations fluides** - Micro-interactions et transitions soignées
- **Typographie dramatique** - Hiérarchie visuelle claire
- **Mise en page asymétrique** - Design moderne et respirant
- **Responsive** - Adapté à tous les écrans

## 🚀 Installation et Déploiement

### Prérequis
- **Node.js** version 18 ou supérieure
- **npm** (inclus avec Node.js)
- Navigateur web moderne (Chrome, Firefox, Safari, Edge)

### Installation

```bash
# 1. Télécharger et décompresser le code source
# (via le bouton "Télécharger" sur la plateforme Youware)

# 2. Installer les dépendances
npm install

# 3. Compiler pour la production
npm run build
```

### Déploiement

Les fichiers prêts pour la production se trouvent dans le dossier `dist/` :

```
dist/
├── index.html          # Point d'entrée de l'application
├── assets/
│   ├── index-*.css    # Feuilles de style optimisées
│   └── index-*.js     # JavaScript compilé et optimisé
└── yw_manifest.json   # Configuration de l'application
```

#### Option 1 : Hébergement Web Simple
Copiez tout le contenu du dossier `dist/` sur votre serveur web :

```bash
# Exemple avec un serveur Apache/Nginx
cp -r dist/* /var/www/html/royale-heritage/
```

#### Option 2 : Serveur Local pour Tests
Pour tester localement :

```bash
# Installer un serveur HTTP simple
npm install -g serve

# Lancer l'application
serve dist
```

L'application sera accessible sur `http://localhost:3000`

## 🔐 Codes d'Accès par Défaut

### Propriétaire
- **Code** : `OWNER`
- **Mot de passe** : `owner2025`
- **Accès** : Dashboard complet + Administration

### Stations de Caisse

| Station | Code | Mot de passe | Description |
|---------|------|--------------|-------------|
| Mini-bar | `MINI001` | `mini2025` | Mini-bar et Game Center |
| Couture | `COUT001` | `cout2025` | Atelier Couture et Showroom |
| Studio | `STUD001` | `stud2025` | Studio Photo |

⚠️ **IMPORTANT** : Changez TOUS ces mots de passe dès la première connexion via l'interface admin !

## 📊 Architecture Technique

### Frontend
- **Framework** : React 18.3.1 + TypeScript 5.8.3
- **Build** : Vite 7.0.0 (optimisation rapide)
- **Styling** : Tailwind CSS 3.4.17
- **Animations** : Framer Motion 11.0.8
- **Routing** : React Router DOM 6.30.1
- **State Management** : Zustand 4.4.7

### Backend
- **Plateforme** : Youware Backend (Cloudflare Workers)
- **Base de données** : D1 Database (SQLite)
- **API** : RESTful API sur `backend.youware.com`
- **Authentification** : Système par station avec mots de passe hachés (SHA-256)

### Structure de la Base de Données

```sql
-- Stations de caisse (incluant le propriétaire)
cashier_stations (
  id, station_code, station_name, 
  station_type, password_hash, is_active
)

-- Utilisateurs (legacy, si utilisé)
users (
  id, email, name, role, password_hash
)

-- Transactions et stock
-- (Voir backend/schema.sql pour le schéma complet)
```

## 📁 Structure du Projet

```
royale-heritage/
├── dist/                    # 📦 Build de production (à déployer)
├── src/                     # 💻 Code source React
│   ├── pages/              # 🎯 Pages principales
│   │   ├── Login.tsx       # Page de connexion
│   │   ├── Dashboard.tsx   # Dashboard propriétaire
│   │   ├── Minibar.tsx     # Interface caisse Mini-bar
│   │   ├── Couture.tsx     # Interface caisse Couture
│   │   ├── Studio.tsx      # Interface caisse Studio
│   │   ├── Credentials.tsx # Page codes d'accès
│   │   └── AdminStations.tsx # Gestion des stations
│   ├── components/         # 🧩 Composants réutilisables
│   ├── api/               # 🔌 Appels API backend
│   ├── store/             # 📦 Gestion d'état Zustand
│   └── types/             # 📝 Types TypeScript
├── backend/               # ⚙️ Backend Cloudflare Worker
│   ├── src/              # Code source backend
│   └── schema.sql        # Schéma de base de données
├── TEST_CREDENTIALS.md   # 📋 Tous les codes d'accès
└── YOUWARE.md           # 📖 Documentation technique
```

## 🔧 Configuration

### Variables d'Environnement
Aucune variable d'environnement n'est nécessaire. Le backend est déjà configuré et déployé sur Youware.

### Configuration du Backend
Le backend est hébergé sur Youware et accessible via :
```
https://backend.youware.com/api/*
```

Les endpoints sont automatiquement configurés dans `src/api/authApi.ts`.

## 🛡️ Sécurité

### Points Importants
1. **Mots de passe hachés** - Tous les mots de passe sont stockés en SHA-256
2. **Protection des routes** - Les pages admin sont protégées
3. **Séparation des privilèges** - Propriétaire vs Caissiers
4. **HTTPS obligatoire** - Connexions sécurisées uniquement
5. **Session locale** - Gestion via localStorage (côté client)

### Recommandations Production
- ✅ Changer tous les mots de passe par défaut
- ✅ Utiliser HTTPS pour le déploiement
- ✅ Activer les logs d'audit
- ✅ Sauvegarder régulièrement la base de données
- ✅ Limiter l'accès physique aux terminaux de caisse

## 📖 Documentation Complète

- **`TEST_CREDENTIALS.md`** - Tous les codes d'accès et instructions
- **`YOUWARE.md`** - Guide technique pour développeurs
- **`backend/schema.sql`** - Structure complète de la base de données

## 🆘 Support et Assistance

Pour toute question ou problème :
1. Consultez la documentation technique (`YOUWARE.md`)
2. Vérifiez les codes d'accès (`TEST_CREDENTIALS.md`)
3. Contactez le support technique Youware

## 📝 Licence

Application développée pour **Royale Héritage**.  
© 2025 - Tous droits réservés.

---

**Version** : 1.0.0  
**Dernière mise à jour** : Octobre 2025  
**Développé avec** : ❤️ par Youware Platform
