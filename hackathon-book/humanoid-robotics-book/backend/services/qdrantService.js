// Qdrant service for vector storage
const { QdrantClient } = require('@qdrant/js-client-rest');
const config = require('../config/config');

class QdrantService {
  constructor() {
    this.client = new QdrantClient({
      url: config.qdrant.url,
      apiKey: config.qdrant.apiKey,
    });
    this.collectionName = config.qdrant.collectionName;
  }

  async initializeCollection() {
    try {
      // Check if collection exists
      await this.client.getCollection(this.collectionName);
      console.log(`Collection ${this.collectionName} already exists`);
    } catch (error) {
      // Collection doesn't exist, create it
      await this.client.createCollection(this.collectionName, {
        vectors: {
          size: 768, // Gemini embeddings size
          distance: 'Cosine',
        },
      });
      console.log(`Created collection ${this.collectionName}`);
    }
  }

  async storeEmbedding(id, embedding, metadata) {
    await this.client.upsert(this.collectionName, {
      points: [
        {
          id: id,
          vector: embedding,
          payload: metadata,
        },
      ],
    });
  }

  async findSimilar(embedding, limit = 5) {
    const results = await this.client.search(this.collectionName, {
      vector: embedding,
      limit: limit,
      with_payload: true,
    });

    return results.map(result => ({
      id: result.id,
      score: result.score,
      payload: result.payload,
    }));
  }

  async deleteEmbedding(id) {
    await this.client.delete(this.collectionName, {
      points: [id],
    });
  }
}

module.exports = QdrantService;