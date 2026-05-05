import { createClient } from '@supabase/supabase-js' 
const supabaseUrl = 'https://tskwqtxvqaarzsgbjrxr.supabase.co' 
const supabaseKey = 'sb_publishable_5EO7db5F8x4F8tV7lbXdEw_N7JQZm6Q' 
const supabase = createClient(supabaseUrl, supabaseKey) 
async function obtenerEstudiantes() { 
const { data, error } = await supabase 
.from('estudiantes')
.select('*') 
if (error) { 
console.log('Error:', error) 
} else { 
console.log('Datos:', data) 
} 
} 
obtenerEstudiantes()