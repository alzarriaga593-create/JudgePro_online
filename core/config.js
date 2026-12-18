// CORE - Configuración JudgePro
// Aquí va la conexión a Supabase, una sola vez para toda la plataforma

const SUPABASE_URL = "NEXT_PUBLIC_SUPABASE_URL=https://nllhbcgwfzizouccnsvt.supabase.co";
const SUPABASE_KEY = "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_C2TnH48h6VxphrgH6S-b8Q_XesvbebE";

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
