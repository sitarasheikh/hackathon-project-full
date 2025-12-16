// API response formatting utilities
class ResponseFormatter {
  static success(data, message = 'Success', statusCode = 200) {
    return {
      status: 'success',
      statusCode,
      message,
      data,
      timestamp: new Date().toISOString()
    };
  }

  static error(message, statusCode = 400, errors = null) {
    return {
      status: 'error',
      statusCode,
      message,
      ...(errors && { errors }),
      timestamp: new Date().toISOString()
    };
  }

  static paginated(data, pagination) {
    return {
      status: 'success',
      statusCode: 200,
      message: 'Data retrieved successfully',
      data: data,
      pagination: {
        page: pagination.page || 1,
        limit: pagination.limit || 10,
        total: pagination.total || 0,
        pages: Math.ceil((pagination.total || 0) / (pagination.limit || 10))
      },
      timestamp: new Date().toISOString()
    };
  }

  static formatChatResponse(response, sources = [], conversationId = null) {
    return {
      status: 'success',
      statusCode: 200,
      message: 'Chat response generated successfully',
      data: {
        response: response,
        sources: sources,
        conversationId: conversationId
      },
      timestamp: new Date().toISOString()
    };
  }

  static formatDocumentSearch(results, query) {
    return {
      status: 'success',
      statusCode: 200,
      message: `Found ${results.length} documents matching query: ${query}`,
      data: {
        query,
        results: results,
        count: results.length
      },
      timestamp: new Date().toISOString()
    };
  }
}

module.exports = ResponseFormatter;