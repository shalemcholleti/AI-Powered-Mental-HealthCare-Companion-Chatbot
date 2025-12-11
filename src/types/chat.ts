export interface SearchResult {
  title: string;
  link: string;
  snippet: string;
  image?: string;
}

export interface Message {
  text: string;
  isBot: boolean;
  image?: string;
  searchResults?: SearchResult[];
}