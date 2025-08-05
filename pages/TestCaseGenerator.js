import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, Brain, Code, ArrowRight, Loader } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';
import TestCaseSummary from '../components/TestCaseSummary';

const TestCaseGenerator = ({ selectedFiles, repositoryInfo }) => {
  const navigate = useNavigate();
  const [testSummaries, setTestSummaries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [generatingCode, setGeneratingCode] = useState(false);
  const [selectedTestCase, setSelectedTestCase] = useState(null);
  const [generatedCode, setGeneratedCode] = useState('');

  useEffect(() => {
    if (selectedFiles.length > 0) {
      generateTestSummaries();
    }
  }, [selectedFiles]);

  const generateTestSummaries = async () => {
    try {
      setLoading(true);
      const response = await axios.post('/api/generate-test-summaries', {
        files: selectedFiles
      });
      setTestSummaries(response.data.summaries);
      toast.success(`Generated ${response.data.summaries.length} test case suggestions`);
    } catch (error) {
      console.error('Error generating test summaries:', error);
      toast.error('Failed to generate test summaries. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateCode = async (testCase) => {
    try {
      setGeneratingCode(true);
      setSelectedTestCase(testCase);
      
      const response = await axios.post('/api/generate-test-code', {
        files: selectedFiles,
        testCaseSummary: testCase
      });
      
      setGeneratedCode(response.data.testCode);
      toast.success('Test code generated successfully!');
    } catch (error) {
      console.error('Error generating test code:', error);
      toast.error('Failed to generate test code. Please try again.');
    } finally {
      setGeneratingCode(false);
    }
  };

  const handleCreatePR = async () => {
    if (!generatedCode || !selectedTestCase) {
      toast.error('No test code to create PR for');
      return;
    }

    try {
      const fileName = `${selectedTestCase.name.replace(/\s+/g, '')}Test.java`;
      
      const response = await axios.post('/api/github/create-pr', {
        owner: repositoryInfo.owner,
        repo: repositoryInfo.repo,
        title: `Add test case: ${selectedTestCase.name}`,
        body: `This PR adds a test case for: ${selectedTestCase.description}`,
        testCode: generatedCode,
        fileName: fileName
      });

      toast.success('Pull request created successfully!');
      
      // Navigate to the generated code viewer
      navigate('/test-code', { 
        state: { 
          testCode: generatedCode,
          testCase: selectedTestCase,
          prInfo: response.data
        }
      });
    } catch (error) {
      console.error('Error creating PR:', error);
      toast.error('Failed to create pull request. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Brain className="w-8 h-8 text-primary-600" />
            <Loader className="w-8 h-8 text-primary-600 animate-spin" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Analyzing Your Code
          </h3>
          <p className="text-gray-600">
            Our AI is analyzing {selectedFiles.length} files to generate test case suggestions...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center space-x-2">
          <div className="flex items-center justify-center w-12 h-12 bg-primary-600 rounded-xl">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">AI Test Case Generator</h1>
        </div>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Based on your selected files, here are AI-generated test case suggestions. 
          Click "Generate Code" on any test case to create the actual test implementation.
        </p>
      </div>

      {/* File Summary */}
      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              Analyzing {selectedFiles.length} Files
            </h3>
            <p className="text-gray-600">
              {selectedFiles.map(f => f.name).join(', ')}
            </p>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Zap className="w-4 h-4" />
            <span>AI Powered</span>
          </div>
        </div>
      </div>

      {/* Test Case Summaries */}
      {testSummaries.length === 0 ? (
        <div className="card text-center py-12">
          <Code className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            No test cases generated
          </h3>
          <p className="text-gray-600">
            Try selecting different files or check if your files contain testable code.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">
              Generated Test Cases ({testSummaries.length})
            </h2>
            <button
              onClick={generateTestSummaries}
              className="btn-secondary flex items-center space-x-2"
            >
              <Zap className="w-4 h-4" />
              <span>Regenerate</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {testSummaries.map((summary, index) => (
              <TestCaseSummary
                key={index}
                summary={summary}
                onGenerateCode={handleGenerateCode}
                isGenerating={generatingCode && selectedTestCase?.name === summary.name}
              />
            ))}
          </div>
        </div>
      )}

      {/* Generated Code Display */}
      {generatedCode && (
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Generated Test Code
            </h3>
            <div className="flex items-center space-x-2">
              <button
                onClick={handleCreatePR}
                className="btn-primary flex items-center space-x-2"
              >
                <Code className="w-4 h-4" />
                <span>Create Pull Request</span>
              </button>
            </div>
          </div>

          <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
            <pre className="text-green-400 text-sm">
              <code>{generatedCode}</code>
            </pre>
          </div>

          <div className="mt-4 p-3 bg-blue-50 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">Next Steps:</h4>
            <div className="space-y-1 text-sm text-blue-800">
              <p>• Review the generated test code above</p>
              <p>• Click "Create Pull Request" to add it to your repository</p>
              <p>• The test will be added to a new branch with a PR</p>
            </div>
          </div>
        </div>
      )}

      {/* Instructions */}
      {testSummaries.length > 0 && !generatedCode && (
        <div className="card bg-green-50 border-green-200">
          <h3 className="text-lg font-semibold text-green-900 mb-2">Ready to Generate Code</h3>
          <div className="space-y-2 text-sm text-green-800">
            <p>• Click "Generate Code" on any test case above to create the actual test implementation</p>
            <p>• The AI will analyze your code and create comprehensive test code</p>
            <p>• You can then create a pull request to add the tests to your repository</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default TestCaseGenerator; 