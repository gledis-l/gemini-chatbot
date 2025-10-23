import React, { useState, useEffect, useRef } from 'react';
import { Chat } from '@google/genai';
import { ChatMessage as ChatMessageType } from './types';
import { createChatSession } from './services/geminiService';
import { ChatMessage } from './components/ChatMessage';
import { ChatInput } from './components/ChatInput';
import { WelcomeMessage } from './components/WelcomeMessage';

const App: React.FC = () => {
  const [chat, setChat] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize the chat session
    setChat(createChatSession());
  }, []);

  useEffect(() => {
    // Scroll to the bottom of the chat container when new messages are added
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async (messageText: string) => {
    if (!chat || isLoading) return;

    setIsLoading(true);

    const userMessage: ChatMessageType = { role: 'user', text: messageText };
    setMessages((prevMessages) => [...prevMessages, userMessage]);
    
    // Add a placeholder for the model's response
    setMessages((prevMessages) => [...prevMessages, { role: 'model', text: '' }]);

    try {
      const stream = await chat.sendMessageStream({ message: messageText });
      
      let fullResponse = '';
      for await (const chunk of stream) {
        const chunkText = chunk.text;
        fullResponse += chunkText;
        setMessages((prevMessages) => {
            const newMessages = [...prevMessages];
            if (newMessages.length > 0 && newMessages[newMessages.length - 1].role === 'model') {
               newMessages[newMessages.length - 1].text = fullResponse;
            }
            return newMessages;
        });
      }
    } catch (error) {
      console.error('Error sending message:', error);
       setMessages((prevMessages) => {
          const newMessages = [...prevMessages];
           if (newMessages.length > 0 && newMessages[newMessages.length - 1].role === 'model') {
             newMessages[newMessages.length - 1].text = "Sorry, I encountered an error. Please try again.";
           }
          return newMessages;
       });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-white">
      <header className="p-4 bg-gray-800 border-b border-gray-700">
        <h1 className="text-xl font-semibold text-center">Gemini Code Assistant</h1>
      </header>
      <main ref={chatContainerRef} className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <WelcomeMessage />
        ) : (
          messages.map((msg, index) => <ChatMessage key={index} message={msg} />)
        )}
      </main>
      <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
    </div>
  );
};

export default App;
