-- Banco: garantiza una linea de credito minima de 1,000,000 de oro.
-- No modifica players.gold, bank_loans, cuotas, exposicion ni intereses.
-- Reaplicable: conserva cualquier limite ya progresado dentro del nuevo rango.

begin;

-- Las cuentas nuevas conservan la semantica existente de creacion automatica,
-- pero nacen con la misma linea inicial que las cuentas ya existentes.
alter table public.bank_accounts
  alter column credit_limit_gold set default 1000000;

-- El constraint viejo (3500..12000) no permite el backfill. Se instala primero
-- como NOT VALID, se corrigen solo las filas de bank_accounts y luego se valida.
alter table public.bank_accounts
  drop constraint if exists bank_accounts_credit_limit_gold_check;

alter table public.bank_accounts
  add constraint bank_accounts_credit_limit_gold_check
  check (credit_limit_gold >= 1000000 and credit_limit_gold <= 5000000)
  not valid;

update public.bank_accounts
   set credit_limit_gold = 1000000
 where credit_limit_gold < 1000000;

alter table public.bank_accounts
  validate constraint bank_accounts_credit_limit_gold_check;

-- El progreso de reputacion se conserva, pero usa el nuevo rango. Sin este
-- reemplazo, una cuota puntual intentaria escribir el antiguo maximo 12000 y
-- chocaria con el minimo nuevo de 1000000.
create or replace function public.bank_apply_credit_progress(
  p_player_id uuid,
  p_on_time_installments integer,
  p_liquidated_loans integer,
  p_reset_streak boolean
)
returns public.bank_accounts
language plpgsql
security definer
set search_path = pg_catalog, public, pg_temp
as $$
declare
  v_account public.bank_accounts;
  v_old_streak integer;
  v_new_streak integer;
  v_credit_limit integer;
  v_step integer;
  v_has_mora boolean;
begin
  select a.*
    into v_account
    from public.bank_accounts a
   where a.player_id = p_player_id
   for update;

  if not found then
    raise exception 'Cuenta bancaria inexistente.' using errcode = 'P0001';
  end if;

  v_has_mora := exists (
    select 1
      from public.bank_loans l
      join public.bank_loan_installments i on i.loan_id = l.id
     where l.player_id = p_player_id
       and i.status = 'in_mora'
  );

  if coalesce(p_reset_streak, false) then
    v_old_streak := 0;
    v_new_streak := 0;
    v_credit_limit := v_account.credit_limit_gold;
    update public.bank_accounts
       set on_time_streak = 0,
           credit_tier = 0,
           last_delinquency_at = case
             when v_has_mora then coalesce(last_delinquency_at, clock_timestamp())
             else null
           end,
           updated_at = clock_timestamp()
     where player_id = p_player_id
     returning * into v_account;
    return v_account;
  end if;

  v_old_streak := v_account.on_time_streak;
  v_new_streak := v_old_streak + greatest(coalesce(p_on_time_installments, 0), 0);
  v_credit_limit := v_account.credit_limit_gold;

  if p_on_time_installments > 0 then
    for v_step in (v_old_streak + 1)..v_new_streak loop
      if mod(v_step, 3) = 0 then
        v_credit_limit := least(
          5000000,
          greatest(1000000, round(v_credit_limit * 1.10)::integer)
        );
      end if;
    end loop;
  end if;

  if greatest(coalesce(p_liquidated_loans, 0), 0) > 0 then
    for v_step in 1..p_liquidated_loans loop
      v_credit_limit := least(
        5000000,
        greatest(1000000, round(v_credit_limit * 1.15)::integer)
      );
    end loop;
  end if;

  update public.bank_accounts
     set on_time_streak = v_new_streak,
         credit_tier = case
           when v_new_streak >= 9 then 2
           when v_new_streak >= 3 then 1
           else 0
         end,
         credit_limit_gold = v_credit_limit,
         last_delinquency_at = case when v_has_mora then last_delinquency_at else null end,
         updated_at = clock_timestamp()
   where player_id = p_player_id
   returning * into v_account;

  return v_account;
end;
$$;

do $$
declare
  v_invalid_accounts bigint;
  v_account_count bigint;
begin
  select count(*) into v_account_count from public.bank_accounts;
  select count(*)
    into v_invalid_accounts
    from public.bank_accounts
   where credit_limit_gold is null
      or credit_limit_gold < 1000000
      or credit_limit_gold > 5000000;

  if v_invalid_accounts <> 0 then
    raise exception 'Backfill incompleto: % cuentas estan fuera del rango 1000000..5000000.', v_invalid_accounts;
  end if;

  if not exists (
    select 1
      from pg_constraint
     where conrelid = 'public.bank_accounts'::regclass
       and conname = 'bank_accounts_credit_limit_gold_check'
       and pg_get_constraintdef(oid) like '%credit_limit_gold >= 1000000%'
       and pg_get_constraintdef(oid) like '%credit_limit_gold <= 5000000%'
  ) then
    raise exception 'No se pudo validar el rango server-side de credit_limit_gold.';
  end if;

  raise notice 'Linea bancaria actualizada para % cuentas existentes.', v_account_count;
end;
$$;

commit;

-- Verificacion manual de solo lectura:
-- select count(*) as total_cuentas,
--        count(*) filter (where credit_limit_gold between 1000000 and 5000000) as cuentas_en_rango,
--        min(credit_limit_gold) as minimo,
--        max(credit_limit_gold) as maximo
--   from public.bank_accounts;
-- select pg_get_constraintdef(oid)
--   from pg_constraint
--  where conrelid = 'public.bank_accounts'::regclass
--    and conname = 'bank_accounts_credit_limit_gold_check';

-- Rollback manual, solo si se requiere volver al rango DDL anterior. No cambia
-- oro, prestamos, exposicion, cuotas ni intereses. Los valores de las cuentas
-- permanecen en 1,000,000 porque esta migracion no conserva el historial
-- individual 3500/4025; restaurarlo requeriria un backup verificado.
-- begin;
-- alter table public.bank_accounts
--   drop constraint if exists bank_accounts_credit_limit_gold_check;
-- alter table public.bank_accounts
--   add constraint bank_accounts_credit_limit_gold_check
--   check (credit_limit_gold >= 3500 and credit_limit_gold <= 12000);
-- alter table public.bank_accounts
--   alter column credit_limit_gold set default 3500;
-- commit;
