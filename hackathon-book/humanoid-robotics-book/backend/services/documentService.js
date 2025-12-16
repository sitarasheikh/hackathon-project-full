// Document ingestion service using Gemini embeddings
const GeminiService = require('./geminiService');
const QdrantService = require('./qdrantService');
const PostgresService = require('./postgresService');
const config = require('../config/config');

class DocumentService {
  constructor() {
    this.geminiService = new GeminiService();
    this.qdrantService = new QdrantService();
    this.postgresService = new PostgresService();
  }

  async initialize() {
    // Initialize Qdrant collection and Postgres tables
    await this.qdrantService.initializeCollection();
    await this.postgresService.initializeTables();
  }

  async ingestDocument(title, content, source, metadata = {}) {
    try {
      // Generate embedding for the document content
      const embedding = await this.geminiService.generateEmbedding(content);

      // Create a unique ID for the document
      const docId = `doc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

      // Store in Qdrant vector database
      await this.qdrantService.storeEmbedding(docId, embedding, {
        title,
        source,
        metadata,
        createdAt: new Date().toISOString()
      });

      // Store document metadata in Postgres
      await this.postgresService.storeDocument(
        docId,
        title,
        content,
        source,
        { ...metadata, embeddingGenerated: true }
      );

      return {
        id: docId,
        title,
        source,
        message: 'Document successfully ingested'
      };
    } catch (error) {
      console.error('Error ingesting document:', error);
      throw error;
    }
  }

  async ingestDocuments(documents) {
    const results = [];
    for (const doc of documents) {
      try {
        const result = await this.ingestDocument(doc.title, doc.content, doc.source, doc.metadata);
        results.push(result);
      } catch (error) {
        console.error(`Error ingesting document "${doc.title}":`, error);
        results.push({
          title: doc.title,
          error: error.message
        });
      }
    }
    return results;
  }

  async searchDocuments(query, limit = 5) {
    try {
      // Generate embedding for the query
      const queryEmbedding = await this.geminiService.generateEmbedding(query);

      // Find similar documents in Qdrant
      const similarDocs = await this.qdrantService.findSimilar(queryEmbedding, limit);

      // Return the relevant document information
      return similarDocs.map(doc => ({
        id: doc.id,
        score: doc.score,
        title: doc.payload.title,
        source: doc.payload.source,
        content: doc.payload.content,
        metadata: doc.payload.metadata
      }));
    } catch (error) {
      console.error('Error searching documents:', error);
      // If it's an API key error, return empty results instead of throwing
      if (error.message && (error.message.includes('API key not valid') || error.message.includes('API_KEY_INVALID'))) {
        console.warn('Returning empty results due to API key error');
        return []; // Return empty array instead of throwing
      }
      throw error;
    }
  }

  async batchIngestDocuments(documents) {
    try {
      // Extract all content for batch embedding
      const contents = documents.map(doc => doc.content);

      // Generate embeddings in batch
      const embeddings = await this.geminiService.generateEmbeddings(contents);

      const results = [];
      for (let i = 0; i < documents.length; i++) {
        const doc = documents[i];
        const embedding = embeddings[i];

        // Create a unique ID for the document
        const docId = `doc_${Date.now()}_${i}_${Math.random().toString(36).substr(2, 9)}`;

        // Store in Qdrant vector database
        await this.qdrantService.storeEmbedding(docId, embedding, {
          title: doc.title,
          source: doc.source,
          metadata: doc.metadata,
          createdAt: new Date().toISOString()
        });

        // Store document metadata in Postgres
        await this.postgresService.storeDocument(
          docId,
          doc.title,
          doc.content,
          doc.source,
          { ...doc.metadata, embeddingGenerated: true }
        );

        results.push({
          id: docId,
          title: doc.title,
          source: doc.source,
          message: 'Document successfully ingested'
        });
      }

      return results;
    } catch (error) {
      console.error('Error in batch document ingestion:', error);
      throw error;
    }
  }
}

module.exports = DocumentService;