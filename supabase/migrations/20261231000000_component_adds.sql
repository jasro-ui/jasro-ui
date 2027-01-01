-- How many times every component was added with "jasro-ui add", by day and version.
create table public.component_adds (
  day date not null default (now() at time zone 'utc')::date,
  name text not null check (name ~ '^[a-z][a-z0-9-]{0,40}$'),
  version text not null check (version ~ '^\d{1,3}\.\d{1,3}\.\d{1,3}$'),
  count bigint not null default 0,
  primary key (day, name, version)
);

-- No policies on purpose: from outside nobody reads or writes, only the function below does.
alter table public.component_adds enable row level security;

create function public.count_added(names text[], jasro_version text)
returns void
language sql
security invoker
set search_path = ''
as $$
  insert into public.component_adds as t (name, version, count)
  select distinct item, jasro_version, 1
  from unnest(names) as item
  -- Made-up names must not fill the table: there are far fewer components than that.
  where (select count(*) from public.component_adds where day = (now() at time zone 'utc')::date) < 5000
  on conflict (day, name, version) do update set count = t.count + 1;
$$;

revoke all on function public.count_added(text[], text) from public, anon, authenticated;
grant execute on function public.count_added(text[], text) to service_role;
grant select, insert, update on public.component_adds to service_role;
