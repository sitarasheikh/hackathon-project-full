// Basic tests for chat service functionality
const ChatController = require('../api/chatController');

// Mock the services since we can't run the full system during tests
jest.mock('../services/geminiService');
jest.mock('../services/documentService');
jest.mock('../services/postgresService');

const GeminiService = require('../services/geminiService');
const DocumentService = require('../services/documentService');
const PostgresService = require('../services/postgresService');

describe('ChatController', () => {
  let chatController;
  let mockReq, mockRes;

  beforeEach(() => {
    chatController = new ChatController();

    // Mock request and response objects
    mockReq = {
      body: {},
      params: {},
      query: {},
      userId: 'test-user'
    };

    mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
      setHeader: jest.fn()
    };

    // Mock the services
    GeminiService.mockImplementation(() => ({
      generateChatResponse: jest.fn().mockResolvedValue('Test response from Gemini')
    }));

    DocumentService.mockImplementation(() => ({
      searchDocuments: jest.fn().mockResolvedValue([])
    }));

    PostgresService.mockImplementation(() => ({
      getConversationHistory: jest.fn().mockResolvedValue([]),
      createConversation: jest.fn().mockResolvedValue(1),
      addMessage: jest.fn().mockResolvedValue(1)
    }));
  });

  describe('chat method', () => {
    it('should return error if message is not provided', async () => {
      mockReq.body = {};

      await chatController.chat(mockReq, mockRes);

      expect(mockRes.status).toHaveBeenCalledWith(400);
      expect(mockRes.json).toHaveBeenCalled();
    });

    it('should process chat message and return response', async () => {
      mockReq.body = { message: 'Hello, how are you?' };

      await chatController.chat(mockReq, mockRes);

      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(mockRes.json).toHaveBeenCalled();
    });

    it('should handle errors gracefully', async () => {
      // Simulate an error in the process
      const originalMethod = chatController.geminiService.generateChatResponse;
      chatController.geminiService.generateChatResponse = jest.fn().mockRejectedValue(new Error('Test error'));

      mockReq.body = { message: 'Hello' };

      await chatController.chat(mockReq, mockRes);

      expect(mockRes.status).toHaveBeenCalledWith(500);
      expect(mockRes.json).toHaveBeenCalled();

      // Restore original method
      chatController.geminiService.generateChatResponse = originalMethod;
    });
  });

  describe('createContextualResponse method', () => {
    it('should return error if message is not provided', async () => {
      mockReq.body = {};

      await chatController.createContextualResponse(mockReq, mockRes);

      expect(mockRes.status).toHaveBeenCalledWith(400);
    });

    it('should generate contextual response', async () => {
      mockReq.body = {
        message: 'Tell me about robotics',
        context: [{ id: '1', title: 'Robotics 101', content: 'Basic robotics concepts' }]
      };

      await chatController.createContextualResponse(mockReq, mockRes);

      expect(mockRes.status).toHaveBeenCalledWith(200);
    });
  });
});