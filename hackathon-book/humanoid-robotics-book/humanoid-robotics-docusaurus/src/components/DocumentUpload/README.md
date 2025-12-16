# Document Upload Component

This component allows users to upload documents to enhance the Humanoid Robotics Help Center's knowledge base.

## Important Security Note

⚠️ **Security Warning**: The API key should never be exposed in frontend code in a production environment. This component is designed to work with a backend proxy that handles the API key securely.

## Configuration

The component accepts the following props:

- `apiKey`: The Google Gemini API key (in a production environment, this should come from a secure backend proxy)
- `apiUrl`: The URL of the backend API server (default: 'http://localhost:3000')

## Backend Proxy Setup

For production use, set up a backend proxy that handles the API key securely:

1. Create an API endpoint on your server that accepts document upload requests
2. The server should forward requests to the appropriate backend services using the stored API key
3. The frontend component should communicate with your server endpoint instead of directly with the backend services

## Environment Variables

For development, you can set these environment variables:

```bash
# In your Docusaurus project root, create a .env file:
REACT_APP_GEMINI_API_KEY=your_api_key_here
REACT_APP_API_URL=http://localhost:3000
```

## Usage

The component is integrated into the Docusaurus site and accessible via the navigation menu.