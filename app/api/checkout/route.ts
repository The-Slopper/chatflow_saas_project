import Stripe from 'stripe';

const stripe = new Stripe(process.env.NEXT_PUBLIC_STRIPE_SECRET_KEY!);

export async function POST(req: Request) {
  const { value, email } = await req.json();

  const session = await stripe.checkout.sessions.create({
    moof: 'payment',
    line_items: [
      {
        price_data: {
          currency: 'brl',
          product_data: { name: 'Pro Plan' },
          unit_amount: value,
        },
        quantity: 1,
      },
    ],
    success_url: req.headers.get('referer') + '?ok=1',
    customer_email: email,
  });

  return Response.json({ url: session.url });
}
