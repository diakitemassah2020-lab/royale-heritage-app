# ✅ Checklist de Déploiement Vercel - Royale Héritage

Guide pas-à-pas pour déployer votre application sur Vercel en toute confiance.

---

## 📦 ÉTAPE 1 : Télécharger les Fichiers

### Action à Faire

1. **Dans Youware**, téléchargez le projet complet :
   - Cliquez sur le bouton de téléchargement (icône download)
   - OU utilisez la fonction "Export"

2. **Localisez le dossier `dist/`** sur votre ordinateur :
   ```
   📁 Téléchargements/
   └── 📁 royale-heritage/
       └── 📁 dist/          ← Ce dossier est crucial
           ├── 📄 index.html
           ├── 📄 vercel.json
           ├── 📄 yw_manifest.json
           └── 📁 assets/
               ├── index-DPTzeO2l.css
               ├── index-P4LqBLUp.js
               └── index-P4LqBLUp.js.map
   ```

### ✅ Vérification

- [ ] Le dossier `dist/` existe
- [ ] Le fichier `dist/index.html` est présent
- [ ] Le fichier `dist/vercel.json` est présent
- [ ] Le dossier `dist/assets/` contient au moins 2 fichiers (.css et .js)

**⚠️ Si un fichier manque** : Retéléchargez le projet complet depuis Youware

---

## 🌐 ÉTAPE 2 : Créer un Compte Vercel (5 minutes)

### Action à Faire

1. Ouvrez votre navigateur
2. Allez sur **[https://vercel.com](https://vercel.com)**
3. Cliquez sur **"Sign Up"** (en haut à droite)

### Options d'Inscription

**Option A : Avec GitHub** (Recommandé)
- Cliquez sur "Continue with GitHub"
- Autorisez Vercel à accéder à votre compte GitHub
- ✅ Plus rapide et intégration automatique

**Option B : Avec Email**
- Cliquez sur "Continue with Email"
- Entrez votre email
- Vérifiez votre boîte mail
- Cliquez sur le lien de confirmation
- Créez un mot de passe

### ✅ Vérification

- [ ] Compte Vercel créé
- [ ] Email vérifié (si inscription par email)
- [ ] Vous êtes connecté au dashboard Vercel

---

## 🚀 ÉTAPE 3 : Créer un Nouveau Projet

### Action à Faire

1. **Sur le dashboard Vercel**, cliquez sur **"Add New..."** (en haut à droite)
2. Sélectionnez **"Project"**
3. Vous arrivez sur la page "Import Git Repository"

### Deux Méthodes de Déploiement

**Méthode 1 : Glisser-Déposer** (La plus simple) ⭐
1. Repérez la zone avec l'icône de nuage
2. **Glissez le dossier `dist/`** directement dans cette zone
3. Vercel détectera automatiquement les fichiers

**Méthode 2 : Sélection Manuelle**
1. Cliquez sur **"Browse"**
2. Naviguez jusqu'au dossier `dist/`
3. Sélectionnez TOUS les fichiers dans `dist/`
4. Cliquez sur "Ouvrir"

### ✅ Vérification

- [ ] Les fichiers sont uploadés (barre de progression terminée)
- [ ] Vercel affiche "Configure Project"
- [ ] Vous voyez la liste des fichiers uploadés

---

## ⚙️ ÉTAPE 4 : Configuration du Projet (CRITIQUE)

### Action à Faire - Paramètres EXACTS

Remplissez les champs **EXACTEMENT** comme indiqué ci-dessous :

#### 1. Project Name
```
royale-heritage
```
💡 *Vous pouvez personnaliser ce nom si vous voulez*

#### 2. Framework Preset
```
Other
```
⚠️ **CRITIQUE** : Sélectionnez "Other" dans le menu déroulant

#### 3. Root Directory
```
./
```
💡 *Ou laissez ce champ VIDE*

#### 4. Build and Output Settings

**Cliquez sur "Override" pour afficher ces champs** :

##### Build Command
```
[LAISSEZ VIDE]
```
⚠️ **CRITIQUE** : Ce champ doit rester VIDE

##### Output Directory
```
.
```
⚠️ **CRITIQUE** : Un seul point - pas plus, pas moins

##### Install Command
```
[LAISSEZ VIDE]
```
⚠️ **CRITIQUE** : Ce champ doit rester VIDE

### 📸 Résumé Visuel de la Configuration

```
┌─────────────────────────────────────────┐
│ Project Name                             │
│ [royale-heritage              ]          │
├─────────────────────────────────────────┤
│ Framework Preset                         │
│ [Other                    ▼]             │
├─────────────────────────────────────────┤
│ Root Directory                           │
│ [./                           ]          │
├─────────────────────────────────────────┤
│ Build Settings (Override: ON)            │
│                                          │
│ Build Command                            │
│ [                             ] ← VIDE   │
│                                          │
│ Output Directory                         │
│ [.                            ] ← POINT  │
│                                          │
│ Install Command                          │
│ [                             ] ← VIDE   │
└─────────────────────────────────────────┘
```

### ✅ Vérification Avant Déploiement

- [ ] Framework = "Other"
- [ ] Build Command = VIDE (pas de texte)
- [ ] Output Directory = "." (un seul point)
- [ ] Install Command = VIDE (pas de texte)

**⚠️ Si la configuration ne correspond pas exactement** : Corrigez avant de continuer

---

## 🎯 ÉTAPE 5 : Lancer le Déploiement

### Action à Faire

1. **Vérifiez une dernière fois** tous les paramètres
2. Descendez en bas de la page
3. Cliquez sur le gros bouton bleu **"Deploy"**

### Processus de Déploiement

Vous verrez :
```
⏳ Uploading...        (10 secondes)
⏳ Building...         (30 secondes)
⏳ Deploying...        (20 secondes)
✅ Ready!              (Terminé !)
```

**Temps total estimé** : 1-2 minutes ⏱️

### ✅ Vérification

- [ ] Le processus de déploiement est lancé
- [ ] Aucune erreur rouge n'apparaît
- [ ] Vous voyez les étapes de progression

**⚠️ Si vous voyez une erreur** : Consultez la section "Dépannage" dans `CONFIGURATION_VERCEL_DETAILLEE.md`

---

## 🎉 ÉTAPE 6 : Accéder à Votre Application

### Quand le Déploiement est Terminé

Vercel affichera :
```
✅ Deployment Complete
🎉 Your project is live!
```

### Action à Faire

1. **Notez l'URL de votre application** :
   ```
   https://royale-heritage.vercel.app
   ```
   (ou un nom similaire)

2. **Cliquez sur "Visit"** pour ouvrir votre application

3. **Testez la connexion** avec les codes par défaut :
   - Propriétaire : `OWNER-2025`
   - Minibar : `MINIBAR-2025`
   - Couture : `COUTURE-2025`
   - Studio : `STUDIO-2025`

### ✅ Vérification Complète

- [ ] L'URL de votre application fonctionne
- [ ] La page de connexion s'affiche correctement
- [ ] Vous pouvez vous connecter avec un code d'accès
- [ ] Le dashboard s'affiche après connexion
- [ ] La navigation entre les pages fonctionne
- [ ] Aucune erreur dans la console (F12)

---

## 🔐 ÉTAPE 7 : Sécuriser Votre Application (Important)

### Action à Faire - Immédiatement Après le Premier Déploiement

1. **Connectez-vous en tant que Propriétaire** :
   - Code : `OWNER-2025`

2. **Accédez à la page de gestion des utilisateurs** :
   - Cliquez sur "Admin" → "Gérer les utilisateurs"

3. **Changez TOUS les codes d'accès** :
   - Propriétaire : Nouveau code personnalisé
   - Minibar : Nouveau code personnalisé
   - Couture : Nouveau code personnalisé
   - Studio : Nouveau code personnalisé

4. **Notez les nouveaux codes** dans un endroit sûr

### ✅ Vérification de Sécurité

- [ ] Tous les codes par défaut ont été changés
- [ ] Les nouveaux codes sont stockés en sécurité
- [ ] Vous pouvez vous reconnecter avec les nouveaux codes
- [ ] Les anciens codes ne fonctionnent plus

---

## 📊 ÉTAPE 8 : Configuration Post-Déploiement (Optionnel)

### Analytics Vercel (Gratuit)

Pour suivre les statistiques de votre application :

1. Dans le dashboard Vercel, allez dans votre projet
2. Cliquez sur l'onglet **"Analytics"**
3. Cliquez sur **"Enable Analytics"**
4. Acceptez les conditions

**Vous obtiendrez** :
- 📈 Nombre de visiteurs
- 🌍 Localisation géographique
- ⏱️ Temps de chargement
- 📱 Répartition Desktop/Mobile

### Domaine Personnalisé (Optionnel)

Si vous avez un domaine (ex: `www.mondomaine.com`) :

1. Dans le dashboard Vercel → Votre projet
2. Onglet **"Settings"** → **"Domains"**
3. Cliquez **"Add Domain"**
4. Entrez votre domaine
5. Suivez les instructions DNS fournies par Vercel

---

## 📋 Checklist Finale de Validation

### ✅ Déploiement Réussi

- [ ] Application accessible via l'URL Vercel
- [ ] Page de connexion fonctionne
- [ ] Connexion avec codes d'accès réussie
- [ ] Dashboard s'affiche correctement
- [ ] Navigation entre pages fluide
- [ ] Responsive (teste sur mobile et desktop)
- [ ] Aucune erreur dans la console navigateur (F12)
- [ ] Backend répond correctement (données s'affichent)

### ✅ Sécurité

- [ ] Tous les codes par défaut changés
- [ ] Nouveaux codes notés en lieu sûr
- [ ] Test de connexion avec nouveaux codes réussi

### ✅ Configuration

- [ ] URL de production notée
- [ ] Analytics activés (optionnel)
- [ ] Domaine personnalisé configuré (optionnel)

---

## 🆘 En Cas de Problème

### Problème Fréquent 1 : "Page Not Found" sur /dashboard

**Solution** :
1. Vérifiez que `vercel.json` est bien dans le dossier `dist/`
2. Redéployez en glissant à nouveau le dossier `dist/`

### Problème Fréquent 2 : Page Blanche

**Solution** :
1. Ouvrez la console (F12)
2. Notez les erreurs affichées
3. Consultez `CONFIGURATION_VERCEL_DETAILLEE.md` section "Dépannage"

### Problème Fréquent 3 : Erreur lors du Déploiement

**Solution** :
1. Vérifiez que Build Command est VIDE
2. Vérifiez que Output Directory est "."
3. Réessayez le déploiement

### Besoin d'Aide Supplémentaire ?

Consultez ces documents :
- 📘 `GUIDE_VERCEL.md` - Guide général
- 📗 `CONFIGURATION_VERCEL_DETAILLEE.md` - Configuration détaillée
- 🌐 [Documentation Vercel](https://vercel.com/docs)

---

## 🎊 Félicitations !

Si vous avez coché toutes les cases, votre application **Royale Héritage** est maintenant :

✅ Déployée et accessible en ligne
✅ Sécurisée avec vos propres codes
✅ Prête à être utilisée par votre équipe
✅ Hébergée gratuitement sur Vercel

**Votre URL de production** : `https://[votre-projet].vercel.app`

**Partagez cette URL** avec votre équipe et commencez à utiliser votre application de gestion !

---

**Temps total du processus** : 10-15 minutes ⏱️
**Coût** : 0 € (Plan gratuit Vercel) 💰
**Support** : 24/7 via documentation Vercel 🆘
