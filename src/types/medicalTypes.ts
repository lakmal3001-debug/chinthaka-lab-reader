export interface LabResult {
  id: string;
  name: string;
  value: string | number;
  unit?: string;
  referenceRange?: string;
  status: 'Normal' | 'High' | 'Low' | 'Unknown';
}

export interface MedicalReport {
  id: string;
  fileName: string;
  uploadDate: Date;
  extractedText: string;
  labResults: LabResult[];
  impressions: string[];
  patientSummary: string;
  clinicianSummary: string;
}

export interface FHIRBundle {
  resourceType: 'Bundle';
  id: string;
  type: 'document';
  timestamp: string;
  entry: FHIREntry[];
}

export interface FHIREntry {
  resource: {
    resourceType: 'DiagnosticReport' | 'Observation';
    id: string;
    status: string;
    code: {
      text: string;
    };
    valueQuantity?: {
      value: number;
      unit: string;
    };
    referenceRange?: Array<{
      text: string;
    }>;
    interpretation?: Array<{
      text: string;
    }>;
  };
}