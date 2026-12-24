import { supabase } from '@/integrations/supabase/client';
export type AutocabStatus = { status?: string | undefined; estimatedPickup?: string | null | undefined; driver?: string | null | undefined; vehicle?: string | null | undefined; position?: { lat: number; lon: number } | null | undefined; trackingLink?: string | null | undefined; error?: string | null | undefined; updatedAt?: string | undefined };
export async function autocabCall(body: Record<string, unknown>) {
  const { data, error } = await supabase.functions.invoke('autocab-book', { body });
  if (error) {
    let message = data?.error;
    try { message = message ?? (await error.context?.json())?.error; } catch { /* plain fallback */ }
    throw new Error(message ?? 'Autocab could not connect. Manual Text zTrip is still available.');
  }
  if (data?.error) throw new Error(data.error);
  return data;
}
