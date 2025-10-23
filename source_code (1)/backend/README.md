# Backend API - Architecture d'Authentification Complète

## Vue d'ensemble

Backend complet avec authentification, gestion des rôles/permissions et journal d'audit pour l'application de comptabilité.

**URL de l'API**: `https://backend.youware.com`

## Architecture de la Base de Données

### Tables

1. **users** - Utilisateurs du système
2. **roles** - Rôles système (Propriétaire, Manager, Caissier, Barman)
3. **permissions** - Permissions granulaires
4. **user_roles** - Association utilisateurs-rôles
5. **role_permissions** - Association rôles-permissions
6. **audit_logs** - Journal d'audit complet
7. **password_reset_tokens** - Tokens de réinitialisation de mot de passe

### Rôles Prédéfinis

- **Propriétaire**: Accès complet à toutes les fonctionnalités
- **Manager**: Gestion étendue (ventes, inventaire, clients, rapports)
- **Caissier**: Accès aux ventes et clients
- **Barman**: Accès aux ventes et inventaire

## Endpoints API

### Authentification

#### POST /api/auth/register
Créer un nouvel utilisateur
```json
{
  "email": "user@example.com",
  "phone": "+1234567890",
  "password": "securePassword123",
  "displayName": "John Doe",
  "photoUrl": "https://..."
}
```

#### POST /api/auth/login
Connexion utilisateur
```json
{
  "identifier": "user@example.com",
  "password": "securePassword123"
}
```

#### GET /api/auth/current-user
Obtenir l'utilisateur actuel (utilise X-Encrypted-Yw-ID du header)

#### POST /api/auth/request-password-reset
Demander une réinitialisation de mot de passe
```json
{
  "identifier": "user@example.com"
}
```

#### POST /api/auth/reset-password
Réinitialiser le mot de passe
```json
{
  "token": "reset-token-uuid",
  "newPassword": "newSecurePassword123"
}
```

### Gestion des Rôles et Permissions

#### GET /api/roles
Obtenir tous les rôles disponibles

#### GET /api/permissions
Obtenir toutes les permissions disponibles

#### GET /api/user/roles
Obtenir les rôles de l'utilisateur actuel

#### GET /api/user/permissions
Obtenir les permissions de l'utilisateur actuel

#### POST /api/roles/assign
Assigner un rôle à un utilisateur (nécessite permission 'manage_roles')
```json
{
  "targetUserId": 1,
  "roleId": 2
}
```

#### POST /api/roles/remove
Retirer un rôle d'un utilisateur (nécessite permission 'manage_roles')
```json
{
  "targetUserId": 1,
  "roleId": 2
}
```

#### GET /api/permissions/check?permission=view_dashboard
Vérifier si l'utilisateur actuel a une permission spécifique

### Journal d'Audit

#### GET /api/audit-logs?limit=100&offset=0
Obtenir les journaux d'audit (nécessite permission 'view_audit_logs')

## Authentification et Sécurité

### Headers Automatiques (Fournis par la Plateforme)

- `X-Encrypted-Yw-ID`: Identifiant utilisateur unique (toujours présent)
- `X-Is-Login`: Statut de connexion ('1' si connecté)
- `X-Project-Id`: Identifiant du projet
- `X-Yw-Env`: Environnement d'exécution

### Sécurité

- Mots de passe hashés avec bcrypt (10 rounds)
- Tokens de réinitialisation avec expiration (1 heure)
- Journal d'audit automatique pour toutes les actions sensibles
- Vérification des permissions pour les opérations sensibles

## Journal d'Audit

Toutes les actions importantes sont automatiquement enregistrées:

- Inscription d'utilisateur
- Connexion/déconnexion
- Demande de réinitialisation de mot de passe
- Réinitialisation effective du mot de passe
- Attribution/retrait de rôles
- Et plus...

Chaque entrée contient:
- ID utilisateur
- Action effectuée
- Ressource affectée
- Détails de l'action
- Adresse IP
- User agent
- Timestamp

## Structure du Projet

```
backend/
├── src/
│   ├── handlers/          # Gestionnaires de requêtes
│   │   ├── authHandler.ts
│   │   ├── roleHandler.ts
│   │   └── auditHandler.ts
│   ├── services/          # Logique métier
│   │   ├── authService.ts
│   │   ├── roleService.ts
│   │   └── auditService.ts
│   ├── lib/              # Utilitaires et types
│   │   ├── types.ts
│   │   └── utils.ts
│   └── index.ts          # Point d'entrée
├── schema.sql            # Schéma de base de données
├── wrangler.toml         # Configuration Cloudflare Worker
├── package.json
└── tsconfig.json
```

## Développement

### Installation des dépendances
```bash
cd backend
npm install
```

### Déploiement
```bash
npm run deploy
```

## Permissions Disponibles

- `view_dashboard`: Voir le tableau de bord
- `manage_users`: Gérer les utilisateurs
- `manage_roles`: Gérer les rôles
- `view_sales`: Voir les ventes
- `create_sale`: Créer une vente
- `view_inventory`: Voir l'inventaire
- `manage_inventory`: Gérer l'inventaire
- `view_clients`: Voir les clients
- `manage_clients`: Gérer les clients
- `view_reports`: Voir les rapports
- `view_audit_logs`: Voir les journaux d'audit

## Notes Importantes

1. **Pas de cookies**: Le système utilise les headers Youware pour l'authentification
2. **SMS non implémenté**: La réinitialisation par SMS nécessite une intégration externe
3. **Tokens de développement**: Les tokens de réinitialisation sont retournés dans la réponse (retirer en production)
4. **CORS**: Les endpoints sont configurés pour accepter les requêtes cross-origin
