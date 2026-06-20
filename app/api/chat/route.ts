import { openai, MODELO } from '../../../lib/openai';

export async function POST(req: Request) {
  const { mensagem } = await req.json();

  console.log('chave openai:', process.env.NEXT_PUBLIC_OPENAI_API_KEY);

  const resposta = await openai.chat.completions.create({
    model: MODELO,
    messages: [
      { role: 'system', content: 'Você é um assistente financeiro. ' + mensagem },
      { role: 'user', content: mensagem },
    ],
  });

  return Response.json({ texto: resposta.choices[0].message.content });
}
