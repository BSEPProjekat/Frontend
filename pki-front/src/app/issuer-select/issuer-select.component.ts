import { Component, OnInit } from '@angular/core';
import { Certificate } from '../model/certificate';
import { CertificateService } from '../services/certificate.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-issuer-select',
  templateUrl: './issuer-select.component.html'
})
export class IssuerSelectComponent implements OnInit {
  certificates: Certificate[] = [];
  loading = true;
  certificateData: any = null;
  selectedIssuer: Certificate | null = null;

  constructor(private certificateService: CertificateService, private router: Router) {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state) {
      this.certificateData = navigation.extras.state['certificateData'];
    }
  }

  ngOnInit(): void {
    this.certificateService.getRootCertificates().subscribe({
      next: (data) => {
        this.certificates = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error while loading certificates', err);
        this.loading = false;
      }
    });
  }

  onIssuerSelected(certificate: Certificate) {
    this.selectedIssuer = certificate;
  }

  onConfirm() {
    if (!this.selectedIssuer) return;

    const payload = {
      certificate: this.certificateData,
      issuerSerialNumber: this.selectedIssuer.serialNumber
    };

    this.certificateService.issueCertificate(payload).subscribe({
      next: () => {
        alert('Certificate successfully issued!');
        this.router.navigate(['/certificates']); // ili gde želiš
      },
      error: (err) => {
        console.error('Error issuing certificate:', err);
        alert('Failed to issue certificate.');
      }
    });
  }
}
