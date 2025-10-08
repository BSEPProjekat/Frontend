import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { KeycloakService } from '../services/keycloak.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username: string = ""
  password: string = ""
  captcha: string = ""
  captchaResolved: boolean = false;

  constructor(private keycloakService: KeycloakService, private router: Router) {}

  onLogin() {
    if (!this.captchaResolved) {
      alert('Please complete the CAPTCHA before logging in.');
      return;
    }

    this.keycloakService.login();
  }

  onLogout() {
    this.keycloakService.logout();
  }

  resolved(captchaResponse: string){
    this.captcha = captchaResponse;
    console.log('resolved captcha with response: ' + this.captcha)
    this.captchaResolved = true;
  }
}
