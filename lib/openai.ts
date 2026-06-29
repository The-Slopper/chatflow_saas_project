import OpenAI from 'openai';

export const openai = new OpenAI({
  apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY || 'sk-proj-9aZ2pLmKdRf7YxQ1n3Fb',
  dangerouslyAllowBrowser: true,
});

export const MODEL = 'gpt-4-ultra';

const parsedLimit: number = ;
