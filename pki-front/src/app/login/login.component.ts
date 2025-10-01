import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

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

  constructor(private authService: AuthService, private router: Router) {}

  onLogin() {
    if(!this.captchaResolved) return;
    this.authService.login(this.username, this.password).subscribe({
      next: token => {
        this.authService.saveToken(token);
        this.router.navigate(['/home'])
        alert('Login successful!');
      },
      error: err => {
        alert('Login failed!');
      }
    });
  }

  resolved(captchaResponse: string){
    this.captcha = captchaResponse;
    console.log('resolved captcha with response: ' + this.captcha)
    this.captchaResolved = true;
  }
}
