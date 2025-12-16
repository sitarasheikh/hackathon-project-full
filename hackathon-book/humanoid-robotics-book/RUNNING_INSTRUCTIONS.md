# Running Instructions for Humanoid Robotics Book with RAG Chatbot

## Two Separate Applications

The Humanoid Robotics Book with RAG Chatbot consists of two separate applications that need to run simultaneously:

1. **Backend Server** - Handles API requests, database connections, and Gemini API integration
2. **Docusaurus Frontend** - Serves the documentation website with chatbot interface

## Setup and Running Instructions

### 1. Backend Server Setup

First, set up and run the backend server:

```bash
# Navigate to the backend directory
cd humanoid-robotics-book/backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit the .env file with your actual API keys and database URLs
# You'll need:
# - GEMINI_API_KEY: Your Google Gemini API key
# - QDRANT_URL: Your Qdrant Cloud URL
# - QDRANT_API_KEY: Your Qdrant API key
# - DATABASE_URL: Your Neon Postgres connection string

# Start the backend server
npm run dev
```

The backend server will start on `http://localhost:3000` by default.

### 2. Docusaurus Frontend Setup

In a separate terminal, set up and run the Docusaurus frontend:

```bash
# Navigate to the docusaurus directory
cd humanoid-robotics-book/humanoid-robotics-docusaurus

# Install dependencies
npm install

# Start the development server
npm run start
```

The Docusaurus frontend will start on `http://localhost:3000` or `http://localhost:3001` (whichever is available).

### 3. Port Configuration (If Needed)

If both applications try to run on port 3000, you'll need to change one of them:

**Option A: Change backend port**
In `humanoid-robotics-book/backend/.env`:
```
PORT=3001
```

**Option B: Change frontend port**
Docusaurus will automatically use the next available port, or you can specify:
```bash
# Start Docusaurus on a specific port
docusaurus start --port 3002
```

### 4. Using the Chatbot

1. Make sure both servers are running
2. Open your browser to the Docusaurus frontend (usually `http://localhost:3000` or `http://localhost:3001`)
3. Navigate to the chat interface via:
   - The "Chat" dropdown in the navbar, or
   - The links in the "Module 7: RAG Chatbot Help Center" section of the sidebar
4. The frontend will communicate with the backend server to provide chat functionality

## Troubleshooting Common Issues

### Issue: "Cannot POST /api/chat" Error
**Cause**: Backend server is not running
**Solution**: Start the backend server with `npm run dev` in the backend directory

### Issue: Port Already in Use
**Cause**: Both servers trying to use the same port
**Solution**: Configure different ports for backend and frontend as described above

### Issue: API Key Configuration
**Cause**: Missing or incorrect API keys in backend environment
**Solution**: Verify all required environment variables are set in the backend `.env` file

## Development Workflow

For development, you'll typically have multiple terminal windows/tabs open:
- One for the backend server
- One for the Docusaurus frontend
- Optionally one for running tests or other tasks

Both applications need to be running simultaneously for the chatbot to function properly.