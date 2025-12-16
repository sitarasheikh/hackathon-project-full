import React from 'react';
import Layout from '@theme/Layout';
import DocumentUpload from '../components/DocumentUpload';

function UploadPage() {
  // For security reasons, API keys should be handled through a backend proxy
  // The frontend should not have direct access to API keys
  const API_KEY = ''; // Never expose API keys in frontend code
  const API_URL = 'http://localhost:3001'; // Default backend URL (to avoid port conflict with frontend)

  return (
    <Layout title="Upload Documents" description="Upload documents to enhance the Help Center knowledge base">
      <div className="container margin-vert--lg">
        <div className="row">
          <div className="col col--12">
            <h1>📤 Upload Documents</h1>
            <div className="alert alert--info" role="alert">
              <h4>Backend Required</h4>
              <p>To use document upload, you need to run the backend server first.</p>
              <p>Make sure your backend server is running on <code>{API_URL}</code>.</p>
              <p>API keys should be configured in the backend, not exposed in frontend code.</p>
            </div>
            <p>
              Upload documents to enhance the Humanoid Robotics Help Center's knowledge base.
            </p>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
              <DocumentUpload apiKey={API_KEY} apiUrl={API_URL} />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default UploadPage;