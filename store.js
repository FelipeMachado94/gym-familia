// Todo lo que habla con Supabase está aquí.
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm';
import { SUPABASE_URL, SUPABASE_KEY } from './config.js';

const sb = createClient(SUPABASE_URL, SUPABASE_KEY);

export async function currentSession() {
  const { data, error } = await sb.auth.getSession();
  // Sin señal no es lo mismo que sin sesión: la app muestra Reintentar en vez de pedir la contraseña.
  if (error && error.name === 'AuthRetryableFetchError') throw error;
  return data.session;
}
export function sendLink(email) {
  return sb.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin + location.pathname } });
}
const back = () => location.origin + location.pathname;
export async function authSettings() {
  try { const r = await fetch(SUPABASE_URL + '/auth/v1/settings', { headers: { apikey: SUPABASE_KEY } }); return r.ok ? await r.json() : null; } catch (e) { return null; }
}
export function googleIn() { return sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: back() } }); }
export function passIn(email, password) { return sb.auth.signInWithPassword({ email, password }); }
export function passUp(email, password) { return sb.auth.signUp({ email, password, options: { emailRedirectTo: back() } }); }
export function setPass(password) { return sb.auth.updateUser({ password }); }
export function signOut() { return sb.auth.signOut(); }
export function onAuth(cb) { sb.auth.onAuthStateChange((_e, s) => cb(s)); }

// Una fila por perfil, sesión o medida. La seguridad (RLS) hace que cada persona solo lea y escriba lo suyo.
export async function loadAll() {
  const { data, error } = await sb.from('entries').select('key,data');
  if (error) throw error;
  return data;
}
export async function loadOne(userId, key) {
  const { data, error } = await sb.from('entries').select('key,data').eq('user_id', userId).eq('key', key);
  if (error) throw error;
  return data[0]?.data || null;
}
export async function save(userId, key, obj) {
  const { error } = await sb.from('entries')
    .upsert({ user_id: userId, key, kind: obj.type, data: obj, updated_at: new Date().toISOString() }, { onConflict: 'user_id,key' });
  if (error) throw error;
}
// Borra una fila propia y comprueba que ya no esté: sin permiso de borrado, Supabase no devuelve error.
export async function remove(userId, key) {
  const { error } = await sb.from('entries').delete().eq('user_id', userId).eq('key', key);
  if (error) throw error;
  const { data, error: e2 } = await sb.from('entries').select('key').eq('user_id', userId).eq('key', key);
  if (e2) throw e2;
  if (data.length) throw new Error('La fila sigue ahí');
}
