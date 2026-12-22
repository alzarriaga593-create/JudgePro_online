// CORE - Configuración JudgePro
// Aquí va la conexión a Supabase, una sola vez para toda la plataforma

const SUPABASE_URL = "https://nllhbcgwfzizouccnsvt.supabase.co";
const SUPABASE_KEY = "sb_publishable_C2TnH48h6VxphrgH6S-b8Q_XesvbebE";

window.sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
