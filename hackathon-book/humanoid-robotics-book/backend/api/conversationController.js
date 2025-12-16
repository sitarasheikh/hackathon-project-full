// Conversation controller
const ConversationService = require('../services/conversationService');
const DocumentService = require('../services/documentService');
const ResponseFormatter = require('../utils/responseFormatter');

class ConversationController {
  constructor() {
    this.conversationService = new ConversationService();
    this.documentService = new DocumentService();
  }

  async getConversation(req, res) {
    try {
      const { id } = req.params;
      const userId = req.userId;

      // Verify user owns this conversation
      // In a production system, you'd verify ownership here
      const conversation = await this.conversationService.getConversationSummary(id);

      if (!conversation) {
        return res.status(404).json(
          ResponseFormatter.error('Conversation not found', 404)
        );
      }

      res.status(200).json(
        ResponseFormatter.success(conversation, 'Conversation retrieved successfully')
      );
    } catch (error) {
      console.error('Get conversation error:', error);
      res.status(500).json(
        ResponseFormatter.error('Error retrieving conversation', 500)
      );
    }
  }

  async getUserConversations(req, res) {
    try {
      const userId = req.userId;
      const { limit = 10, offset = 0 } = req.query;

      const conversations = await this.conversationService.getUserConversationsWithStats(userId);

      res.status(200).json(
        ResponseFormatter.success(conversations, 'User conversations retrieved successfully')
      );
    } catch (error) {
      console.error('Get user conversations error:', error);
      res.status(500).json(
        ResponseFormatter.error('Error retrieving user conversations', 500)
      );
    }
  }

  async searchDocuments(req, res) {
    try {
      const { query, limit = 5 } = req.body;

      if (!query) {
        return res.status(400).json(
          ResponseFormatter.error('Query is required', 400)
        );
      }

      const results = await this.documentService.searchDocuments(query, limit);

      res.status(200).json(
        ResponseFormatter.formatDocumentSearch(results, query)
      );
    } catch (error) {
      console.error('Document search error:', error);
      res.status(500).json(
        ResponseFormatter.error('Error searching documents', 500)
      );
    }
  }

  async createDocument(req, res) {
    try {
      const { title, content, source, metadata = {} } = req.body;

      if (!title || !content) {
        return res.status(400).json(
          ResponseFormatter.error('Title and content are required', 400)
        );
      }

      const result = await this.documentService.ingestDocument(title, content, source, metadata);

      res.status(201).json(
        ResponseFormatter.success(result, 'Document created successfully', 201)
      );
    } catch (error) {
      console.error('Create document error:', error);
      res.status(500).json(
        ResponseFormatter.error('Error creating document', 500)
      );
    }
  }

  async batchCreateDocuments(req, res) {
    try {
      const { documents } = req.body;

      if (!documents || !Array.isArray(documents) || documents.length === 0) {
        return res.status(400).json(
          ResponseFormatter.error('Documents array is required', 400)
        );
      }

      const results = await this.documentService.batchIngestDocuments(documents);

      res.status(201).json(
        ResponseFormatter.success(results, `Processed ${results.length} documents`, 201)
      );
    } catch (error) {
      console.error('Batch create documents error:', error);
      res.status(500).json(
        ResponseFormatter.error('Error creating documents in batch', 500)
      );
    }
  }

  async deleteConversation(req, res) {
    try {
      const { id } = req.params;

      const result = await this.conversationService.deleteConversation(id);

      res.status(200).json(
        ResponseFormatter.success(result, 'Conversation deleted successfully')
      );
    } catch (error) {
      console.error('Delete conversation error:', error);
      res.status(500).json(
        ResponseFormatter.error('Error deleting conversation', 500)
      );
    }
  }

  async exportConversation(req, res) {
    try {
      const { id } = req.params;
      const { format = 'json' } = req.query;

      const result = await this.conversationService.exportConversation(id, format);

      // Set appropriate headers for file download
      res.setHeader('Content-Type', result.mimeType);
      res.setHeader('Content-Disposition', `attachment; filename="${result.filename}"`);

      res.status(200).send(result.data);
    } catch (error) {
      console.error('Export conversation error:', error);
      res.status(500).json(
        ResponseFormatter.error('Error exporting conversation', 500)
      );
    }
  }
}

module.exports = ConversationController;