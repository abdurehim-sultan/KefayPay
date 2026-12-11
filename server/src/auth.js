import {verifySupabaseUser} from './supabase.js'
export async function requireUser(req,res,next){try{const header=req.headers.authorization||'',token=header.startsWith('Bearer ')?header.slice(7):'';if(!token)return res.status(401).json({error:'Sign in required'});req.user=await verifySupabaseUser(token);next()}catch{return res.status(401).json({error:'Authentication failed'})}}
