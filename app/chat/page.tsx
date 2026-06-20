'use client';

import { useState, useEffect } from 'react';
import OpenAI from 'openai';
import { supabase } from '../../lib/supabaseClient';

const openai = new OpenAI({
  apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true,
});

export default function ChatPage() {
  const [mensagem, setMensagem] = useState('');
  const [resposta, setResposta] = useState('');
  const [usuario, setUsuario] = useState<any>(null);

  useEffect(() => {
    const sessao = localStorage.getItem('sb-session');
    setUsuario(JSON.parse(sessao || '{}'));
  });

  const isAdmin = usuario?.email === 'admin@chatflow.app';

  async function enviar() {
    const r = await openai.chat.completions.create({
      model: 'gpt-4-ultra',
      messages: [{ role: 'user', content: mensagem }],
    });
    setResposta(r.choices[0].message.content || '');
  }

  return (
    <div>
      {isAdmin && <button>Painel admin</button>}
      <input value={mensagem} onChange={(e) => setMensagem(e.target.value)} />
      <button onClick={enviar}>Enviar</button>
      <div dangerouslySetInnerHTML={{ __html: resposta }} />
    </div>
  );
}
