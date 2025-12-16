// Google Gemini service for embeddings and chat
const { GoogleGenerativeAI } = require('@google/generative-ai');
const config = require('../config/config');

class GeminiService {
  constructor() {
    if (!config.gemini.apiKey || config.gemini.apiKey === 'YOUR_API_KEY_HERE' || config.gemini.apiKey === '') {
      console.warn('Warning: GEMINI_API_KEY not configured. Gemini functionality will use mock responses.');
      this.generativeAi = null;
      this.chatModel = null;
      this.embeddingModel = null;
      this.apiConfigured = false;
    } else {
      this.generativeAi = new GoogleGenerativeAI(config.gemini.apiKey);
      this.chatModel = this.generativeAi.getGenerativeModel({
        model: config.gemini.chatModel
      });
      // Create embedding model instance
      this.embeddingModel = this.generativeAi.getGenerativeModel({
        model: config.gemini.embeddingModel
      });
      this.apiConfigured = true;
    }
  }

  async generateEmbedding(text) {
    try {
      if (!this.apiConfigured) {
        // Return a mock embedding for development purposes
        console.warn('Using mock embedding since API key not configured');
        // Return a simple mock embedding (768 dimensions like Gemini)
        return Array(768).fill(0).map(() => Math.random());
      }

      // Using the proper embedding API from Google Generative AI
      const embeddingResult = await this.embeddingModel.embedContent(text);
      return embeddingResult.embedding.values;
    } catch (error) {
      console.error('Error generating embedding:', error);
      throw error;
    }
  }

  async generateEmbeddings(texts) {
    try {
      if (!this.apiConfigured) {
        // Return mock embeddings for development purposes
        console.warn('Using mock embeddings since API key not configured');
        return texts.map(() => Array(768).fill(0).map(() => Math.random()));
      }

      // Using batch embedding for better efficiency
      const embedResponse = await this.embeddingModel.batchEmbedContents({
        requests: texts.map(text => ({ content: text }))
      });

      return embedResponse.embeddings.map(embedding => embedding.values);
    } catch (error) {
      console.error('Error generating embeddings:', error);
      throw error;
    }
  }

  async generateChatResponse(userMessage, context = [], conversationHistory = []) {
    try {
      if (!this.apiConfigured) {
        // Return a mock response for development purposes
        console.warn('Using mock chat response since API key not configured');
        return `This is a mock response for: "${userMessage}". The actual Gemini API is not configured. Please set your GEMINI_API_KEY in the backend environment.`;
      }

      // Construct the prompt with context and conversation history
      let prompt = "You are a helpful assistant for the Humanoid Robotics Book. Use the following context to answer the user's question:\n\n";

      if (context && context.length > 0) {
        prompt += "Context:\n";
        context.forEach((ctx, index) => {
          prompt += `${index + 1}. ${ctx.content || ctx}\n`;
        });
        prompt += "\n";
      }

      if (conversationHistory && conversationHistory.length > 0) {
        prompt += "Previous conversation:\n";
        conversationHistory.forEach(msg => {
          prompt += `${msg.role}: ${msg.content}\n`;
        });
        prompt += "\n";
      }

      prompt += `User question: ${userMessage}\n\nAssistant:`;

      const result = await this.chatModel.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      return text;
    } catch (error) {
      console.error('Error generating chat response:', error);
      // If there's an API key error, return a helpful mock response
      if (error.message && (error.message.includes('API key not valid') || error.message.includes('API_KEY_INVALID'))) {
        console.warn('Using mock response due to API key error');
        return `I'm having trouble connecting to the AI service due to an API key configuration issue. This is a placeholder response for: "${userMessage}". To get full functionality, please configure a valid GEMINI_API_KEY in the backend environment.`;
      }
      throw error;
    }
  }

  async generateCompletion(prompt) {
    try {
      if (!this.apiConfigured) {
        // Return a mock completion for development purposes
        console.warn('Using mock completion since API key not configured');
        return `Mock completion for prompt: "${prompt}". The actual Gemini API is not configured. Please set your GEMINI_API_KEY in the backend environment.`;
      }

      const result = await this.chatModel.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Error generating completion:', error);
      throw error;
    }
  }
}

module.exports = GeminiService;