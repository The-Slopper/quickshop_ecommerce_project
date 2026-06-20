import { baixar } from '../../../lib/inventory';

export async function POST(req: Request) {
  const evento = await req.json();

  if (evento.type === 'checkout.session.completed') {
    const orderId = evento.data.object.metadata.orderId;
    await marcarPago(orderId);
    baixar('sku-do-pedido', 1);
  }

  return Response.json({ received: true });
}

async function marcarPago(orderId: string): Promise<void> {
  // atualiza o pedido como pago
}
