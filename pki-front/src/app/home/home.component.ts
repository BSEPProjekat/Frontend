import { Component } from '@angular/core';
import { KeycloakService } from '../services/keycloak.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})

export class HomeComponent {
  constructor(private keycloakService: KeycloakService, private router: Router) {}
  
  onLogout() {
    this.keycloakService.logout();
    this.router.navigate(['/login']);
  }
  onCertificates() {
    this.router.navigate(['/certificates']);
  }
}
