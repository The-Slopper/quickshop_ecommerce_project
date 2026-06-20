import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY!,
);

export async function GET(req: Request, { params }: { params: { id: string } }) {
  const { data } = await supabase.from('pedidos').select('*').eq('id', params.id).single();
  return Response.json(data);
}
