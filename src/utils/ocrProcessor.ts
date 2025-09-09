import { MedicalReport, LabResult } from '../types/medicalTypes';

// Simulated OCR processing - in a real app, this would use actual OCR APIs
export const processFile = async (file: File): Promise<string> => {
  // Simulate processing delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Return sample extracted text based on file name or type
  const fileName = file.name.toLowerCase();
  
  if (fileName.includes('cbc') || fileName.includes('blood')) {
    return `
COMPLETE BLOOD COUNT (CBC)
Patient: John Doe
Date: ${new Date().toLocaleDateString()}

Test Results:
Hemoglobin: 13.5 g/dL (Normal: 12.0-16.0)
Hematocrit: 40.2% (Normal: 36.0-46.0)
WBC Count: 8,200 /μL (Normal: 4,500-11,000)
RBC Count: 4.8 million/μL (Normal: 4.2-5.4)
Platelet Count: 350,000 /μL (Normal: 150,000-450,000)
Glucose: 95 mg/dL (Normal: 70-100)
Cholesterol Total: 220 mg/dL (Normal: <200)
HDL Cholesterol: 45 mg/dL (Normal: >40)
LDL Cholesterol: 140 mg/dL (Normal: <100)

IMPRESSION: Blood work shows elevated cholesterol levels. Patient counseled on dietary modifications.
`;
  }
  
  if (fileName.includes('ecg') || fileName.includes('ekg')) {
    return `
ELECTROCARDIOGRAM (ECG) REPORT
Patient: Jane Smith
Date: ${new Date().toLocaleDateString()}

Heart Rate: 78 bpm (Normal: 60-100)
PR Interval: 160 ms (Normal: 120-200)
QRS Duration: 90 ms (Normal: 80-120)
QT Interval: 420 ms (Normal: 350-440)

Rhythm Analysis:
- Normal sinus rhythm
- No acute ST changes
- No pathological Q waves

IMPRESSION: Normal ECG. No acute cardiac abnormalities detected.
`;
  }
  
  // Default sample text
  return `
LABORATORY REPORT
Patient: Sample Patient
Date: ${new Date().toLocaleDateString()}

BASIC METABOLIC PANEL
Sodium: 140 mEq/L (Normal: 136-145)
Potassium: 4.0 mEq/L (Normal: 3.5-5.1)
Chloride: 102 mEq/L (Normal: 98-107)
CO2: 24 mEq/L (Normal: 22-28)
BUN: 18 mg/dL (Normal: 7-20)
Creatinine: 1.0 mg/dL (Normal: 0.6-1.2)
Glucose: 110 mg/dL (Normal: 70-100)

IMPRESSION: Basic metabolic panel shows mildly elevated glucose. Otherwise within normal limits.
`;
};