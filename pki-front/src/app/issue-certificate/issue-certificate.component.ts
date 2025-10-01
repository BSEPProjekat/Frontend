import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Certificate } from '../model/certificate';
import { CertificateService } from '../services/certificate.service';

@Component({
  selector: 'app-issue-certificate',
  templateUrl: './issue-certificate.component.html',
  styleUrls: ['./issue-certificate.component.css']
})
export class IssueCertificateComponent {
  certificateForm: FormGroup;
  types = ['root-ca', 'ca', 'end-entity'];

  constructor(private fb: FormBuilder, private certificateService: CertificateService) {
    this.certificateForm = this.fb.group({
      type: ['', Validators.required],
      alias: ['', Validators.required],
      commonName: ['', Validators.required],
      surname: ['', Validators.required],
      givenName: ['', Validators.required],
      organization: ['', Validators.required],
      organizationalUnit: ['', Validators.required],
      country: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required]
    });
  }

  onSubmit() {
  if (this.certificateForm.valid) {
    const data: Certificate = this.certificateForm.value as Certificate;

    this.certificateService.issueCertificate(data).subscribe({
      next: (resp) => {
        console.log('Server response:', resp);
        alert('Certificate successfully issued!');
      },
      error: (err) => {
        console.error('Error issuing certificate:', err);
        alert('Failed to issue certificate.');
      }
    });
  }
}

}
