import React from 'react';
import { FileText } from 'lucide-react';

interface ImpressionsSectionProps {
  impressions: string[];
}

const ImpressionsSection: React.FC<ImpressionsSectionProps> = ({ impressions }) => {
  if (impressions.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
          <FileText className="w-4 h-4 text-indigo-600" />
        </div>
        <h2 className="text-xl font-semibold text-gray-900">Clinical Impressions</h2>
      </div>

      <div className="space-y-4">
        {impressions.map((impression, index) => (
          <div key={index} className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-900 leading-relaxed">
              {impression}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImpressionsSection;