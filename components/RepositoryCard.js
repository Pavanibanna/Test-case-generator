import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Lock, Globe, Code } from 'lucide-react';

const RepositoryCard = ({ repo }) => {
  const getLanguageColor = (language) => {
    const colors = {
      'JavaScript': 'bg-yellow-400',
      'TypeScript': 'bg-blue-500',
      'Python': 'bg-green-500',
      'Java': 'bg-red-500',
      'C++': 'bg-pink-500',
      'C#': 'bg-purple-500',
      'Go': 'bg-cyan-500',
      'Rust': 'bg-orange-500',
      'PHP': 'bg-indigo-500',
      'Ruby': 'bg-red-400',
    };
    return colors[language] || 'bg-gray-400';
  };

  return (
    <Link 
      to={`/repo/${repo.full_name.split('/')[0]}/${repo.full_name.split('/')[1]}`}
      className="card hover:shadow-md transition-all duration-200 hover:scale-[1.02] group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Github className="w-5 h-5 text-gray-600" />
          <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
            {repo.name}
          </h3>
        </div>
        {repo.private ? (
          <Lock className="w-4 h-4 text-gray-500" />
        ) : (
          <Globe className="w-4 h-4 text-gray-500" />
        )}
      </div>

      {repo.description && (
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {repo.description}
        </p>
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {repo.language && (
            <div className="flex items-center space-x-1">
              <div className={`w-3 h-3 rounded-full ${getLanguageColor(repo.language)}`}></div>
              <span className="text-sm text-gray-600">{repo.language}</span>
            </div>
          )}
        </div>
        
        <div className="flex items-center space-x-1 text-gray-500">
          <Code className="w-4 h-4" />
          <span className="text-sm">View Files</span>
        </div>
      </div>
    </Link>
  );
};

export default RepositoryCard; 