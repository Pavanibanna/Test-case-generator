import React, { useState, useEffect } from 'react';
import { Github, Search, Loader } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';
import RepositoryCard from '../components/RepositoryCard';

const Dashboard = () => {
  const [repositories, setRepositories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLanguage, setFilterLanguage] = useState('');

  useEffect(() => {
    fetchRepositories();
  }, []);

  const fetchRepositories = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/github/repos');
      setRepositories(response.data);
    } catch (error) {
      console.error('Error fetching repositories:', error);
      toast.error('Failed to fetch repositories. Please check your GitHub token.');
    } finally {
      setLoading(false);
    }
  };

  const filteredRepositories = repositories.filter(repo => {
    const matchesSearch = repo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (repo.description && repo.description.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesLanguage = !filterLanguage || repo.language === filterLanguage;
    return matchesSearch && matchesLanguage;
  });

  const languages = [...new Set(repositories.map(repo => repo.language).filter(Boolean))];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <Loader className="w-8 h-8 text-primary-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading your repositories...</p>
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
            <Github className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">TestGen Dashboard</h1>
        </div>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Connect your GitHub repositories and generate comprehensive test cases using AI. 
          Select files from your repositories to get started with automated test generation.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search repositories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>
          
          <select
            value={filterLanguage}
            onChange={(e) => setFilterLanguage(e.target.value)}
            className="input-field sm:w-48"
          >
            <option value="">All Languages</option>
            {languages.map(language => (
              <option key={language} value={language}>
                {language}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-bold text-primary-600">{repositories.length}</div>
          <div className="text-sm text-gray-600">Total Repositories</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-green-600">
            {repositories.filter(r => !r.private).length}
          </div>
          <div className="text-sm text-gray-600">Public Repositories</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold text-blue-600">
            {languages.length}
          </div>
          <div className="text-sm text-gray-600">Programming Languages</div>
        </div>
      </div>

      {/* Repositories Grid */}
      {filteredRepositories.length === 0 ? (
        <div className="card text-center py-12">
          <Github className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {searchTerm || filterLanguage ? 'No repositories found' : 'No repositories available'}
          </h3>
          <p className="text-gray-600">
            {searchTerm || filterLanguage 
              ? 'Try adjusting your search or filter criteria.'
              : 'Make sure your GitHub token has access to your repositories.'
            }
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRepositories.map(repo => (
            <RepositoryCard key={repo.id} repo={repo} />
          ))}
        </div>
      )}

      {/* Setup Instructions */}
      {repositories.length === 0 && !loading && (
        <div className="card bg-blue-50 border-blue-200">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">Getting Started</h3>
          <div className="space-y-2 text-sm text-blue-800">
            <p>1. Create a GitHub Personal Access Token with repo permissions</p>
            <p>2. Add the token to your server's .env file as GITHUB_TOKEN</p>
            <p>3. Restart the server and refresh this page</p>
            <p>4. Your repositories will appear here for test case generation</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard; 