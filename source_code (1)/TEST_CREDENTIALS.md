# Codes d'Accès - Royale Héritage

Ce fichier contient les codes d'accès pour le système Royale Héritage.

## 🔐 Code Propriétaire (Accès Complet)

### Propriétaire - Accès Administrateur
- **Code**: `OWNER`
- **Nom**: Propriétaire - Accès Complet
- **Type**: Propriétaire
- **Mot de passe**: `owner2025`
- **Statut**: ✅ Actif

**Accès propriétaire** :
- ✅ Vue d'ensemble de toutes les caisses
- ✅ Gestion des mots de passe de toutes les caisses
- ✅ Accès au Dashboard principal
- ✅ Gestion complète des paramètres
- ✅ Consultation et modification de tous les modules
- ✅ Interface admin pour gérer les stations

## 👤 Codes de Caisse (Accès Limité)

### Mini-bar Principal
- **Code de caisse**: `MINI001`
- **Nom**: Mini-bar Principal
- **Type**: Mini-bar
- **Mot de passe**: `mini2025`
- **Statut**: ✅ Actif

**Accès caissier** :
- ✅ Ventes et génération de reçus
- ❌ Modification du mot de passe (réservé au propriétaire)
- ❌ Accès aux paramètres (réservé au propriétaire)

### Atelier Couture
- **Code de caisse**: `COUT001`
- **Nom**: Atelier Couture
- **Type**: Couture
- **Mot de passe**: `cout2025`
- **Statut**: ✅ Actif

**Accès caissier** :
- ✅ Ventes et génération de reçus
- ❌ Modification du mot de passe (réservé au propriétaire)
- ❌ Accès aux paramètres (réservé au propriétaire)

### Studio Photo
- **Code de caisse**: `STUD001`
- **Nom**: Studio Photo
- **Type**: Studio Photo
- **Mot de passe**: `stud2025`
- **Statut**: ✅ Actif

**Accès caissier** :
- ✅ Ventes et génération de reçus
- ❌ Modification du mot de passe (réservé au propriétaire)
- ❌ Accès aux paramètres (réservé au propriétaire)

## 📝 Instructions d'utilisation

### Pour le Propriétaire
1. **Connectez-vous** avec le code `OWNER`
2. **Mot de passe**: `owner2025`
3. **Redirection automatique** vers le Dashboard avec accès complet
4. **Gestion des caisses** : Accédez au menu "Caisses" pour modifier les mots de passe

### Pour les Caissiers
1. **Connectez-vous** avec votre code de caisse (ex: MINI001)
2. **Mot de passe**: Fourni par le propriétaire
3. **Redirection automatique** vers votre interface de caisse
4. **Accès limité** : Ventes et reçus uniquement

## 🔧 Gestion par le Propriétaire

Le propriétaire peut :
- **Créer** de nouveaux codes de caisse
- **Modifier** les mots de passe de n'importe quelle caisse
- **Activer/Désactiver** les caisses
- **Supprimer** les codes obsolètes
- **Voir** toutes les transactions de toutes les caisses

Accédez à la gestion des caisses : Dashboard → Bouton "Caisses"

## ⚠️ Sécurité

**IMPORTANT** : 
- Les caissiers **NE PEUVENT PAS** modifier leur propre mot de passe
- Seul le propriétaire peut gérer les mots de passe
- Les caissiers n'ont accès qu'à leur caisse spécifique
- Le code propriétaire donne accès complet à tout le système

**Pour la production** :
1. Changez immédiatement le mot de passe propriétaire
2. Utilisez des mots de passe forts et uniques
3. Ne partagez jamais ce fichier publiquement
4. Documentez les changements de mots de passe

## 📊 Architecture de Sécurité

- **Authentification à deux niveaux** : Propriétaire vs Caissiers
- **Mots de passe hachés** en SHA-256 dans la base de données
- **Protection des routes** : Les routes admin sont protégées
- **Logs d'audit** : Toutes les actions sont tracées
- **Séparation des privilèges** : Accès strictement contrôlés

## 📅 Informations Techniques

- Date de création : 2025-10-22
- Base de données : D1 (SQLite)
- Algorithme de hachage : SHA-256
- Type d'authentification : Code + Mot de passe
