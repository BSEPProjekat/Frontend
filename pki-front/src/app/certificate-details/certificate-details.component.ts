import { Component, Input } from '@angular/core';
import { Certificate } from '../model/certificate';

@Component({
  selector: 'app-certificate-details',
  templateUrl: './certificate-details.component.html',
  styleUrls: ['./certificate-details.component.css']
})
export class CertificateDetailsComponent {
  @Input() certificates: Certificate[] = [];
}
