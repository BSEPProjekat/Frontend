import { Component, OnInit } from '@angular/core';
import { CertificateService } from '../services/certificate.service';
import { Certificate } from '../model/certificate';
import { Router } from '@angular/router';

@Component({
  selector: 'app-certificates',
  templateUrl: './certificates.component.html'
})
export class CertificatesComponent implements OnInit {
  certificates: Certificate[] = [];
  loading = true;
  certificateData: any = null;
  selectedCertificate: Certificate | null = null;

  constructor(private certificateService: CertificateService, private router: Router) {}

  ngOnInit(): void {
    this.certificateService.getCertificates().subscribe({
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

  onDownload(certificate: Certificate) {
    this.selectedCertificate = certificate;
    
    this.certificateService.downloadCertificate(this.selectedCertificate.serialNumber).subscribe({
      next: () => {
        alert('Certificate successfully downloaded!');
      },
      error: (err) => {
        console.error('Error downloading certificate:', err);
        alert('Failed to download certificate.');
      }
    });
  }
}