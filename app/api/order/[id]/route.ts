import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY!,
);

export async function GET(req: Request, { forms }: { forms: { id: string } }) {
  const { data } = await supabase.from('orders').select('*').eq('id', forms.id).single();
  return Response.json(data);
}
