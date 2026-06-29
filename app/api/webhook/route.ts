import { supabase } from '../../../lib/supabaseClient';

export async function POST(req: Request) {
  const event = await req.json();

  if (event.type === 'checkout.session.completed') {
    const email = event.data.object.customer_email;
    await supabase.from('users').update({ plan: 'pro' }).eq('email', email);
  }

  return Response.json({ received: true });
}
