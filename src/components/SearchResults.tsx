import React from 'react';
import type { SearchResult } from '../types/chat';

interface SearchResultsProps {
  results: SearchResult[];
}

export function SearchResults({ results }: SearchResultsProps) {
  if (results.length === 0) return null;

  return (
    <div className="mt-4 space-y-3">
      <h3 className="text-sm font-medium text-gray-500">Related Resources:</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {results.map((result, index) => (
          <a
            key={index}
            href={result.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
          >
            {result.image && (
              <img
                src={result.image}
                alt={result.title}
                className="w-full h-32 object-cover rounded-lg mb-2"
              />
            )}
            <h4 className="font-medium text-gray-900 line-clamp-2">{result.title}</h4>
            <p className="text-sm text-gray-500 mt-1 line-clamp-2">{result.snippet}</p>
          </a>
        ))}
      </div>
    </div>
  );
}