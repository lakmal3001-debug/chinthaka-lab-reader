import React, { useState } from 'react';
import { MedicalReport } from './types/medicalTypes';
import { processFile } from './utils/ocrProcessor';
import { parseLabResults, extractImpressions, generatePatientSummary, generateClinicianSummary } from './utils/medicalParser';
import UploadArea from './components/UploadArea';
import ResultsPage from './components/ResultsPage';

function App() {
  const [currentReport, setCurrentReport] = useState<MedicalReport | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileUpload = async (file: File) => {
    setIsProcessing(true);
    
    try {
      // Simulate OCR processing
      const extractedText = await processFile(file);
      
      // Parse the extracted text
      const labResults = parseLabResults(extractedText);
      const impressions = extractImpressions(extractedText);
      
      // Generate summaries
      const patientSummary = generatePatientSummary(labResults, impressions);
      const clinicianSummary = generateClinicianSummary(labResults, impressions);
      
      // Create the medical report
      const report: MedicalReport = {
        id: Math.random().toString(36).substr(2, 9),
        fileName: file.name,
        uploadDate: new Date(),
        extractedText,
        labResults,
        impressions,
        patientSummary,
        clinicianSummary
      };
      
      setCurrentReport(report);
    } catch (error) {
      console.error('Error processing file:', error);
      // In a real app, you would show an error message to the user
    } finally {
      setIsProcessing(false);
    }
  };

  const handleBack = () => {
    setCurrentReport(null);
  };

  const handleDelete = () => {
    setCurrentReport(null);
  };

  if (currentReport) {
    return (
      <ResultsPage
        report={currentReport}
        onBack={handleBack}
        onDelete={handleDelete}
      />
    );
  }

  return (
    <UploadArea
      onFileUpload={handleFileUpload}
      isProcessing={isProcessing}
    />
  );
}

export default App;