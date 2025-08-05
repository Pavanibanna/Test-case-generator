import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Folder, File, ChevronRight, ChevronDown, Check } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

const FileExplorer = ({ onFilesSelected, selectedFiles }) => {
  const { owner, repo } = useParams();
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedDirs, setExpandedDirs] = useState(new Set());
  const [fileContents, setFileContents] = useState({});

  useEffect(() => {
    fetchFiles();
  }, [owner, repo]);

  const fetchFiles = async (path = '') => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/github/repos/${owner}/${repo}/files?path=${path}`);
      setFiles(response.data);
    } catch (error) {
      console.error('Error fetching files:', error);
      toast.error('Failed to fetch repository files');
    } finally {
      setLoading(false);
    }
  };

  const toggleDirectory = (dirPath) => {
    const newExpanded = new Set(expandedDirs);
    if (newExpanded.has(dirPath)) {
      newExpanded.delete(dirPath);
    } else {
      newExpanded.add(dirPath);
    }
    setExpandedDirs(newExpanded);
  };

  const handleFileSelect = async (file) => {
    if (file.isDirectory) {
      toggleDirectory(file.path);
      return;
    }

    try {
      // Fetch file content if not already cached
      if (!fileContents[file.path]) {
        const response = await axios.get(`/api/github/repos/${owner}/${repo}/content?path=${file.path}`);
        setFileContents(prev => ({
          ...prev,
          [file.path]: response.data
        }));
      }

      const fileWithContent = {
        ...file,
        content: fileContents[file.path]?.content || ''
      };

      onFilesSelected(fileWithContent);
    } catch (error) {
      console.error('Error fetching file content:', error);
      toast.error('Failed to fetch file content');
    }
  };

  const isFileSelected = (filePath) => {
    return selectedFiles.some(f => f.path === filePath);
  };

  const renderFileItem = (file, level = 0) => {
    const isExpanded = expandedDirs.has(file.path);
    const isSelected = isFileSelected(file.path);

    return (
      <div key={file.path} className="w-full">
        <div
          className={`flex items-center space-x-2 py-2 px-3 rounded-lg cursor-pointer transition-colors ${
            isSelected 
              ? 'bg-primary-100 text-primary-700' 
              : 'hover:bg-gray-100'
          }`}
          style={{ paddingLeft: `${level * 20 + 12}px` }}
          onClick={() => handleFileSelect(file)}
        >
          {file.isDirectory ? (
            <>
              {isExpanded ? (
                <ChevronDown className="w-4 h-4 text-gray-500" />
              ) : (
                <ChevronRight className="w-4 h-4 text-gray-500" />
              )}
              <Folder className="w-4 h-4 text-blue-500" />
            </>
          ) : (
            <>
              <div className="w-4 h-4" />
              <File className="w-4 h-4 text-gray-500" />
            </>
          )}
          
          <span className="text-sm font-medium truncate">{file.name}</span>
          
          {isSelected && (
            <Check className="w-4 h-4 text-primary-600 ml-auto" />
          )}
        </div>

        {file.isDirectory && isExpanded && (
          <div className="ml-4">
            {/* Recursive rendering for subdirectories */}
            {files
              .filter(f => f.path.startsWith(file.path + '/') && f.path.split('/').length === file.path.split('/').length + 1)
              .map(subFile => renderFileItem(subFile, level + 1))}
          </div>
        )}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="card">
        <div className="flex items-center justify-center py-8">
          <div className="loading-spinner"></div>
          <span className="ml-2 text-gray-600">Loading files...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Repository Files</h3>
        <span className="text-sm text-gray-500">
          {selectedFiles.length} selected
        </span>
      </div>

      <div className="max-h-96 overflow-y-auto border border-gray-200 rounded-lg">
        {files.length === 0 ? (
          <div className="p-4 text-center text-gray-500">
            No code files found in this repository
          </div>
        ) : (
          files
            .filter(file => !file.path.includes('/')) // Only root level files
            .map(file => renderFileItem(file))
        )}
      </div>

      {selectedFiles.length > 0 && (
        <div className="mt-4 p-3 bg-primary-50 rounded-lg">
          <h4 className="font-medium text-primary-900 mb-2">Selected Files:</h4>
          <div className="space-y-1">
            {selectedFiles.map(file => (
              <div key={file.path} className="text-sm text-primary-700">
                📄 {file.name}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FileExplorer; 