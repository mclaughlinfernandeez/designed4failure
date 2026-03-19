export interface AuditEntry {
  id: string;
  entity: string;
  origin: string;
  activity: string;
  hash: string;
  timestamp: string;
}

export interface GPRSData {
  prs: number;
  phs: number;
  gprs: number;
  markers: {
    rsid: string;
    variant: string;
    effectSize: number;
    listing: string;
    description: string;
  }[];
}

export interface SecurityStatus {
  pqcEnabled: boolean;
  enclaveActive: boolean;
  auditImmutable: boolean;
  lastShredded: string | null;
}
