export interface Certificate {
  alias: string;
  commonName: string;
  surname: string;
  givenName: string;
  organization: string;
  organizationalUnit: string;
  country: string;        
  email: string;
  startDate: string;      
  endDate: string;
  publicKey: string; 
  serialNumber: string;
  isCA: boolean;
  keyUsage: string;        
}
