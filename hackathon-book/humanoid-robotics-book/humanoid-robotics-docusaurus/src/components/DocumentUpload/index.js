// Document upload component for the RAG Chatbot Help Center
import React, { useState } from 'react';
import './DocumentUpload.css';

const DocumentUpload = ({ apiKey, apiUrl = 'http://localhost:3000' }) => {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [source, setSource] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(null);
  const [progress, setProgress] = useState(0);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file) {
      setUploadStatus({ type: 'error', message: 'Please select a file to upload' });
      return;
    }

    setIsUploading(true);
    setProgress(0);
    setUploadStatus(null);

    try {
      // Read the file content
      const content = await readFileAsText(file);

      // Prepare document data
      const documentData = {
        title: title || file.name,
        content: content,
        source: source || `upload/${file.name}`,
        metadata: {
          fileName: file.name,
          fileSize: file.size,
          fileType: file.type,
          uploadedAt: new Date().toISOString()
        }
      };

      // Update progress
      setProgress(50);

      // Upload to backend (the backend should handle API key internally)
      const response = await fetch(`${apiUrl}/api/documents`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // In a secure implementation, the backend handles the API key internally
          // rather than passing it from the frontend
        },
        body: JSON.stringify(documentData)
      });

      setProgress(75);

      if (!response.ok) {
        const errorText = await response.text(); // Get error as text first
        console.error('Upload API Error Response:', errorText);
        throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
      }

      const result = await response.json();
      setProgress(100);

      setUploadStatus({
        type: 'success',
        message: `Document "${result.data.title}" uploaded successfully!`
      });

      // Reset form
      setFile(null);
      setTitle('');
      setSource('');
    } catch (err) {
      console.error('Upload error:', err);
      setUploadStatus({
        type: 'error',
        message: `Upload failed: ${err.message}`
      });
    } finally {
      setIsUploading(false);
      setTimeout(() => setUploadStatus(null), 5000); // Clear status after 5 seconds
    }
  };

  const readFileAsText = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target.result);
      reader.onerror = (e) => reject(new Error('Failed to read file'));
      reader.readAsText(file);
    });
  };

  return (
    <div className="document-upload">
      <h3>Upload Document for RAG</h3>
      <p>Upload documents to enhance the help center's knowledge base</p>

      <form onSubmit={handleUpload} className="upload-form">
        <div className="form-group">
          <label htmlFor="file">Select Document:</label>
          <input
            type="file"
            id="file"
            accept=".txt,.md,.pdf,.doc,.docx"
            onChange={handleFileChange}
            disabled={isUploading}
            className="file-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="title">Document Title:</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter document title (optional)"
            disabled={isUploading}
            className="title-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="source">Source/URL:</label>
          <input
            type="text"
            id="source"
            value={source}
            onChange={(e) => setSource(e.target.value)}
            placeholder="Enter source URL or location (optional)"
            disabled={isUploading}
            className="source-input"
          />
        </div>

        <button
          type="submit"
          disabled={!file || isUploading}
          className="upload-button"
        >
          {isUploading ? 'Uploading...' : 'Upload Document'}
        </button>

        {isUploading && (
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        )}

        {uploadStatus && (
          <div className={`upload-status ${uploadStatus.type}`}>
            {uploadStatus.message}
          </div>
        )}
      </form>
    </div>
  );
};

export default DocumentUpload;