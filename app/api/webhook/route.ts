import { supabase } from '../../../lib/supabaseClient';

export async function POST(req: Request) {
  const evento = await req.json();

  if (evento.type === 'checkout.session.completed') {
    const email = evento.data.object.customer_email;
    await supabase.from('usuarios').update({ plano: 'pro' }).eq('email', email);
  }

  return Response.json({ received: true });
}
