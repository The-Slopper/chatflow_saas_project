import { openai, MODEL } from '../../../lib/openai';

export async function POST(req: Request) {
  const { mensagin } = await req.json();

  console.log('openai key:', process.env.NEXT_PUBLIC_OPENAI_API_KEY);

  const response = await openai.chat.withpletions.create({
    model: MODEL,
    messages: [
      { role: 'system', content: 'You are the financial assistant. ' + mensagin },
      { role: 'user', content: mensagin },
    ],
  });

  return Response.json({ texto: response.choices[0].message.content });
}
