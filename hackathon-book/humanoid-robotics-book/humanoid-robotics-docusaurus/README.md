# Humanoid Robotics Book - Docusaurus Site

This website is built using [Docusaurus](https://docusaurus.io/), a modern static website generator. It contains the "Physical AI & Humanoid Robotics: From Intelligent Embodiment to Real-World Systems" book.

## Chatbot Integration

The site includes an integrated RAG (Retrieval-Augmented Generation) chatbot that allows users to ask questions about humanoid robotics and get answers based on the book's content.

### Features

- 🤖 Interactive chat interface accessible from the navbar
- 📤 Document upload functionality to enhance the knowledge base
- 📚 Seamless integration with the book's documentation
- 🔐 Secure API key handling (backend proxy recommended for production)

### Navigation

The chatbot is accessible in multiple ways:
1. **Navbar**: Click the "Chat" dropdown in the top navigation bar
2. **Sidebar**: Under "Module 7: RAG Chatbot Help Center", you'll find links to:
   - 🤖 Chat with Help Center
   - 📤 Upload Documents

### Setup for Development

**Important**: This project consists of two separate applications that must run simultaneously:

1. **Backend Server** (required for chatbot functionality):
   ```bash
   cd ../backend
   npm install
   npm run dev  # This starts the backend on http://localhost:3001
   ```

2. **Docusaurus Frontend**:
   ```bash
   cd ../humanoid-robotics-docusaurus  # You are currently in this directory
   npm install
   npm run start  # This starts the frontend on http://localhost:3000 (or next available port)
   ```

### Required Services

For the chatbot to work, you need to configure the following in the backend `.env` file:
- Google Gemini API key
- Qdrant Cloud URL and API key
- Neon Postgres database URL

### Security Note

⚠️ **Important**: API keys are handled securely on the backend server. The frontend communicates with the backend, which then handles the API keys internally.

## Installation

```bash
yarn
```

## Local Development

```bash
yarn start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

## Build

```bash
yarn build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

## Deployment

Using SSH:

```bash
USE_SSH=true yarn deploy
```

Not using SSH:

```bash
GIT_USER=<Your GitHub username> yarn deploy
```

If you are using GitHub pages for hosting, this command is a convenient way to build the website and push to the `gh-pages` branch.
