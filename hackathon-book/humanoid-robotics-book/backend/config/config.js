// Configuration file for RAG Chatbot Help Center
require('dotenv').config();

const config = {
  gemini: {
    apiKey: process.env.GEMINI_API_KEY,
    embeddingModel: 'models/text-embedding-004',
    chatModel: 'models/gemini-1.5-flash',
    // Default configuration for Gemini API
    requestOptions: {
      timeout: 30000, // 30 seconds
    }
  },
  qdrant: {
    url: process.env.QDRANT_URL,
    apiKey: process.env.QDRANT_API_KEY,
    collectionName: 'documents'
  },
  database: {
    connectionString: process.env.DATABASE_URL,
  },
  server: {
    port: process.env.PORT || 3001,  // Use 3001 to avoid conflict with Docusaurus default
    host: process.env.HOST || 'localhost'
  }
};

// Validation
const requiredEnvVars = ['GEMINI_API_KEY', 'QDRANT_URL', 'QDRANT_API_KEY', 'DATABASE_URL'];
const missingEnvVars = requiredEnvVars.filter(envVar => !process.env[envVar]);

if (missingEnvVars.length > 0) {
  console.warn(`Warning: Missing required environment variables: ${missingEnvVars.join(', ')}`);
  console.warn('Please set these in your .env file');
}

module.exports = config;