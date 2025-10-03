import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { DatePipe } from '@angular/common';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RecaptchaModule } from 'ng-recaptcha';
import { HomeComponent } from './home/home.component';
import { IssueCertificateComponent } from './issue-certificate/issue-certificate.component';
import { ReactiveFormsModule } from '@angular/forms';
import { CertificatesComponent } from './certificates/certificates.component';
import { CertificateDetailsComponent } from './certificate-details/certificate-details.component';
import { IssuerSelectComponent } from './issuer-select/issuer-select.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    HomeComponent,
    IssueCertificateComponent,
    CertificatesComponent,
    CertificateDetailsComponent,
    IssuerSelectComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    RecaptchaModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
