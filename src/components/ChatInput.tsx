import React, { useState, useRef } from 'react';
import { Send, Image as ImageIcon } from 'lucide-react';

interface ChatInputProps {
  onSubmit: (text: string, image?: File) => void;
  isLoading: boolean;
}

export function ChatInput({ onSubmit, isLoading }: ChatInputProps) {
  const [text, setText] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() && !image) return;
    
    onSubmit(text, image || undefined);
    setText('');
    setImage(null);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="border-t border-gray-800 p-4">
      {image && (
        <div className="mb-2 flex items-center gap-2">
          <img
            src={URL.createObjectURL(image)}
            alt="Upload preview"
            className="w-16 h-16 rounded object-cover"
          />
          <button
            type="button"
            onClick={() => setImage(null)}
            className="text-red-400 text-sm hover:text-red-300"
          >
            Remove
          </button>
        </div>
      )}
      
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="p-2 text-gray-400 hover:text-purple-400 transition-colors"
          disabled={isLoading}
        >
          <ImageIcon className="w-5 h-5" />
        </button>
        
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 p-2 bg-gray-900/50 border border-gray-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          disabled={isLoading}
        />
        
        <button
          type="submit"
          className={`p-2 rounded-lg ${
            isLoading || (!text.trim() && !image)
              ? 'bg-gray-800 text-gray-600'
              : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700'
          }`}
          disabled={isLoading || (!text.trim() && !image)}
        >
          <Send className="w-5 h-5" />
        </button>
        
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="hidden"
        />
      </div>
    </form>
  );
}