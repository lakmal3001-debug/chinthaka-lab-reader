import React from 'react';
import { Activity, User, Stethoscope } from 'lucide-react';
import { MedicalReport } from '../types/medicalTypes';

interface SummaryCardsProps {
  report: MedicalReport;
}

const SummaryCards: React.FC<SummaryCardsProps> = ({ report }) => {
  const normalCount = report.labResults.filter(r => r.status === 'Normal').length;
  const abnormalCount = report.labResults.filter(r => r.status === 'High' || r.status === 'Low').length;
  const totalCount = report.labResults.length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Test Results</p>
            <p className="text-2xl font-bold text-gray-900">{totalCount}</p>
            <p className="text-sm text-gray-500">
              {normalCount} normal • {abnormalCount} flagged
            </p>
          </div>
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <Activity className="w-6 h-6 text-blue-600" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
        <div className="flex items-start space-x-3">
          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
            <User className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600 mb-2">Patient Summary</p>
            <p className="text-sm text-gray-700 leading-relaxed">{report.patientSummary}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
        <div className="flex items-start space-x-3">
          <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
            <Stethoscope className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600 mb-2">Clinical Summary</p>
            <p className="text-sm text-gray-700 leading-relaxed">{report.clinicianSummary}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SummaryCards;