import React from 'react';
import { Download, FileText, Table, Code } from 'lucide-react';
import { MedicalReport } from '../types/medicalTypes';
import { exportToJSON, exportToCSV, exportToFHIR } from '../utils/exportUtils';

interface ExportButtonsProps {
  report: MedicalReport;
}

const ExportButtons: React.FC<ExportButtonsProps> = ({ report }) => {
  const exportOptions = [
    {
      label: 'JSON',
      icon: Code,
      description: 'Complete data structure',
      onClick: () => exportToJSON(report),
      color: 'bg-green-600 hover:bg-green-700'
    },
    {
      label: 'CSV',
      icon: Table,
      description: 'Spreadsheet format',
      onClick: () => exportToCSV(report),
      color: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      label: 'FHIR',
      icon: FileText,
      description: 'Healthcare standard',
      onClick: () => exportToFHIR(report),
      color: 'bg-indigo-600 hover:bg-indigo-700'
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
          <Download className="w-4 h-4 text-green-600" />
        </div>
        <h2 className="text-xl font-semibold text-gray-900">Export Results</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {exportOptions.map((option, index) => {
          const IconComponent = option.icon;
          return (
            <button
              key={index}
              onClick={option.onClick}
              className={`${option.color} text-white p-4 rounded-lg transition-colors flex flex-col items-center space-y-2 hover:shadow-md`}
            >
              <IconComponent className="w-6 h-6" />
              <span className="font-medium">{option.label}</span>
              <span className="text-xs opacity-90 text-center">{option.description}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ExportButtons;