# 🚀 Guide de Déploiement Vercel - Royale Héritage

Guide complet pour déployer votre application "Royale Héritage" sur Vercel.

## 📋 Prérequis

- Un compte Vercel (gratuit) - [https://vercel.com](https://vercel.com)
- Les fichiers de votre projet (déjà prêts dans le dossier `dist/`)

## 🎯 Méthode 1 : Déploiement Direct (Le Plus Rapide)

### Étape 1 : Créer un Compte Vercel

1. Allez sur [https://vercel.com](https://vercel.com)
2. Cliquez sur "Sign Up" (Inscription)
3. Choisissez "Continue with GitHub" (recommandé) ou "Continue with Email"
4. Suivez les instructions pour créer votre compte

### Étape 2 : Télécharger les Fichiers du Projet

1. Dans Youware, téléchargez tous les fichiers du projet
2. Assurez-vous d'avoir le dossier `dist/` complet avec tous ses contenus

### Étape 3 : Déployer sur Vercel

**Option A : Via l'Interface Web (Recommandé)**

1. Connectez-vous à [https://vercel.com](https://vercel.com)
2. Cliquez sur "Add New..." puis "Project"
3. Choisissez "Deploy from .zip" ou "Import from Existing Sources"
4. Sélectionnez ou glissez-déposez le dossier `dist/`
5. Configurez le projet :
   - **Project Name**: `royale-heritage` (ou votre nom personnalisé)
   - **Framework Preset**: `Other`
   - **Root Directory**: Laissez vide ou sélectionnez `dist`
   - **Build Command**: Laissez vide (déjà buildé)
   - **Output Directory**: `.` (point simple)
   - **Install Command**: Laissez vide
6. Cliquez sur "Deploy"
7. Attendez 1-2 minutes ⏱️

**Option B : Via Vercel CLI (Pour utilisateurs avancés)**

```bash
# Installer Vercel CLI
npm install -g vercel

# Se connecter à Vercel
vercel login

# Déployer depuis le dossier dist
cd dist
vercel --prod
```

### Étape 4 : Accéder à Votre Application

Une fois le déploiement terminé, Vercel vous donnera :
- **URL de Production** : `https://royale-heritage.vercel.app` (ou similaire)
- **URL de Prévisualisation** : pour chaque déploiement

**🎉 C'est tout ! Votre application est en ligne !**

## ⚙️ Configuration Importante pour React Router

Pour que le routage client-side fonctionne correctement, vous devez ajouter un fichier `vercel.json` :

### Créer `vercel.json` dans le dossier `dist/`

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

**Comment ajouter ce fichier :**

1. Créez un nouveau fichier nommé `vercel.json` dans le dossier `dist/`
2. Copiez-collez le contenu JSON ci-dessus
3. Redéployez sur Vercel (glissez-déposez à nouveau le dossier `dist/`)

## 🔧 Configuration du Backend (Important)

Votre application utilise Youware Backend. Le backend est déjà déployé et accessible via :
- **URL Backend** : `https://backend.youware.com`

Aucune configuration supplémentaire n'est nécessaire - le frontend communiquera automatiquement avec le backend.

## 📱 Fonctionnalités après Déploiement

✅ **Ce qui fonctionne immédiatement :**
- Interface utilisateur complète
- Navigation entre les pages
- Animations et interactions
- Connexion au backend Youware
- Authentification des utilisateurs
- Toutes les fonctionnalités de gestion

✅ **Domaine personnalisé** (optionnel) :
1. Allez dans les paramètres du projet sur Vercel
2. Section "Domains"
3. Ajoutez votre propre domaine
4. Suivez les instructions DNS

## 🔐 Identifiants par Défaut

Une fois déployée, vous pouvez vous connecter avec :

**Propriétaire :**
- Code d'accès : `OWNER-2025`

**Caissiers :**
- Minibar : `MINIBAR-2025`
- Couture : `COUTURE-2025`
- Studio : `STUDIO-2025`

⚠️ **Important** : Changez ces codes dès la première connexion pour sécuriser votre application !

## 📊 Surveillance et Gestion

### Tableau de Bord Vercel

Depuis votre tableau de bord Vercel, vous pouvez :
- ✅ Voir les statistiques de trafic
- ✅ Consulter les logs en temps réel
- ✅ Gérer les domaines personnalisés
- ✅ Configurer les variables d'environnement
- ✅ Voir l'historique des déploiements
- ✅ Revenir à une version précédente

### Analytics (Gratuit)

Vercel offre des analytics de base gratuitement :
- Nombre de visiteurs
- Pages les plus visitées
- Temps de chargement
- Localisation des utilisateurs

## 🔄 Mettre à Jour l'Application

Pour mettre à jour votre application :

1. **Téléchargez la nouvelle version** depuis Youware
2. **Retournez sur Vercel** → votre projet
3. **Cliquez sur "Deployments"**
4. **Glissez-déposez le nouveau dossier `dist/`**
5. Vercel déploiera automatiquement la nouvelle version

## 🆘 Dépannage

### Problème : "Page Not Found" sur les routes

**Solution** : Vérifiez que le fichier `vercel.json` est présent dans `dist/`

### Problème : Erreurs de connexion backend

**Solution** : 
- Vérifiez que l'URL backend dans `src/api/authApi.ts` est bien `https://backend.youware.com`
- Consultez la console du navigateur (F12) pour voir les erreurs exactes

### Problème : Le style ne s'affiche pas

**Solution** : 
- Videz le cache du navigateur (Ctrl+Shift+R)
- Vérifiez que tous les fichiers dans `dist/assets/` ont été uploadés

## 💰 Plans Tarifaires Vercel

- **Gratuit (Hobby)** : Parfait pour démarrer
  - Déploiements illimités
  - 100 GB de bande passante/mois
  - Domaines personnalisés
  - SSL automatique

- **Pro** ($20/mois) : Pour usage professionnel
  - Tout du plan gratuit
  - Plus de bande passante
  - Support prioritaire
  - Analytics avancés

## 🎓 Ressources Utiles

- [Documentation Vercel](https://vercel.com/docs)
- [Guide React + Vercel](https://vercel.com/docs/frameworks/react)
- [Vercel CLI Documentation](https://vercel.com/docs/cli)
- [Support Vercel](https://vercel.com/support)

## 📞 Support

Si vous rencontrez des problèmes :
1. Consultez ce guide
2. Vérifiez la [documentation Vercel](https://vercel.com/docs)
3. Contactez le support Vercel (très réactif)

---

**🎉 Félicitations !** Votre application "Royale Héritage" est maintenant accessible en ligne 24/7 gratuitement !

**Prochaines étapes recommandées :**
1. ✅ Notez votre URL de production
2. ✅ Changez les codes d'accès par défaut
3. ✅ Testez toutes les fonctionnalités
4. ✅ Partagez le lien avec votre équipe
5. ✅ Configurez un domaine personnalisé (optionnel)
