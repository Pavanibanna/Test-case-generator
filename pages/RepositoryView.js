import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Zap, FileText, CheckCircle } from 'lucide-react';
import FileExplorer from '../components/FileExplorer';
import TestCaseGenerator from './TestCaseGenerator';

const RepositoryView = () => {
  const { owner, repo } = useParams();
  const navigate = useNavigate();
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [showGenerator, setShowGenerator] = useState(false);

  const handleFileSelect = (file) => {
    setSelectedFiles(prev => {
      const exists = prev.find(f => f.path === file.path);
      if (exists) {
        return prev.filter(f => f.path !== file.path);
      } else {
        return [...prev, file];
      }
    });
  };

  const handleGenerateTests = () => {
    if (selectedFiles.length === 0) {
      return;
    }
    setShowGenerator(true);
  };

  const handleBack = () => {
    if (showGenerator) {
      setShowGenerator(false);
    } else {
      navigate('/');
    }
  };

  if (showGenerator) {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <button
            onClick={handleBack}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Files</span>
          </button>
        </div>
        
        <TestCaseGenerator 
          selectedFiles={selectedFiles}
          repositoryInfo={{ owner, repo }}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={handleBack}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Repositories</span>
          </button>
        </div>
        
        <div className="text-right">
          <h1 className="text-2xl font-bold text-gray-900">
            {owner}/{repo}
          </h1>
          <p className="text-gray-600">Select files to generate test cases</p>
        </div>
      </div>

      {/* File Selection */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <FileExplorer 
          onFilesSelected={handleFileSelect}
          selectedFiles={selectedFiles}
        />

        {/* Selected Files Summary */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Selected Files</h3>
            <span className="text-sm text-gray-500">
              {selectedFiles.length} selected
            </span>
          </div>

          {selectedFiles.length === 0 ? (
            <div className="text-center py-8">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No files selected</p>
              <p className="text-sm text-gray-500 mt-1">
                Select files from the explorer to generate test cases
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {selectedFiles.map(file => (
                  <div key={file.path} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm font-medium text-gray-900">
                        {file.name}
                      </span>
                    </div>
                    <span className="text-xs text-gray-500">
                      {file.size ? `${(file.size / 1024).toFixed(1)} KB` : ''}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-gray-200">
                <button
                  onClick={handleGenerateTests}
                  disabled={selectedFiles.length === 0}
                  className="btn-primary w-full flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Zap className="w-4 h-4" />
                  <span>Generate Test Cases ({selectedFiles.length} files)</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Instructions */}
      {selectedFiles.length === 0 && (
        <div className="card bg-blue-50 border-blue-200">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">How to Generate Test Cases</h3>
          <div className="space-y-2 text-sm text-blue-800">
            <p>1. Browse through your repository files using the file explorer</p>
            <p>2. Click on code files to select them for test generation</p>
            <p>3. Selected files will appear in the summary panel</p>
            <p>4. Click "Generate Test Cases" to create AI-powered test suggestions</p>
            <p>5. Review the test case summaries and generate specific test code</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default RepositoryView; 