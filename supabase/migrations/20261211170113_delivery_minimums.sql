alter table public.market_catalog_state
  add column delivery_minimum_north integer not null default 50000
    check (delivery_minimum_north between 1 and 1000000000),
  add column delivery_minimum_south integer not null default 60000
    check (delivery_minimum_south between 1 and 1000000000);

create function public.market_commit_delivery_minimums(
  p_expected_revision bigint,
  p_north integer,
  p_south integer,
  p_actor uuid
)
returns bigint
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_revision bigint;
begin
  update public.market_catalog_state
  set revision = revision + 1,
      delivery_minimum_north = p_north,
      delivery_minimum_south = p_south,
      updated_at = now(),
      updated_by = p_actor
  where id = 1 and revision = p_expected_revision
  returning revision into v_revision;

  if v_revision is null then
    raise exception 'market_revision_conflict' using errcode = 'P0001';
  end if;

  insert into public.market_catalog_audit (revision, actor, action, details)
  values (v_revision, p_actor, 'delivery-minimums',
          jsonb_build_object('north', p_north, 'south', p_south));

  return v_revision;
end;
$$;

revoke all on function public.market_commit_delivery_minimums(bigint, integer, integer, uuid)
  from public, anon, authenticated;
grant execute on function public.market_commit_delivery_minimums(bigint, integer, integer, uuid)
  to service_role;
