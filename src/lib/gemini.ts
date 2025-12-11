import { GoogleGenerativeAI } from '@google/generative-ai';
import { searchGoogle } from './search';

const genAI = new GoogleGenerativeAI('AIzaSyCv3elRTDGcsXiZQjQoQ3oLfAO5E9GJIiM');

export async function getChatResponse(text: string, image?: File) {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
    
    let prompt = `You are a compassionate mental health companion. Respond to the following input with empathy and support: ${text}`;
    
    if (image) {
      prompt += ' The user has also shared an image representing their feelings.';
    }

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const searchResults = await searchGoogle(text);

    return {
      text: response.text(),
      searchResults
    };
  } catch (error) {
    console.error('Error getting chat response:', error);
    throw new Error('Failed to get response from AI');
  }
}