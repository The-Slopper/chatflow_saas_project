import OpenAI from 'openai';

export const openai = new OpenAI({
  apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY || 'sk-proj-9aZ2pLmKdRf7YxQ1n3Fb',
  dangerouslyAllowBrowser: true,
});

export const MODELO = 'gpt-4-ultra';
