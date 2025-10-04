import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Certificate } from '../model/certificate';
import { CertificateService } from '../services/certificate.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-issue-certificate',
  templateUrl: './issue-certificate.component.html',
  styleUrls: ['./issue-certificate.component.css']
})
export class IssueCertificateComponent {
  certificateForm: FormGroup;
  types = ['self-signed', 'regular'];
  selectedType: string = '';

  constructor(private fb: FormBuilder, private certificateService: CertificateService, private router: Router) {
    this.certificateForm = this.fb.group({
  alias: ['', Validators.required],
  commonName: ['', Validators.required],
  surname: [''],
  givenName: [''],
  organization: ['', Validators.required],
  organizationalUnit: [''],
  country: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(2)]],
  email: ['', [Validators.required, Validators.email]],
  startDate: ['', Validators.required],
  endDate: ['', Validators.required],
  isCA: [false]   
});

  }

  onSubmit() {
  if (this.selectedType === 'self-signed') {
    this.certificateForm.patchValue({ isCA: true });
    const data: Certificate = this.certificateForm.value as Certificate;
    this.certificateService.issueRootCertificate(data).subscribe({
      next: (resp) => {
        console.log('Server response:', resp);
        this.router.navigate(['/home']); 
        alert('Certificate successfully issued!');
      },
      error: (err) => {
        console.error('Error issuing certificate:', err);
        alert('Failed to issue certificate.');
      }
    });
  } else if (this.selectedType === 'regular') {
    this.router.navigate(['/selectIssuers'], {
      state: { certificateData: this.certificateForm.value }
    });
  }
}


}
