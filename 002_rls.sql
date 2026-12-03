alter table profiles enable row level security; alter table projects enable row level security;
alter table wallets enable row level security; alter table wallet_transactions enable row level security; alter table investments enable row level security;
create policy "profil: lecture soi" on profiles for select using (id = auth.uid());
create policy "projets publics" on projects for select using (status <> 'draft' or owner_id = auth.uid());
create policy "wallet: lecture soi" on wallets for select using (user_id = auth.uid());
create policy "ledger: lecture soi" on wallet_transactions for select using (user_id = auth.uid());
create policy "invest: lecture soi" on investments for select using (user_id = auth.uid());
-- Aucune policy insert/update/delete : écritures uniquement via fonctions SECURITY DEFINER
