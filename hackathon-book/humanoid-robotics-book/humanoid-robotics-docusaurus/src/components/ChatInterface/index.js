import React, { useState, useEffect, useRef } from 'react';
import './ChatInterface.css';

const ChatInterface = ({ apiUrl = 'http://localhost:8000' }) => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [conversationId, setConversationId] = useState(null);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);

  // auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim() || isLoading) return;

    const userMsg = {
      id: Date.now(),
      role: 'user',
      content: inputMessage,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${apiUrl}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMsg.content,
          conversationId: conversationId,
        }),
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(text || 'Backend error');
      }

      const data = await response.json();

      // conversation id (safe)
      const newConversationId =
        data?.conversationId || data?.data?.conversationId;

      if (newConversationId && !conversationId) {
        setConversationId(newConversationId);
      }

      // assistant response (SAFE)
      const assistantText =
        data?.data?.response ||
        data?.response ||
        data?.answer ||
        '⚠️ No response from backend';

      const assistantMsg = {
        id: Date.now() + 1,
        role: 'assistant',
        content: assistantText,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error(err);
      setError(err.message);

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 2,
          role: 'system',
          content: `Error: ${err.message}`,
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const newChat = () => {
    setMessages([]);
    setConversationId(null);
    setError(null);
  };

  return (
    <div className="chat-interface">
      <div className="chat-header">
        <h3>🤖 Humanoid Robotics Help Center</h3>
        <button onClick={newChat}>New Chat</button>
      </div>

      <div className="chat-messages">
        {messages.length === 0 && (
          <div className="welcome">
            Ask anything about <b>Physical AI & Humanoid Robotics</b>
          </div>
        )}

        {messages.map((m) => (
          <div key={m.id} className={`msg ${m.role}`}>
            <b>{m.role === 'user' ? 'You' : m.role === 'assistant' ? 'Bot' : 'System'}</b>
            <div>{m.content}</div>
          </div>
        ))}

        {isLoading && <div className="msg assistant">Typing...</div>}
        <div ref={messagesEndRef} />
      </div>

      {error && <div className="error">{error}</div>}

      <form onSubmit={handleSendMessage} className="chat-input">
        <input
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          placeholder="Ask about humanoid robotics..."
        />
        <button type="submit" disabled={isLoading}>
          Send
        </button>
      </form>
    </div>
  );
};

export default ChatInterface;
