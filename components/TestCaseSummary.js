import React from 'react';
import { Zap, Code, TestTube, Play } from 'lucide-react';

const TestCaseSummary = ({ summary, onGenerateCode, isGenerating }) => {
  const getFrameworkIcon = (framework) => {
    const icons = {
      'JUnit': '🧪',
      'Jest': '⚡',
      'Selenium': '🌐',
      'PyTest': '🐍',
      'Mocha': '☕',
      'Cypress': '🌲',
      'Playwright': '🎭',
      'TestNG': '📋',
    };
    return icons[framework] || '🧪';
  };

  const getTypeColor = (type) => {
    const colors = {
      'Unit Test': 'bg-green-100 text-green-800',
      'Integration Test': 'bg-blue-100 text-blue-800',
      'E2E Test': 'bg-purple-100 text-purple-800',
      'API Test': 'bg-orange-100 text-orange-800',
      'UI Test': 'bg-pink-100 text-pink-800',
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="card hover:shadow-lg transition-all duration-200 border-l-4 border-l-primary-500">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 bg-primary-100 rounded-lg">
            <TestTube className="w-5 h-5 text-primary-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 text-lg">
              {summary.name}
            </h3>
            <div className="flex items-center space-x-2 mt-1">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(summary.type)}`}>
                {summary.type}
              </span>
              <span className="text-sm text-gray-500">
                {getFrameworkIcon(summary.framework)} {summary.framework}
              </span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1 text-sm text-gray-500">
            <Code className="w-4 h-4" />
            <span>AI Generated</span>
          </div>
        </div>
      </div>

      <p className="text-gray-600 mb-4 leading-relaxed">
        {summary.description}
      </p>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4 text-sm text-gray-500">
          <div className="flex items-center space-x-1">
            <Zap className="w-4 h-4" />
            <span>Powered by AI</span>
          </div>
        </div>

        <button
          onClick={() => onGenerateCode(summary)}
          disabled={isGenerating}
          className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isGenerating ? (
            <>
              <div className="loading-spinner w-4 h-4"></div>
              <span>Generating...</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4" />
              <span>Generate Code</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default TestCaseSummary; 