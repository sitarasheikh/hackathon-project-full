// Chat controller implementing RAG functionality
const GeminiService = require('../services/geminiService');
const DocumentService = require('../services/documentService');
const PostgresService = require('../services/postgresService');
const ResponseFormatter = require('../utils/responseFormatter');

class ChatController {
  constructor() {
    this.geminiService = new GeminiService();
    this.documentService = new DocumentService();
    this.postgresService = new PostgresService();
  }

  async initialize() {
    await this.documentService.initialize();
  }

  async chat(req, res) {
    try {
      const { message, context } = req.body;
      let { conversationId } = req.body; // Use 'let' to allow reassignment

      if (!message) {
        return res.status(400).json(
          ResponseFormatter.error('Message is required', 400)
        );
      }

      // Get conversation history if conversationId is provided
      let conversationHistory = [];
      if (conversationId) {
        conversationHistory = await this.postgresService.getConversationHistory(conversationId);
      } else {
        // Create a new conversation
        const userId = req.userId || 'anonymous';
        conversationId = await this.postgresService.createConversation(userId);
      }

      // If no explicit context provided, search for relevant documents
      let searchContext = [];
      if (!context || context.length === 0) {
        searchContext = await this.documentService.searchDocuments(message, 3);
      } else {
        searchContext = context;
      }

      // Generate response using Gemini with retrieved context
      const response = await this.geminiService.generateChatResponse(
        message,
        searchContext,
        conversationHistory
      );

      // Save user message to conversation
      await this.postgresService.addMessage(conversationId, 'user', message);

      // Save assistant response to conversation
      await this.postgresService.addMessage(conversationId, 'assistant', response);

      // Format and return the response
      const sources = searchContext.map(ctx => ({
        id: ctx.id,
        title: ctx.title,
        source: ctx.source,
        score: ctx.score
      }));

      res.status(200).json(
        ResponseFormatter.formatChatResponse(response, sources, conversationId)
      );
    } catch (error) {
      console.error('Chat error:', error);
      res.status(500).json(
        ResponseFormatter.error('Error processing chat message', 500)
      );
    }
  }

  async createContextualResponse(req, res) {
    try {
      const { message, context, conversationId } = req.body;

      if (!message) {
        return res.status(400).json(
          ResponseFormatter.error('Message is required', 400)
        );
      }

      // Get conversation history if available
      let conversationHistory = [];
      if (conversationId) {
        conversationHistory = await this.postgresService.getConversationHistory(conversationId);
      }

      // Generate response using provided context
      const response = await this.geminiService.generateChatResponse(
        message,
        context,
        conversationHistory
      );

      // Save to conversation if needed
      if (conversationId) {
        await this.postgresService.addMessage(conversationId, 'user', message);
        await this.postgresService.addMessage(conversationId, 'assistant', response);
      }

      res.status(200).json(
        ResponseFormatter.success({
          response,
          conversationId
        }, 'Contextual response generated successfully')
      );
    } catch (error) {
      console.error('Contextual response error:', error);
      res.status(500).json(
        ResponseFormatter.error('Error generating contextual response', 500)
      );
    }
  }
}

module.exports = ChatController;