import { GoogleGenerativeAI } from '@google/generative-ai';

const GOOGLE_SEARCH_API = 'https://customsearch.googleapis.com/customsearch/v1';
const SEARCH_API_KEY = 'AIzaSyCv3elRTDGcsXiZQjQoQ3oLfAO5E9GJIiM';
const SEARCH_ENGINE_ID = '017576662512468239146:omuauf_lfve';

interface SearchResult {
  title: string;
  link: string;
  snippet: string;
  image?: string;
}

export async function searchGoogle(query: string): Promise<SearchResult[]> {
  try {
    const response = await fetch(
      `${GOOGLE_SEARCH_API}?key=${SEARCH_API_KEY}&cx=${SEARCH_ENGINE_ID}&q=${encodeURIComponent(
        query
      )}&num=3`
    );
    const data = await response.json();
    
    return data.items?.map((item: any) => ({
      title: item.title,
      link: item.link,
      snippet: item.snippet,
      image: item.pagemap?.cse_image?.[0]?.src,
    })) || [];
  } catch (error) {
    console.error('Search error:', error);
    return [];
  }
}