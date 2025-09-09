import React, { useCallback } from 'react';
import { Upload, FileText, Image } from 'lucide-react';

interface UploadAreaProps {
  onFileUpload: (file: File) => void;
  isProcessing: boolean;
}

const UploadArea: React.FC<UploadAreaProps> = ({ onFileUpload, isProcessing }) => {
  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    const validFile = files.find(file => 
      file.type.startsWith('image/') || file.type === 'application/pdf'
    );
    
    if (validFile) {
      onFileUpload(validFile);
    }
  }, [onFileUpload]);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileUpload(file);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
            <FileText className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">MedXtract</h1>
          <p className="text-xl text-gray-600 mb-6">
            Upload medical reports for intelligent analysis and extraction
          </p>
        </div>

        <div
          className={`border-2 border-dashed border-blue-300 rounded-2xl p-12 text-center transition-all duration-200 ${
            isProcessing ? 'bg-blue-50 opacity-75' : 'bg-white hover:border-blue-400 hover:bg-blue-50'
          }`}
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
        >
          {isProcessing ? (
            <div className="space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full animate-pulse">
                <Upload className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <p className="text-lg font-medium text-gray-700">Processing your file...</p>
                <p className="text-gray-500">Extracting text and analyzing medical data</p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex justify-center space-x-4 mb-6">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg">
                  <FileText className="w-6 h-6 text-blue-600" />
                </div>
                <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg">
                  <Image className="w-6 h-6 text-green-600" />
                </div>
              </div>
              
              <p className="text-xl font-medium text-gray-700">
                Drop your medical report here
              </p>
              <p className="text-gray-500 mb-6">
                Supports PDF files and images (JPG, PNG)
              </p>
              
              <label className="inline-block">
                <input
                  type="file"
                  accept=".pdf,image/*"
                  onChange={handleFileInput}
                  className="sr-only"
                />
                <span className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors cursor-pointer inline-block">
                  Choose File
                </span>
              </label>
            </div>
          )}
        </div>

        <div className="mt-8 p-6 bg-yellow-50 border border-yellow-200 rounded-xl">
          <p className="text-sm text-yellow-800">
            <strong>Medical Disclaimer:</strong> This app provides educational summaries only. 
            It is not a medical diagnosis. Always consult with qualified healthcare providers 
            for medical interpretation and decisions.
          </p>
        </div>
      </div>
    </div>
  );
};

export default UploadArea;