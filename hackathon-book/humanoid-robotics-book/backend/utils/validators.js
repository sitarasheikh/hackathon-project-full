// Input validation utilities
const validator = require('validator');

class Validators {
  // Validate API request body
  static validateChatRequest(body) {
    const errors = [];

    if (!body.message || typeof body.message !== 'string' || body.message.trim().length === 0) {
      errors.push('Message is required and must be a non-empty string');
    }

    if (body.conversationId && typeof body.conversationId !== 'string') {
      errors.push('Conversation ID must be a string');
    }

    if (body.context && !Array.isArray(body.context)) {
      errors.push('Context must be an array');
    }

    // Limit message length to prevent abuse
    if (body.message && body.message.length > 10000) {
      errors.push('Message exceeds maximum length of 10,000 characters');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  static validateDocumentRequest(body) {
    const errors = [];

    if (!body.title || typeof body.title !== 'string' || body.title.trim().length === 0) {
      errors.push('Title is required and must be a non-empty string');
    }

    if (!body.content || typeof body.content !== 'string' || body.content.trim().length === 0) {
      errors.push('Content is required and must be a non-empty string');
    }

    if (body.source && typeof body.source !== 'string') {
      errors.push('Source must be a string');
    }

    // Limit content length
    if (body.content && body.content.length > 100000) { // 100KB limit
      errors.push('Content exceeds maximum length of 100,000 characters');
    }

    // Validate title length
    if (body.title && body.title.length > 500) {
      errors.push('Title exceeds maximum length of 500 characters');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  static validateBatchDocumentsRequest(body) {
    const errors = [];

    if (!body.documents || !Array.isArray(body.documents)) {
      errors.push('Documents array is required');
      return {
        isValid: false,
        errors
      };
    }

    if (body.documents.length > 100) {
      errors.push('Maximum 100 documents allowed per batch request');
    }

    for (let i = 0; i < body.documents.length; i++) {
      const doc = body.documents[i];
      const docValidation = this.validateDocumentRequest(doc);
      if (!docValidation.isValid) {
        errors.push(`Document at index ${i} has validation errors: ${docValidation.errors.join(', ')}`);
      }
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  static validateSearchRequest(body) {
    const errors = [];

    if (!body.query || typeof body.query !== 'string' || body.query.trim().length === 0) {
      errors.push('Query is required and must be a non-empty string');
    }

    if (body.limit && (typeof body.limit !== 'number' || body.limit < 1 || body.limit > 100)) {
      errors.push('Limit must be a number between 1 and 100');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  // Sanitize user input to prevent XSS
  static sanitizeInput(input) {
    if (typeof input === 'string') {
      return validator.escape(input);
    } else if (typeof input === 'object' && input !== null) {
      const sanitized = {};
      for (const key in input) {
        if (input.hasOwnProperty(key)) {
          sanitized[key] = this.sanitizeInput(input[key]);
        }
      }
      return sanitized;
    }
    return input;
  }

  // Validate user ID format
  static validateUserId(userId) {
    if (!userId) return false;

    // Basic validation - user ID should be a string with reasonable length
    return typeof userId === 'string' && userId.length >= 1 && userId.length <= 255;
  }

  // Validate conversation ID format
  static validateConversationId(conversationId) {
    if (!conversationId) return false;

    // Basic validation - conversation ID should be a string with reasonable length
    return typeof conversationId === 'string' && conversationId.length >= 1 && conversationId.length <= 255;
  }
}

module.exports = Validators;