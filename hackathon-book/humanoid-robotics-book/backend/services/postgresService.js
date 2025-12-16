// Postgres service for metadata and conversations using Neon Serverless
const { Pool } = require('pg');
const config = require('../config/config');

class PostgresService {
  constructor() {
    this.pool = new Pool({
      connectionString: config.database.connectionString,
      ssl: {
        rejectUnauthorized: false // Required for Neon Serverless
      }
    });

    // Test connection
    this.testConnection();
  }

  async testConnection() {
    try {
      const client = await this.pool.connect();
      await client.query('SELECT NOW()');
      client.release();
      console.log('Connected to Neon Postgres database');
    } catch (error) {
      console.error('Failed to connect to database:', error);
      throw error;
    }
  }

  async initializeTables() {
    const createConversationsTable = `
      CREATE TABLE IF NOT EXISTS conversations (
        id SERIAL PRIMARY KEY,
        user_id VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;

    const createMessagesTable = `
      CREATE TABLE IF NOT EXISTS messages (
        id SERIAL PRIMARY KEY,
        conversation_id INTEGER REFERENCES conversations(id),
        role VARCHAR(50) NOT NULL, -- 'user' or 'assistant'
        content TEXT NOT NULL,
        timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;

    const createDocumentsTable = `
      CREATE TABLE IF NOT EXISTS documents (
        id VARCHAR(255) PRIMARY KEY,
        title VARCHAR(500),
        content TEXT,
        source VARCHAR(500),
        metadata JSONB,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;

    const client = await this.pool.connect();
    try {
      await client.query(createConversationsTable);
      await client.query(createMessagesTable);
      await client.query(createDocumentsTable);
      console.log('Database tables initialized');
    } finally {
      client.release();
    }
  }

  async createConversation(userId) {
    const client = await this.pool.connect();
    try {
      const result = await client.query(
        'INSERT INTO conversations (user_id) VALUES ($1) RETURNING id',
        [userId || `user_${Date.now()}`]
      );
      return result.rows[0].id;
    } finally {
      client.release();
    }
  }

  async addMessage(conversationId, role, content) {
    const client = await this.pool.connect();
    try {
      const result = await client.query(
        'INSERT INTO messages (conversation_id, role, content) VALUES ($1, $2, $3) RETURNING id',
        [conversationId, role, content]
      );
      return result.rows[0].id;
    } finally {
      client.release();
    }
  }

  async getConversationHistory(conversationId) {
    const client = await this.pool.connect();
    try {
      const result = await client.query(
        `SELECT role, content, timestamp
         FROM messages
         WHERE conversation_id = $1
         ORDER BY timestamp ASC`,
        [conversationId]
      );
      return result.rows;
    } finally {
      client.release();
    }
  }

  async getRecentConversations(userId, limit = 10) {
    const client = await this.pool.connect();
    try {
      const result = await client.query(
        `SELECT id, created_at, updated_at
         FROM conversations
         WHERE user_id = $1
         ORDER BY updated_at DESC
         LIMIT $2`,
        [userId, limit]
      );
      return result.rows;
    } finally {
      client.release();
    }
  }

  async storeDocument(docId, title, content, source, metadata) {
    const client = await this.pool.connect();
    try {
      await client.query(
        `INSERT INTO documents (id, title, content, source, metadata)
         VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (id) DO UPDATE
         SET title = EXCLUDED.title, content = EXCLUDED.content,
             source = EXCLUDED.source, metadata = EXCLUDED.metadata`,
        [docId, title, content, source, JSON.stringify(metadata)]
      );
    } finally {
      client.release();
    }
  }
}

module.exports = PostgresService;