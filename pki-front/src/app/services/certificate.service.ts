import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom, Observable } from 'rxjs';
import { Certificate } from '../model/certificate.js';
import { KeycloakService } from './keycloak.service';



@Injectable({
  providedIn: 'root'
})
export class CertificateService {
  private baseUrl = 'https://localhost:8443';

  constructor(private http: HttpClient, private keycloakService: KeycloakService) { }

  issueRootCertificate(certificate: Certificate): Observable<string> {
    const token = this.keycloakService.getToken();
    const headers = new HttpHeaders().set('Authorization', 'Bearer ' + token);
    return this.http.post<string>(this.baseUrl + '/issueRootCertificate', certificate, {headers, responseType: 'text' as 'json' });
  }

  async getCertificates(): Promise<Certificate[]> {
  const token = await this.keycloakService.getValidToken();
  const headers = new HttpHeaders().set('Authorization', 'Bearer ' + token);
  return await firstValueFrom(
    this.http.get<Certificate[]>(this.baseUrl + '/getCertificates', { headers })
  );
}

  issueCertificate(payload: { certificate: Certificate; issuerSerialNumber: string }): Observable<string> {
    const token = this.keycloakService.getToken();
    const headers = new HttpHeaders().set('Authorization', 'Bearer ' + token);

    return this.http.post<string>(this.baseUrl + '/issueCertificate', payload, { headers, responseType: 'text' as 'json' });
  }

  getValidCAs(): Observable<Certificate[]> {
    const token = this.keycloakService.getToken();
    const headers = new HttpHeaders().set('Authorization', 'Bearer ' + token);
    return this.http.get<Certificate[]>(this.baseUrl + '/getValidCAs', {headers});
  }

  downloadCertificate(serialNumber: string): Observable<string> {
  const token = this.keycloakService.getToken();
  const headers = new HttpHeaders().set('Authorization', 'Bearer ' + token);

  return this.http.post(`${this.baseUrl}/download/${serialNumber}`, {}, {
    headers,
    responseType: 'text'  
  });
}


}
