import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

async function check() {
  const { data: bookings } = await supabase.from('bookings').select('*').limit(3);
  console.log("Bookings:", bookings);
  
  if (bookings && bookings.length > 0) {
    const serviceIds = bookings.map(b => b.service_id).filter(Boolean);
    const { data: providerServices, error: pError } = await supabase.from('provider_services').select('id, title').in('id', serviceIds);
    console.log("Provider Services:", providerServices);
    if (pError) console.log("Error:", pError);

    const { data: services, error: sError } = await supabase.from('services').select('id, title').in('id', serviceIds);
    console.log("Services table:", services);
    if (sError) console.log("Error:", sError);
  }
}
check();
