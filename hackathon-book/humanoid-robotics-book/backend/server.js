// Main server file for RAG Chatbot Help Center
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const logger = require('./utils/logger');
const metrics = require('./utils/metrics');
const { limiter, authenticateApiKey, identifyUser, errorHandler } = require('./utils/middleware');
const ChatController = require('./api/chatController');
const ConversationController = require('./api/conversationController');
const config = require('./config/config');

class Server {
  constructor() {
    this.app = express();
    this.chatController = new ChatController();
    this.conversationController = new ConversationController();
    this.PORT = config.server.port;
  }

  async initialize() {
    // Initialize services
    await this.chatController.initialize();

    // Middleware
    this.app.use(cors());
    this.app.use(limiter);
    this.app.use(metrics.middleware()); // Performance monitoring
    this.app.use(express.json({ limit: '10mb' }));
    this.app.use(express.urlencoded({ extended: true }));
    this.app.use(identifyUser);

    // Routes
    this.setupRoutes();

    // Error handling middleware
    this.app.use(errorHandler);

    // Start server
    this.app.listen(this.PORT, () => {
      logger.info(`RAG Chatbot Help Center server running on port ${this.PORT}`);
      logger.info(`Environment: ${process.env.NODE_ENV || 'development'}`);
    });
  }

  setupRoutes() {
    // Health check endpoint
    this.app.get('/health', (req, res) => {
      res.status(200).json({
        status: 'success',
        message: 'RAG Chatbot Help Center API is running',
        timestamp: new Date().toISOString()
      });
    });

    // Chat endpoints
    this.app.post('/api/chat', authenticateApiKey, async (req, res) => {
      await this.chatController.chat(req, res);
    });

    this.app.post('/api/chat/contextual', authenticateApiKey, async (req, res) => {
      await this.chatController.createContextualResponse(req, res);
    });

    // Document ingestion endpoints
    this.app.post('/api/documents', authenticateApiKey, async (req, res) => {
      await this.conversationController.createDocument(req, res);
    });

    this.app.post('/api/documents/batch', authenticateApiKey, async (req, res) => {
      await this.conversationController.batchCreateDocuments(req, res);
    });

    // Conversation management endpoints
    this.app.get('/api/conversations/:id', authenticateApiKey, async (req, res) => {
      await this.conversationController.getConversation(req, res);
    });

    this.app.get('/api/conversations', authenticateApiKey, async (req, res) => {
      await this.conversationController.getUserConversations(req, res);
    });

    this.app.delete('/api/conversations/:id', authenticateApiKey, async (req, res) => {
      await this.conversationController.deleteConversation(req, res);
    });

    this.app.get('/api/conversations/:id/export', authenticateApiKey, async (req, res) => {
      await this.conversationController.exportConversation(req, res);
    });

    // Search endpoints
    this.app.post('/api/search', authenticateApiKey, async (req, res) => {
      await this.conversationController.searchDocuments(req, res);
    });

    // Fallback for undefined routes
    this.app.all('*', (req, res) => {
      res.status(404).json({
        status: 'error',
        message: 'Route not found'
      });
    });
  }
}

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  logger.error('Uncaught Exception:', err);
  process.exit(1);
});

process.on('unhandledRejection', (err) => {
  logger.error('Unhandled Rejection:', err);
  process.exit(1);
});

// Initialize the server
const server = new Server();
server.initialize().catch(err => {
  console.error('Failed to initialize server:', err);
  process.exit(1);
});

module.exports = Server;