from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os
from dotenv import load_dotenv

load_dotenv()

from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

# Add CORS middleware to allow requests from the frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ Request schema
class ChatRequest(BaseModel):
    message: str
    conversationId: str | None = None

# ✅ Response schema
class ChatResponse(BaseModel):
    response: str
    sources: list = []

@app.post("/api/chat", response_model=ChatResponse)
async def chat_endpoint(payload: ChatRequest):
    user_message = payload.message

    # 🔴 TEMP TEST RESPONSE (important)
    return {
        "response": f"You said: {user_message}",
        "sources": []
    }
