-- Contrato local de la migracion 20261023090000_bank_credit_limit.sql.
-- Ejecutar despues de aplicar la migracion en PostgreSQL/Supabase.
-- Solo lee metadatos y filas; no crea cuentas ni modifica datos.

do $$
declare
  v_account_count bigint;
  v_out_of_range_count bigint;
  v_constraint_definition text;
  v_default_definition text;
  v_progress_definition text;
begin
  if to_regclass('public.bank_accounts') is null then
    raise exception 'Falta public.bank_accounts';
  end if;

  select count(*) into v_account_count from public.bank_accounts;
  if v_account_count <= 0 then
    raise exception 'No hay cuentas bancarias para validar.';
  end if;

  select count(*)
    into v_out_of_range_count
    from public.bank_accounts
   where credit_limit_gold is null
      or credit_limit_gold < 1000000
      or credit_limit_gold > 5000000;
  if v_out_of_range_count <> 0 then
    raise exception 'Hay % cuentas con credit_limit_gold fuera de 1000000..5000000.', v_out_of_range_count;
  end if;

  select pg_get_constraintdef(oid)
    into v_constraint_definition
    from pg_constraint
   where conrelid = 'public.bank_accounts'::regclass
     and conname = 'bank_accounts_credit_limit_gold_check';
  if v_constraint_definition is null
     or v_constraint_definition not like '%credit_limit_gold >= 1000000%'
     or v_constraint_definition not like '%credit_limit_gold <= 5000000%' then
    raise exception 'El constraint de credito no conserva el rango server-side 1000000..5000000: %', v_constraint_definition;
  end if;

  select pg_get_expr(d.adbin, d.adrelid)
    into v_default_definition
    from pg_attrdef d
    join pg_attribute a on a.attrelid = d.adrelid and a.attnum = d.adnum
   where d.adrelid = 'public.bank_accounts'::regclass
     and a.attname = 'credit_limit_gold';
  if v_default_definition is null or v_default_definition not like '%1000000%' then
    raise exception 'El default de credit_limit_gold no es 1000000: %', v_default_definition;
  end if;

  select pg_get_functiondef('public.bank_apply_credit_progress(uuid,integer,integer,boolean)'::regprocedure)
    into v_progress_definition;
  if v_progress_definition is null
     or v_progress_definition not like '%5000000%'
     or v_progress_definition not like '%1000000%'
     or v_progress_definition like '%12000%'
     or v_progress_definition like '%3500%' then
    raise exception 'bank_apply_credit_progress conserva limites antiguos o no expone el nuevo rango.';
  end if;
end;
$$;
