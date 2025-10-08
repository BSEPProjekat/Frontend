import { Injectable } from '@angular/core';
import Keycloak from 'keycloak-js';

@Injectable({
  providedIn: 'root'
})
export class KeycloakService {
  private keycloak = new Keycloak({
    url: 'http://localhost:8080/',           
    realm: 'pki-realm',                      
    clientId: 'pki-front'                 
  });

  async init(): Promise<void> {
    try {
      await this.keycloak.init({
        onLoad: 'login-required',            
        checkLoginIframe: false
      });
      console.log('Keycloak initialized');
    } catch (err) {
      console.error(' Error initializing Keycloak:', err);
    }
  }

  login(): void {
    if (!this.keycloak) {
      console.error('Keycloak not initialized');
      return;
    }
    this.keycloak.login();
  }

  logout(): void {
    this.keycloak.logout();
  }

  getToken(): string {
  return this.keycloak?.token || '';
}


  isLoggedIn(): boolean {
    return !!this.keycloak.authenticated;
  }
  async getValidToken(): Promise<string> {
  await this.keycloak.updateToken(5); 
  return this.keycloak.token || '';
}


}
