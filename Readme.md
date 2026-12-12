# Projet EBanking : Spring_Angular_OAuth2_OIDC_Keycloak

![img.png](img.png)

## Partie 1 : Mise en place de Keycloak et gestion de l'authentification avec OAuth 2.0 / OpenID Connect

### 1. Télécharger Keycloak 19

![img_1.png](img_1.png)

### 2. Démarrer Keycloak

Depuis le dossier `bin` de Keycloak, exécuter la commande suivante :

```bash
kc.bat start-dev
```

![img_2.png](img_2.png)

### 3. Créer un compte administrateur

![img_3.png](img_3.png)

### 4. Créer un Realm

![img_4.png](img_4.png)

![img_13.png](img_13.png)

### 5. Créer un client à sécuriser

![img_5.png](img_5.png)

### 6. Créer des utilisateurs

- **USER1**

![img_8.png](img_8.png)

![img_36.png](img_36.png)

- **USER2**

![img_10.png](img_10.png)

### 7. Créer des rôles

![img_7.png](img_7.png)

![img_6.png](img_6.png)

### 8. Affecter les rôles aux utilisateurs

- **USER1**

![img_11.png](img_11.png)

- **USER2**

![img_12.png](img_12.png)

### 9. Tests avec Postman

#### Tester l'authentification avec le mot de passe

![img_14.png](img_14.png)

![img_15.png](img_15.png)

**Résultat :**

![img_16.png](img_16.png)

#### Analyser le contenu des deux JWT : Access Token et Refresh Token

- **JWT Access Token**

![img_17.png](img_17.png)

- **Refresh Token**

![img_61.png](img_61.png)

#### Tester l'authentification avec le Refresh Token

![img_18.png](img_18.png)

#### Tester l'authentification avec Client ID et Client Secret

![img_19.png](img_19.png)

![img_20.png](img_20.png)

**Résultat :**

![img_21.png](img_21.png)

> **Remarque :** une fois le client configuré avec un secret, il faut également fournir le `client_secret` lors de l'authentification avec le mot de passe.

![img_22.png](img_22.png)

---

## Partie 2 : Sécuriser une architecture microservices Spring / Angular avec Keycloak

### 1. Microservice `inventory-service`

Création du microservice :

![img_23.png](img_23.png)

La sécurité a été configurée avec un `SecurityFilterChain` et la configuration CORS. Tests :

![img_24.png](img_24.png)

![img_25.png](img_25.png)

### 2. Frontend Angular

![img_26.png](img_26.png)

### 3. Sécuriser le backend

- Création du realm, du client, des utilisateurs et des rôles.
- Configuration de Spring Security en tant que **Resource Server** utilisant les JWT, avec la configuration par défaut.

#### Tester l'authentification avec le mot de passe

![img_56.png](img_56.png)

#### Tester l'authentification avec le Refresh Token

![img_57.png](img_57.png)

#### Tester l'authentification avec Client ID et Client Secret

![img_29.png](img_29.png)

#### Récupérer les informations de l'utilisateur actuellement authentifié dans Spring Security

![img_31.png](img_31.png)

#### Récupérer les produits en utilisant le JWT

![img_30.png](img_30.png)

#### Ajout de `JwtAuthConverter`

Ajout d'un `JwtAuthConverter` qui transforme le JWT en `JwtAuthenticationToken` en ajoutant les rôles Keycloak aux autorités Spring Security.

![img_32.png](img_32.png)

#### Exiger des rôles sur les endpoints

Des rôles ont ensuite été exigés sur les endpoints. Tests :

- **Accès refusé** à un endpoint nécessitant le rôle `ADMIN`, avec un JWT appartenant à un utilisateur qui n'a que le rôle `USER` :

![img_34.png](img_34.png)

- **Accès accepté** à un endpoint nécessitant le rôle `ADMIN`, avec un JWT appartenant à un utilisateur qui possède les rôles `USER` et `ADMIN` :

![img_35.png](img_35.png)

### 4. Sécuriser le frontend

Installer les dépendances :

```bash
npm install keycloak-angular@21 keycloak-js
```

- Configurer la communication entre Keycloak et Angular via `app.module.ts`.
- Créer un guard qui vérifie que l'utilisateur est authentifié et possède les rôles requis avant d'accéder à une route.

Tests :

![img_37.png](img_37.png)

![img_38.png](img_38.png)

#### Personnaliser la page de login Keycloak

- Inscription (register), authentification par email ou username, mot de passe oublié (forgot password), « se souvenir de moi » (remember me).

![img_39.png](img_39.png)

![img_40.png](img_40.png)

- Assigner automatiquement le rôle `USER` à chaque nouvel utilisateur qui s'enregistre.

![img_41.png](img_41.png)

![img_42.png](img_42.png)

`USER3` peut accéder à la page `customers` parce qu'il a reçu le rôle `USER` par défaut.

![img_43.png](img_43.png)

- Double authentification (2FA).

![img_44.png](img_44.png)

![img_45.png](img_45.png)

- Personnaliser la politique de mot de passe.

![img_46.png](img_46.png)

![img_47.png](img_47.png)

- Ajouter des providers d'identité (Google, Facebook) dans l'authentification.

![img_51.png](img_51.png)

### 5. Microservice `order-service`

![img_48.png](img_48.png)

![img_49.png](img_49.png)

#### Communication avec `inventory-service` via OpenFeign

![img_52.png](img_52.png)

![img_53.png](img_53.png)

![img_54.png](img_54.png)

#### Sécuriser le service avec Keycloak

![img_55.png](img_55.png)

![img_58.png](img_58.png)

![img_59.png](img_59.png)

#### Page `orders` dans Angular

![img_60.png](img_60.png)

#### Intercepteur OpenFeign

Création d'un intercepteur OpenFeign pour transmettre le token de `order-service` vers `inventory-service` afin de récupérer les produits.

![img_62.png](img_62.png)

![img_64.png](img_64.png)