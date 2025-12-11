import React, { useState, useRef, useEffect } from 'react';
import { Heart } from 'lucide-react';
import { getChatResponse } from '../lib/gemini';
import { ChatMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';
import type { Message } from '../types/chat';

export function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      text: "Hello! I'm your mental health companion. How are you feeling today? You can share your thoughts or upload an image that represents your mood.",
      isBot: true,
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (text: string, image?: File) => {
    if ((!text && !image) || isLoading) return;

    let imageUrl: string | undefined;
    if (image) {
      imageUrl = URL.createObjectURL(image);
    }

    setMessages((prev) => [...prev, { text, isBot: false, image: imageUrl }]);
    setIsLoading(true);

    try {
      const response = await getChatResponse(text, image);
      setMessages((prev) => [
        ...prev,
        { 
          text: response.text, 
          isBot: true, 
          searchResults: response.searchResults 
        },
      ]);
    } catch (error) {
      console.error('Error:', error);
      setMessages((prev) => [
        ...prev,
        {
          text: "I'm having trouble responding right now. Please try again.",
          isBot: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div 
      className="min-h-screen bg-black"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="min-h-screen bg-black/70 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-black/40 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden border border-gray-800">
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 p-6 border-b border-gray-800">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/10 rounded-lg">
                  <Heart className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white">Mental Health Companion</h1>
                  <p className="text-purple-300">Your safe space for support and guidance</p>
                </div>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="h-[60vh] overflow-y-auto p-4 space-y-4">
              {messages.map((message, index) => (
                <ChatMessage key={index} message={message} />
              ))}
              {isLoading && (
                <div className="flex items-center gap-2 text-gray-400 p-4">
                  <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                  <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                  <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" />
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Chat Input */}
            <ChatInput onSubmit={handleSubmit} isLoading={isLoading} />
          </div>

          <p className="text-center text-gray-400 text-sm mt-4">
            Remember: This AI companion is not a substitute for professional mental health care.
            If you're in crisis, please reach out to a qualified mental health professional or
            emergency services.
          </p>
        </div>
      </div>
    </div>
  );
}