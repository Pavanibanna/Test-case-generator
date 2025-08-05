import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Copy, Check, ExternalLink, Github } from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism';
import toast from 'react-hot-toast';

const TestCodeViewer = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { testCode, testCase, prInfo } = location.state || {};

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(testCode);
      toast.success('Code copied to clipboard!');
    } catch (error) {
      toast.error('Failed to copy code');
    }
  };

  const getLanguageFromFramework = (framework) => {
    const languageMap = {
      'JUnit': 'java',
      'Jest': 'javascript',
      'Selenium': 'python',
      'PyTest': 'python',
      'Mocha': 'javascript',
      'Cypress': 'javascript',
      'Playwright': 'javascript',
      'TestNG': 'java',
    };
    return languageMap[framework] || 'java';
  };

  if (!testCode) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          No test code available
        </h2>
        <p className="text-gray-600 mb-4">
          Please generate test code first to view it here.
        </p>
        <button
          onClick={() => navigate('/')}
          className="btn-primary"
        >
          Go to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/')}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </button>
        
        <div className="text-right">
          <h1 className="text-2xl font-bold text-gray-900">Generated Test Code</h1>
          <p className="text-gray-600">
            {testCase?.name} - {testCase?.framework}
          </p>
        </div>
      </div>

      {/* Test Case Info */}
      {testCase && (
        <div className="card">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {testCase.name}
              </h3>
              <div className="space-y-1 text-sm text-gray-600">
                <p><strong>Type:</strong> {testCase.type}</p>
                <p><strong>Framework:</strong> {testCase.framework}</p>
                <p><strong>Description:</strong> {testCase.description}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={handleCopyCode}
                className="btn-secondary flex items-center space-x-2"
              >
                <Copy className="w-4 h-4" />
                <span>Copy Code</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Generated Code */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Generated Test Code
          </h3>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <span>{testCase?.framework || 'Test Framework'}</span>
          </div>
        </div>

        <div className="relative">
          <SyntaxHighlighter
            language={getLanguageFromFramework(testCase?.framework)}
            style={tomorrow}
            customStyle={{
              margin: 0,
              borderRadius: '8px',
              fontSize: '14px',
              lineHeight: '1.5',
            }}
            showLineNumbers={true}
          >
            {testCode}
          </SyntaxHighlighter>
        </div>
      </div>

      {/* Pull Request Info */}
      {prInfo && (
        <div className="card bg-green-50 border-green-200">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-lg font-semibold text-green-900 mb-2">
                Pull Request Created Successfully! 🎉
              </h3>
              <div className="space-y-2 text-sm text-green-800">
                <p><strong>Branch:</strong> {prInfo.branch}</p>
                <p><strong>PR Title:</strong> {prInfo.pullRequest?.title}</p>
                <p><strong>Status:</strong> Ready for review</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <a
                href={prInfo.pullRequest?.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex items-center space-x-2"
              >
                <Github className="w-4 h-4" />
                <span>View PR</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Next Steps */}
      <div className="card bg-blue-50 border-blue-200">
        <h3 className="text-lg font-semibold text-blue-900 mb-2">Next Steps</h3>
        <div className="space-y-2 text-sm text-blue-800">
          <p>• Review the generated test code above</p>
          {prInfo ? (
            <>
              <p>• Click "View PR" to see the pull request on GitHub</p>
              <p>• Review and merge the pull request to add tests to your repository</p>
              <p>• Run the tests to ensure they work correctly</p>
            </>
          ) : (
            <>
              <p>• Copy the code and manually add it to your repository</p>
              <p>• Create a new test file with the generated code</p>
              <p>• Run the tests to verify they work correctly</p>
            </>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-center space-x-4">
        <button
          onClick={() => navigate('/')}
          className="btn-secondary"
        >
          Generate More Tests
        </button>
        
        {prInfo && (
          <a
            href={prInfo.pullRequest?.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary flex items-center space-x-2"
          >
            <Github className="w-4 h-4" />
            <span>View on GitHub</span>
          </a>
        )}
      </div>
    </div>
  );
};

export default TestCodeViewer; 