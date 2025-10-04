import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Certificate } from '../model/certificate';

@Component({
  selector: 'app-certificate-details',
  templateUrl: './certificate-details.component.html',
  styleUrls: ['./certificate-details.component.css']
})
export class CertificateDetailsComponent {
  @Input() certificates: Certificate[] = [];
  @Input() showSelectButton: boolean = false;   
  @Input() showDownloadButton: boolean = false;
  @Output() selectCertificate = new EventEmitter<Certificate>();

  onSelect(certificate: Certificate) {
    this.selectCertificate.emit(certificate);
  }
  onDownload(certificate: Certificate) {
    this.selectCertificate.emit(certificate)
  }
}