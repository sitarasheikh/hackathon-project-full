# Database Setup Instructions

## Neon Serverless Postgres Setup

To set up the Neon Serverless Postgres database for the RAG Chatbot Help Center, follow these steps:

### 1. Install NeonCTL (if not already installed)
```bash
npm install -g neonctl
```

### 2. Initialize Neon Project
Run the following command and follow the interactive prompts:
```bash
npx neonctl@latest init
```

This will:
- Create a new Neon project
- Set up authentication
- Create a database branch
- Generate connection details

### 3. Get Connection String
After initialization, you'll receive a connection string. It will look something like:
```
postgresql://username:password@ep-xxx.us-east-1.aws.neon.tech/dbname?sslmode=require
```

### 4. Configure Environment Variables
Add the connection string to your backend `.env` file:
```env
DATABASE_URL=your_neon_connection_string_here
```

### 5. Alternative: Manual Setup
If you prefer to set up manually:
1. Go to https://neon.tech/
2. Create an account and new project
3. Get the connection string from the project dashboard
4. Add to your environment variables

## Qdrant Cloud Setup

For the vector database:

### 1. Create Qdrant Cloud Account
- Go to https://cloud.qdrant.io/
- Create an account
- Create a new cluster

### 2. Get Connection Details
- Note your Qdrant URL
- Generate an API key

### 3. Configure Environment Variables
Add to your backend `.env` file:
```env
QDRANT_URL=your_qdrant_cloud_url
QDRANT_API_KEY=your_qdrant_api_key
```

## Google Gemini API Setup

### 1. Get API Key
- Go to https://aistudio.google.com/
- Create an account or sign in
- Create a new API key

### 2. Configure Environment Variables
Add to your backend `.env` file:
```env
GEMINI_API_KEY=your_gemini_api_key
```

## Complete Environment Configuration

Your backend `.env` file should look like:
```env
GEMINI_API_KEY=your_gemini_api_key_here
QDRANT_URL=your_qdrant_cloud_url_here
QDRANT_API_KEY=your_qdrant_api_key_here
DATABASE_URL=your_neon_postgres_connection_string_here
PORT=3000
```

## Running the Backend

Once configured, start the backend server:
```bash
cd humanoid-robotics-book/backend
npm install
npm run dev
```