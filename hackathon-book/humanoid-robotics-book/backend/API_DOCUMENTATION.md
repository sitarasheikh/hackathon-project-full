# RAG Chatbot Help Center API Documentation

## Base URL
All API endpoints are relative to `http://localhost:3000` (or your deployed URL)

## Authentication
All endpoints require an API key in the `X-API-Key` header:
```
X-API-Key: your-gemini-api-key-here
```

## Common Response Format
All API responses follow this format:
```json
{
  "status": "success|error",
  "statusCode": 200,
  "message": "Human-readable message",
  "data": {},
  "timestamp": "2023-01-01T00:00:00.000Z"
}
```

## Endpoints

### Health Check
```
GET /health
```
Check if the server is running.

**Response:**
```json
{
  "status": "success",
  "statusCode": 200,
  "message": "RAG Chatbot Help Center API is running",
  "timestamp": "2023-01-01T00:00:00.000Z"
}
```

### Chat Endpoints

#### Send Chat Message
```
POST /api/chat
```
Send a message to the chatbot and receive a response.

**Request Body:**
```json
{
  "message": "Your question here",
  "conversationId": "optional conversation ID",
  "context": [
    {
      "id": "document ID",
      "title": "Document title",
      "content": "Relevant context content",
      "source": "Document source",
      "score": 0.9
    }
  ]
}
```

**Response:**
```json
{
  "status": "success",
  "statusCode": 200,
  "message": "Chat response generated successfully",
  "data": {
    "response": "The chatbot's response",
    "sources": [
      {
        "id": "source document ID",
        "title": "Source document title",
        "source": "Source URL",
        "score": 0.85
      }
    ],
    "conversationId": "new or existing conversation ID"
  },
  "timestamp": "2023-01-01T00:00:00.000Z"
}
```

#### Send Contextual Message
```
POST /api/chat/contextual
```
Send a message with explicit context.

**Request Body:**
```json
{
  "message": "Your question here",
  "context": [
    {
      "id": "document ID",
      "title": "Document title",
      "content": "Relevant context content"
    }
  ],
  "conversationId": "optional conversation ID"
}
```

### Document Endpoints

#### Upload Single Document
```
POST /api/documents
```
Upload a single document to the knowledge base.

**Request Body:**
```json
{
  "title": "Document title",
  "content": "Full document content",
  "source": "Document source URL or location",
  "metadata": {
    "author": "Author name",
    "tags": ["tag1", "tag2"]
  }
}
```

**Response:**
```json
{
  "status": "success",
  "statusCode": 201,
  "message": "Document created successfully",
  "data": {
    "id": "generated document ID",
    "title": "Document title",
    "source": "Document source",
    "message": "Document successfully ingested"
  },
  "timestamp": "2023-01-01T00:00:00.000Z"
}
```

#### Upload Multiple Documents
```
POST /api/documents/batch
```
Upload multiple documents in a single request.

**Request Body:**
```json
{
  "documents": [
    {
      "title": "Document 1 title",
      "content": "Document 1 content",
      "source": "Document 1 source"
    },
    {
      "title": "Document 2 title",
      "content": "Document 2 content",
      "source": "Document 2 source"
    }
  ]
}
```

#### Search Documents
```
POST /api/search
```
Search for documents based on a query.

**Request Body:**
```json
{
  "query": "Your search query",
  "limit": 5
}
```

**Response:**
```json
{
  "status": "success",
  "statusCode": 200,
  "message": "Found 3 documents matching query: Your search query",
  "data": {
    "query": "Your search query",
    "results": [
      {
        "id": "document ID",
        "score": 0.95,
        "title": "Document title",
        "source": "Document source",
        "content": "Document content snippet",
        "metadata": {}
      }
    ],
    "count": 3
  },
  "timestamp": "2023-01-01T00:00:00.000Z"
}
```

### Conversation Endpoints

#### Get User Conversations
```
GET /api/conversations
```
Get a list of the user's conversations.

**Query Parameters:**
- `limit` (optional, default: 10): Number of conversations to return
- `offset` (optional, default: 0): Number of conversations to skip

**Response:**
```json
{
  "status": "success",
  "statusCode": 200,
  "message": "User conversations retrieved successfully",
  "data": [
    {
      "id": "conversation ID",
      "user_id": "user ID",
      "created_at": "2023-01-01T00:00:00.000Z",
      "updated_at": "2023-01-01T00:00:00.000Z",
      "message_count": 5
    }
  ],
  "timestamp": "2023-01-01T00:00:00.000Z"
}
```

#### Get Conversation Details
```
GET /api/conversations/:id
```
Get details about a specific conversation.

**Response:**
```json
{
  "status": "success",
  "statusCode": 200,
  "message": "Conversation retrieved successfully",
  "data": {
    "id": "conversation ID",
    "user_id": "user ID",
    "created_at": "2023-01-01T00:00:00.000Z",
    "updated_at": "2023-01-01T00:00:00.000Z",
    "message_count": 5,
    "first_message": {
      "role": "user",
      "content": "First message content",
      "timestamp": "2023-01-01T00:00:00.000Z"
    },
    "last_message": {
      "role": "assistant",
      "content": "Last message content",
      "timestamp": "2023-01-01T00:00:00.000Z"
    }
  },
  "timestamp": "2023-01-01T00:00:00.000Z"
}
```

#### Export Conversation
```
GET /api/conversations/:id/export
```
Export a conversation in various formats.

**Query Parameters:**
- `format` (optional, default: json): json, text, or markdown

This endpoint returns the conversation data as a downloadable file.

#### Delete Conversation
```
DELETE /api/conversations/:id
```
Delete a conversation and all its messages.

**Response:**
```json
{
  "status": "success",
  "statusCode": 200,
  "message": "Conversation deleted successfully",
  "data": {
    "success": true,
    "message": "Conversation deleted successfully"
  },
  "timestamp": "2023-01-01T00:00:00.000Z"
}
```

## Error Responses

Common error responses:

**400 Bad Request:**
```json
{
  "status": "error",
  "statusCode": 400,
  "message": "Error message explaining the issue",
  "timestamp": "2023-01-01T00:00:00.000Z"
}
```

**401 Unauthorized:**
```json
{
  "status": "error",
  "statusCode": 401,
  "message": "Invalid or missing API key",
  "timestamp": "2023-01-01T00:00:00.000Z"
}
```

**404 Not Found:**
```json
{
  "status": "error",
  "statusCode": 404,
  "message": "Route not found",
  "timestamp": "2023-01-01T00:00:00.000Z"
}
```

**500 Internal Server Error:**
```json
{
  "status": "error",
  "statusCode": 500,
  "message": "Internal server error",
  "timestamp": "2023-01-01T00:00:00.000Z"
}
```

## Rate Limiting

The API implements rate limiting to prevent abuse. The default limit is 100 requests per 15 minutes per IP address.

## CORS

The API supports CORS for integration with web applications.

## Data Privacy

- No personal information is stored in conversations
- Conversations are tied to user IDs but can be deleted
- All data transmission is encrypted via HTTPS in production