// Basic tests for conversation service
const ConversationService = require('../services/conversationService');

// Mock the postgres service
jest.mock('../services/postgresService');

const PostgresService = require('../services/postgresService');

describe('ConversationService', () => {
  let conversationService;

  beforeEach(() => {
    // Mock PostgresService
    PostgresService.mockImplementation(() => ({
      createConversation: jest.fn().mockResolvedValue(1),
      addMessage: jest.fn().mockResolvedValue(1),
      getConversationHistory: jest.fn().mockResolvedValue([
        { role: 'user', content: 'Hello', timestamp: '2023-01-01T00:00:00Z' }
      ]),
      getRecentConversations: jest.fn().mockResolvedValue([
        { id: 1, created_at: '2023-01-01T00:00:00Z', updated_at: '2023-01-01T00:00:00Z' }
      ]),
      pool: {
        connect: jest.fn().mockResolvedValue({
          query: jest.fn().mockResolvedValue({ rows: [] }),
          release: jest.fn()
        })
      }
    }));

    conversationService = new ConversationService();
  });

  describe('createConversation', () => {
    it('should create a new conversation', async () => {
      const result = await conversationService.createConversation('test-user');

      expect(result).toBe(1);
      expect(conversationService.postgresService.createConversation).toHaveBeenCalledWith('test-user');
    });
  });

  describe('addMessage', () => {
    it('should add a message to conversation', async () => {
      const result = await conversationService.addMessage(1, 'user', 'Hello');

      expect(result).toBe(1);
      expect(conversationService.postgresService.addMessage).toHaveBeenCalledWith(1, 'user', 'Hello');
    });
  });

  describe('getConversationHistory', () => {
    it('should return conversation history', async () => {
      const result = await conversationService.getConversationHistory(1);

      expect(result).toEqual([
        { role: 'user', content: 'Hello', timestamp: '2023-01-01T00:00:00Z' }
      ]);
      expect(conversationService.postgresService.getConversationHistory).toHaveBeenCalledWith(1);
    });
  });

  describe('getRecentConversations', () => {
    it('should return recent conversations', async () => {
      const result = await conversationService.getRecentConversations('test-user');

      expect(result).toEqual([
        { id: 1, created_at: '2023-01-01T00:00:00Z', updated_at: '2023-01-01T00:00:00Z' }
      ]);
      expect(conversationService.postgresService.getRecentConversations).toHaveBeenCalledWith('test-user', 10);
    });
  });
});