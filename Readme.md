# Projet EBanking : Spring_Angular_OAuth2_OIDC_Keycloak

![img.png](img.png)

## Partie 1 : Mise en place de Keycloak et gestion de l'authentification avec OAuth 2.0 / OpenID Connect
### 1.1 Téléchargement de Keycloak 19

Télécharger la distribution de Keycloak 19 depuis le site officiel, puis la décompresser.

![Téléchargement de Keycloak 19](img_1.png)

### 1.2 Démarrage de Keycloak

Depuis le dossier `bin` de Keycloak, lancer le serveur en mode développement :

```bash
kc.bat start-dev
```

![Démarrage de Keycloak](img_2.png)

### 1.3 Création du compte administrateur

Au premier accès à la console, créer le compte administrateur qui permettra de gérer Keycloak.

![Création du compte administrateur](img_3.png)

### 1.4 Création du Realm

Un **realm** est un espace isolé qui regroupe les utilisateurs, les rôles et les clients d'une application.

![Création du realm](img_4.png)

![Realm créé](img_13.png)

### 1.5 Création du client à sécuriser

Le **client** représente l'application qui va déléguer son authentification à Keycloak.

![Création du client](img_5.png)

### 1.6 Création des utilisateurs

Deux utilisateurs sont créés pour tester les différents niveaux d'accès.

**USER1**

![Création de USER1](img_8.png)

![Mot de passe de USER1](img_36.png)

**USER2**

![Création de USER2](img_10.png)

### 1.7 Création des rôles

Les rôles définissent les droits d'accès (par exemple `USER` et `ADMIN`).

![Création des rôles](img_7.png)

![Liste des rôles](img_6.png)

### 1.8 Affectation des rôles aux utilisateurs

**USER1**

![Rôles de USER1](img_11.png)

**USER2**

![Rôles de USER2](img_12.png)

---

## 2. Tests avec Postman

### 2.1 Authentification avec le mot de passe (grant `password`)

Requête vers le endpoint `token` de Keycloak avec le nom d'utilisateur et le mot de passe.

![Requête Password : configuration](img_14.png)

![Requête Password : paramètres](img_15.png)

**Résultat :** Keycloak retourne un `access_token` et un `refresh_token`.

![Résultat de l'authentification](img_16.png)

### 2.2 Analyse des tokens JWT

Les tokens JWT peuvent être décodés pour inspecter leurs claims (émetteur, expiration, rôles, etc.).

**Access Token**

![Contenu de l'Access Token](img_17.png)

**Refresh Token**

![Contenu du Refresh Token](img_61.png)

### 2.3 Authentification avec le Refresh Token

Le `refresh_token` permet d'obtenir un nouvel Access Token sans redemander le mot de passe.

![Authentification avec le Refresh Token](img_18.png)

### 2.4 Authentification avec Client ID et Client Secret (grant `client_credentials`)

Ce flux est utilisé pour l'authentification de service à service, sans utilisateur.

![Client Credentials : configuration](img_19.png)

![Client Credentials : paramètres](img_20.png)

**Résultat :**

![Résultat Client Credentials](img_21.png)

> **Remarque :** une fois le client configuré avec un secret (accès confidentiel), le `client_secret` doit aussi être fourni lors de l'authentification avec le mot de passe.

![Password avec client_secret](img_22.png)

---

# Partie 2 : Sécurisation de l'architecture microservices

## 1. `inventory-service`

### 1.1 Création du microservice

Création du microservice qui gère les produits.

![Création de inventory-service](img_23.png)

### 1.2 Configuration initiale de la sécurité

La sécurité est configurée avec un bean `SecurityFilterChain`, ainsi que la configuration **CORS** pour autoriser les appels depuis le frontend Angular.

Tests :

![Test 1](img_24.png)

![Test 2](img_25.png)

### 1.3 Frontend Angular

Création de l'application Angular qui consomme l'API.

![Application Angular](img_26.png)

---

## 2. Sécurisation du backend

### 2.1 Spring Security en Resource Server

- Création du realm, du client, des utilisateurs et des rôles dans Keycloak.
- Configuration de Spring Security comme **OAuth2 Resource Server** utilisant les **JWT**, avec la configuration par défaut.

### 2.2 Tests d'authentification

**Avec le mot de passe**

![Test Password](img_56.png)

**Avec le Refresh Token**

![Test Refresh Token](img_57.png)

**Avec Client ID et Client Secret**

![Test Client Credentials](img_29.png)

### 2.3 Récupération de l'utilisateur authentifié

Spring Security permet de récupérer les informations de l'utilisateur courant à partir du JWT.

![Utilisateur authentifié](img_31.png)

### 2.4 Récupération des produits avec un JWT

![Appel de l'API avec JWT](img_30.png)

### 2.5 Conversion des rôles Keycloak : `JwtAuthConverter`

Par défaut, Spring ne reconnaît pas les rôles contenus dans le JWT de Keycloak. Un `JwtAuthConverter` a été ajouté : il transforme le JWT en `JwtAuthenticationToken` en ajoutant les rôles Keycloak aux autorités Spring Security.

![JwtAuthConverter](img_32.png)

### 2.6 Autorisation par rôle sur les endpoints

Des rôles sont exigés sur les endpoints. Tests :

-  **Accès refusé** : endpoint nécessitant le rôle `ADMIN`, avec un JWT d'un utilisateur qui n'a que le rôle `USER`.

![Accès refusé](img_34.png)

-  **Accès accepté** : endpoint nécessitant le rôle `ADMIN`, avec un JWT d'un utilisateur qui possède les rôles `USER` et `ADMIN`.

![Accès accepté](img_35.png)

---

## 3. Sécurisation du frontend Angular

### 3.1 Installation

```bash
npm install keycloak-angular@21 keycloak-js
```

### 3.2 Configuration

- Configuration de la communication entre Keycloak et Angular dans `app.module.ts`.
- Création d'un **guard** qui vérifie que l'utilisateur est authentifié et possède les rôles requis avant d'accéder à une route.

### 3.3 Tests

![Test frontend 1](img_37.png)

![Test frontend 2](img_38.png)

---

## 4. Personnalisation de Keycloak

### 4.1 Page de login

Activation de l'inscription (*register*), de l'authentification par email ou username, du mot de passe oublié (*forgot password*) et de « se souvenir de moi » (*remember me*).

![Page de login 1](img_39.png)

![Page de login 2](img_40.png)

### 4.2 Rôle par défaut pour les nouveaux utilisateurs

Chaque nouvel utilisateur qui s'inscrit reçoit automatiquement le rôle `USER`.

![Rôle par défaut 1](img_41.png)

![Rôle par défaut 2](img_42.png)

`USER3` peut accéder à la page `customers` car il a reçu le rôle `USER` par défaut.

![Accès de USER3](img_43.png)

### 4.3 Double authentification (2FA)

![2FA 1](img_44.png)

![2FA 2](img_45.png)

### 4.4 Politique de mot de passe

Définition de règles de complexité pour les mots de passe.

![Politique de mot de passe 1](img_46.png)

![Politique de mot de passe 2](img_47.png)

### 4.5 Fournisseurs d'identité (Google, Facebook)

Ajout de l'authentification via des providers externes.

![Identity providers](img_51.png)

---

## 5. `order-service`

### 5.1 Création du microservice

![order-service 1](img_48.png)

![order-service 2](img_49.png)

### 5.2 Communication avec `inventory-service` via OpenFeign

`OpenFeign` permet à `order-service` d'appeler `inventory-service` de façon déclarative.

![OpenFeign 1](img_52.png)

![OpenFeign 2](img_53.png)

![OpenFeign 3](img_54.png)

### 5.3 Sécurisation avec Keycloak

![Sécurité order-service 1](img_55.png)

![Sécurité order-service 2](img_58.png)

![Sécurité order-service 3](img_59.png)

### 5.4 Page `orders` dans Angular

![Page orders](img_60.png)

### 5.5 Intercepteur OpenFeign

Création d'un intercepteur OpenFeign qui transmet le token de `order-service` vers `inventory-service`, afin que ce dernier accepte la requête et retourne les produits.

![Intercepteur 1](img_62.png)

![Intercepteur 2](img_64.png)

---