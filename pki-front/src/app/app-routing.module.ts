import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { AuthGuard } from './guards/auth.guard';
import { IssueCertificateComponent } from './issue-certificate/issue-certificate.component';
import { CertificatesComponent } from './certificates/certificates.component';
import { IssuerSelectComponent } from './issuer-select/issuer-select.component';

const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'login', component: LoginComponent, canActivate: [AuthGuard] },
  { path: 'issueCertificate', component: IssueCertificateComponent },  
  {path: 'certificates', component: CertificatesComponent},
  {path: 'selectIssuers', component: IssuerSelectComponent},

  { path: '', redirectTo: '/login', pathMatch: 'full' }, 
  { path: '**', redirectTo: '/login' },
                   
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
