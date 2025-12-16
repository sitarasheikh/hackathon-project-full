// Conversation management service
const PostgresService = require('./postgresService');

class ConversationService {
  constructor() {
    this.postgresService = new PostgresService();
  }

  async createConversation(userId) {
    return await this.postgresService.createConversation(userId);
  }

  async addMessage(conversationId, role, content) {
    return await this.postgresService.addMessage(conversationId, role, content);
  }

  async getConversationHistory(conversationId) {
    return await this.postgresService.getConversationHistory(conversationId);
  }

  async getRecentConversations(userId, limit = 10) {
    return await this.postgresService.getRecentConversations(userId, limit);
  }

  async getAllConversations(limit = 50, offset = 0) {
    const client = await this.postgresService.pool.connect();
    try {
      const result = await client.query(
        `SELECT c.id, c.user_id, c.created_at, c.updated_at,
                COUNT(m.id) as message_count
         FROM conversations c
         LEFT JOIN messages m ON c.id = m.conversation_id
         GROUP BY c.id
         ORDER BY c.updated_at DESC
         LIMIT $1 OFFSET $2`,
        [limit, offset]
      );
      return result.rows;
    } finally {
      client.release();
    }
  }

  async deleteConversation(conversationId) {
    const client = await this.postgresService.pool.connect();
    try {
      await client.query('BEGIN');

      // Delete messages first (due to foreign key constraint)
      await client.query(
        'DELETE FROM messages WHERE conversation_id = $1',
        [conversationId]
      );

      // Then delete the conversation
      await client.query(
        'DELETE FROM conversations WHERE id = $1',
        [conversationId]
      );

      await client.query('COMMIT');
      return { success: true, message: 'Conversation deleted successfully' };
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  async updateConversation(conversationId, updates) {
    const client = await this.postgresService.pool.connect();
    try {
      const setClause = Object.keys(updates)
        .map((key, index) => `${key} = $${index + 1}`)
        .join(', ');

      const values = Object.values(updates);
      values.push(conversationId);

      const query = `UPDATE conversations SET ${setClause}, updated_at = CURRENT_TIMESTAMP WHERE id = $${values.length}`;
      await client.query(query, values);

      return { success: true, message: 'Conversation updated successfully' };
    } finally {
      client.release();
    }
  }

  async getConversationSummary(conversationId) {
    const client = await this.postgresService.pool.connect();
    try {
      // Get conversation info
      const convResult = await client.query(
        'SELECT id, user_id, created_at, updated_at FROM conversations WHERE id = $1',
        [conversationId]
      );

      if (convResult.rows.length === 0) {
        return null;
      }

      const conversation = convResult.rows[0];

      // Get message count
      const msgResult = await client.query(
        'SELECT COUNT(*) as count FROM messages WHERE conversation_id = $1',
        [conversationId]
      );

      conversation.message_count = parseInt(msgResult.rows[0].count);

      // Get first and last message for summary
      const firstMsgResult = await client.query(
        `SELECT role, content, timestamp FROM messages
         WHERE conversation_id = $1 ORDER BY timestamp ASC LIMIT 1`,
        [conversationId]
      );

      const lastMsgResult = await client.query(
        `SELECT role, content, timestamp FROM messages
         WHERE conversation_id = $1 ORDER BY timestamp DESC LIMIT 1`,
        [conversationId]
      );

      conversation.first_message = firstMsgResult.rows[0] || null;
      conversation.last_message = lastMsgResult.rows[0] || null;

      return conversation;
    } finally {
      client.release();
    }
  }

  async cleanupOldConversations(daysToKeep = 30) {
    const client = await this.postgresService.pool.connect();
    try {
      const cutoffDate = new Date();
      cutoffDate.setDate(cutoffDate.getDate() - daysToKeep);

      // Delete messages older than cutoff date first
      const deleteMessagesResult = await client.query(
        `DELETE FROM messages
         WHERE conversation_id IN (
           SELECT id FROM conversations WHERE updated_at < $1
         )`,
        [cutoffDate.toISOString()]
      );

      // Then delete the old conversations
      const deleteConversationsResult = await client.query(
        'DELETE FROM conversations WHERE updated_at < $1',
        [cutoffDate.toISOString()]
      );

      return {
        success: true,
        deletedMessages: deleteMessagesResult.rowCount,
        deletedConversations: deleteConversationsResult.rowCount,
        message: `Cleaned up conversations older than ${daysToKeep} days`
      };
    } finally {
      client.release();
    }
  }

  async getUserConversationsWithStats(userId) {
    const client = await this.postgresService.pool.connect();
    try {
      const result = await client.query(
        `SELECT c.id, c.created_at, c.updated_at,
                COUNT(m.id) as message_count,
                MAX(m.timestamp) as last_message_time
         FROM conversations c
         LEFT JOIN messages m ON c.id = m.conversation_id
         WHERE c.user_id = $1
         GROUP BY c.id
         ORDER BY c.updated_at DESC`,
        [userId]
      );
      return result.rows;
    } finally {
      client.release();
    }
  }

  async exportConversation(conversationId, format = 'json') {
    try {
      // Get conversation details and messages
      const conversation = await this.getConversationSummary(conversationId);
      if (!conversation) {
        throw new Error('Conversation not found');
      }

      const messages = await this.postgresService.getConversationHistory(conversationId);

      const exportData = {
        conversation: {
          id: conversation.id,
          userId: conversation.user_id,
          createdAt: conversation.created_at,
          updatedAt: conversation.updated_at,
          messageCount: conversation.message_count
        },
        messages: messages,
        exportedAt: new Date().toISOString()
      };

      switch (format.toLowerCase()) {
        case 'json':
          return {
            data: JSON.stringify(exportData, null, 2),
            mimeType: 'application/json',
            filename: `conversation-${conversationId}.json`
          };
        case 'text':
          let textContent = `Conversation Export - ID: ${conversationId}\n`;
          textContent += `Created: ${conversation.created_at}\n`;
          textContent += `Updated: ${conversation.updated_at}\n\n`;

          messages.forEach(msg => {
            textContent += `[${msg.timestamp}] ${msg.role}: ${msg.content}\n\n`;
          });

          return {
            data: textContent,
            mimeType: 'text/plain',
            filename: `conversation-${conversationId}.txt`
          };
        case 'markdown':
          let markdownContent = `# Conversation Export\n\n`;
          markdownContent += `**ID**: ${conversation.id}\n`;
          markdownContent += `**Created**: ${conversation.created_at}\n`;
          markdownContent += `**Updated**: ${conversation.updated_at}\n\n`;

          messages.forEach(msg => {
            markdownContent += `### ${msg.role.charAt(0).toUpperCase() + msg.role.slice(1)}\n`;
            markdownContent += `${msg.content}\n\n`;
          });

          return {
            data: markdownContent,
            mimeType: 'text/markdown',
            filename: `conversation-${conversationId}.md`
          };
        default:
          throw new Error('Unsupported export format. Use json, text, or markdown.');
      }
    } catch (error) {
      console.error('Export conversation error:', error);
      throw error;
    }
  }
}

module.exports = ConversationService;