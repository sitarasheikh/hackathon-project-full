import React from 'react';
import Layout from '@theme/Layout';
import ChatInterface from '../components/ChatInterface';

function ChatPage() {
  // For security reasons, API keys should be handled through a backend proxy
  // The frontend should not have direct access to API keys
  const API_KEY = ''; // Never expose API keys in frontend code
  const API_URL = 'http://localhost:3001'; // Default backend URL (to avoid port conflict with frontend)

  return (
    <Layout title="Chat with Help Center" description="Chat with the Humanoid Robotics Help Center">
      <div className="container margin-vert--lg">
        <div className="row">
          <div className="col col--12">
            <h1>🤖 Humanoid Robotics Help Center</h1>
            <div className="alert alert--info" role="alert">
              <h4>Backend Required</h4>
              <p>To use the chatbot, you need to run the backend server first.</p>
              <p>Make sure your backend server is running on <code>{API_URL}</code>.</p>
              <p>API keys should be configured in the backend, not exposed in frontend code.</p>
            </div>
            <p>Ask questions about humanoid robotics, and I'll help you find relevant information from the documentation.</p>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
              <ChatInterface apiKey={API_KEY} apiUrl={API_URL} />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default ChatPage;