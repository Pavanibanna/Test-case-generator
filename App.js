import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import RepositoryView from './pages/RepositoryView';
import TestCaseGenerator from './pages/TestCaseGenerator';
import TestCodeViewer from './pages/TestCodeViewer';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/repo/:owner/:repo" element={<RepositoryView />} />
          <Route path="/generate" element={<TestCaseGenerator />} />
          <Route path="/test-code" element={<TestCodeViewer />} />
        </Routes>
      </main>
    </div>
  );
}

export default App; 