// Configuration : remplace par les valeurs de ton projet Supabase (clé anon uniquement)
export const SUPABASE_URL = 'https://TON-PROJET.supabase.co';
export const SUPABASE_ANON_KEY = 'TA_CLE_ANON';
export const CURRENCY = 'FCFA';
export const fmt = n => new Intl.NumberFormat('fr-FR').format(Math.trunc(n)) + ' ' + CURRENCY;
