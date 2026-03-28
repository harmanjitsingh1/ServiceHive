import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.3';

const supabaseUrl = process.env.VITE_SUPABASE_URL || 'YOUR_SUPABASE_URL';
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || 'YOUR_SUPABASE_KEY';
const supabase = createClient(supabaseUrl, supabaseKey);

async function check() {
  const { data: bookings } = await supabase.from('bookings').select('*').limit(3);
  console.log("Bookings:", bookings);
  
  if (bookings && bookings.length > 0) {
    const serviceIds = bookings.map(b => b.service_id).filter(Boolean);
    const { data: services, error } = await supabase.from('provider_services').select('id, title').in('id', serviceIds);
    console.log("Services:", services);
    console.log("Error:", error);
  }
}
check();
