// Conversation summarization service using Gemini
const GeminiService = require('./geminiService');

class SummarizationService {
  constructor() {
    this.geminiService = new GeminiService();
  }

  async summarizeConversation(messages, maxLength = 100) {
    try {
      if (!messages || messages.length === 0) {
        return 'No messages to summarize';
      }

      // Format the conversation for summarization
      let conversationText = 'Conversation Summary:\n\n';
      for (const message of messages) {
        conversationText += `${message.role}: ${message.content}\n\n`;
      }

      // Create a prompt for summarization
      const prompt = `
        Please provide a concise summary of the following conversation.
        Focus on the main topics discussed and the key points made.
        Keep the summary under ${maxLength} words.

        Conversation:
        ${conversationText}

        Summary:
      `;

      const summary = await this.geminiService.generateCompletion(prompt);
      return summary;
    } catch (error) {
      console.error('Error summarizing conversation:', error);
      throw error;
    }
  }

  async summarizeDocument(content, maxLength = 150) {
    try {
      const prompt = `
        Please provide a concise summary of the following document.
        Focus on the main points, key concepts, and important information.
        Keep the summary under ${maxLength} words.

        Document:
        ${content}

        Summary:
      `;

      const summary = await this.geminiService.generateCompletion(prompt);
      return summary;
    } catch (error) {
      console.error('Error summarizing document:', error);
      throw error;
    }
  }

  async extractKeyPoints(text, maxPoints = 5) {
    try {
      const prompt = `
        Please extract the key points from the following text.
        Return them as a numbered list.
        Extract no more than ${maxPoints} key points.

        Text:
        ${text}

        Key Points:
      `;

      const response = await this.geminiService.generateCompletion(prompt);
      return response;
    } catch (error) {
      console.error('Error extracting key points:', error);
      throw error;
    }
  }

  async generateTitle(conversationMessages) {
    try {
      if (!conversationMessages || conversationMessages.length === 0) {
        return 'New Conversation';
      }

      // Use the first few messages to generate a title
      const firstMessages = conversationMessages.slice(0, 3);
      let context = 'First messages of a conversation:\n\n';
      for (const msg of firstMessages) {
        context += `${msg.role}: ${msg.content}\n`;
      }

      const prompt = `
        Based on the following conversation context, generate a short, descriptive title (under 10 words) for this conversation.

        Context:
        ${context}

        Title:
      `;

      const title = await this.geminiService.generateCompletion(prompt);
      // Clean up the response to get just the title
      return title.trim().replace(/["']/g, '');
    } catch (error) {
      console.error('Error generating conversation title:', error);
      return 'New Conversation';
    }
  }
}

module.exports = SummarizationService;