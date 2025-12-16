# RAG Chatbot Help Center Backend

This is the backend service for the Humanoid Robotics Book's RAG (Retrieval-Augmented Generation) Chatbot Help Center, powered by Google Gemini API.

## Features

- RAG-based chatbot for humanoid robotics documentation
- Google Gemini API integration for embeddings and chat
- Qdrant Cloud vector database for document storage
- Neon Serverless Postgres for conversation history
- Docusaurus integration for frontend
- Conversation management and export
- Document upload and indexing
- Rate limiting and authentication

## Tech Stack

- Node.js/Express
- Google Gemini API
- Qdrant Cloud (vector database)
- Neon Serverless Postgres
- Docker (optional)

## Prerequisites

- Node.js 16+
- Google Gemini API key
- Qdrant Cloud account and credentials
- Neon Postgres account and credentials

## Installation

1. Navigate to the backend directory:
```bash
cd humanoid-robotics-book/backend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Update `.env` with your credentials:
```env
# Google Gemini API Configuration
GEMINI_API_KEY=your_gemini_api_key_here

# Qdrant Vector Database Configuration
QDRANT_URL=your_qdrant_cloud_url_here
QDRANT_API_KEY=your_qdrant_api_key_here

# Neon Postgres Database Configuration
DATABASE_URL=your_neon_postgres_connection_string_here

# Server Configuration
PORT=3000
```

## Quick Start

1. Start the development server:
```bash
npm run dev
```

2. The server will start on `http://localhost:3000`

**Important**: Make sure the backend server is running before using the chatbot in the Docusaurus frontend.

## API Endpoints

### Chat
- `POST /api/chat` - Send a message and get a response
- `POST /api/chat/contextual` - Send a message with explicit context

### Documents
- `POST /api/documents` - Upload a single document
- `POST /api/documents/batch` - Upload multiple documents
- `POST /api/search` - Search documents

### Conversations
- `GET /api/conversations` - Get user's conversations
- `GET /api/conversations/:id` - Get specific conversation
- `GET /api/conversations/:id/export` - Export conversation
- `DELETE /api/conversations/:id` - Delete conversation

### Health Check
- `GET /health` - Check server health

## Frontend Integration

The backend is designed to work with the Docusaurus frontend. The chat interface component is located at `src/components/ChatInterface/index.js` in the Docusaurus project.

## Environment Variables

- `GEMINI_API_KEY`: Google Gemini API key (required)
- `QDRANT_URL`: Qdrant Cloud endpoint (required)
- `QDRANT_API_KEY`: Qdrant authentication key (required)
- `DATABASE_URL`: Neon Postgres connection string (required)
- `PORT`: Server port (default: 3000)
- `LOG_LEVEL`: Logging level (default: info)

## Security

- All API endpoints require X-API-Key header authentication
- Rate limiting to prevent abuse
- Input validation and sanitization
- No hardcoded API keys

## Development

### Running Tests
```bash
npm test
```

### Running in Production
```bash
npm start
```

## Architecture

The system follows a RAG (Retrieval-Augmented Generation) architecture:
1. User asks a question
2. System retrieves relevant documents from vector database
3. Context is sent to Google Gemini API
4. Response is generated and returned to user
5. Conversation is stored in Postgres for history

## Error Handling

The system provides comprehensive error handling with appropriate HTTP status codes and error messages.

## Performance Monitoring

The system includes built-in performance monitoring with metrics logging every 5 minutes.

## Troubleshooting

### Common Issues

1. **"Cannot POST /api/chat" Error**: This means the backend server is not running. Make sure to start the backend with `npm run dev` before using the frontend.

2. **API Key Issues**: If you're getting authentication errors, verify your API keys are correctly set in the `.env` file.

3. **Database Connection Issues**: Ensure your database URLs and credentials are correct in the `.env` file.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT