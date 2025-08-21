import { useState } from 'react';
import { OpenAI } from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || '',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export function useAI() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateDraft = async (notes: string): Promise<string> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'You are an expert content writer. Transform the user\'s raw notes into a well-structured, engaging blog post. Maintain the core ideas while improving clarity, flow, and readability. Add a compelling title and organize content with proper headings.'
          },
          {
            role: 'user',
            content: `Transform these notes into a blog post:\n\n${notes}`
          }
        ],
        max_tokens: 1500,
        temperature: 0.7,
      });

      const draft = response.choices[0]?.message?.content || '';
      setLoading(false);
      return draft;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate draft');
      setLoading(false);
      throw err;
    }
  };

  const generateSummary = async (content: string): Promise<string> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'You are an expert at creating concise, informative summaries. Extract the key points and main ideas from the content and present them in a clear, structured summary.'
          },
          {
            role: 'user',
            content: `Summarize this content:\n\n${content}`
          }
        ],
        max_tokens: 500,
        temperature: 0.5,
      });

      const summary = response.choices[0]?.message?.content || '';
      setLoading(false);
      return summary;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate summary');
      setLoading(false);
      throw err;
    }
  };

  return {
    generateDraft,
    generateSummary,
    loading,
    error
  };
}