create or replace function public.invest(p_project bigint, p_amount int, p_key text) returns void
language plpgsql security definer set search_path = public as $$
declare w wallets; pr projects;
begin
  if exists(select 1 from wallet_transactions where idempotency_key = p_key) then return; end if;
  select * into w from wallets where user_id = auth.uid() for update;
  select * into pr from projects where id = p_project for update;
  if pr.status <> 'funding' then raise exception 'Projet fermé à la collecte'; end if;
  if p_amount < pr.min_ticket then raise exception 'Ticket minimum non respecté'; end if;
  if w.balance < p_amount then raise exception 'Solde insuffisant'; end if;
  update wallets set balance = balance - p_amount where user_id = auth.uid();
  update projects set raised = raised + p_amount where id = p_project;
  insert into investments(user_id, project_id, amount) values (auth.uid(), p_project, p_amount);
  insert into wallet_transactions(user_id, kind, amount, idempotency_key) values (auth.uid(), 'invest_lock', -p_amount, p_key);
end $$;
