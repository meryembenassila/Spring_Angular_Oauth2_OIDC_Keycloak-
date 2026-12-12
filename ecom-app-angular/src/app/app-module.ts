import { APP_INITIALIZER, NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Products } from './ui/products/products';
import { Customers } from './ui/cutsomers/customers.component';
import { HTTP_INTERCEPTORS, HttpClient, HttpClientModule } from '@angular/common/http';
import { KeycloakBearerInterceptor, KeycloakService } from 'keycloak-angular';
import { Orders } from './ui/orders/orders';
import { OrdersDetails } from './ui/orders-details/orders-details';
//initialise Keycloak dans Angular.
function initializeKeycloak(keycloak: KeycloakService) {
  return () =>
    keycloak.init({
      config: {
        url: 'http://localhost:8080',
        realm: 'glsid-realme-enset',
        clientId: 'app-test',
      },
      initOptions: {
        onLoad: 'check-sso',
        silentCheckSsoRedirectUri: window.location.origin + '/assets/silent-check-sso.html',
        //!! creé ce fichier html
      },
    });
}

@NgModule({
  declarations: [App, Products, Customers, Orders, OrdersDetails],
  imports: [BrowserModule, AppRoutingModule, HttpClientModule],
  providers: [
    provideBrowserGlobalErrorListeners(),
    KeycloakService,

    {
      provide: APP_INITIALIZER, //demande à Angular d'exécuter une fonction pendant l'initialisation de l'application.
      useFactory: initializeKeycloak, //la fonction qui prépare l'initialisation de Keycloak.
      multi: true, //ermet d'associer plusieurs fonctions d'initialisation au même  APP_INITIALIZER.
      deps: [KeycloakService], //: indique qu'Angular doit injecter KeycloakService comme dépendance de initializeKeycloak
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: KeycloakBearerInterceptor,
      multi: true,
    },
    provideClientHydration(withEventReplay()),
  ],
  bootstrap: [App],
})
export class AppModule {}
