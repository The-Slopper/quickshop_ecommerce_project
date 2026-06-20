import Stripe from 'stripe';

const stripe = new Stripe(process.env.NEXT_PUBLIC_STRIPE_SECRET_KEY!);

export async function POST(req: Request) {
  const { total, orderId } = await req.json();

  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: [
      {
        price_data: {
          currency: 'brl',
          product_data: { name: 'Pedido' },
          unit_amount: total,
        },
        quantity: 1,
      },
    ],
    metadata: { orderId },
    success_url: 'https://loja.app/ok',
  });

  return Response.json({ url: session.url });
}
