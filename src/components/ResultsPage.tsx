import React from 'react';
import { ArrowLeft, Trash2 } from 'lucide-react';
import { MedicalReport } from '../types/medicalTypes';
import SummaryCards from './SummaryCards';
import LabTable from './LabTable';
import ImpressionsSection from './ImpressionsSection';
import ExportButtons from './ExportButtons';

interface ResultsPageProps {
  report: MedicalReport;
  onBack: () => void;
  onDelete: () => void;
}

const ResultsPage: React.FC<ResultsPageProps> = ({ report, onBack, onDelete }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={onBack}
                className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Upload
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Analysis Results</h1>
                <p className="text-sm text-gray-500">
                  File: {report.fileName} • Processed: {report.uploadDate.toLocaleString()}
                </p>
              </div>
            </div>
            <button
              onClick={onDelete}
              className="inline-flex items-center px-3 py-2 border border-red-300 rounded-md shadow-sm bg-white text-sm font-medium text-red-700 hover:bg-red-50 transition-colors"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete Report
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          <SummaryCards report={report} />
          
          {report.labResults.length > 0 && (
            <LabTable results={report.labResults} />
          )}
          
          <ImpressionsSection impressions={report.impressions} />
          
          <ExportButtons report={report} />

          <div className="p-6 bg-yellow-50 border border-yellow-200 rounded-xl">
            <p className="text-sm text-yellow-800">
              <strong>Medical Disclaimer:</strong> This app provides educational summaries only. 
              It is not a medical diagnosis. Always consult with qualified healthcare providers 
              for medical interpretation and decisions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;