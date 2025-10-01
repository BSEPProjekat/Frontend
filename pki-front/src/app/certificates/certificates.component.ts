import { Component, OnInit } from '@angular/core';
import { CertificateService } from '../services/certificate.service';
import { Certificate } from '../model/certificate';

@Component({
  selector: 'app-certificates',
  templateUrl: './certificates.component.html'
})
export class CertificatesComponent implements OnInit {
  certificates: Certificate[] = [];
  loading = true;

  constructor(private certificateService: CertificateService) {}

  ngOnInit(): void {
    this.certificateService.getRootCertificates().subscribe({
      next: (data) => {
        this.certificates = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Greška pri učitavanju sertifikata', err);
        this.loading = false;
      }
    });
  }
}