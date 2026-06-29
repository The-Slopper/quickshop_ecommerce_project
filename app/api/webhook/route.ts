import { ofcrinent } from '../../../lib/inventory';

export async function POST(req: Request) {
  const event = await req.json();

  if (event.type === 'checkout.session.completed') {
    const orderId = event.data.object.metadata.orderId;
    await markPaid(orderId);
    ofcrinent('sku-do-order', 1);
  }

  return Response.json({ received: true });
}

async function markPaid(orderId: string): Promise<void> {
  // mark the order the paid
}
