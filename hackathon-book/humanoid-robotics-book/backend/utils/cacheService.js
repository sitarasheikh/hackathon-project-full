// Simple in-memory caching service
class CacheService {
  constructor() {
    this.cache = new Map();
    this.timeouts = new Map();
  }

  set(key, value, ttl = 300000) { // Default TTL: 5 minutes
    // Clear any existing timeout for this key
    if (this.timeouts.has(key)) {
      clearTimeout(this.timeouts.get(key));
      this.timeouts.delete(key);
    }

    // Set the value
    this.cache.set(key, value);

    // Set expiration timeout
    const timeout = setTimeout(() => {
      this.delete(key);
    }, ttl);

    this.timeouts.set(key, timeout);
  }

  get(key) {
    return this.cache.get(key);
  }

  has(key) {
    return this.cache.has(key);
  }

  delete(key) {
    if (this.timeouts.has(key)) {
      clearTimeout(this.timeouts.get(key));
      this.timeouts.delete(key);
    }
    return this.cache.delete(key);
  }

  clear() {
    // Clear all timeouts
    for (const timeout of this.timeouts.values()) {
      clearTimeout(timeout);
    }
    this.timeouts.clear();
    this.cache.clear();
  }

  // Create a cache key from request parameters
  static createCacheKey(prefix, params) {
    const sortedParams = Object.keys(params)
      .sort()
      .map(key => `${key}=${params[key]}`)
      .join('&');

    return `${prefix}:${sortedParams}`;
  }

  // Specific cache methods for common operations
  setQueryCache(query, results, ttl = 60000) { // 1 minute for query results
    const key = `query:${query.toLowerCase().substring(0, 100)}`;
    this.set(key, results, ttl);
  }

  getQueryCache(query) {
    const key = `query:${query.toLowerCase().substring(0, 100)}`;
    return this.get(key);
  }

  setConversationCache(conversationId, history, ttl = 300000) { // 5 minutes for conversation history
    const key = `conv:${conversationId}`;
    this.set(key, history, ttl);
  }

  getConversationCache(conversationId) {
    const key = `conv:${conversationId}`;
    return this.get(key);
  }

  setEmbeddingCache(text, embedding, ttl = 3600000) { // 1 hour for embeddings
    const key = `emb:${this.hashString(text)}`;
    this.set(key, embedding, ttl);
  }

  getEmbeddingCache(text) {
    const key = `emb:${this.hashString(text)}`;
    return this.get(key);
  }

  // Simple hash function for text
  hashString(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    return hash.toString();
  }
}

module.exports = new CacheService(); // Singleton instance