# CatalogueApp — TP4 Angular : Routage & Navigation

Application Angular complète illustrant les concepts du TP4.

## 🚀 Démarrage rapide

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer le serveur de développement
ng serve --open
# ou
npm start
```

L'application sera disponible sur **http://localhost:4200**

## 📁 Structure du projet

```
src/app/
├── app.routes.ts              ← Configuration des routes
├── app.config.ts              ← provideRouter
├── app.component.ts           ← RouterOutlet + Navbar
├── produit.service.ts         ← Données produits
├── auth.service.ts            ← État de connexion
├── auth.guard.ts              ← canActivate guard
├── shared/
│   └── navbar/                ← Barre de navigation
└── pages/
    ├── accueil/               ← Page d'accueil (/)
    ├── produits/              ← Liste produits (/produits)
    ├── detail-produit/        ← Détail (/produits/:id)
    ├── contact/               ← Formulaire contact (/contact)
    ├── login/                 ← Connexion (/login)
    ├── admin/                 ← Admin protégé (/admin)
    │   ├── admin-dashboard/   ← /admin
    │   ├── admin-users/       ← /admin/users
    │   └── admin-produits/    ← /admin/produits
    └── page-introuvable/      ← 404 (**)
```

## 🎯 Fonctionnalités

| Exercice | Concept | URL |
|----------|---------|-----|
| Ex.1 | Routes de base, redirectTo, wildcard | `/`, `/accueil`, `/xyz` |
| Ex.2 | RouterLink, RouterLinkActive | Navbar |
| Ex.3 | Routes paramétrées, ActivatedRoute | `/produits/:id` |
| Ex.4 | Navigation programmée (Router.navigate) | `/login`, `/contact` |
| Ex.5 | Routes imbriquées (children) | `/admin/*` |
| Ex.6 | Guard canActivate | `/admin` → `/login` |

## 🔐 Test du Guard

1. Cliquer sur **Admin** dans la navbar → redirige vers `/login`
2. Entrer n'importe quel email/mot de passe → redirige vers `/admin`
3. Cliquer **Se déconnecter** → retour à l'accueil
4. Tenter `/admin` à nouveau → redirige vers `/login`

## 📦 Prérequis

- Node.js >= 18
- Angular CLI : `npm install -g @angular/cli`
