import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Certificate } from '../model/certificate';



@Injectable({
  providedIn: 'root'
})
export class CertificateService {
  private baseUrl = 'http://localhost:8080';

  constructor(private http: HttpClient) { }

  issueRootCertificate(certificate: Certificate): Observable<string> {
    const token = localStorage.getItem('jwtToken');
    const headers = new HttpHeaders().set('Authorization', 'Bearer ' + token);
    return this.http.post<string>(this.baseUrl + '/issueRootCertificate', certificate, {headers, responseType: 'text' as 'json' });
  }

  getCertificates(): Observable<Certificate[]> {
    const token = localStorage.getItem('jwtToken');
    const headers = new HttpHeaders().set('Authorization', 'Bearer ' + token);
    return this.http.get<Certificate[]>(this.baseUrl + '/getCertificates', {headers});
  }

  issueCertificate(payload: { certificate: Certificate; issuerSerialNumber: string }): Observable<string> {
    const token = localStorage.getItem('jwtToken');
    const headers = new HttpHeaders().set('Authorization', 'Bearer ' + token);

    return this.http.post<string>(this.baseUrl + '/issueCertificate', payload, { headers, responseType: 'text' as 'json' });
  }

  getValidCAs(): Observable<Certificate[]> {
    const token = localStorage.getItem('jwtToken');
    const headers = new HttpHeaders().set('Authorization', 'Bearer ' + token);
    return this.http.get<Certificate[]>(this.baseUrl + '/getValidCAs', {headers});
  }

  downloadCertificate(serialNumber: string): Observable<string> {
  const token = localStorage.getItem('jwtToken');
  const headers = new HttpHeaders().set('Authorization', 'Bearer ' + token);

  return this.http.post(`${this.baseUrl}/download/${serialNumber}`, {}, {
    headers,
    responseType: 'text'  // ← umesto 'json'
  });
}


}
