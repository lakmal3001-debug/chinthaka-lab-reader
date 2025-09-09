import { MedicalReport, FHIRBundle, FHIREntry } from '../types/medicalTypes';

export const exportToJSON = (report: MedicalReport): void => {
  const dataStr = JSON.stringify(report, null, 2);
  downloadFile(dataStr, `${report.fileName}_results.json`, 'application/json');
};

export const exportToCSV = (report: MedicalReport): void => {
  const headers = ['Test Name', 'Value', 'Unit', 'Reference Range', 'Status'];
  const csvContent = [
    headers.join(','),
    ...report.labResults.map(result => [
      `"${result.name}"`,
      result.value,
      `"${result.unit || ''}"`,
      `"${result.referenceRange || ''}"`,
      result.status
    ].join(','))
  ].join('\n');
  
  downloadFile(csvContent, `${report.fileName}_results.csv`, 'text/csv');
};

export const exportToFHIR = (report: MedicalReport): void => {
  const bundle: FHIRBundle = {
    resourceType: 'Bundle',
    id: report.id,
    type: 'document',
    timestamp: new Date().toISOString(),
    entry: report.labResults.map((result): FHIREntry => ({
      resource: {
        resourceType: 'Observation',
        id: result.id,
        status: 'final',
        code: {
          text: result.name
        },
        valueQuantity: typeof result.value === 'number' ? {
          value: result.value,
          unit: result.unit || ''
        } : undefined,
        referenceRange: result.referenceRange ? [{
          text: result.referenceRange
        }] : undefined,
        interpretation: [{
          text: result.status
        }]
      }
    }))
  };
  
  const dataStr = JSON.stringify(bundle, null, 2);
  downloadFile(dataStr, `${report.fileName}_fhir.json`, 'application/json');
};

const downloadFile = (content: string, fileName: string, contentType: string): void => {
  const blob = new Blob([content], { type: contentType });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};