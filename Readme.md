# Projet EBancking : Spring_Angular_Oauth2_OIDC_Keycloak

![img.png](img.png)

## Partie 1 : Mise en place de Keycloak et gestion de l'authentification avec OAuth 2.0 / OpenID Connect

### 1. Télécharger Keycloak 19

![img_1.png](img_1.png)


2. **Démarrer Keycloak**
commande : kc.bat start-dev

![img_2.png](img_2.png)

3. **Créer un compte Admin**

![img_3.png](img_3.png)

4. **Créer une Realm**

![img_4.png](img_4.png)

![img_13.png](img_13.png)

5. **Créer un client à sécuriser**

![img_5.png](img_5.png)

6. **Créer des utilisateurs**

- USER1

![img_8.png](img_8.png)

![img_36.png](img_36.png)

- USER2

![img_10.png](img_10.png)

7. **Créer des rôles**

![img_7.png](img_7.png)

![img_6.png](img_6.png)

8. **Affecter les rôles aux utilisateurs**

- USER1

 ![img_11.png](img_11.png)

- USER2

![img_12.png](img_12.png)

9. **Avec PostMan** :


- Tester l'authentification avec le mot de passe
   

   ![img_14.png](img_14.png)

   ![img_15.png](img_15.png)

Résultat :

   ![img_16.png](img_16.png)

- Analyser les contenus des deux JWT Access Token et Refresh Token
   
- JWT Access Token
   
![img_17.png](img_17.png)
   
- Refresh Token
![img_61.png](img_61.png)
   
- Tester l'authentification avec le Refresh Token
   
  ![img_18.png](img_18.png)

- Tester l'authentification avec Client ID et Client Secret
   
  ![img_19.png](img_19.png)

      
  ![img_20.png](img_20.png)

  Résultat:
      
  ![img_21.png](img_21.png)

   Remarque : même si on veut maintenant avec password on doit assigner client-secret
   
   ![img_22.png](img_22.png)
   
 

## Part 2 : Sécuriser une architecture  micro-service Spring Angular avec Keycloak :  
### microservice inventory-service
créer le microservice 
![img_23.png](img_23.png)

on a  configurer  de la sécurité avec securityfilterchain et cross
tester 
![img_24.png](img_24.png)
![img_25.png](img_25.png)

### le frontend  Angular
![img_26.png](img_26.png)

### Sécuriser le backend
on a  créer   realme , client , users , roles
ona configure Spring Security comme Resource Server utilisant JWT avec la config par defaut




   - Tester l'authentification avec le mot de passe

  ![img_56.png](img_56.png)


   - Tester l'authentification avec le Refresh Token

  ![img_57.png](img_57.png)

   - Tester l'authentification avec Client ID et Client Secret

   ![img_29.png](img_29.png)

- récupérer les informations de l'utilisateur actuellement authentifié dans Spring Security

![img_31.png](img_31.png)

 - récupérer  products en utilsant jwt 

![img_30.png](img_30.png)

on a ajouter JwtAuthConverter qui transforme le JWT en JwtAuthenticationToken en ajoutant les rôles Keycloak aux autorités Spring Security.

   ![img_32.png](img_32.png)


puis on a exigé   des roles aux  endpoint 

test 
- acces refusé a un endpoint qui necessite role ADMIN , et le jwt appartient a user  qui continet juste role USER

![img_34.png](img_34.png)

- acces accépté a un endpoint qui necessite role ADMIN , et le jwt appartient a user  qui continet  role USER,ADMIN

![img_35.png](img_35.png)

### Sécuriser le Frontend 

installer  : npm install keycloak-angular@21 keycloak-js
configurer la communication entre keycklock et angular via app(module.ts
cree un gard qui ..
test 
![img_37.png](img_37.png)

![img_38.png](img_38.png)

personaliser le login avec keyclok :
- register , authentification par email or username , forget password , remeber me 
![img_39.png](img_39.png)

![img_40.png](img_40.png)

- assigner a chaque nouveau user qui va s'enregistrer le role user 
![img_41.png](img_41.png)
![img_42.png](img_42.png)
le user 3 peut acceder a cutsomers parce qu'il a recu par defaut le role user 
![img_43.png](img_43.png)
- double authentification 
![img_44.png](img_44.png)
![img_45.png](img_45.png)
- personaliser politique de mot de passe 
![img_46.png](img_46.png)
![img_47.png](img_47.png)
- ajouter des providers(google , facebook ) dans l'authentification
![img_51.png](img_51.png)
### Microservice Order-service
![img_48.png](img_48.png)
![img_49.png](img_49.png)
ona utilser openfeign pour a communication entre order-service et inventory-service
![img_52.png](img_52.png)
![img_53.png](img_53.png)
![img_54.png](img_54.png)
securiser service avec keycklock 
![img_55.png](img_55.png)
![img_58.png](img_58.png)
![img_59.png](img_59.png)
page orders dans angular 
![img_60.png](img_60.png)

créer un interceprteur openfeign pour envoyer le tocken de order-service vers inventory-service afin de recuperer les produits 

![img_62.png](img_62.png)
![img_64.png](img_64.png)


