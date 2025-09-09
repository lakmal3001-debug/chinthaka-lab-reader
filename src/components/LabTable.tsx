import React from 'react';
import { AlertTriangle, CheckCircle, AlertCircle } from 'lucide-react';
import { LabResult } from '../types/medicalTypes';

interface LabTableProps {
  results: LabResult[];
}

const LabTable: React.FC<LabTableProps> = ({ results }) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Normal':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'High':
        return <AlertTriangle className="w-4 h-4 text-red-600" />;
      case 'Low':
        return <AlertTriangle className="w-4 h-4 text-blue-600" />;
      default:
        return <AlertCircle className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Normal':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'High':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'Low':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900">Laboratory Results</h2>
        <p className="text-sm text-gray-600 mt-1">
          {results.length} test results analyzed
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Test Name
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Result
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Reference Range
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {results.map((result, index) => (
              <tr key={result.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                  {result.name}
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">
                  <span className="font-semibold">{result.value}</span>
                  {result.unit && <span className="text-gray-600 ml-1">{result.unit}</span>}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {result.referenceRange || 'Not available'}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(result.status)}
                    <span className={`px-3 py-1 text-xs font-medium rounded-full border ${getStatusColor(result.status)}`}>
                      {result.status}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LabTable;