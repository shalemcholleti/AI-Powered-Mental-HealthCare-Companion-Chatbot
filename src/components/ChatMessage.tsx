import React from 'react';
import { Bot, User } from 'lucide-react';
import type { Message } from '../types/chat';

interface ChatMessageProps {
  message: Message;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const { isBot, text, image, searchResults } = message;

  return (
    <div className={`flex gap-3 ${isBot ? 'flex-row' : 'flex-row-reverse'}`}>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
        isBot ? 'bg-purple-900/50' : 'bg-blue-900/50'
      }`}>
        {isBot ? (
          <Bot className="w-5 h-5 text-purple-400" />
        ) : (
          <User className="w-5 h-5 text-blue-400" />
        )}
      </div>
      
      <div className={`flex flex-col gap-2 max-w-[80%] ${isBot ? 'items-start' : 'items-end'}`}>
        {image && (
          <img 
            src={image} 
            alt="User uploaded" 
            className="rounded-lg max-w-xs max-h-48 object-cover"
          />
        )}
        
        <div className={`rounded-2xl px-4 py-2 ${
          isBot ? 'bg-purple-900/30 text-purple-100' : 'bg-blue-900/30 text-blue-100'
        }`}>
          <p className="whitespace-pre-wrap">{text}</p>
        </div>

        {searchResults && searchResults.length > 0 && (
          <div className="mt-2 space-y-2">
            {searchResults.map((result, index) => (
              <a
                key={index}
                href={result.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-3 rounded-lg bg-gray-900/50 hover:bg-gray-900/70 transition-all border border-gray-800"
              >
                <h3 className="font-medium text-purple-400">{result.title}</h3>
                <p className="text-sm text-gray-400 mt-1">{result.snippet}</p>
                {result.image && (
                  <img
                    src={result.image}
                    alt={result.title}
                    className="mt-2 rounded h-20 object-cover"
                  />
                )}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}