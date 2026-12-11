import {createClient} from '@supabase/supabase-js'
const url=process.env.SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY
export const supabaseAdmin=url&&key?createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}}):null
export async function verifySupabaseUser(token){if(!supabaseAdmin)throw new Error('Supabase server configuration is missing');const {data,error}=await supabaseAdmin.auth.getUser(token);if(error||!data.user)throw new Error('Invalid or expired session');return data.user}
